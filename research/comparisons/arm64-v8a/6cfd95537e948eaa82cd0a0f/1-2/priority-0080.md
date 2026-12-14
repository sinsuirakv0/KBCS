# v16.0.4 → v16.1.0 · 最優先の変更候補 (80)

[一覧の目次](README.md)

<a id="compare-7a151b08424f975e35181ac7d03d132d"></a>

### [`00c00130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00130.md) → [`00c03a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03a6c.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEy

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c03ac0",
      "incomplete_value": true,
      "site": "00c03ac4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c00184",
      "incomplete_value": true,
      "site": "00c00188",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "definition_site": "00c03b08",
      "incomplete_value": true,
      "site": "00c03b0c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c001cc",
      "incomplete_value": true,
      "site": "00c001d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c03ac0",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03ac0",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03b08",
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
      "00c03ac0",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c03ac0",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03b08",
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

- 旧版 [`00c00188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00130.md#insn-00c00188) · [`00c001d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00130.md#insn-00c001d0) · [`00c0015c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00130.md#insn-00c0015c)
- 新版 [`00c03ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03a6c.md#insn-00c03ac4) · [`00c03b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03a6c.md#insn-00c03b0c) · [`00c03a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03a6c.md#insn-00c03a98)

~~~diff
- 00c00188 ["INT_ADD", "register:40f0:8", ["const:c00188:8", "const:4:8"]]
- 00c00188 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03ac4 ["INT_ADD", "register:40f0:8", ["const:c03ac4:8", "const:4:8"]]
+ 00c03ac4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c00188 bytes 0a650194
+ 00c03ac4 bytes 03650194
- 00c001d0 ["INT_ADD", "register:40f0:8", ["const:c001d0:8", "const:4:8"]]
- 00c001d0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03b0c ["INT_ADD", "register:40f0:8", ["const:c03b0c:8", "const:4:8"]]
+ 00c03b0c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c001d0 bytes f8640194
+ 00c03b0c bytes f1640194
- 00c0015c ["INT_ADD", "register:40f0:8", ["const:c0015c:8", "const:4:8"]]
- 00c0015c ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03a98 ["INT_ADD", "register:40f0:8", ["const:c03a98:8", "const:4:8"]]
+ 00c03a98 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c0015c bytes 0d650194
+ 00c03a98 bytes 06650194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13fc5ddfac10f8ac40a51cb9f87933a9"></a>

### [`00c002c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c002c0.md) → [`00c03bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03bfc.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEf

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c03c54",
      "incomplete_value": true,
      "site": "00c03c58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c00318",
      "incomplete_value": true,
      "site": "00c0031c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "definition_site": "00c03c9c",
      "incomplete_value": true,
      "site": "00c03ca0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c00360",
      "incomplete_value": true,
      "site": "00c00364",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c03c54",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03c54",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03c9c",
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
      "00c03c54",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c03c54",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03c9c",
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

- 旧版 [`00c0031c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c002c0.md#insn-00c0031c) · [`00c00364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c002c0.md#insn-00c00364) · [`00c002f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c002c0.md#insn-00c002f0)
- 新版 [`00c03c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03bfc.md#insn-00c03c58) · [`00c03ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03bfc.md#insn-00c03ca0) · [`00c03c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03bfc.md#insn-00c03c2c)

~~~diff
- 00c0031c ["INT_ADD", "register:40f0:8", ["const:c0031c:8", "const:4:8"]]
- 00c0031c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03c58 ["INT_ADD", "register:40f0:8", ["const:c03c58:8", "const:4:8"]]
+ 00c03c58 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0031c bytes a5640194
+ 00c03c58 bytes 9e640194
- 00c00364 ["INT_ADD", "register:40f0:8", ["const:c00364:8", "const:4:8"]]
- 00c00364 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03ca0 ["INT_ADD", "register:40f0:8", ["const:c03ca0:8", "const:4:8"]]
+ 00c03ca0 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c00364 bytes 93640194
+ 00c03ca0 bytes 8c640194
- 00c002f0 ["INT_ADD", "register:40f0:8", ["const:c002f0:8", "const:4:8"]]
- 00c002f0 ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03c2c ["INT_ADD", "register:40f0:8", ["const:c03c2c:8", "const:4:8"]]
+ 00c03c2c ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c002f0 bytes a8640194
+ 00c03c2c bytes a1640194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-affe70ac9f546c9e297f9368f54390a0"></a>

### [`00c00458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00458.md) → [`00c03d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03d94.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c03de8",
      "incomplete_value": true,
      "site": "00c03dec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c004ac",
      "incomplete_value": true,
      "site": "00c004b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "definition_site": "00c03e30",
      "incomplete_value": true,
      "site": "00c03e34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c004f4",
      "incomplete_value": true,
      "site": "00c004f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c03de8",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03de8",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03e30",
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
      "00c03de8",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c03de8",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03e30",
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

- 旧版 [`00c004b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00458.md#insn-00c004b0) · [`00c004f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00458.md#insn-00c004f8) · [`00c00484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00458.md#insn-00c00484)
- 新版 [`00c03dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03d94.md#insn-00c03dec) · [`00c03e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03d94.md#insn-00c03e34) · [`00c03dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03d94.md#insn-00c03dc0)

~~~diff
- 00c004b0 ["INT_ADD", "register:40f0:8", ["const:c004b0:8", "const:4:8"]]
- 00c004b0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03dec ["INT_ADD", "register:40f0:8", ["const:c03dec:8", "const:4:8"]]
+ 00c03dec ["CALL", null, ["callee:00c5ced0:8"]]
- 00c004b0 bytes 40640194
+ 00c03dec bytes 39640194
- 00c004f8 ["INT_ADD", "register:40f0:8", ["const:c004f8:8", "const:4:8"]]
- 00c004f8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03e34 ["INT_ADD", "register:40f0:8", ["const:c03e34:8", "const:4:8"]]
+ 00c03e34 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c004f8 bytes 2e640194
+ 00c03e34 bytes 27640194
- 00c00484 ["INT_ADD", "register:40f0:8", ["const:c00484:8", "const:4:8"]]
- 00c00484 ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03dc0 ["INT_ADD", "register:40f0:8", ["const:c03dc0:8", "const:4:8"]]
+ 00c03dc0 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c00484 bytes 43640194
+ 00c03dc0 bytes 3c640194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b28df689e18bebf4ac8139413ec5797f"></a>

### [`00c005e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c005e8.md) → [`00c03f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03f24.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPKv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5ceb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ceb0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c03f78",
      "incomplete_value": true,
      "site": "00c03f7c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:888:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0063c",
      "incomplete_value": true,
      "site": "00c00640",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b68:8"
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
      "definition_site": "00c03fc0",
      "incomplete_value": true,
      "site": "00c03fc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c00684",
      "incomplete_value": true,
      "site": "00c00688",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c03f78",
      "READ",
      [
        "storage",
        "00c9cb68",
        null,
        "pointer"
      ]
    ],
    [
      "00c03f78",
      "PARAM",
      [
        "storage",
        "01128ed8",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03fc0",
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
      "00c03f78",
      "READ",
      [
        "storage",
        "00ca0888",
        null,
        "pointer"
      ]
    ],
    [
      "00c03f78",
      "PARAM",
      [
        "storage",
        "01157d48",
        "_ZNSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c03fc0",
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

- 旧版 [`00c00640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c005e8.md#insn-00c00640) · [`00c00688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c005e8.md#insn-00c00688) · [`00c00614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c005e8.md#insn-00c00614)
- 新版 [`00c03f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03f24.md#insn-00c03f7c) · [`00c03fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03f24.md#insn-00c03fc4) · [`00c03f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c03/00c03f24.md#insn-00c03f50)

~~~diff
- 00c00640 ["INT_ADD", "register:40f0:8", ["const:c00640:8", "const:4:8"]]
- 00c00640 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03f7c ["INT_ADD", "register:40f0:8", ["const:c03f7c:8", "const:4:8"]]
+ 00c03f7c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c00640 bytes dc630194
+ 00c03f7c bytes d5630194
- 00c00688 ["INT_ADD", "register:40f0:8", ["const:c00688:8", "const:4:8"]]
- 00c00688 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c03fc4 ["INT_ADD", "register:40f0:8", ["const:c03fc4:8", "const:4:8"]]
+ 00c03fc4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c00688 bytes ca630194
+ 00c03fc4 bytes c3630194
- 00c00614 ["INT_ADD", "register:40f0:8", ["const:c00614:8", "const:4:8"]]
- 00c00614 ["CALL", null, ["callee:00c5ceb0:8"]]
+ 00c03f50 ["INT_ADD", "register:40f0:8", ["const:c03f50:8", "const:4:8"]]
+ 00c03f50 ["CALL", null, ["callee:00c5ceb0:8"]]
- 00c00614 bytes df630194
+ 00c03f50 bytes d8630194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abe7b43bff61afc42792df4d951e0b1a"></a>

### [`00c00af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00af8.md) → [`00c04434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04434.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEEC1EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 62.07% / 新版 62.07%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 5件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c04460",
      "incomplete_value": true,
      "site": "00c04460",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c00b24",
      "incomplete_value": true,
      "site": "00c00b24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c04464",
      "incomplete_value": true,
      "site": "00c04464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c00b28",
      "incomplete_value": true,
      "site": "00c00b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c04484",
      "incomplete_value": true,
      "site": "00c04490",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c00b48",
      "incomplete_value": true,
      "site": "00c00b54",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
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
      "00c04450",
      "READ",
      [
        "storage",
        "00c9ce50",
        null,
        "pointer"
      ]
    ],
    [
      "00c04460",
      "DATA",
      [
        "storage",
        "00c94688",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00c04464",
      "DATA",
      [
        "storage",
        "00c94660",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "00c04450",
      "READ",
      [
        "storage",
        "00ca0b70",
        null,
        "pointer"
      ]
    ],
    [
      "00c04460",
      "DATA",
      [
        "storage",
        "00c983a8",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "00c04464",
      "DATA",
      [
        "storage",
        "00c98380",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c00b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00af8.md#insn-00c00b08) · [`00c00b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00af8.md#insn-00c00b14) · [`00c00b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00af8.md#insn-00c00b30)
- 新版 [`00c04444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04434.md#insn-00c04444) · [`00c04450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04434.md#insn-00c04450) · [`00c0446c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04434.md#insn-00c0446c)

~~~diff
- 00c00b08 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c04444 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c00b08 bytes e8040090
+ 00c04444 bytes e8040090
- 00c00b14 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e50:8"]]
- 00c00b14 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c04450 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b70:8"]]
+ 00c04450 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c00b14 bytes 082947f9
+ 00c04450 bytes 08b945f9
- 00c00b30 ["INT_ADD", "register:40f0:8", ["const:c00b30:8", "const:4:8"]]
- 00c00b30 ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c0446c ["INT_ADD", "register:40f0:8", ["const:c0446c:8", "const:4:8"]]
+ 00c0446c ["CALL", null, ["callee:00c5ce30:8"]]
- 00c00b30 bytes 78620194
+ 00c0446c bytes 71620194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b96e76707de92a8bbe891edee13bc1b3"></a>

### [`00c0101c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0101c.md) → [`00c04958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04958.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEEC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f710.md) · 呼出先 1件 [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md)
- 新版 呼出元 1件 [`00c63030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63030.md) · 呼出先 1件 [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md)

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
      "definition_site": "00c04978",
      "incomplete_value": true,
      "site": "00c04978",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0103c",
      "incomplete_value": true,
      "site": "00c0103c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c04970",
      "READ",
      [
        "storage",
        "00c9ce60",
        null,
        "pointer"
      ]
    ],
    [
      "00c04978",
      "DATA",
      [
        "storage",
        "00c942a8",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00c04970",
      "READ",
      [
        "storage",
        "00ca0b80",
        null,
        "pointer"
      ]
    ],
    [
      "00c04978",
      "DATA",
      [
        "storage",
        "00c97fc8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0102c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0101c.md#insn-00c0102c) · [`00c01034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0101c.md#insn-00c01034) · [`00c01040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0101c.md#insn-00c01040)
- 新版 [`00c04968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04958.md#insn-00c04968) · [`00c04970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04958.md#insn-00c04970) · [`00c0497c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04958.md#insn-00c0497c)

~~~diff
- 00c0102c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c04968 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c0102c bytes c80400f0
+ 00c04968 bytes e8040090
- 00c01034 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
- 00c01034 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c04970 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b80:8"]]
+ 00c04970 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c01034 bytes 083147f9
+ 00c04970 bytes 08c145f9
- 00c01040 ["INT_ADD", "register:40f0:8", ["const:c01040:8", "const:4:8"]]
- 00c01040 ["CALL", null, ["callee:00c5f3f0:8"]]
+ 00c0497c ["INT_ADD", "register:40f0:8", ["const:c0497c:8", "const:4:8"]]
+ 00c0497c ["CALL", null, ["callee:00c5f3f0:8"]]
- 00c01040 bytes a46a0194
+ 00c0497c bytes 9d6a0194
~~~


<a id="compare-f346ef8cff9077755de7e9601187b548"></a>

### [`00c01060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01060.md) → [`00c0499c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0499c.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEEC1ERKS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c049c4",
      "incomplete_value": true,
      "site": "00c049c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c01088",
      "incomplete_value": true,
      "site": "00c01088",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c049b8",
      "READ",
      [
        "storage",
        "00c9ce60",
        null,
        "pointer"
      ]
    ],
    [
      "00c049c4",
      "DATA",
      [
        "storage",
        "00c942a8",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00c049b8",
      "READ",
      [
        "storage",
        "00ca0b80",
        null,
        "pointer"
      ]
    ],
    [
      "00c049c4",
      "DATA",
      [
        "storage",
        "00c97fc8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c01070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01060.md#insn-00c01070) · [`00c0107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01060.md#insn-00c0107c) · [`00c0108c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01060.md#insn-00c0108c)
- 新版 [`00c049ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0499c.md#insn-00c049ac) · [`00c049b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0499c.md#insn-00c049b8) · [`00c049c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c0499c.md#insn-00c049c8)

~~~diff
- 00c01070 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c049ac ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c01070 bytes c80400f0
+ 00c049ac bytes e8040090
- 00c0107c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e60:8"]]
- 00c0107c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c049b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b80:8"]]
+ 00c049b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c0107c bytes 083147f9
+ 00c049b8 bytes 08c145f9
- 00c0108c ["INT_ADD", "register:40f0:8", ["const:c0108c:8", "const:4:8"]]
- 00c0108c ["CALL", null, ["callee:00c5f420:8"]]
+ 00c049c8 ["INT_ADD", "register:40f0:8", ["const:c049c8:8", "const:4:8"]]
+ 00c049c8 ["CALL", null, ["callee:00c5f420:8"]]
- 00c0108c bytes 9d6a0194
+ 00c049c8 bytes 966a0194
~~~


<a id="compare-b9032ff37eee307597e9b1c742cc0294"></a>

### [`00c014c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c014c4.md) → [`00c04e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e00.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEEC1EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.27% / 新版 77.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c04e2c",
      "incomplete_value": true,
      "site": "00c04e2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c014f0",
      "incomplete_value": true,
      "site": "00c014f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c04e30",
      "incomplete_value": true,
      "site": "00c04e30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c014f4",
      "incomplete_value": true,
      "site": "00c014f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c04e1c",
      "READ",
      [
        "storage",
        "00c9ce68",
        null,
        "pointer"
      ]
    ],
    [
      "00c04e2c",
      "DATA",
      [
        "storage",
        "00c94358",
        null,
        "pointer"
      ]
    ],
    [
      "00c04e30",
      "DATA",
      [
        "storage",
        "00c94330",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c04e1c",
      "READ",
      [
        "storage",
        "00ca0b88",
        null,
        "pointer"
      ]
    ],
    [
      "00c04e2c",
      "DATA",
      [
        "storage",
        "00c98078",
        null,
        "pointer"
      ]
    ],
    [
      "00c04e30",
      "DATA",
      [
        "storage",
        "00c98050",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c014d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c014c4.md#insn-00c014d4) · [`00c014e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c014c4.md#insn-00c014e0) · [`00c014fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c014c4.md#insn-00c014fc)
- 新版 [`00c04e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e00.md#insn-00c04e10) · [`00c04e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e00.md#insn-00c04e1c) · [`00c04e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04e00.md#insn-00c04e38)

~~~diff
- 00c014d4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c04e10 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c014d4 bytes c80400f0
+ 00c04e10 bytes e8040090
- 00c014e0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e68:8"]]
- 00c014e0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c04e1c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b88:8"]]
+ 00c04e1c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c014e0 bytes 083547f9
+ 00c04e1c bytes 08c545f9
- 00c014fc ["INT_ADD", "register:40f0:8", ["const:c014fc:8", "const:4:8"]]
- 00c014fc ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c04e38 ["INT_ADD", "register:40f0:8", ["const:c04e38:8", "const:4:8"]]
+ 00c04e38 ["CALL", null, ["callee:00c5ce30:8"]]
- 00c014fc bytes 05600194
+ 00c04e38 bytes fe5f0194
~~~


<a id="compare-dc2b68023df4c15504ce91ee906b3491"></a>

### [`00c01630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01630.md) → [`00c04f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f6c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE6sentryC1ERS3_b

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f720.md)
- 新版 呼出元 1件 [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63040.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 99.16% / 新版 99.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c04ffc",
      "incomplete_value": true,
      "site": "00c05000",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c016c0",
      "incomplete_value": true,
      "site": "00c016c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c04ffc",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c04ffc",
      "PARAM",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c04ffc",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c04ffc",
      "PARAM",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c016c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01630.md#insn-00c016c4) · [`00c01690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01630.md#insn-00c01690) · [`00c016b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01630.md#insn-00c016b4)
- 新版 [`00c05000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f6c.md#insn-00c05000) · [`00c04fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f6c.md#insn-00c04fcc) · [`00c04ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c04/00c04f6c.md#insn-00c04ff0)

~~~diff
- 00c016c4 ["INT_ADD", "register:40f0:8", ["const:c016c4:8", "const:4:8"]]
- 00c016c4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05000 ["INT_ADD", "register:40f0:8", ["const:c05000:8", "const:4:8"]]
+ 00c05000 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c016c4 bytes bb5f0194
+ 00c05000 bytes b45f0194
- 00c01690 ["INT_ADD", "register:40f0:8", ["const:c01690:8", "const:4:8"]]
- 00c01690 ["CALL", null, ["callee:00c63040:8"]]
+ 00c04fcc ["INT_ADD", "register:40f0:8", ["const:c04fcc:8", "const:4:8"]]
+ 00c04fcc ["CALL", null, ["callee:00c63040:8"]]
- 00c01690 bytes 24780194
+ 00c04fcc bytes 1d780194
- 00c016b4 ["INT_ADD", "register:40f0:8", ["const:c016b4:8", "const:4:8"]]
- 00c016b4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c04ff0 ["INT_ADD", "register:40f0:8", ["const:c04ff0:8", "const:4:8"]]
+ 00c04ff0 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c016b4 bytes bb5f0194
+ 00c04ff0 bytes b45f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-830517cda35f96fe4615559db5b8bdb8"></a>

### [`00c01b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01b38.md) → [`00c05474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05474.md) FUN_00c05474

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c01b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01b30.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c0546c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0546c.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c054c8",
      "incomplete_value": true,
      "site": "00c054cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c01b8c",
      "incomplete_value": true,
      "site": "00c01b90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c054c8",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c054c8",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c054c8",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c054c8",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c01b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01b38.md#insn-00c01b90) · [`00c01b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01b38.md#insn-00c01b64) · [`00c01b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01b38.md#insn-00c01b80)
- 新版 [`00c054cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05474.md#insn-00c054cc) · [`00c054a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05474.md#insn-00c054a0) · [`00c054bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05474.md#insn-00c054bc)

~~~diff
- 00c01b90 ["INT_ADD", "register:40f0:8", ["const:c01b90:8", "const:4:8"]]
- 00c01b90 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c054cc ["INT_ADD", "register:40f0:8", ["const:c054cc:8", "const:4:8"]]
+ 00c054cc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c01b90 bytes 885e0194
+ 00c054cc bytes 815e0194
- 00c01b64 ["INT_ADD", "register:40f0:8", ["const:c01b64:8", "const:4:8"]]
- 00c01b64 ["CALL", null, ["callee:00c63070:8"]]
+ 00c054a0 ["INT_ADD", "register:40f0:8", ["const:c054a0:8", "const:4:8"]]
+ 00c054a0 ["CALL", null, ["callee:00c63070:8"]]
- 00c01b64 bytes fb760194
+ 00c054a0 bytes f4760194
- 00c01b80 ["INT_ADD", "register:40f0:8", ["const:c01b80:8", "const:4:8"]]
- 00c01b80 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c054bc ["INT_ADD", "register:40f0:8", ["const:c054bc:8", "const:4:8"]]
+ 00c054bc ["CALL", null, ["callee:00c5cec0:8"]]
- 00c01b80 bytes 885e0194
+ 00c054bc bytes 815e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab7f675822976c44272929827e282d1a"></a>

### [`00c01c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01c70.md) → [`00c055ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c055ac.md) FUN_00c055ac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c01c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01c68.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c055a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c055a4.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.44% / 新版 98.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05600",
      "incomplete_value": true,
      "site": "00c05604",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c01cc4",
      "incomplete_value": true,
      "site": "00c01cc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05600",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05600",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05600",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05600",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c01cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01c70.md#insn-00c01cc8) · [`00c01c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01c70.md#insn-00c01c9c) · [`00c01cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01c70.md#insn-00c01cb8)
- 新版 [`00c05604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c055ac.md#insn-00c05604) · [`00c055d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c055ac.md#insn-00c055d8) · [`00c055f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c055ac.md#insn-00c055f4)

~~~diff
- 00c01cc8 ["INT_ADD", "register:40f0:8", ["const:c01cc8:8", "const:4:8"]]
- 00c01cc8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05604 ["INT_ADD", "register:40f0:8", ["const:c05604:8", "const:4:8"]]
+ 00c05604 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c01cc8 bytes 3a5e0194
+ 00c05604 bytes 335e0194
- 00c01c9c ["INT_ADD", "register:40f0:8", ["const:c01c9c:8", "const:4:8"]]
- 00c01c9c ["CALL", null, ["callee:00c63070:8"]]
+ 00c055d8 ["INT_ADD", "register:40f0:8", ["const:c055d8:8", "const:4:8"]]
+ 00c055d8 ["CALL", null, ["callee:00c63070:8"]]
- 00c01c9c bytes ad760194
+ 00c055d8 bytes a6760194
- 00c01cb8 ["INT_ADD", "register:40f0:8", ["const:c01cb8:8", "const:4:8"]]
- 00c01cb8 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c055f4 ["INT_ADD", "register:40f0:8", ["const:c055f4:8", "const:4:8"]]
+ 00c055f4 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c01cb8 bytes 3a5e0194
+ 00c055f4 bytes 335e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3220aa50ed4edf30ef86d22a1c440f73"></a>

### [`00c01de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01de8.md) → [`00c05724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05724.md) FUN_00c05724

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c01de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01de0.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c0571c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0571c.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05778",
      "incomplete_value": true,
      "site": "00c0577c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c01e3c",
      "incomplete_value": true,
      "site": "00c01e40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05778",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05778",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05778",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05778",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c01e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01de8.md#insn-00c01e40) · [`00c01e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01de8.md#insn-00c01e14) · [`00c01e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01de8.md#insn-00c01e30)
- 新版 [`00c0577c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05724.md#insn-00c0577c) · [`00c05750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05724.md#insn-00c05750) · [`00c0576c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05724.md#insn-00c0576c)

~~~diff
- 00c01e40 ["INT_ADD", "register:40f0:8", ["const:c01e40:8", "const:4:8"]]
- 00c01e40 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0577c ["INT_ADD", "register:40f0:8", ["const:c0577c:8", "const:4:8"]]
+ 00c0577c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c01e40 bytes dc5d0194
+ 00c0577c bytes d55d0194
- 00c01e14 ["INT_ADD", "register:40f0:8", ["const:c01e14:8", "const:4:8"]]
- 00c01e14 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05750 ["INT_ADD", "register:40f0:8", ["const:c05750:8", "const:4:8"]]
+ 00c05750 ["CALL", null, ["callee:00c63070:8"]]
- 00c01e14 bytes 4f760194
+ 00c05750 bytes 48760194
- 00c01e30 ["INT_ADD", "register:40f0:8", ["const:c01e30:8", "const:4:8"]]
- 00c01e30 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c0576c ["INT_ADD", "register:40f0:8", ["const:c0576c:8", "const:4:8"]]
+ 00c0576c ["CALL", null, ["callee:00c5cec0:8"]]
- 00c01e30 bytes dc5d0194
+ 00c0576c bytes d55d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be29dea71d392613715e70a40ae7a08b"></a>

### [`00c01f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01f20.md) → [`00c0585c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0585c.md) FUN_00c0585c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c01f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01f18.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05854.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c058b0",
      "incomplete_value": true,
      "site": "00c058b4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c01f74",
      "incomplete_value": true,
      "site": "00c01f78",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c058b0",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c058b0",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c058b0",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c058b0",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c01f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01f20.md#insn-00c01f78) · [`00c01f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01f20.md#insn-00c01f4c) · [`00c01f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01f20.md#insn-00c01f68)
- 新版 [`00c058b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0585c.md#insn-00c058b4) · [`00c05888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0585c.md#insn-00c05888) · [`00c058a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c0585c.md#insn-00c058a4)

~~~diff
- 00c01f78 ["INT_ADD", "register:40f0:8", ["const:c01f78:8", "const:4:8"]]
- 00c01f78 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c058b4 ["INT_ADD", "register:40f0:8", ["const:c058b4:8", "const:4:8"]]
+ 00c058b4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c01f78 bytes 8e5d0194
+ 00c058b4 bytes 875d0194
- 00c01f4c ["INT_ADD", "register:40f0:8", ["const:c01f4c:8", "const:4:8"]]
- 00c01f4c ["CALL", null, ["callee:00c63070:8"]]
+ 00c05888 ["INT_ADD", "register:40f0:8", ["const:c05888:8", "const:4:8"]]
+ 00c05888 ["CALL", null, ["callee:00c63070:8"]]
- 00c01f4c bytes 01760194
+ 00c05888 bytes fa750194
- 00c01f68 ["INT_ADD", "register:40f0:8", ["const:c01f68:8", "const:4:8"]]
- 00c01f68 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c058a4 ["INT_ADD", "register:40f0:8", ["const:c058a4:8", "const:4:8"]]
+ 00c058a4 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c01f68 bytes 8e5d0194
+ 00c058a4 bytes 875d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fae7f19640ffd717fc7b904660301304"></a>

### [`00c0209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0209c.md) → [`00c059d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c059d8.md) FUN_00c059d8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c02094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02094.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c059d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c059d0.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05a2c",
      "incomplete_value": true,
      "site": "00c05a30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c020f0",
      "incomplete_value": true,
      "site": "00c020f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05a2c",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05a2c",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05a2c",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05a2c",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c020f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0209c.md#insn-00c020f4) · [`00c020c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0209c.md#insn-00c020c8) · [`00c020e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0209c.md#insn-00c020e4)
- 新版 [`00c05a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c059d8.md#insn-00c05a30) · [`00c05a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c059d8.md#insn-00c05a04) · [`00c05a20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c059d8.md#insn-00c05a20)

~~~diff
- 00c020f4 ["INT_ADD", "register:40f0:8", ["const:c020f4:8", "const:4:8"]]
- 00c020f4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05a30 ["INT_ADD", "register:40f0:8", ["const:c05a30:8", "const:4:8"]]
+ 00c05a30 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c020f4 bytes 2f5d0194
+ 00c05a30 bytes 285d0194
- 00c020c8 ["INT_ADD", "register:40f0:8", ["const:c020c8:8", "const:4:8"]]
- 00c020c8 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05a04 ["INT_ADD", "register:40f0:8", ["const:c05a04:8", "const:4:8"]]
+ 00c05a04 ["CALL", null, ["callee:00c63070:8"]]
- 00c020c8 bytes a2750194
+ 00c05a04 bytes 9b750194
- 00c020e4 ["INT_ADD", "register:40f0:8", ["const:c020e4:8", "const:4:8"]]
- 00c020e4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c05a20 ["INT_ADD", "register:40f0:8", ["const:c05a20:8", "const:4:8"]]
+ 00c05a20 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c020e4 bytes 2f5d0194
+ 00c05a20 bytes 285d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-727ee3ef015343f7da909d28265ef8de"></a>

### [`00c021d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c021d4.md) → [`00c05b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05b10.md) FUN_00c05b10

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c021cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c021cc.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05b08.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05b64",
      "incomplete_value": true,
      "site": "00c05b68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02228",
      "incomplete_value": true,
      "site": "00c0222c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05b64",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05b64",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05b64",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05b64",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0222c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c021d4.md#insn-00c0222c) · [`00c02200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c021d4.md#insn-00c02200) · [`00c0221c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c021d4.md#insn-00c0221c)
- 新版 [`00c05b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05b10.md#insn-00c05b68) · [`00c05b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05b10.md#insn-00c05b3c) · [`00c05b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05b10.md#insn-00c05b58)

~~~diff
- 00c0222c ["INT_ADD", "register:40f0:8", ["const:c0222c:8", "const:4:8"]]
- 00c0222c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05b68 ["INT_ADD", "register:40f0:8", ["const:c05b68:8", "const:4:8"]]
+ 00c05b68 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0222c bytes e15c0194
+ 00c05b68 bytes da5c0194
- 00c02200 ["INT_ADD", "register:40f0:8", ["const:c02200:8", "const:4:8"]]
- 00c02200 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05b3c ["INT_ADD", "register:40f0:8", ["const:c05b3c:8", "const:4:8"]]
+ 00c05b3c ["CALL", null, ["callee:00c63070:8"]]
- 00c02200 bytes 54750194
+ 00c05b3c bytes 4d750194
- 00c0221c ["INT_ADD", "register:40f0:8", ["const:c0221c:8", "const:4:8"]]
- 00c0221c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c05b58 ["INT_ADD", "register:40f0:8", ["const:c05b58:8", "const:4:8"]]
+ 00c05b58 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c0221c bytes e15c0194
+ 00c05b58 bytes da5c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86b5d2328379c20fb29cd469bf7fda45"></a>

### [`00c0230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0230c.md) → [`00c05c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05c48.md) FUN_00c05c48

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c02304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02304.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05c40.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05c9c",
      "incomplete_value": true,
      "site": "00c05ca0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02360",
      "incomplete_value": true,
      "site": "00c02364",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05c9c",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05c9c",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05c9c",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05c9c",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c02364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0230c.md#insn-00c02364) · [`00c02338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0230c.md#insn-00c02338) · [`00c02354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0230c.md#insn-00c02354)
- 新版 [`00c05ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05c48.md#insn-00c05ca0) · [`00c05c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05c48.md#insn-00c05c74) · [`00c05c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05c48.md#insn-00c05c90)

~~~diff
- 00c02364 ["INT_ADD", "register:40f0:8", ["const:c02364:8", "const:4:8"]]
- 00c02364 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05ca0 ["INT_ADD", "register:40f0:8", ["const:c05ca0:8", "const:4:8"]]
+ 00c05ca0 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c02364 bytes 935c0194
+ 00c05ca0 bytes 8c5c0194
- 00c02338 ["INT_ADD", "register:40f0:8", ["const:c02338:8", "const:4:8"]]
- 00c02338 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05c74 ["INT_ADD", "register:40f0:8", ["const:c05c74:8", "const:4:8"]]
+ 00c05c74 ["CALL", null, ["callee:00c63070:8"]]
- 00c02338 bytes 06750194
+ 00c05c74 bytes ff740194
- 00c02354 ["INT_ADD", "register:40f0:8", ["const:c02354:8", "const:4:8"]]
- 00c02354 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c05c90 ["INT_ADD", "register:40f0:8", ["const:c05c90:8", "const:4:8"]]
+ 00c05c90 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c02354 bytes 935c0194
+ 00c05c90 bytes 8c5c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c228e4dab6861b7e5c2fdb3ad5cbcf3"></a>

### [`00c02444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02444.md) → [`00c05d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05d80.md) FUN_00c05d80

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0243c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0243c.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05d78.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05dd4",
      "incomplete_value": true,
      "site": "00c05dd8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02498",
      "incomplete_value": true,
      "site": "00c0249c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05dd4",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05dd4",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05dd4",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05dd4",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02444.md#insn-00c0249c) · [`00c02470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02444.md#insn-00c02470) · [`00c0248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02444.md#insn-00c0248c)
- 新版 [`00c05dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05d80.md#insn-00c05dd8) · [`00c05dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05d80.md#insn-00c05dac) · [`00c05dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05d80.md#insn-00c05dc8)

~~~diff
- 00c0249c ["INT_ADD", "register:40f0:8", ["const:c0249c:8", "const:4:8"]]
- 00c0249c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05dd8 ["INT_ADD", "register:40f0:8", ["const:c05dd8:8", "const:4:8"]]
+ 00c05dd8 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0249c bytes 455c0194
+ 00c05dd8 bytes 3e5c0194
- 00c02470 ["INT_ADD", "register:40f0:8", ["const:c02470:8", "const:4:8"]]
- 00c02470 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05dac ["INT_ADD", "register:40f0:8", ["const:c05dac:8", "const:4:8"]]
+ 00c05dac ["CALL", null, ["callee:00c63070:8"]]
- 00c02470 bytes b8740194
+ 00c05dac bytes b1740194
- 00c0248c ["INT_ADD", "register:40f0:8", ["const:c0248c:8", "const:4:8"]]
- 00c0248c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c05dc8 ["INT_ADD", "register:40f0:8", ["const:c05dc8:8", "const:4:8"]]
+ 00c05dc8 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c0248c bytes 455c0194
+ 00c05dc8 bytes 3e5c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f828b8c9fe70fc86d7adc022e74443e2"></a>

### [`00c0257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0257c.md) → [`00c05eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05eb8.md) FUN_00c05eb8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c02574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02574.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05eb0.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c05f0c",
      "incomplete_value": true,
      "site": "00c05f10",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c025d0",
      "incomplete_value": true,
      "site": "00c025d4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c05f0c",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c05f0c",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c05f0c",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c05f0c",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c025d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0257c.md#insn-00c025d4) · [`00c025a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0257c.md#insn-00c025a8) · [`00c025c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0257c.md#insn-00c025c4)
- 新版 [`00c05f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05eb8.md#insn-00c05f10) · [`00c05ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05eb8.md#insn-00c05ee4) · [`00c05f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05eb8.md#insn-00c05f00)

~~~diff
- 00c025d4 ["INT_ADD", "register:40f0:8", ["const:c025d4:8", "const:4:8"]]
- 00c025d4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c05f10 ["INT_ADD", "register:40f0:8", ["const:c05f10:8", "const:4:8"]]
+ 00c05f10 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c025d4 bytes f75b0194
+ 00c05f10 bytes f05b0194
- 00c025a8 ["INT_ADD", "register:40f0:8", ["const:c025a8:8", "const:4:8"]]
- 00c025a8 ["CALL", null, ["callee:00c63070:8"]]
+ 00c05ee4 ["INT_ADD", "register:40f0:8", ["const:c05ee4:8", "const:4:8"]]
+ 00c05ee4 ["CALL", null, ["callee:00c63070:8"]]
- 00c025a8 bytes 6a740194
+ 00c05ee4 bytes 63740194
- 00c025c4 ["INT_ADD", "register:40f0:8", ["const:c025c4:8", "const:4:8"]]
- 00c025c4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c05f00 ["INT_ADD", "register:40f0:8", ["const:c05f00:8", "const:4:8"]]
+ 00c05f00 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c025c4 bytes f75b0194
+ 00c05f00 bytes f05b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b75d6d62f228b8d2ce2c44a33cfa2b96"></a>

### [`00c026b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c026b4.md) → [`00c05ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05ff0.md) FUN_00c05ff0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c026ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c026ac.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c05fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05fe8.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c06044",
      "incomplete_value": true,
      "site": "00c06048",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02708",
      "incomplete_value": true,
      "site": "00c0270c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c06044",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c06044",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c06044",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c06044",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c026b4.md#insn-00c0270c) · [`00c026e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c026b4.md#insn-00c026e0) · [`00c026fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c026b4.md#insn-00c026fc)
- 新版 [`00c06048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05ff0.md#insn-00c06048) · [`00c0601c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05ff0.md#insn-00c0601c) · [`00c06038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c05/00c05ff0.md#insn-00c06038)

~~~diff
- 00c0270c ["INT_ADD", "register:40f0:8", ["const:c0270c:8", "const:4:8"]]
- 00c0270c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c06048 ["INT_ADD", "register:40f0:8", ["const:c06048:8", "const:4:8"]]
+ 00c06048 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0270c bytes a95b0194
+ 00c06048 bytes a25b0194
- 00c026e0 ["INT_ADD", "register:40f0:8", ["const:c026e0:8", "const:4:8"]]
- 00c026e0 ["CALL", null, ["callee:00c63070:8"]]
+ 00c0601c ["INT_ADD", "register:40f0:8", ["const:c0601c:8", "const:4:8"]]
+ 00c0601c ["CALL", null, ["callee:00c63070:8"]]
- 00c026e0 bytes 1c740194
+ 00c0601c bytes 15740194
- 00c026fc ["INT_ADD", "register:40f0:8", ["const:c026fc:8", "const:4:8"]]
- 00c026fc ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c06038 ["INT_ADD", "register:40f0:8", ["const:c06038:8", "const:4:8"]]
+ 00c06038 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c026fc bytes a95b0194
+ 00c06038 bytes a25b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d6ef56d193951f54a2dbe395cccda5d"></a>

### [`00c027ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c027ec.md) → [`00c06128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06128.md) FUN_00c06128

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c027e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c027e4.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c06120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06120.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0617c",
      "incomplete_value": true,
      "site": "00c06180",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02840",
      "incomplete_value": true,
      "site": "00c02844",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c0617c",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c0617c",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0617c",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c0617c",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c02844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c027ec.md#insn-00c02844) · [`00c02818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c027ec.md#insn-00c02818) · [`00c02834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c027ec.md#insn-00c02834)
- 新版 [`00c06180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06128.md#insn-00c06180) · [`00c06154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06128.md#insn-00c06154) · [`00c06170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06128.md#insn-00c06170)

~~~diff
- 00c02844 ["INT_ADD", "register:40f0:8", ["const:c02844:8", "const:4:8"]]
- 00c02844 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c06180 ["INT_ADD", "register:40f0:8", ["const:c06180:8", "const:4:8"]]
+ 00c06180 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c02844 bytes 5b5b0194
+ 00c06180 bytes 545b0194
- 00c02818 ["INT_ADD", "register:40f0:8", ["const:c02818:8", "const:4:8"]]
- 00c02818 ["CALL", null, ["callee:00c63070:8"]]
+ 00c06154 ["INT_ADD", "register:40f0:8", ["const:c06154:8", "const:4:8"]]
+ 00c06154 ["CALL", null, ["callee:00c63070:8"]]
- 00c02818 bytes ce730194
+ 00c06154 bytes c7730194
- 00c02834 ["INT_ADD", "register:40f0:8", ["const:c02834:8", "const:4:8"]]
- 00c02834 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c06170 ["INT_ADD", "register:40f0:8", ["const:c06170:8", "const:4:8"]]
+ 00c06170 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c02834 bytes 5b5b0194
+ 00c06170 bytes 545b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38e2c8dc3fc409fb27ad990feaefa9af"></a>

### [`00c02924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02924.md) → [`00c06260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06260.md) FUN_00c06260

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0291c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c0291c.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c06258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06258.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c062b4",
      "incomplete_value": true,
      "site": "00c062b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02978",
      "incomplete_value": true,
      "site": "00c0297c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c062b4",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c062b4",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c062b4",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c062b4",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0297c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02924.md#insn-00c0297c) · [`00c02950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02924.md#insn-00c02950) · [`00c0296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02924.md#insn-00c0296c)
- 新版 [`00c062b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06260.md#insn-00c062b8) · [`00c0628c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06260.md#insn-00c0628c) · [`00c062a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06260.md#insn-00c062a8)

~~~diff
- 00c0297c ["INT_ADD", "register:40f0:8", ["const:c0297c:8", "const:4:8"]]
- 00c0297c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c062b8 ["INT_ADD", "register:40f0:8", ["const:c062b8:8", "const:4:8"]]
+ 00c062b8 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0297c bytes 0d5b0194
+ 00c062b8 bytes 065b0194
- 00c02950 ["INT_ADD", "register:40f0:8", ["const:c02950:8", "const:4:8"]]
- 00c02950 ["CALL", null, ["callee:00c63070:8"]]
+ 00c0628c ["INT_ADD", "register:40f0:8", ["const:c0628c:8", "const:4:8"]]
+ 00c0628c ["CALL", null, ["callee:00c63070:8"]]
- 00c02950 bytes 80730194
+ 00c0628c bytes 79730194
- 00c0296c ["INT_ADD", "register:40f0:8", ["const:c0296c:8", "const:4:8"]]
- 00c0296c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c062a8 ["INT_ADD", "register:40f0:8", ["const:c062a8:8", "const:4:8"]]
+ 00c062a8 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c0296c bytes 0d5b0194
+ 00c062a8 bytes 065b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f52e28b4a4c6e0195c2c44ac3cd55783"></a>

### [`00c02a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02a5c.md) → [`00c06398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06398.md) FUN_00c06398

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c02a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02a54.md) · 呼出先 5件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)
- 新版 呼出元 1件 [`00c06390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06390.md) · 呼出先 5件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63070.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.92% / 新版 97.92%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c063ec",
      "incomplete_value": true,
      "site": "00c063f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b98:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02ab0",
      "incomplete_value": true,
      "site": "00c02ab4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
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
      "00c063ec",
      "READ",
      [
        "storage",
        "00c9ce78",
        null,
        "pointer"
      ]
    ],
    [
      "00c063ec",
      "PARAM",
      [
        "storage",
        "01128ec8",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c063ec",
      "READ",
      [
        "storage",
        "00ca0b98",
        null,
        "pointer"
      ]
    ],
    [
      "00c063ec",
      "PARAM",
      [
        "storage",
        "01157d38",
        "_ZNSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c02ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02a5c.md#insn-00c02ab4) · [`00c02a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02a5c.md#insn-00c02a88) · [`00c02aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02a5c.md#insn-00c02aa4)
- 新版 [`00c063f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06398.md#insn-00c063f0) · [`00c063c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06398.md#insn-00c063c4) · [`00c063e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06398.md#insn-00c063e0)

~~~diff
- 00c02ab4 ["INT_ADD", "register:40f0:8", ["const:c02ab4:8", "const:4:8"]]
- 00c02ab4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c063f0 ["INT_ADD", "register:40f0:8", ["const:c063f0:8", "const:4:8"]]
+ 00c063f0 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c02ab4 bytes bf5a0194
+ 00c063f0 bytes b85a0194
- 00c02a88 ["INT_ADD", "register:40f0:8", ["const:c02a88:8", "const:4:8"]]
- 00c02a88 ["CALL", null, ["callee:00c63070:8"]]
+ 00c063c4 ["INT_ADD", "register:40f0:8", ["const:c063c4:8", "const:4:8"]]
+ 00c063c4 ["CALL", null, ["callee:00c63070:8"]]
- 00c02a88 bytes 32730194
+ 00c063c4 bytes 2b730194
- 00c02aa4 ["INT_ADD", "register:40f0:8", ["const:c02aa4:8", "const:4:8"]]
- 00c02aa4 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c063e0 ["INT_ADD", "register:40f0:8", ["const:c063e0:8", "const:4:8"]]
+ 00c063e0 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c02aa4 bytes bf5a0194
+ 00c063e0 bytes b85a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1609c531e76b8d049f5172949e31e01"></a>

### [`00c02ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ce0.md) → [`00c0661c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c0661c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getEPwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f770.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c63090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63090.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0665c",
      "incomplete_value": true,
      "site": "00c06660",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02d20",
      "incomplete_value": true,
      "site": "00c02d24",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
              ]
            ]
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
      "00c0665c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c0665c",
      "PARAM",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0665c",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c0665c",
      "PARAM",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c02d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ce0.md#insn-00c02d24) · [`00c02d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ce0.md#insn-00c02d14) · [`00c02d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ce0.md#insn-00c02d18)
- 新版 [`00c06660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c0661c.md#insn-00c06660) · [`00c06650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c0661c.md#insn-00c06650) · [`00c06654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c0661c.md#insn-00c06654)

~~~diff
- 00c02d24 ["INT_ADD", "register:40f0:8", ["const:c02d24:8", "const:4:8"]]
- 00c02d24 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c06660 ["INT_ADD", "register:40f0:8", ["const:c06660:8", "const:4:8"]]
+ 00c06660 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c02d24 bytes 235a0194
+ 00c06660 bytes 1c5a0194
- 00c02d14 ["INT_ADD", "register:40f0:8", ["const:c02d14:8", "const:4:8"]]
- 00c02d14 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c06650 ["INT_ADD", "register:40f0:8", ["const:c06650:8", "const:4:8"]]
+ 00c06650 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c02d14 bytes 235a0194
+ 00c06650 bytes 1c5a0194
- 00c02d18 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c06654 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c02d18 bytes c10400d0
+ 00c06654 bytes c10400d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaaf09eb03910b71f9c6ff96fc68eebc"></a>

### [`00c02f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02f54.md) → [`00c06890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06890.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getERNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f780.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c630a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.88% / 新版 96.88%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c068c8",
      "incomplete_value": true,
      "site": "00c068cc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c02f8c",
      "incomplete_value": true,
      "site": "00c02f90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
              ]
            ]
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
      "00c068c8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c068c8",
      "PARAM",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c068c8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c068c8",
      "PARAM",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c02f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02f54.md#insn-00c02f90) · [`00c02f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02f54.md#insn-00c02f80) · [`00c02f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02f54.md#insn-00c02f84)
- 新版 [`00c068cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06890.md#insn-00c068cc) · [`00c068bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06890.md#insn-00c068bc) · [`00c068c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06890.md#insn-00c068c0)

~~~diff
- 00c02f90 ["INT_ADD", "register:40f0:8", ["const:c02f90:8", "const:4:8"]]
- 00c02f90 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c068cc ["INT_ADD", "register:40f0:8", ["const:c068cc:8", "const:4:8"]]
+ 00c068cc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c02f90 bytes 88590194
+ 00c068cc bytes 81590194
- 00c02f80 ["INT_ADD", "register:40f0:8", ["const:c02f80:8", "const:4:8"]]
- 00c02f80 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c068bc ["INT_ADD", "register:40f0:8", ["const:c068bc:8", "const:4:8"]]
+ 00c068bc ["CALL", null, ["callee:00c5cec0:8"]]
- 00c02f80 bytes 88590194
+ 00c068bc bytes 81590194
- 00c02f84 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c068c0 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c02f84 bytes c10400d0
+ 00c068c0 bytes c10400d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5f395660896a85d80e01a374099a630"></a>

### [`00c0314c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0314c.md) → [`00c06a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06a88.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE7getlineEPwl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f790.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c630b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630b0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c06ac8",
      "incomplete_value": true,
      "site": "00c06acc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0318c",
      "incomplete_value": true,
      "site": "00c03190",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
              ]
            ]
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
      "00c06ac8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c06ac8",
      "PARAM",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c06ac8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c06ac8",
      "PARAM",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c03190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0314c.md#insn-00c03190) · [`00c03180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0314c.md#insn-00c03180) · [`00c03184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0314c.md#insn-00c03184)
- 新版 [`00c06acc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06a88.md#insn-00c06acc) · [`00c06abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06a88.md#insn-00c06abc) · [`00c06ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c06/00c06a88.md#insn-00c06ac0)

~~~diff
- 00c03190 ["INT_ADD", "register:40f0:8", ["const:c03190:8", "const:4:8"]]
- 00c03190 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c06acc ["INT_ADD", "register:40f0:8", ["const:c06acc:8", "const:4:8"]]
+ 00c06acc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c03190 bytes 08590194
+ 00c06acc bytes 01590194
- 00c03180 ["INT_ADD", "register:40f0:8", ["const:c03180:8", "const:4:8"]]
- 00c03180 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c06abc ["INT_ADD", "register:40f0:8", ["const:c06abc:8", "const:4:8"]]
+ 00c06abc ["CALL", null, ["callee:00c5cec0:8"]]
- 00c03180 bytes 08590194
+ 00c06abc bytes 01590194
- 00c03184 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c06ac0 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c03184 bytes c10400b0
+ 00c06ac0 bytes c10400d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e8d278518a0d36a36c5dc1685c83c2bb"></a>

### [`00c04004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04004.md) → [`00c07940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07940.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEEC1EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 77.27% / 新版 77.27%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0796c",
      "incomplete_value": true,
      "site": "00c0796c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c04030",
      "incomplete_value": true,
      "site": "00c04030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c07968",
      "incomplete_value": true,
      "site": "00c07970",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0402c",
      "incomplete_value": true,
      "site": "00c04034",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c0795c",
      "READ",
      [
        "storage",
        "00c9ce80",
        null,
        "pointer"
      ]
    ],
    [
      "00c0796c",
      "DATA",
      [
        "storage",
        "00c943b8",
        null,
        "pointer"
      ]
    ],
    [
      "00c07970",
      "DATA",
      [
        "storage",
        "00c94390",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0795c",
      "READ",
      [
        "storage",
        "00ca0ba0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0796c",
      "DATA",
      [
        "storage",
        "00c980d8",
        null,
        "pointer"
      ]
    ],
    [
      "00c07970",
      "DATA",
      [
        "storage",
        "00c980b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04004.md#insn-00c04014) · [`00c04020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04004.md#insn-00c04020) · [`00c0403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04004.md#insn-00c0403c)
- 新版 [`00c07950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07940.md#insn-00c07950) · [`00c0795c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07940.md#insn-00c0795c) · [`00c07978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07940.md#insn-00c07978)

~~~diff
- 00c04014 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c07950 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c04014 bytes c8040090
+ 00c07950 bytes c80400b0
- 00c04020 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:e80:8"]]
- 00c04020 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0795c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ba0:8"]]
+ 00c0795c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c04020 bytes 084147f9
+ 00c0795c bytes 08d145f9
- 00c0403c ["INT_ADD", "register:40f0:8", ["const:c0403c:8", "const:4:8"]]
- 00c0403c ["CALL", null, ["callee:00c5ce30:8"]]
+ 00c07978 ["INT_ADD", "register:40f0:8", ["const:c07978:8", "const:4:8"]]
+ 00c07978 ["CALL", null, ["callee:00c5ce30:8"]]
- 00c0403c bytes 35550194
+ 00c07978 bytes 2e550194
~~~


<a id="compare-84496302ceef3bd717acfa29d36023d2"></a>

### [`00c042f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042f0.md) → [`00c07c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07c2c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c07c80",
      "incomplete_value": true,
      "site": "00c07c84",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04344",
      "incomplete_value": true,
      "site": "00c04348",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c07cc8",
      "incomplete_value": true,
      "site": "00c07ccc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0438c",
      "incomplete_value": true,
      "site": "00c04390",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c07c80",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c07c80",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c07cc8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c07c80",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c07c80",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c07cc8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042f0.md#insn-00c04348) · [`00c04390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042f0.md#insn-00c04390) · [`00c0431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042f0.md#insn-00c0431c)
- 新版 [`00c07c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07c2c.md#insn-00c07c84) · [`00c07ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07c2c.md#insn-00c07ccc) · [`00c07c58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07c2c.md#insn-00c07c58)

~~~diff
- 00c04348 ["INT_ADD", "register:40f0:8", ["const:c04348:8", "const:4:8"]]
- 00c04348 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c07c84 ["INT_ADD", "register:40f0:8", ["const:c07c84:8", "const:4:8"]]
+ 00c07c84 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04348 bytes 9a540194
+ 00c07c84 bytes 93540194
- 00c04390 ["INT_ADD", "register:40f0:8", ["const:c04390:8", "const:4:8"]]
- 00c04390 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c07ccc ["INT_ADD", "register:40f0:8", ["const:c07ccc:8", "const:4:8"]]
+ 00c07ccc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04390 bytes 88540194
+ 00c07ccc bytes 81540194
- 00c0431c ["INT_ADD", "register:40f0:8", ["const:c0431c:8", "const:4:8"]]
- 00c0431c ["CALL", null, ["callee:00c63050:8"]]
+ 00c07c58 ["INT_ADD", "register:40f0:8", ["const:c07c58:8", "const:4:8"]]
+ 00c07c58 ["CALL", null, ["callee:00c63050:8"]]
- 00c0431c bytes 056d0194
+ 00c07c58 bytes fe6c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91d5b879a5554d2c337b33c6bec38962"></a>

### [`00c04480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04480.md) → [`00c07dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07dbc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEs

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c07e18",
      "incomplete_value": true,
      "site": "00c07e1c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c044dc",
      "incomplete_value": true,
      "site": "00c044e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c07e60",
      "incomplete_value": true,
      "site": "00c07e64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04524",
      "incomplete_value": true,
      "site": "00c04528",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c07e18",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c07e18",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c07e60",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c07e18",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c07e18",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c07e60",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c044e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04480.md#insn-00c044e0) · [`00c04528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04480.md#insn-00c04528) · [`00c044b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04480.md#insn-00c044b0)
- 新版 [`00c07e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07dbc.md#insn-00c07e1c) · [`00c07e64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07dbc.md#insn-00c07e64) · [`00c07dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07dbc.md#insn-00c07dec)

~~~diff
- 00c044e0 ["INT_ADD", "register:40f0:8", ["const:c044e0:8", "const:4:8"]]
- 00c044e0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c07e1c ["INT_ADD", "register:40f0:8", ["const:c07e1c:8", "const:4:8"]]
+ 00c07e1c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c044e0 bytes 34540194
+ 00c07e1c bytes 2d540194
- 00c04528 ["INT_ADD", "register:40f0:8", ["const:c04528:8", "const:4:8"]]
- 00c04528 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c07e64 ["INT_ADD", "register:40f0:8", ["const:c07e64:8", "const:4:8"]]
+ 00c07e64 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04528 bytes 22540194
+ 00c07e64 bytes 1b540194
- 00c044b0 ["INT_ADD", "register:40f0:8", ["const:c044b0:8", "const:4:8"]]
- 00c044b0 ["CALL", null, ["callee:00c63050:8"]]
+ 00c07dec ["INT_ADD", "register:40f0:8", ["const:c07dec:8", "const:4:8"]]
+ 00c07dec ["CALL", null, ["callee:00c63050:8"]]
- 00c044b0 bytes a06c0194
+ 00c07dec bytes 996c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ef208289e35c58c4a00d9c4d9d157f2"></a>

### [`00c04638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04638.md) → [`00c07f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07f74.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEt

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c07fc8",
      "incomplete_value": true,
      "site": "00c07fcc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0468c",
      "incomplete_value": true,
      "site": "00c04690",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08010",
      "incomplete_value": true,
      "site": "00c08014",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c046d4",
      "incomplete_value": true,
      "site": "00c046d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c07fc8",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c07fc8",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08010",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c07fc8",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c07fc8",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08010",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04638.md#insn-00c04690) · [`00c046d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04638.md#insn-00c046d8) · [`00c04664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04638.md#insn-00c04664)
- 新版 [`00c07fcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07f74.md#insn-00c07fcc) · [`00c08014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07f74.md#insn-00c08014) · [`00c07fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c07/00c07f74.md#insn-00c07fa0)

~~~diff
- 00c04690 ["INT_ADD", "register:40f0:8", ["const:c04690:8", "const:4:8"]]
- 00c04690 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c07fcc ["INT_ADD", "register:40f0:8", ["const:c07fcc:8", "const:4:8"]]
+ 00c07fcc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04690 bytes c8530194
+ 00c07fcc bytes c1530194
- 00c046d8 ["INT_ADD", "register:40f0:8", ["const:c046d8:8", "const:4:8"]]
- 00c046d8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08014 ["INT_ADD", "register:40f0:8", ["const:c08014:8", "const:4:8"]]
+ 00c08014 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c046d8 bytes b6530194
+ 00c08014 bytes af530194
- 00c04664 ["INT_ADD", "register:40f0:8", ["const:c04664:8", "const:4:8"]]
- 00c04664 ["CALL", null, ["callee:00c63050:8"]]
+ 00c07fa0 ["INT_ADD", "register:40f0:8", ["const:c07fa0:8", "const:4:8"]]
+ 00c07fa0 ["CALL", null, ["callee:00c63050:8"]]
- 00c04664 bytes 336c0194
+ 00c07fa0 bytes 2c6c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-034ded521fe149f038fd16275ebfa3a3"></a>

### [`00c047c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c047c8.md) → [`00c08104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08104.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEi

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.65% / 新版 97.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08160",
      "incomplete_value": true,
      "site": "00c08164",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04824",
      "incomplete_value": true,
      "site": "00c04828",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c081a8",
      "incomplete_value": true,
      "site": "00c081ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0486c",
      "incomplete_value": true,
      "site": "00c04870",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08160",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08160",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c081a8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08160",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08160",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c081a8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c047c8.md#insn-00c04828) · [`00c04870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c047c8.md#insn-00c04870) · [`00c047f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c047c8.md#insn-00c047f8)
- 新版 [`00c08164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08104.md#insn-00c08164) · [`00c081ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08104.md#insn-00c081ac) · [`00c08134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08104.md#insn-00c08134)

~~~diff
- 00c04828 ["INT_ADD", "register:40f0:8", ["const:c04828:8", "const:4:8"]]
- 00c04828 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08164 ["INT_ADD", "register:40f0:8", ["const:c08164:8", "const:4:8"]]
+ 00c08164 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04828 bytes 62530194
+ 00c08164 bytes 5b530194
- 00c04870 ["INT_ADD", "register:40f0:8", ["const:c04870:8", "const:4:8"]]
- 00c04870 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c081ac ["INT_ADD", "register:40f0:8", ["const:c081ac:8", "const:4:8"]]
+ 00c081ac ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04870 bytes 50530194
+ 00c081ac bytes 49530194
- 00c047f8 ["INT_ADD", "register:40f0:8", ["const:c047f8:8", "const:4:8"]]
- 00c047f8 ["CALL", null, ["callee:00c63050:8"]]
+ 00c08134 ["INT_ADD", "register:40f0:8", ["const:c08134:8", "const:4:8"]]
+ 00c08134 ["CALL", null, ["callee:00c63050:8"]]
- 00c047f8 bytes ce6b0194
+ 00c08134 bytes c76b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6449012c5984cb720ca852665056509a"></a>

### [`00c04980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04980.md) → [`00c082bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c082bc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08310",
      "incomplete_value": true,
      "site": "00c08314",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c049d4",
      "incomplete_value": true,
      "site": "00c049d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08358",
      "incomplete_value": true,
      "site": "00c0835c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04a1c",
      "incomplete_value": true,
      "site": "00c04a20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08310",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08310",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08358",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08310",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08310",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08358",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c049d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04980.md#insn-00c049d8) · [`00c04a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04980.md#insn-00c04a20) · [`00c049ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04980.md#insn-00c049ac)
- 新版 [`00c08314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c082bc.md#insn-00c08314) · [`00c0835c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c082bc.md#insn-00c0835c) · [`00c082e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c082bc.md#insn-00c082e8)

~~~diff
- 00c049d8 ["INT_ADD", "register:40f0:8", ["const:c049d8:8", "const:4:8"]]
- 00c049d8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08314 ["INT_ADD", "register:40f0:8", ["const:c08314:8", "const:4:8"]]
+ 00c08314 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c049d8 bytes f6520194
+ 00c08314 bytes ef520194
- 00c04a20 ["INT_ADD", "register:40f0:8", ["const:c04a20:8", "const:4:8"]]
- 00c04a20 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0835c ["INT_ADD", "register:40f0:8", ["const:c0835c:8", "const:4:8"]]
+ 00c0835c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04a20 bytes e4520194
+ 00c0835c bytes dd520194
- 00c049ac ["INT_ADD", "register:40f0:8", ["const:c049ac:8", "const:4:8"]]
- 00c049ac ["CALL", null, ["callee:00c63050:8"]]
+ 00c082e8 ["INT_ADD", "register:40f0:8", ["const:c082e8:8", "const:4:8"]]
+ 00c082e8 ["CALL", null, ["callee:00c63050:8"]]
- 00c049ac bytes 616b0194
+ 00c082e8 bytes 5a6b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3774da8a693a8034c31708a72bf6f610"></a>

### [`00c04b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04b10.md) → [`00c0844c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0844c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEl

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c084a0",
      "incomplete_value": true,
      "site": "00c084a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04b64",
      "incomplete_value": true,
      "site": "00c04b68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c084e8",
      "incomplete_value": true,
      "site": "00c084ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04bac",
      "incomplete_value": true,
      "site": "00c04bb0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c084a0",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c084a0",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c084e8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c084a0",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c084a0",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c084e8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04b10.md#insn-00c04b68) · [`00c04bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04b10.md#insn-00c04bb0) · [`00c04b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04b10.md#insn-00c04b3c)
- 新版 [`00c084a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0844c.md#insn-00c084a4) · [`00c084ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0844c.md#insn-00c084ec) · [`00c08478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0844c.md#insn-00c08478)

~~~diff
- 00c04b68 ["INT_ADD", "register:40f0:8", ["const:c04b68:8", "const:4:8"]]
- 00c04b68 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c084a4 ["INT_ADD", "register:40f0:8", ["const:c084a4:8", "const:4:8"]]
+ 00c084a4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04b68 bytes 92520194
+ 00c084a4 bytes 8b520194
- 00c04bb0 ["INT_ADD", "register:40f0:8", ["const:c04bb0:8", "const:4:8"]]
- 00c04bb0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c084ec ["INT_ADD", "register:40f0:8", ["const:c084ec:8", "const:4:8"]]
+ 00c084ec ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04bb0 bytes 80520194
+ 00c084ec bytes 79520194
- 00c04b3c ["INT_ADD", "register:40f0:8", ["const:c04b3c:8", "const:4:8"]]
- 00c04b3c ["CALL", null, ["callee:00c63050:8"]]
+ 00c08478 ["INT_ADD", "register:40f0:8", ["const:c08478:8", "const:4:8"]]
+ 00c08478 ["CALL", null, ["callee:00c63050:8"]]
- 00c04b3c bytes fd6a0194
+ 00c08478 bytes f66a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a71d53829e6b19c6a24240783ad6909"></a>

### [`00c04ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04ca0.md) → [`00c085dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c085dc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08630",
      "incomplete_value": true,
      "site": "00c08634",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04cf4",
      "incomplete_value": true,
      "site": "00c04cf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08678",
      "incomplete_value": true,
      "site": "00c0867c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04d3c",
      "incomplete_value": true,
      "site": "00c04d40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08630",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08630",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08678",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08630",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08630",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08678",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04ca0.md#insn-00c04cf8) · [`00c04d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04ca0.md#insn-00c04d40) · [`00c04ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04ca0.md#insn-00c04ccc)
- 新版 [`00c08634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c085dc.md#insn-00c08634) · [`00c0867c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c085dc.md#insn-00c0867c) · [`00c08608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c085dc.md#insn-00c08608)

~~~diff
- 00c04cf8 ["INT_ADD", "register:40f0:8", ["const:c04cf8:8", "const:4:8"]]
- 00c04cf8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08634 ["INT_ADD", "register:40f0:8", ["const:c08634:8", "const:4:8"]]
+ 00c08634 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04cf8 bytes 2e520194
+ 00c08634 bytes 27520194
- 00c04d40 ["INT_ADD", "register:40f0:8", ["const:c04d40:8", "const:4:8"]]
- 00c04d40 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0867c ["INT_ADD", "register:40f0:8", ["const:c0867c:8", "const:4:8"]]
+ 00c0867c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04d40 bytes 1c520194
+ 00c0867c bytes 15520194
- 00c04ccc ["INT_ADD", "register:40f0:8", ["const:c04ccc:8", "const:4:8"]]
- 00c04ccc ["CALL", null, ["callee:00c63050:8"]]
+ 00c08608 ["INT_ADD", "register:40f0:8", ["const:c08608:8", "const:4:8"]]
+ 00c08608 ["CALL", null, ["callee:00c63050:8"]]
- 00c04ccc bytes 996a0194
+ 00c08608 bytes 926a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8443472446c1cb5816c67cc19054213"></a>

### [`00c04e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04e30.md) → [`00c0876c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0876c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEx

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c087c0",
      "incomplete_value": true,
      "site": "00c087c4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04e84",
      "incomplete_value": true,
      "site": "00c04e88",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08808",
      "incomplete_value": true,
      "site": "00c0880c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c04ecc",
      "incomplete_value": true,
      "site": "00c04ed0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c087c0",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c087c0",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08808",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c087c0",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c087c0",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08808",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c04e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04e30.md#insn-00c04e88) · [`00c04ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04e30.md#insn-00c04ed0) · [`00c04e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04e30.md#insn-00c04e5c)
- 新版 [`00c087c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0876c.md#insn-00c087c4) · [`00c0880c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0876c.md#insn-00c0880c) · [`00c08798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c0876c.md#insn-00c08798)

~~~diff
- 00c04e88 ["INT_ADD", "register:40f0:8", ["const:c04e88:8", "const:4:8"]]
- 00c04e88 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c087c4 ["INT_ADD", "register:40f0:8", ["const:c087c4:8", "const:4:8"]]
+ 00c087c4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04e88 bytes ca510194
+ 00c087c4 bytes c3510194
- 00c04ed0 ["INT_ADD", "register:40f0:8", ["const:c04ed0:8", "const:4:8"]]
- 00c04ed0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0880c ["INT_ADD", "register:40f0:8", ["const:c0880c:8", "const:4:8"]]
+ 00c0880c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c04ed0 bytes b8510194
+ 00c0880c bytes b1510194
- 00c04e5c ["INT_ADD", "register:40f0:8", ["const:c04e5c:8", "const:4:8"]]
- 00c04e5c ["CALL", null, ["callee:00c63050:8"]]
+ 00c08798 ["INT_ADD", "register:40f0:8", ["const:c08798:8", "const:4:8"]]
+ 00c08798 ["CALL", null, ["callee:00c63050:8"]]
- 00c04e5c bytes 356a0194
+ 00c08798 bytes 2e6a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f2dc67adae3c09ee8669a4b40fcd6c0"></a>

### [`00c04fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04fc0.md) → [`00c088fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c088fc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEy

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08950",
      "incomplete_value": true,
      "site": "00c08954",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c05014",
      "incomplete_value": true,
      "site": "00c05018",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08998",
      "incomplete_value": true,
      "site": "00c0899c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0505c",
      "incomplete_value": true,
      "site": "00c05060",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08950",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08950",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08998",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08950",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08950",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08998",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c05018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04fc0.md#insn-00c05018) · [`00c05060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04fc0.md#insn-00c05060) · [`00c04fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04fc0.md#insn-00c04fec)
- 新版 [`00c08954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c088fc.md#insn-00c08954) · [`00c0899c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c088fc.md#insn-00c0899c) · [`00c08928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c088fc.md#insn-00c08928)

~~~diff
- 00c05018 ["INT_ADD", "register:40f0:8", ["const:c05018:8", "const:4:8"]]
- 00c05018 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08954 ["INT_ADD", "register:40f0:8", ["const:c08954:8", "const:4:8"]]
+ 00c08954 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c05018 bytes 66510194
+ 00c08954 bytes 5f510194
- 00c05060 ["INT_ADD", "register:40f0:8", ["const:c05060:8", "const:4:8"]]
- 00c05060 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0899c ["INT_ADD", "register:40f0:8", ["const:c0899c:8", "const:4:8"]]
+ 00c0899c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c05060 bytes 54510194
+ 00c0899c bytes 4d510194
- 00c04fec ["INT_ADD", "register:40f0:8", ["const:c04fec:8", "const:4:8"]]
- 00c04fec ["CALL", null, ["callee:00c63050:8"]]
+ 00c08928 ["INT_ADD", "register:40f0:8", ["const:c08928:8", "const:4:8"]]
+ 00c08928 ["CALL", null, ["callee:00c63050:8"]]
- 00c04fec bytes d1690194
+ 00c08928 bytes ca690194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f61e8f4b1ba307cd9a7b6beebad0845"></a>

### [`00c05150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05150.md) → [`00c08a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08a8c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEf

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08ae4",
      "incomplete_value": true,
      "site": "00c08ae8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c051a8",
      "incomplete_value": true,
      "site": "00c051ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08b2c",
      "incomplete_value": true,
      "site": "00c08b30",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c051f0",
      "incomplete_value": true,
      "site": "00c051f4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08ae4",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08ae4",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08b2c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08ae4",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08ae4",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08b2c",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c051ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05150.md#insn-00c051ac) · [`00c051f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05150.md#insn-00c051f4) · [`00c05180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05150.md#insn-00c05180)
- 新版 [`00c08ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08a8c.md#insn-00c08ae8) · [`00c08b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08a8c.md#insn-00c08b30) · [`00c08abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08a8c.md#insn-00c08abc)

~~~diff
- 00c051ac ["INT_ADD", "register:40f0:8", ["const:c051ac:8", "const:4:8"]]
- 00c051ac ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08ae8 ["INT_ADD", "register:40f0:8", ["const:c08ae8:8", "const:4:8"]]
+ 00c08ae8 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c051ac bytes 01510194
+ 00c08ae8 bytes fa500194
- 00c051f4 ["INT_ADD", "register:40f0:8", ["const:c051f4:8", "const:4:8"]]
- 00c051f4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08b30 ["INT_ADD", "register:40f0:8", ["const:c08b30:8", "const:4:8"]]
+ 00c08b30 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c051f4 bytes ef500194
+ 00c08b30 bytes e8500194
- 00c05180 ["INT_ADD", "register:40f0:8", ["const:c05180:8", "const:4:8"]]
- 00c05180 ["CALL", null, ["callee:00c63050:8"]]
+ 00c08abc ["INT_ADD", "register:40f0:8", ["const:c08abc:8", "const:4:8"]]
+ 00c08abc ["CALL", null, ["callee:00c63050:8"]]
- 00c05180 bytes 6c690194
+ 00c08abc bytes 65690194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef8335ab127dd86d51f4f9039e8325d2"></a>

### [`00c052e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c052e8.md) → [`00c08c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08c24.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEd

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.40% / 新版 97.40%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08c7c",
      "incomplete_value": true,
      "site": "00c08c80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c05340",
      "incomplete_value": true,
      "site": "00c05344",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08cc4",
      "incomplete_value": true,
      "site": "00c08cc8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c05388",
      "incomplete_value": true,
      "site": "00c0538c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08c7c",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08c7c",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08cc4",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08c7c",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08c7c",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08cc4",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c05344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c052e8.md#insn-00c05344) · [`00c0538c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c052e8.md#insn-00c0538c) · [`00c05318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c052e8.md#insn-00c05318)
- 新版 [`00c08c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08c24.md#insn-00c08c80) · [`00c08cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08c24.md#insn-00c08cc8) · [`00c08c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08c24.md#insn-00c08c54)

~~~diff
- 00c05344 ["INT_ADD", "register:40f0:8", ["const:c05344:8", "const:4:8"]]
- 00c05344 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08c80 ["INT_ADD", "register:40f0:8", ["const:c08c80:8", "const:4:8"]]
+ 00c08c80 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c05344 bytes 9b500194
+ 00c08c80 bytes 94500194
- 00c0538c ["INT_ADD", "register:40f0:8", ["const:c0538c:8", "const:4:8"]]
- 00c0538c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08cc8 ["INT_ADD", "register:40f0:8", ["const:c08cc8:8", "const:4:8"]]
+ 00c08cc8 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0538c bytes 89500194
+ 00c08cc8 bytes 82500194
- 00c05318 ["INT_ADD", "register:40f0:8", ["const:c05318:8", "const:4:8"]]
- 00c05318 ["CALL", null, ["callee:00c63050:8"]]
+ 00c08c54 ["INT_ADD", "register:40f0:8", ["const:c08c54:8", "const:4:8"]]
+ 00c08c54 ["CALL", null, ["callee:00c63050:8"]]
- 00c05318 bytes 06690194
+ 00c08c54 bytes ff680194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f19c258dee4b5a5e553cacc5d22d280"></a>

### [`00c05480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05480.md) → [`00c08dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08dbc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEe

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08e10",
      "incomplete_value": true,
      "site": "00c08e14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c054d4",
      "incomplete_value": true,
      "site": "00c054d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08e58",
      "incomplete_value": true,
      "site": "00c08e5c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0551c",
      "incomplete_value": true,
      "site": "00c05520",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08e10",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08e10",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08e58",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08e10",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08e10",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08e58",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c054d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05480.md#insn-00c054d8) · [`00c05520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05480.md#insn-00c05520) · [`00c054ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05480.md#insn-00c054ac)
- 新版 [`00c08e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08dbc.md#insn-00c08e14) · [`00c08e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08dbc.md#insn-00c08e5c) · [`00c08de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08dbc.md#insn-00c08de8)

~~~diff
- 00c054d8 ["INT_ADD", "register:40f0:8", ["const:c054d8:8", "const:4:8"]]
- 00c054d8 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08e14 ["INT_ADD", "register:40f0:8", ["const:c08e14:8", "const:4:8"]]
+ 00c08e14 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c054d8 bytes 36500194
+ 00c08e14 bytes 2f500194
- 00c05520 ["INT_ADD", "register:40f0:8", ["const:c05520:8", "const:4:8"]]
- 00c05520 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08e5c ["INT_ADD", "register:40f0:8", ["const:c08e5c:8", "const:4:8"]]
+ 00c08e5c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c05520 bytes 24500194
+ 00c08e5c bytes 1d500194
- 00c054ac ["INT_ADD", "register:40f0:8", ["const:c054ac:8", "const:4:8"]]
- 00c054ac ["CALL", null, ["callee:00c63050:8"]]
+ 00c08de8 ["INT_ADD", "register:40f0:8", ["const:c08de8:8", "const:4:8"]]
+ 00c08de8 ["CALL", null, ["callee:00c63050:8"]]
- 00c054ac bytes a1680194
+ 00c08de8 bytes 9a680194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f851decdf5f6b002e9f417e1651afbc"></a>

### [`00c05610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05610.md) → [`00c08f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08f4c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPKv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c63050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63050.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.33% / 新版 97.33%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c08fa0",
      "incomplete_value": true,
      "site": "00c08fa4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ba8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c05664",
      "incomplete_value": true,
      "site": "00c05668",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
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
      "definition_site": "00c08fe8",
      "incomplete_value": true,
      "site": "00c08fec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c056ac",
      "incomplete_value": true,
      "site": "00c056b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "00c08fa0",
      "READ",
      [
        "storage",
        "00c9ce88",
        null,
        "pointer"
      ]
    ],
    [
      "00c08fa0",
      "PARAM",
      [
        "storage",
        "01128ee8",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08fe8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c08fa0",
      "READ",
      [
        "storage",
        "00ca0ba8",
        null,
        "pointer"
      ]
    ],
    [
      "00c08fa0",
      "PARAM",
      [
        "storage",
        "01157d58",
        "_ZNSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE2idE",
        "undefined8"
      ]
    ],
    [
      "00c08fe8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c05668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05610.md#insn-00c05668) · [`00c056b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05610.md#insn-00c056b0) · [`00c0563c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05610.md#insn-00c0563c)
- 新版 [`00c08fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08f4c.md#insn-00c08fa4) · [`00c08fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08f4c.md#insn-00c08fec) · [`00c08f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c08/00c08f4c.md#insn-00c08f78)

~~~diff
- 00c05668 ["INT_ADD", "register:40f0:8", ["const:c05668:8", "const:4:8"]]
- 00c05668 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08fa4 ["INT_ADD", "register:40f0:8", ["const:c08fa4:8", "const:4:8"]]
+ 00c08fa4 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c05668 bytes d24f0194
+ 00c08fa4 bytes cb4f0194
- 00c056b0 ["INT_ADD", "register:40f0:8", ["const:c056b0:8", "const:4:8"]]
- 00c056b0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c08fec ["INT_ADD", "register:40f0:8", ["const:c08fec:8", "const:4:8"]]
+ 00c08fec ["CALL", null, ["callee:00c5ced0:8"]]
- 00c056b0 bytes c04f0194
+ 00c08fec bytes b94f0194
- 00c0563c ["INT_ADD", "register:40f0:8", ["const:c0563c:8", "const:4:8"]]
- 00c0563c ["CALL", null, ["callee:00c63050:8"]]
+ 00c08f78 ["INT_ADD", "register:40f0:8", ["const:c08f78:8", "const:4:8"]]
+ 00c08f78 ["CALL", null, ["callee:00c63050:8"]]
- 00c0563c bytes 3d680194
+ 00c08f78 bytes 36680194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a370a1a0479d8d147aba6a0e2d6907a1"></a>

### [`00c05dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md) → [`00c09728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09728.md) FUN_00c09728

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow` · `cfg_change`

- 旧版 呼出元 1件 [`00c05d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 1件 [`00c0967c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c0967c.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 72.22% / 新版 68.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05e44) · [`00c05e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05e5c) · [`00c05e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05e70)
- 新版 [`00c09780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09728.md#insn-00c09780) · [`00c09798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09728.md#insn-00c09798) · [`00c097ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09728.md#insn-00c097ac)

~~~diff
- 00c05e44 ["BRANCH", null, ["local:b3:8"]]
+ 00c09780 ["BRANCH", null, ["local:b4:8"]]
- 00c05e44 bytes 04000014
+ 00c09780 bytes 04000014
- 00c05e5c ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00c05e5c ["CBRANCH", null, ["local:b5:8", "tmp:0:1"]]
+ 00c09798 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
+ 00c09798 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00c05e5c bytes c90000b4
+ 00c09798 bytes c90000b4
- 00c05e70 ["BRANCH", null, ["local:b6:8"]]
+ 00c097ac ["BRANCH", null, ["local:b7:8"]]
- 00c05e70 bytes 04000014
+ 00c097ac bytes 04000014
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32e5a2eb87600d51ba4323b715142710"></a>

### [`00c05fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md) → [`00c098fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c098fc.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 1件 [`00c630c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630c0.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 81.97% / 新版 81.97%

CFGの説明率　旧版 16.67% / 新版 15.79%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 7件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c06090"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c060c4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c060c4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c06004",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c09958"
      ]
    ]
  ],
  "added": [
    [
      "00c09940",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c09958"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c06000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06000) · [`00c06004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06004) · [`00c06090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06090)

~~~diff
- 00c06000 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c06000 ["COPY", "tmp:1:8", ["register:4050:8"]]
- 00c06000 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00c06000 ["INT_ADD", "tmp:1:8", ["register:40b0:8", "const:1:8"]]
- 00c06000 bytes 4815969a
- 00c06004 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00c06004 ["CBRANCH", null, ["local:b3:8", "tmp:0:1"]]
- 00c06004 bytes c90000b4
- 00c06090 ["COPY", "tmp:0:8", ["register:4098:8"]]
- 00c06090 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00c06090 bytes 6002803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-978a54091b22fff7cdfaa7fdd0096665"></a>

### [`00c061bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md) → [`00c09af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09af8.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE4swapERS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c62f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 82.32% / 新版 82.32%

CFGの説明率　旧版 32.26% / 新版 30.30%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 8件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c062dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c062e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c062e8"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c061f4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c09b60"
      ]
    ]
  ],
  "added": [
    [
      "00c09b30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c09b60"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c061f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c061f0) · [`00c061f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c061f4) · [`00c062dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c062dc)

~~~diff
- 00c061f0 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c061f0 ["COPY", "tmp:1:8", ["register:4058:8"]]
- 00c061f0 ["CBRANCH", null, ["const:2:4", "tmp:0:1"]]
- 00c061f0 ["INT_ADD", "tmp:1:8", ["register:4040:8", "const:1:8"]]
- 00c061f0 bytes 6f15889a
- 00c061f4 ["INT_EQUAL", "tmp:0:1", ["register:4048:8", "const:0:8"]]
- 00c061f4 ["CBRANCH", null, ["local:b4:8", "tmp:0:1"]]
- 00c061f4 bytes 890100b4
- 00c062dc ["COPY", "tmp:0:8", ["register:4020:8"]]
- 00c062dc ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:5000:16"]]
- 00c062dc bytes 8000803d
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fd657cc71bc1bd405319aff0d497826"></a>

### [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) → [`00c09dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strERKNS_12basic_stringIcS2_S4_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 3件 [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) [`00bf34bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md) [`00bf3570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0054a7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a7f8.md) [`00bf6df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6df8.md) [`00bf6eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bf6/00bf6eac.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 63.64% / 新版 70.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c064f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md#insn-00c064f0) · [`00c06508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md#insn-00c06508)
- 新版 [`00c09e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md#insn-00c09e2c) · [`00c09e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09dd0.md#insn-00c09e44)

~~~diff
- 00c064f0 ["INT_ADD", "register:40f0:8", ["const:c064f0:8", "const:4:8"]]
- 00c064f0 ["CALL", null, ["callee:00bf6eac:8"]]
+ 00c09e2c ["INT_ADD", "register:40f0:8", ["const:c09e2c:8", "const:4:8"]]
+ 00c09e2c ["CALL", null, ["callee:00bf6eac:8"]]
- 00c064f0 bytes 20b4ff97
+ 00c09e2c bytes 20b4ff97
- 00c06508 ["INT_ADD", "register:40f0:8", ["const:c06508:8", "const:4:8"]]
- 00c06508 ["CALL", null, ["callee:00bf6df8:8"]]
+ 00c09e44 ["INT_ADD", "register:40f0:8", ["const:c09e44:8", "const:4:8"]]
+ 00c09e44 ["CALL", null, ["callee:00bf6df8:8"]]
- 00c06508 bytes edb3ff97
+ 00c09e44 bytes edb3ff97
~~~


<a id="compare-01d0ad30b4c60063c302ff7264a88cc0"></a>

### [`00c06520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md) → [`00c09e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09e5c.md) _ZNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c62f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62f70.md) [`00c630c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630c0.md)

変更の種類 call_argument_candidate, cfg_edge_inventory, constant, operands_and_dependencies, return_value_candidate

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

アドレスに依存する影響 `call_argument_candidate` 2件, `return_value_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c09eac",
      "incomplete_value": true,
      "site": "00c09ecc",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c09eb4",
      "incomplete_value": true,
      "site": "00c09ecc",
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
            "const:18:8"
          ]
        ]
      ]
    },
    "old": null,
    "ordinal": 1,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c09ed0",
      "incomplete_value": true,
      "site": "00c09ee4",
      "value": [
        "live",
        "register:40a0:8"
      ]
    },
    "old": null,
    "ordinal": 0,
    "slot": 0
  }
]
~~~


#### 変更候補の命令位置

- 旧版 [`00c06590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md#insn-00c06590) · [`00c06564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md#insn-00c06564)
- 新版 [`00c09ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09e5c.md#insn-00c09ecc) · [`00c09ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c09/00c09e5c.md#insn-00c09ea0)

~~~diff
- 00c06590 ["INT_ADD", "register:40f0:8", ["const:c06590:8", "const:4:8"]]
- 00c06590 ["CALL", null, ["callee:00c630c0:8"]]
+ 00c09ecc ["INT_ADD", "register:40f0:8", ["const:c09ecc:8", "const:4:8"]]
+ 00c09ecc ["CALL", null, ["callee:00c630c0:8"]]
- 00c06590 bytes 84640194
+ 00c09ecc bytes 7d640194
- 00c06564 ["INT_ADD", "register:40f0:8", ["const:c06564:8", "const:4:8"]]
- 00c06564 ["CALL", null, ["callee:00c62f70:8"]]
+ 00c09ea0 ["INT_ADD", "register:40f0:8", ["const:c09ea0:8", "const:4:8"]]
+ 00c09ea0 ["CALL", null, ["callee:00c62f70:8"]]
- 00c06564 bytes 3b640194
+ 00c09ea0 bytes 34640194
~~~


<a id="compare-6fa60ccc05899eff99140b0c0b1b48f0"></a>

### [`00c069a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c069a0.md) → [`00c0a2dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a2dc.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEEC1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a230.md) · 呼出先 6件 [`00bb6cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bad0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 1件 [`00c5db50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db50.md) · 呼出先 6件 [`00bba610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba610.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f3f0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 86.89% / 新版 86.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0a300",
      "incomplete_value": true,
      "site": "00c0a300",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c069c4",
      "incomplete_value": true,
      "site": "00c069c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0a324",
      "incomplete_value": true,
      "site": "00c0a328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c069e8",
      "incomplete_value": true,
      "site": "00c069ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0a34c",
      "incomplete_value": true,
      "site": "00c0a350",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c06a10",
      "incomplete_value": true,
      "site": "00c06a14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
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
      "00c0a2f8",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a300",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a314",
      "READ",
      [
        "storage",
        "00c9cc20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0a2f8",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a300",
      "DATA",
      [
        "storage",
        "00c95d00",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00c0a314",
      "READ",
      [
        "storage",
        "00ca0940",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c06a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c069a0.md#insn-00c06a14) · [`00c06a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c069a0.md#insn-00c06a40) · [`00c069b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c069a0.md#insn-00c069b4)
- 新版 [`00c0a350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a2dc.md#insn-00c0a350) · [`00c0a37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a2dc.md#insn-00c0a37c) · [`00c0a2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a2dc.md#insn-00c0a2f0)

~~~diff
- 00c06a14 ["INT_ADD", "register:40f0:8", ["const:c06a14:8", "const:4:8"]]
- 00c06a14 ["CALL", null, ["callee:00c61dd0:8"]]
+ 00c0a350 ["INT_ADD", "register:40f0:8", ["const:c0a350:8", "const:4:8"]]
+ 00c0a350 ["CALL", null, ["callee:00c61dd0:8"]]
- 00c06a14 bytes a75e0194
+ 00c0a350 bytes a05e0194
- 00c06a40 ["INT_ADD", "register:40f0:8", ["const:c06a40:8", "const:4:8"]]
- 00c06a40 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0a37c ["INT_ADD", "register:40f0:8", ["const:c0a37c:8", "const:4:8"]]
+ 00c0a37c ["CALL", null, ["callee:00c5ced0:8"]]
- 00c06a40 bytes dc4a0194
+ 00c0a37c bytes d54a0194
- 00c069b4 ["COPY", "register:40a8:8", ["const:c9c000:8"]]
+ 00c0a2f0 ["COPY", "register:40a8:8", ["const:ca0000:8"]]
- 00c069b4 bytes b50400d0
+ 00c0a2f0 bytes b50400d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3783f7cb6c0df57b12fe02e055fc0e79"></a>

### [`00c06ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06ac4.md) → [`00c0a400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a400.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEEC1EOS3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.06% / 新版 94.06%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0a428",
      "incomplete_value": true,
      "site": "00c0a428",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c06aec",
      "incomplete_value": true,
      "site": "00c06aec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0a45c",
      "incomplete_value": true,
      "site": "00c0a464",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c06b20",
      "incomplete_value": true,
      "site": "00c06b28",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c0a41c",
      "READ",
      [
        "storage",
        "00c9cb78",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a428",
      "DATA",
      [
        "storage",
        "00c91fe0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a454",
      "READ",
      [
        "storage",
        "00c9cc20",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0a41c",
      "READ",
      [
        "storage",
        "00ca0898",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a428",
      "DATA",
      [
        "storage",
        "00c95d00",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00c0a454",
      "READ",
      [
        "storage",
        "00ca0940",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c06ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06ac4.md#insn-00c06ad4) · [`00c06ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06ac4.md#insn-00c06ae0) · [`00c06af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06ac4.md#insn-00c06af0)
- 新版 [`00c0a410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a400.md#insn-00c0a410) · [`00c0a41c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a400.md#insn-00c0a41c) · [`00c0a42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a400.md#insn-00c0a42c)

~~~diff
- 00c06ad4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c0a410 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c06ad4 bytes a80400d0
+ 00c0a410 bytes a80400d0
- 00c06ae0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:b78:8"]]
- 00c06ae0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0a41c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:898:8"]]
+ 00c0a41c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c06ae0 bytes 08bd45f9
+ 00c0a41c bytes 084d44f9
- 00c06af0 ["INT_ADD", "register:40f0:8", ["const:c06af0:8", "const:4:8"]]
- 00c06af0 ["CALL", null, ["callee:00c5f420:8"]]
+ 00c0a42c ["INT_ADD", "register:40f0:8", ["const:c0a42c:8", "const:4:8"]]
+ 00c0a42c ["CALL", null, ["callee:00c5f420:8"]]
- 00c06af0 bytes 04540194
+ 00c0a42c bytes fd530194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9be9c130d5f703ddf373b79d877958e3"></a>

### [`00c06c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06c58.md) → [`00c0a594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a594.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a250.md) · 呼出先 5件 [`00bb6cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4c0.md)
- 新版 呼出元 1件 [`00c5db70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db70.md) · 呼出先 5件 [`00bba610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba610.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5ec50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec50.md) [`00c60a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60a90.md) [`00c61de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61de0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.02% / 新版 93.02%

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
      "definition_site": "00c0a5b8",
      "incomplete_value": true,
      "site": "00c0a5bc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c06c7c",
      "incomplete_value": true,
      "site": "00c06c80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0a624",
      "incomplete_value": true,
      "site": "00c0a624",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c06ce8",
      "incomplete_value": true,
      "site": "00c06ce8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c0a5b0",
      "READ",
      [
        "storage",
        "00c9cc20",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a5bc",
      "DATA",
      [
        "storage",
        "00c922a0",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00c0a5dc",
      "READ",
      [
        "storage",
        "00c922b8",
        null,
        "undefined1[128]"
      ]
    ]
  ],
  "added": [
    [
      "00c0a5b0",
      "READ",
      [
        "storage",
        "00ca0940",
        null,
        "pointer"
      ]
    ],
    [
      "00c0a5bc",
      "DATA",
      [
        "storage",
        "00c95fc0",
        null,
        "undefined1[128]"
      ]
    ],
    [
      "00c0a5dc",
      "READ",
      [
        "storage",
        "00c95fd8",
        null,
        "undefined1[128]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c06c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06c58.md#insn-00c06c6c) · [`00c06c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06c58.md#insn-00c06c74) · [`00c06c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06c58.md#insn-00c06c8c)
- 新版 [`00c0a5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a594.md#insn-00c0a5a8) · [`00c0a5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a594.md#insn-00c0a5b0) · [`00c0a5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a594.md#insn-00c0a5c8)

~~~diff
- 00c06c6c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c0a5a8 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c06c6c bytes a80400d0
+ 00c0a5a8 bytes a80400d0
- 00c06c74 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:c20:8"]]
- 00c06c74 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0a5b0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:940:8"]]
+ 00c0a5b0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c06c74 bytes 081146f9
+ 00c0a5b0 bytes 08a144f9
- 00c06c8c ["INT_ADD", "register:40f0:8", ["const:c06c8c:8", "const:4:8"]]
- 00c06c8c ["CALL", null, ["callee:00c61de0:8"]]
+ 00c0a5c8 ["INT_ADD", "register:40f0:8", ["const:c0a5c8:8", "const:4:8"]]
+ 00c0a5c8 ["CALL", null, ["callee:00c61de0:8"]]
- 00c06c8c bytes 0d5e0194
+ 00c0a5c8 bytes 065e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc6410c6d2ee126919c5d0b5f82ebabd"></a>

### [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) → [`00c0aa1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md) FUN_00c0aa1c

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 4件 [`00c066c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md) [`00c06778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md) [`00c06834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md) [`00c068e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md) · 呼出先 0件 
- 新版 呼出元 4件 [`00c0a004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a004.md) [`00c0a0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a0b4.md) [`00c0a170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a170.md) [`00c0a220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0a220.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 74.03% / 新版 74.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 15件

~~~json
[
  {
    "confidence": "limited",
    "kind": "return_value_candidate",
    "new": {
      "definition_site": "00c0aa58",
      "incomplete_value": false,
      "site": "00c0aa5c",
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
            "const:adc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0711c",
      "incomplete_value": false,
      "site": "00c07120",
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
            "const:e7d:8"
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
      "definition_site": "00c0aa68",
      "incomplete_value": false,
      "site": "00c0aa6c",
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
            "const:60b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0712c",
      "incomplete_value": false,
      "site": "00c07130",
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
            "const:9ac:8"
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
      "definition_site": "00c0aa78",
      "incomplete_value": false,
      "site": "00c0aa7c",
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
            "const:1fe:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0713c",
      "incomplete_value": false,
      "site": "00c07140",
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
            "const:547:8"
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
      "00c0aa3c",
      "DATA",
      [
        "storage",
        "002a752a",
        null,
        null
      ]
    ],
    [
      "00c0aa44",
      "DATA",
      [
        "storage",
        "00310bd0",
        "switchD_00c07110::switchdataD_00310bd0",
        "byte"
      ]
    ],
    [
      "00c0aa58",
      "DATA",
      [
        "storage",
        "002a2e7d",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c0aa3c",
      "DATA",
      [
        "storage",
        "002a81f5",
        null,
        null
      ]
    ],
    [
      "00c0aa44",
      "DATA",
      [
        "storage",
        "00312128",
        "switchD_00c0aa4c::switchdataD_00312128",
        "byte"
      ]
    ],
    [
      "00c0aa58",
      "DATA",
      [
        "storage",
        "002a3adc",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c070f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md#insn-00c070f4) · [`00c070f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md#insn-00c070f8) · [`00c070fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md#insn-00c070fc)
- 新版 [`00c0aa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md#insn-00c0aa30) · [`00c0aa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md#insn-00c0aa34) · [`00c0aa38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aa1c.md#insn-00c0aa38)

~~~diff
- 00c070f4 ["COPY", "register:4048:8", ["const:310000:8"]]
+ 00c0aa30 ["COPY", "register:4048:8", ["const:312000:8"]]
- 00c070f4 bytes 49b8ffb0
+ 00c0aa30 bytes 49b8ff90
- 00c070f8 ["COPY", "tmp:0:8", ["const:bd0:8"]]
- 00c070f8 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 00c070f8 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 00c070f8 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 00c0aa34 ["COPY", "tmp:0:8", ["const:128:8"]]
+ 00c0aa34 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 00c0aa34 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 00c0aa34 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 00c070f8 bytes 29412f91
+ 00c0aa34 bytes 29a10491
- 00c070fc ["COPY", "register:4000:8", ["const:2a7000:8"]]
+ 00c0aa38 ["COPY", "register:4000:8", ["const:2a8000:8"]]
- 00c070fc bytes 00b5ff90
+ 00c0aa38 bytes e0b4ffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29d71e804fb6930372a286170bbfda84"></a>

### [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) → [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) FUN_00c0aba8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 71件 [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) [`00c0c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md) [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) [`00c0f3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md) · 呼出先 4件 [`00c39280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39280.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7b0.md)
- 新版 呼出元 71件 [`00c0c4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4dc.md) [`00c0f184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md) [`00c0f9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f9b4.md) [`00c125f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c125f8.md) [`00c12cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c12cdc.md) · 呼出先 4件 [`00c3cbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3cbbc.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c630d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 85.71% / 新版 85.71%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0abd4",
      "incomplete_value": true,
      "site": "00c0abdc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07298",
      "incomplete_value": true,
      "site": "00c072a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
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
      "definition_site": "00c0abd8",
      "incomplete_value": true,
      "site": "00c0abdc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bb8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0729c",
      "incomplete_value": true,
      "site": "00c072a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e98:8"
              ]
            ]
          ]
        ]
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
      "00c0abd4",
      "READ",
      [
        "storage",
        "00c9ce90",
        null,
        "pointer"
      ]
    ],
    [
      "00c0abd4",
      "PARAM",
      [
        "storage",
        "00c97cb8",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c0abd8",
      "READ",
      [
        "storage",
        "00c9ce98",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0abd4",
      "READ",
      [
        "storage",
        "00ca0bb0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0abd4",
      "PARAM",
      [
        "storage",
        "00c9b9d8",
        "_ZTISt8bad_cast",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "00c0abd8",
      "READ",
      [
        "storage",
        "00ca0bb8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c072a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md#insn-00c072a0) · [`00c07280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md#insn-00c07280) · [`00c07288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md#insn-00c07288)
- 新版 [`00c0abdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md#insn-00c0abdc) · [`00c0abbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md#insn-00c0abbc) · [`00c0abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md#insn-00c0abc4)

~~~diff
- 00c072a0 ["INT_ADD", "register:40f0:8", ["const:c072a0:8", "const:4:8"]]
- 00c072a0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00c0abdc ["INT_ADD", "register:40f0:8", ["const:c0abdc:8", "const:4:8"]]
+ 00c0abdc ["CALL", null, ["callee:00c5cb60:8"]]
- 00c072a0 bytes e8470194
+ 00c0abdc bytes e1470194
- 00c07280 ["INT_ADD", "register:40f0:8", ["const:c07280:8", "const:4:8"]]
- 00c07280 ["CALL", null, ["callee:00c5cb40:8"]]
+ 00c0abbc ["INT_ADD", "register:40f0:8", ["const:c0abbc:8", "const:4:8"]]
+ 00c0abbc ["CALL", null, ["callee:00c5cb40:8"]]
- 00c07280 bytes e8470194
+ 00c0abbc bytes e1470194
- 00c07288 ["INT_ADD", "register:40f0:8", ["const:c07288:8", "const:4:8"]]
- 00c07288 ["CALL", null, ["callee:00c630d0:8"]]
+ 00c0abc4 ["INT_ADD", "register:40f0:8", ["const:c0abc4:8", "const:4:8"]]
+ 00c0abc4 ["CALL", null, ["callee:00c630d0:8"]]
- 00c07288 bytes 4a610194
+ 00c0abc4 bytes 43610194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1897b8346c407b4e79ea508565a6dbe"></a>

### [`00c07310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07310.md) → [`00c0ac4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ac4c.md) FUN_00c0ac4c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 63.64% / 新版 63.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ac80",
      "incomplete_value": true,
      "site": "00c0ac80",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c07344",
      "incomplete_value": true,
      "site": "00c07344",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ac78",
      "incomplete_value": true,
      "site": "00c0ac88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0733c",
      "incomplete_value": true,
      "site": "00c0734c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ac84",
      "incomplete_value": true,
      "site": "00c0ac8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c07348",
      "incomplete_value": true,
      "site": "00c07350",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c0ac68",
      "READ",
      [
        "storage",
        "00c9c5c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ac6c",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ac80",
      "DATA",
      [
        "storage",
        "00c94590",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0ac68",
      "READ",
      [
        "storage",
        "00ca02e0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ac6c",
      "READ",
      [
        "storage",
        "00c9fc10",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ac80",
      "DATA",
      [
        "storage",
        "00c982b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c07320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07310.md#insn-00c07320) · [`00c07324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07310.md#insn-00c07324) · [`00c0732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07310.md#insn-00c0732c)
- 新版 [`00c0ac5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ac4c.md#insn-00c0ac5c) · [`00c0ac60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ac4c.md#insn-00c0ac60) · [`00c0ac68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ac4c.md#insn-00c0ac68)

~~~diff
- 00c07320 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c0ac5c ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c07320 bytes a80400b0
+ 00c0ac5c bytes a80400d0
- 00c07324 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 00c0ac60 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00c07324 bytes a9040090
+ 00c0ac60 bytes a90400b0
- 00c0732c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c0:8"]]
- 00c0732c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0ac68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e0:8"]]
+ 00c0ac68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c0732c bytes 08e142f9
+ 00c0ac68 bytes 087141f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-227ee94822a1d5ada16384bf8e2b20b1"></a>

### [`00c07394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07394.md) → [`00c0acd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0acd0.md) FUN_00c0acd0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.91% / 新版 90.91%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0acf0",
      "incomplete_value": true,
      "site": "00c0ad04",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c073b4",
      "incomplete_value": true,
      "site": "00c073c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ad10",
      "incomplete_value": true,
      "site": "00c0ad10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c073d4",
      "incomplete_value": true,
      "site": "00c073d4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ad14",
      "incomplete_value": true,
      "site": "00c0ad18",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c073d8",
      "incomplete_value": true,
      "site": "00c073dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c0ace4",
      "READ",
      [
        "storage",
        "00c9c5c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad00",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad04",
      "DATA",
      [
        "storage",
        "00c94568",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0ace4",
      "READ",
      [
        "storage",
        "00ca02e0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad00",
      "READ",
      [
        "storage",
        "00c9fc10",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad04",
      "DATA",
      [
        "storage",
        "00c98288",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c073a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07394.md#insn-00c073a4) · [`00c073a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07394.md#insn-00c073a8) · [`00c073c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07394.md#insn-00c073c0)
- 新版 [`00c0ace0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0acd0.md#insn-00c0ace0) · [`00c0ace4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0acd0.md#insn-00c0ace4) · [`00c0acfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0acd0.md#insn-00c0acfc)

~~~diff
- 00c073a4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c0ace0 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c073a4 bytes a80400b0
+ 00c0ace0 bytes a80400d0
- 00c073a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c0:8"]]
- 00c073a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0ace4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e0:8"]]
+ 00c0ace4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c073a8 bytes 08e142f9
+ 00c0ace4 bytes 087141f9
- 00c073c0 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 00c0acfc ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00c073c0 bytes a9040090
+ 00c0acfc bytes a90400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aec35437fd7a911703d2a352779fadae"></a>

### [`00c07418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07418.md) → [`00c0ad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ad54.md) FUN_00c0ad54

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.43% / 新版 91.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ad74",
      "incomplete_value": true,
      "site": "00c0ad88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
          ],
          [
            "leaf",
            "const:18:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07438",
      "incomplete_value": true,
      "site": "00c0744c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
            ]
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
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ad94",
      "incomplete_value": true,
      "site": "00c0ad94",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "00c07458",
      "incomplete_value": true,
      "site": "00c07458",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ad98",
      "incomplete_value": true,
      "site": "00c0ad9c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "00c0745c",
      "incomplete_value": true,
      "site": "00c07460",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "00c0ad68",
      "READ",
      [
        "storage",
        "00c9c5c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad84",
      "READ",
      [
        "storage",
        "00c9bef0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad88",
      "DATA",
      [
        "storage",
        "00c94568",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0ad68",
      "READ",
      [
        "storage",
        "00ca02e0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad84",
      "READ",
      [
        "storage",
        "00c9fc10",
        null,
        "pointer"
      ]
    ],
    [
      "00c0ad88",
      "DATA",
      [
        "storage",
        "00c98288",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c07428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07418.md#insn-00c07428) · [`00c0742c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07418.md#insn-00c0742c) · [`00c07444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07418.md#insn-00c07444)
- 新版 [`00c0ad64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ad54.md#insn-00c0ad64) · [`00c0ad68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ad54.md#insn-00c0ad68) · [`00c0ad80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ad54.md#insn-00c0ad80)

~~~diff
- 00c07428 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 00c0ad64 ["COPY", "register:4040:8", ["const:ca0000:8"]]
- 00c07428 bytes a80400b0
+ 00c0ad64 bytes a80400d0
- 00c0742c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:5c0:8"]]
- 00c0742c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 00c0ad68 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:2e0:8"]]
+ 00c0ad68 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 00c0742c bytes 08e142f9
+ 00c0ad68 bytes 087141f9
- 00c07444 ["COPY", "register:4048:8", ["const:c9b000:8"]]
+ 00c0ad80 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 00c07444 bytes a9040090
+ 00c0ad80 bytes a90400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f42c892302a0991e710c0df2797a701e"></a>

### [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) → [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) FUN_00c0ade0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c07a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a8c.md) · 呼出先 11件 [`00c078f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c078f0.md) [`00c07998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07998.md) [`00c07b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b50.md) [`00c081e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081e4.md) [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)
- 新版 呼出元 1件 [`00c0b3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b3c8.md) · 呼出先 11件 [`00c0b22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b22c.md) [`00c0b2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b2d4.md) [`00c0b48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b48c.md) [`00c0bb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bb20.md) [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md)

変更の種類 call, call_argument_candidate, call_count, constant, operands_and_dependencies, operation_sequence, store_destination, store_value, unresolved_call_alignment

命令の説明率　旧版 59.31% / 新版 59.31%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件, `store_destination` 20件, `store_value` 13件, `unresolved_call_alignment` 2件

アドレスに依存する影響 `call_argument_candidate` 2件, `store_destination` 6件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0ae14",
      "incomplete_value": false,
      "site": "00c0ae1c",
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
            "const:4b0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c074d8",
      "incomplete_value": false,
      "site": "00c074e0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:790:8"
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
      "definition_site": "00c0ae24",
      "incomplete_value": false,
      "site": "00c0ae2c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:ae0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c074e8",
      "incomplete_value": false,
      "site": "00c074f0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:c70:8"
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
      "definition_site": "00c0ae28",
      "incomplete_value": true,
      "site": "00c0ae40",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bc8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c074ec",
      "incomplete_value": true,
      "site": "00c07504",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ea8:8"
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
      "00c0ae08",
      "PARAM",
      [
        "storage",
        "01128c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0ae1c",
      "WRITE",
      [
        "storage",
        "01128c08",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0ae1c",
      "DATA",
      [
        "storage",
        "00c94790",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0ae08",
      "PARAM",
      [
        "storage",
        "01157a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0ae1c",
      "WRITE",
      [
        "storage",
        "01157a78",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0ae1c",
      "DATA",
      [
        "storage",
        "00c984b0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c074c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md#insn-00c074c4) · [`00c074c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md#insn-00c074c8) · [`00c074d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md#insn-00c074d0)
- 新版 [`00c0ae00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md#insn-00c0ae00) · [`00c0ae04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md#insn-00c0ae04) · [`00c0ae0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md#insn-00c0ae0c)

~~~diff
- 00c074c4 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00c0ae00 ["COPY", "register:4098:8", ["const:1157000:8"]]
- 00c074c4 bytes 132900b0
+ 00c0ae00 bytes 732a00b0
- 00c074c8 ["COPY", "tmp:0:8", ["const:c08:8"]]
- 00c074c8 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c074c8 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c074c8 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c0ae04 ["COPY", "tmp:0:8", ["const:a78:8"]]
+ 00c0ae04 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c0ae04 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c0ae04 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c074c8 bytes 73223091
+ 00c0ae04 bytes 73e22991
- 00c074d0 ["INT_ADD", "register:40f0:8", ["const:c074d0:8", "const:4:8"]]
- 00c074d0 ["CALL", null, ["callee:00c5ce40:8"]]
+ 00c0ae0c ["INT_ADD", "register:40f0:8", ["const:c0ae0c:8", "const:4:8"]]
+ 00c0ae0c ["CALL", null, ["callee:00c5ce40:8"]]
- 00c074d0 bytes 14480194
+ 00c0ae0c bytes 0d480194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55d49561ae2db7cdf11f225e0fa26d7c"></a>

### [`00c078f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c078f0.md) → [`00c0b22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b22c.md) FUN_00c0b22c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) · 呼出先 4件 [`00c59520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59520.md) [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)
- 新版 呼出元 1件 [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) · 呼出先 4件 [`00c5ce40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce40.md) [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0b254",
      "incomplete_value": false,
      "site": "00c0b260",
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
            "const:548:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07918",
      "incomplete_value": false,
      "site": "00c07924",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:828:8"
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
      "definition_site": "00c0b274",
      "incomplete_value": true,
      "site": "00c0b278",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07938",
      "incomplete_value": true,
      "site": "00c0793c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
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
      "00c0b260",
      "DATA",
      [
        "storage",
        "00c94828",
        null,
        "undefined *"
      ]
    ],
    [
      "00c0b274",
      "READ",
      [
        "storage",
        "00c9cbe8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b274",
      "PARAM",
      [
        "storage",
        "01129168",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0b260",
      "DATA",
      [
        "storage",
        "00c98548",
        null,
        "undefined *"
      ]
    ],
    [
      "00c0b274",
      "READ",
      [
        "storage",
        "00ca0908",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b274",
      "PARAM",
      [
        "storage",
        "01157fd8",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0793c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c078f0.md#insn-00c0793c) · [`00c07910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c078f0.md#insn-00c07910) · [`00c07914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c078f0.md#insn-00c07914)
- 新版 [`00c0b278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b22c.md#insn-00c0b278) · [`00c0b24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b22c.md#insn-00c0b24c) · [`00c0b250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b22c.md#insn-00c0b250)

~~~diff
- 00c0793c ["INT_ADD", "register:40f0:8", ["const:c0793c:8", "const:4:8"]]
- 00c0793c ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0b278 ["INT_ADD", "register:40f0:8", ["const:c0b278:8", "const:4:8"]]
+ 00c0b278 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c0793c bytes 1d470194
+ 00c0b278 bytes 16470194
- 00c07910 ["INT_ADD", "register:40f0:8", ["const:c07910:8", "const:4:8"]]
- 00c07910 ["CALL", null, ["callee:00c5ce40:8"]]
+ 00c0b24c ["INT_ADD", "register:40f0:8", ["const:c0b24c:8", "const:4:8"]]
+ 00c0b24c ["CALL", null, ["callee:00c5ce40:8"]]
- 00c07910 bytes 04470194
+ 00c0b24c bytes fd460194
- 00c07914 ["COPY", "register:4040:8", ["const:c94000:8"]]
+ 00c0b250 ["COPY", "register:4040:8", ["const:c98000:8"]]
- 00c07914 bytes 680400b0
+ 00c0b250 bytes 680400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ce94c248a463b86ccb1eac1921f97ab"></a>

### [`00c07998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07998.md) → [`00c0b2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b2d4.md) FUN_00c0b2d4

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) · 呼出先 4件 [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f710.md)
- 新版 呼出元 1件 [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) · 呼出先 4件 [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c5f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f420.md) [`00c63030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63030.md)

変更の種類 call_argument_candidate, comparison, comparison_count, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0b2fc",
      "incomplete_value": false,
      "site": "00c0b308",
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
            "const:678:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c079c0",
      "incomplete_value": false,
      "site": "00c079cc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c94000:8"
          ],
          [
            "leaf",
            "const:958:8"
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
      "definition_site": "00c0b31c",
      "incomplete_value": true,
      "site": "00c0b320",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c079e0",
      "incomplete_value": true,
      "site": "00c079e4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed8:8"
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
      "00c0b308",
      "DATA",
      [
        "storage",
        "00c94958",
        null,
        "undefined *"
      ]
    ],
    [
      "00c0b31c",
      "READ",
      [
        "storage",
        "00c9ced8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b31c",
      "PARAM",
      [
        "storage",
        "01129178",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0b308",
      "DATA",
      [
        "storage",
        "00c98678",
        null,
        "undefined *"
      ]
    ],
    [
      "00c0b31c",
      "READ",
      [
        "storage",
        "00ca0bf8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b31c",
      "PARAM",
      [
        "storage",
        "01157fe8",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c079e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07998.md#insn-00c079e4) · [`00c079b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07998.md#insn-00c079b8) · [`00c079bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07998.md#insn-00c079bc)
- 新版 [`00c0b320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b2d4.md#insn-00c0b320) · [`00c0b2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b2d4.md#insn-00c0b2f4) · [`00c0b2f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b2d4.md#insn-00c0b2f8)

~~~diff
- 00c079e4 ["INT_ADD", "register:40f0:8", ["const:c079e4:8", "const:4:8"]]
- 00c079e4 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0b320 ["INT_ADD", "register:40f0:8", ["const:c0b320:8", "const:4:8"]]
+ 00c0b320 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c079e4 bytes f3460194
+ 00c0b320 bytes ec460194
- 00c079b8 ["INT_ADD", "register:40f0:8", ["const:c079b8:8", "const:4:8"]]
- 00c079b8 ["CALL", null, ["callee:00c63030:8"]]
+ 00c0b2f4 ["INT_ADD", "register:40f0:8", ["const:c0b2f4:8", "const:4:8"]]
+ 00c0b2f4 ["CALL", null, ["callee:00c63030:8"]]
- 00c079b8 bytes 565f0194
+ 00c0b2f4 bytes 4f5f0194
- 00c079bc ["COPY", "register:4040:8", ["const:c94000:8"]]
+ 00c0b2f8 ["COPY", "register:4040:8", ["const:c98000:8"]]
- 00c079bc bytes 680400b0
+ 00c0b2f8 bytes 680400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aff0b549c01c2ec185822540472d0ef1"></a>

### [`00c07a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a8c.md) → [`00c0b3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b3c8.md) _ZNSt6__ndk18ios_base4InitC2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5f820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f820.md) · 呼出先 5件 [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) [`00c07a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a40.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c63140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63140.md) · 呼出先 5件 [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) [`00c0b37c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b37c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 83.33% / 新版 83.33%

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
      "definition_site": "00c0b3fc",
      "incomplete_value": false,
      "site": "00c0b400",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:d00:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07ac0",
      "incomplete_value": false,
      "site": "00c07ac4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:e90:8"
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
      "definition_site": "00c0b410",
      "incomplete_value": false,
      "site": "00c0b424",
      "value": [
        "leaf",
        "const:c0b37c:8"
      ]
    },
    "old": {
      "definition_site": "00c07ad4",
      "incomplete_value": false,
      "site": "00c07ae8",
      "value": [
        "leaf",
        "const:c07a40:8"
      ]
    },
    "ordinal": 2,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0b418",
      "incomplete_value": false,
      "site": "00c0b424",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:cf8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07adc",
      "incomplete_value": false,
      "site": "00c07ae8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:e88:8"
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
      "00c0b3e0",
      "READ",
      [
        "storage",
        "01128e90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0b3fc",
      "PARAM",
      [
        "storage",
        "01128e90",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0b410",
      "PARAM",
      [
        "storage",
        "00c07a40",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c0b3e0",
      "READ",
      [
        "storage",
        "01157d00",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0b3fc",
      "PARAM",
      [
        "storage",
        "01157d00",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0b410",
      "PARAM",
      [
        "storage",
        "00c0b37c",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c07ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a8c.md#insn-00c07ac4) · [`00c07ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a8c.md#insn-00c07ae8) · [`00c07a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07a8c.md#insn-00c07a9c)
- 新版 [`00c0b400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b3c8.md#insn-00c0b400) · [`00c0b424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b3c8.md#insn-00c0b424) · [`00c0b3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b3c8.md#insn-00c0b3d8)

~~~diff
- 00c07ac4 ["INT_ADD", "register:40f0:8", ["const:c07ac4:8", "const:4:8"]]
- 00c07ac4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c0b400 ["INT_ADD", "register:40f0:8", ["const:c0b400:8", "const:4:8"]]
+ 00c0b400 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c07ac4 bytes af450194
+ 00c0b400 bytes a8450194
- 00c07ae8 ["INT_ADD", "register:40f0:8", ["const:c07ae8:8", "const:4:8"]]
- 00c07ae8 ["CALL", null, ["callee:00c5ca80:8"]]
+ 00c0b424 ["INT_ADD", "register:40f0:8", ["const:c0b424:8", "const:4:8"]]
+ 00c0b424 ["CALL", null, ["callee:00c5ca80:8"]]
- 00c07ae8 bytes 9e450194
+ 00c0b424 bytes 97450194
- 00c07a9c ["COPY", "register:4040:8", ["const:1128000:8"]]
+ 00c0b3d8 ["COPY", "register:4040:8", ["const:1157000:8"]]
- 00c07a9c bytes 082900b0
+ 00c0b3d8 bytes 682a0090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d830e8ce888888cf9826e19fb70b8542"></a>

### [`00c07b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b50.md) → [`00c0b48c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b48c.md) FUN_00c0b48c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) · 呼出先 2件 [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 1件 [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) · 呼出先 2件 [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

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
      "definition_site": "00c0b4a8",
      "incomplete_value": true,
      "site": "00c0b4b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07b6c",
      "incomplete_value": true,
      "site": "00c07b74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
              ]
            ]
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
      "definition_site": "00c0b504",
      "incomplete_value": false,
      "site": "00c0b508",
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
            "const:b07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07bc8",
      "incomplete_value": false,
      "site": "00c07bcc",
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
            "const:d27:8"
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
      "00c0b4a8",
      "READ",
      [
        "storage",
        "00c9cbe8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b4a8",
      "PARAM",
      [
        "storage",
        "01129168",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0b504",
      "PARAM",
      [
        "storage",
        "002b5d27",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c0b4a8",
      "READ",
      [
        "storage",
        "00ca0908",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b4a8",
      "PARAM",
      [
        "storage",
        "01157fd8",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0b504",
      "PARAM",
      [
        "storage",
        "002b6b07",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c07b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b50.md#insn-00c07b74) · [`00c07bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b50.md#insn-00c07bcc) · [`00c07b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b50.md#insn-00c07b64)
- 新版 [`00c0b4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b48c.md#insn-00c0b4b0) · [`00c0b508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b48c.md#insn-00c0b508) · [`00c0b4a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b48c.md#insn-00c0b4a0)

~~~diff
- 00c07b74 ["INT_ADD", "register:40f0:8", ["const:c07b74:8", "const:4:8"]]
- 00c07b74 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0b4b0 ["INT_ADD", "register:40f0:8", ["const:c0b4b0:8", "const:4:8"]]
+ 00c0b4b0 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c07b74 bytes 8f460194
+ 00c0b4b0 bytes 88460194
- 00c07bcc ["INT_ADD", "register:40f0:8", ["const:c07bcc:8", "const:4:8"]]
- 00c07bcc ["CALL", null, ["callee:00c62c00:8"]]
+ 00c0b508 ["INT_ADD", "register:40f0:8", ["const:c0b508:8", "const:4:8"]]
+ 00c0b508 ["CALL", null, ["callee:00c62c00:8"]]
- 00c07bcc bytes c55d0194
+ 00c0b508 bytes be5d0194
- 00c07b64 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c0b4a0 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c07b64 bytes a10400b0
+ 00c0b4a0 bytes a10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b0778ed73709bf4ad5911566c130051"></a>

### [`00c07ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07ee4.md) → [`00c0b820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b820.md) FUN_00c0b820

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0b84c",
      "incomplete_value": true,
      "site": "00c0b850",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:908:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c07f10",
      "incomplete_value": true,
      "site": "00c07f14",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:be8:8"
              ]
            ]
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
      "00c0b84c",
      "READ",
      [
        "storage",
        "00c9cbe8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b84c",
      "PARAM",
      [
        "storage",
        "01129168",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0b84c",
      "READ",
      [
        "storage",
        "00ca0908",
        null,
        "pointer"
      ]
    ],
    [
      "00c0b84c",
      "PARAM",
      [
        "storage",
        "01157fd8",
        "_ZNSt6__ndk17codecvtIcc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c07f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07ee4.md#insn-00c07f14) · [`00c07f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07ee4.md#insn-00c07f04) · [`00c07f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07ee4.md#insn-00c07f08)
- 新版 [`00c0b850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b820.md#insn-00c0b850) · [`00c0b840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b820.md#insn-00c0b840) · [`00c0b844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b820.md#insn-00c0b844)

~~~diff
- 00c07f14 ["INT_ADD", "register:40f0:8", ["const:c07f14:8", "const:4:8"]]
- 00c07f14 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0b850 ["INT_ADD", "register:40f0:8", ["const:c0b850:8", "const:4:8"]]
+ 00c0b850 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c07f14 bytes a7450194
+ 00c0b850 bytes a0450194
- 00c07f04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07f04 ["INT_ADD", "register:40f0:8", ["const:c07f04:8", "const:4:8"]]
- 00c07f04 ["CALLIND", null, ["register:0:8"]]
+ 00c0b840 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b840 ["INT_ADD", "register:40f0:8", ["const:c0b840:8", "const:4:8"]]
+ 00c0b840 ["CALLIND", null, ["register:0:8"]]
- 00c07f04 bytes 00013fd6
+ 00c0b840 bytes 00013fd6
- 00c07f08 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c0b844 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c07f08 bytes a10400b0
+ 00c0b844 bytes a10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0901f9bc3986a6b62302a7f279d6cce"></a>

### [`00c081e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081e4.md) → [`00c0bb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bb20.md) FUN_00c0bb20

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c074a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c074a4.md) · 呼出先 2件 [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 1件 [`00c0ade0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0ade0.md) · 呼出先 2件 [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md) [`00c62c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62c00.md)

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
      "definition_site": "00c0bb3c",
      "incomplete_value": true,
      "site": "00c0bb44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c08200",
      "incomplete_value": true,
      "site": "00c08208",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed8:8"
              ]
            ]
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
      "definition_site": "00c0bb98",
      "incomplete_value": false,
      "site": "00c0bb9c",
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
            "const:b07:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0825c",
      "incomplete_value": false,
      "site": "00c08260",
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
            "const:d27:8"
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
      "00c0bb3c",
      "READ",
      [
        "storage",
        "00c9ced8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0bb3c",
      "PARAM",
      [
        "storage",
        "01129178",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0bb98",
      "PARAM",
      [
        "storage",
        "002b5d27",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "00c0bb3c",
      "READ",
      [
        "storage",
        "00ca0bf8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0bb3c",
      "PARAM",
      [
        "storage",
        "01157fe8",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0bb98",
      "PARAM",
      [
        "storage",
        "002b6b07",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c08208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081e4.md#insn-00c08208) · [`00c08260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081e4.md#insn-00c08260) · [`00c081f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081e4.md#insn-00c081f8)
- 新版 [`00c0bb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bb20.md#insn-00c0bb44) · [`00c0bb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bb20.md#insn-00c0bb9c) · [`00c0bb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bb20.md#insn-00c0bb34)

~~~diff
- 00c08208 ["INT_ADD", "register:40f0:8", ["const:c08208:8", "const:4:8"]]
- 00c08208 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0bb44 ["INT_ADD", "register:40f0:8", ["const:c0bb44:8", "const:4:8"]]
+ 00c0bb44 ["CALL", null, ["callee:00c5ced0:8"]]
- 00c08208 bytes ea440194
+ 00c0bb44 bytes e3440194
- 00c08260 ["INT_ADD", "register:40f0:8", ["const:c08260:8", "const:4:8"]]
- 00c08260 ["CALL", null, ["callee:00c62c00:8"]]
+ 00c0bb9c ["INT_ADD", "register:40f0:8", ["const:c0bb9c:8", "const:4:8"]]
+ 00c0bb9c ["CALL", null, ["callee:00c62c00:8"]]
- 00c08260 bytes 205c0194
+ 00c0bb9c bytes 195c0194
- 00c081f8 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c0bb34 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c081f8 bytes a1040090
+ 00c0bb34 bytes a10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd273d3c5e7987b68aa0b830b2aded90"></a>

### [`00c083a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md) → [`00c0bce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bce0.md) FUN_00c0bce0

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 2件 [`00c08264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08264.md) [`00c08270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08270.md) · 呼出先 4件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7e0.md) [`00c5f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7f0.md) [`00c5f800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f800.md)
- 新版 呼出元 2件 [`00c0bba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bba0.md) [`00c0bbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bbac.md) · 呼出先 4件 [`00c630f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c630f0.md) [`00c63100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63100.md) [`00c63110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63110.md) [`00c63120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63120.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 99.04% / 新版 99.04%

CFGの説明率　旧版 68.89% / 新版 64.58%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_condition` 1件, `unresolved_branch_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0842c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": {
      "site": "00c0bd68"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": null,
    "old": {
      "definition_site": "00c0844c",
      "incomplete_value": true,
      "site": "00c08470",
      "value": [
        "INT_SUB",
        "8",
        [
          [
            "live",
            "register:40e8:8"
          ],
          [
            "leaf",
            "const:8:8"
          ]
        ]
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
      "unmatched:00c0842c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0be64"
      ]
    ]
  ],
  "added": [
    [
      "00c0bd68",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0be64"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0842c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md#insn-00c0842c) · [`00c08470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md#insn-00c08470)
- 新版 [`00c0bdac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bce0.md#insn-00c0bdac) · [`00c0bd68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0bce0.md#insn-00c0bd68)

~~~diff
- 00c0842c ["CBRANCH", null, ["local:b29:8", "register:101:1"]]
- 00c0842c bytes e0070054
- 00c08470 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08470 ["INT_ADD", "register:40f0:8", ["const:c08470:8", "const:4:8"]]
- 00c08470 ["CALLIND", null, ["register:0:8"]]
+ 00c0bdac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0bdac ["INT_ADD", "register:40f0:8", ["const:c0bdac:8", "const:4:8"]]
+ 00c0bdac ["CALLIND", null, ["register:0:8"]]
- 00c08470 bytes 00013fd6
+ 00c0bdac bytes 00013fd6
+ 00c0bd68 ["CBRANCH", null, ["local:b32:8", "register:101:1"]]
+ 00c0bd68 bytes e0070054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00c46c7cb58acce811fefc3abab9b74a"></a>

### [`00c08570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08570.md) → [`00c0beac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0beac.md) FUN_00c0beac

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c595b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ced0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ced0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0bed8",
      "incomplete_value": true,
      "site": "00c0bedc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:bf8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0859c",
      "incomplete_value": true,
      "site": "00c085a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ed8:8"
              ]
            ]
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
      "00c0bed8",
      "READ",
      [
        "storage",
        "00c9ced8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0bed8",
      "PARAM",
      [
        "storage",
        "01129178",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0bed8",
      "READ",
      [
        "storage",
        "00ca0bf8",
        null,
        "pointer"
      ]
    ],
    [
      "00c0bed8",
      "PARAM",
      [
        "storage",
        "01157fe8",
        "_ZNSt6__ndk17codecvtIwc9mbstate_tE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c085a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08570.md#insn-00c085a0) · [`00c08590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08570.md#insn-00c08590) · [`00c08594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08570.md#insn-00c08594)
- 新版 [`00c0bedc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0beac.md#insn-00c0bedc) · [`00c0becc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0beac.md#insn-00c0becc) · [`00c0bed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0beac.md#insn-00c0bed0)

~~~diff
- 00c085a0 ["INT_ADD", "register:40f0:8", ["const:c085a0:8", "const:4:8"]]
- 00c085a0 ["CALL", null, ["callee:00c5ced0:8"]]
+ 00c0bedc ["INT_ADD", "register:40f0:8", ["const:c0bedc:8", "const:4:8"]]
+ 00c0bedc ["CALL", null, ["callee:00c5ced0:8"]]
- 00c085a0 bytes 04440194
+ 00c0bedc bytes fd430194
- 00c08590 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08590 ["INT_ADD", "register:40f0:8", ["const:c08590:8", "const:4:8"]]
- 00c08590 ["CALLIND", null, ["register:0:8"]]
+ 00c0becc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0becc ["INT_ADD", "register:40f0:8", ["const:c0becc:8", "const:4:8"]]
+ 00c0becc ["CALLIND", null, ["register:0:8"]]
- 00c08590 bytes 00013fd6
+ 00c0becc bytes 00013fd6
- 00c08594 ["COPY", "register:4008:8", ["const:c9c000:8"]]
+ 00c0bed0 ["COPY", "register:4008:8", ["const:ca0000:8"]]
- 00c08594 bytes a1040090
+ 00c0bed0 bytes a10400b0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff45760c5cf5ba6abfd0a1d6e9f1df78"></a>

### [`00c08838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08838.md) → [`00c0c174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c174.md) _INIT_2

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c07b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b1c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md) [`00c5f820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f820.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c0b458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0b/00c0b458.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md) [`00c63140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63140.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 82.35% / 新版 82.35%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c0c18c",
      "incomplete_value": false,
      "site": "00c0c190",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:a70:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c08850",
      "incomplete_value": false,
      "site": "00c08854",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:c00:8"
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
      "00c0c18c",
      "PARAM",
      [
        "storage",
        "01128c00",
        null,
        null
      ]
    ],
    [
      "00c0c19c",
      "PARAM",
      [
        "storage",
        "00c642c0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0c1a0",
      "READ",
      [
        "storage",
        "00c9cee0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "00c0c18c",
      "PARAM",
      [
        "storage",
        "01157a70",
        null,
        null
      ]
    ],
    [
      "00c0c19c",
      "PARAM",
      [
        "storage",
        "00c67be0",
        null,
        "pointer"
      ]
    ],
    [
      "00c0c1a0",
      "READ",
      [
        "storage",
        "00ca0c00",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c08854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08838.md#insn-00c08854) · [`00c08848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08838.md#insn-00c08848) · [`00c0884c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08838.md#insn-00c0884c)
- 新版 [`00c0c190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c174.md#insn-00c0c190) · [`00c0c184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c174.md#insn-00c0c184) · [`00c0c188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c174.md#insn-00c0c188)

~~~diff
- 00c08854 ["INT_ADD", "register:40f0:8", ["const:c08854:8", "const:4:8"]]
- 00c08854 ["CALL", null, ["callee:00c63140:8"]]
+ 00c0c190 ["INT_ADD", "register:40f0:8", ["const:c0c190:8", "const:4:8"]]
+ 00c0c190 ["CALL", null, ["callee:00c63140:8"]]
- 00c08854 bytes f35b0194
+ 00c0c190 bytes ec5b0194
- 00c08848 ["COPY", "register:4098:8", ["const:1128000:8"]]
+ 00c0c184 ["COPY", "register:4098:8", ["const:1157000:8"]]
- 00c08848 bytes 13290090
+ 00c0c184 bytes 532a00f0
- 00c0884c ["COPY", "tmp:0:8", ["const:c00:8"]]
- 00c0884c ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
- 00c0884c ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
- 00c0884c ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
+ 00c0c188 ["COPY", "tmp:0:8", ["const:a70:8"]]
+ 00c0c188 ["INT_CARRY", "register:105:1", ["register:4098:8", "tmp:0:8"]]
+ 00c0c188 ["INT_SCARRY", "register:106:1", ["register:4098:8", "tmp:0:8"]]
+ 00c0c188 ["INT_ADD", "tmp:1:8", ["register:4098:8", "tmp:0:8"]]
- 00c0884c bytes 73023091
+ 00c0c188 bytes 73c22991
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10c2fb9947f737153111008bac0f0e07"></a>

### [`00c08a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a10.md) → [`00c0c34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c34c.md) _ZNSt6__ndk17collateIwED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f840.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c63160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63160.md)

変更の種類 cfg_edge_inventory, constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 0.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a10.md#insn-00c08a24)
- 新版 [`00c0c360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c34c.md#insn-00c0c360)

~~~diff
- 00c08a24 ["INT_ADD", "register:40f0:8", ["const:c08a24:8", "const:4:8"]]
- 00c08a24 ["CALL", null, ["callee:00c63160:8"]]
+ 00c0c360 ["INT_ADD", "register:40f0:8", ["const:c0c360:8", "const:4:8"]]
+ 00c0c360 ["CALL", null, ["callee:00c63160:8"]]
- 00c08a24 bytes 875b0194
+ 00c0c360 bytes 805b0194
~~~


<a id="compare-621b9394546c68b25c0a6815198459b9"></a>

### [`00c08a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a3c.md) → [`00c0c378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c378.md) _ZNKSt6__ndk17collateIwE10do_compareEPKwS3_S3_S3_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 branch_condition_or_target, cfg_edge_inventory, control_flow, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 72.73% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a3c.md#insn-00c08a44) · [`00c08a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a3c.md#insn-00c08a4c) · [`00c08a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a3c.md#insn-00c08a5c)
- 新版 [`00c0c380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c378.md#insn-00c0c380) · [`00c0c388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c378.md#insn-00c0c388) · [`00c0c398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c378.md#insn-00c0c398)

~~~diff
- 00c08a44 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
+ 00c0c380 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00c08a44 bytes a0010054
+ 00c0c380 bytes a0010054
- 00c08a4c ["CBRANCH", null, ["local:b7:8", "register:101:1"]]
+ 00c0c388 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00c08a4c bytes c0010054
+ 00c0c388 bytes c0010054
- 00c08a5c ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
- 00c08a5c ["CBRANCH", null, ["local:b7:8", "tmp:0:1"]]
+ 00c0c398 ["BOOL_NEGATE", "tmp:0:1", ["register:102:1"]]
+ 00c0c398 ["CBRANCH", null, ["local:b6:8", "tmp:0:1"]]
- 00c08a5c bytes 43010054
+ 00c0c398 bytes 43010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-099fedd4f01bdccc19e43ed4bf3d2ad8"></a>

### [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) → [`00c0c4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4dc.md) _ZNKSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_getES4_S4_RNS_8ios_baseERjRb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c0c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c768.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 82.98% / 新版 82.98%

CFGの説明率　旧版 56.25% / 新版 58.06%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 11件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_condition` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08ba8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08ba8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08bac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c08ba8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c08bac",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c08bb0",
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
      "00c0c4e4",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c0c4e8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c0c4ec",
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

- 旧版 [`00c08ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md#insn-00c08ba8) · [`00c08bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md#insn-00c08bac) · [`00c08bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md#insn-00c08bb0)

~~~diff
- 00c08ba8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c08ba8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c08ba8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00c08ba8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08ba8 bytes fd7b05a9
- 00c08bac ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c08bac ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c08bac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:60:8"]]
- 00c08bac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08bac bytes f85f06a9
- 00c08bb0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c08bb0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c08bb0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:70:8"]]
- 00c08bb0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08bb0 bytes f65707a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-278a9cb9b80fd6c4996d0d4c5db2a3f2"></a>

### [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md) → [`00c0c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c768.md) FUN_00c0c768

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 7件 [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) [`00c1478c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c1478c.md) [`00c148e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md) [`00c149a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c149a0.md) [`00c14af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14af0.md) · 呼出先 3件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md)
- 新版 呼出元 7件 [`00c0c4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0c4dc.md) [`00c180c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c180c8.md) [`00c18220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c18220.md) [`00c182dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c182dc.md) [`00c1842c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c18/00c1842c.md) · 呼出先 3件 [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ec70.md) [`00c62bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62bd0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 90.81% / 新版 90.81%

CFGの説明率　旧版 64.89% / 新版 65.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `store_condition` 1件, `unresolved_branch_alignment` 6件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08e3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08e3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c08e40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c08e3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c08e40",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c08e44",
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
      "00c0c778",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c0c77c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c0c780",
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

- 旧版 [`00c08e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08e3c) · [`00c08e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08e40) · [`00c08e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08e44)

~~~diff
- 00c08e3c ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00c08e3c ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00c08e3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 00c08e3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08e3c bytes fa670ca9
- 00c08e40 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c08e40 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c08e40 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 00c08e40 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08e40 bytes f85f0da9
- 00c08e44 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c08e44 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c08e44 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 00c08e44 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c08e44 bytes f6570ea9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d36650ba370ad490b85f41e371abd543"></a>

### [`00c092a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md) → [`00c0cbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0cbdc.md) FUN_00c0cbdc

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c09298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09298.md) · 呼出先 6件 [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0cbd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0c/00c0cbd4.md) · 呼出先 6件 [`00c3adbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 89.24% / 新版 89.24%

CFGの説明率　旧版 42.42% / 新版 42.42%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `return_value_candidate` 1件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c092b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c092b0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c092b4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c092b0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c092b4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c092b8",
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
      "00c0cbec",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c0cbf0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c0cbf4",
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

- 旧版 [`00c092b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c092b0) · [`00c092b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c092b4) · [`00c092b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c092b8)

~~~diff
- 00c092b0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00c092b0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00c092b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:150:8"]]
- 00c092b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c092b0 bytes fa6715a9
- 00c092b4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c092b4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c092b4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:160:8"]]
- 00c092b4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c092b4 bytes f85f16a9
- 00c092b8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c092b8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c092b8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:170:8"]]
- 00c092b8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c092b8 bytes f65717a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-880868af3bda86b0ae8f09a61a4d07e5"></a>

### [`00c096dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md) → [`00c0d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d018.md) FUN_00c0d018

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c096d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096d4.md) · 呼出先 6件 [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0d010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d010.md) · 呼出先 6件 [`00c3aee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 88.45% / 新版 88.45%

CFGの説明率　旧版 50.00% / 新版 49.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 13件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c097a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c099e8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c0d0dc"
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
      "unmatched:00c09724",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d084"
      ]
    ],
    [
      "unmatched:00c097a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x168]",
        null,
        null
      ]
    ],
    [
      "00c0d0fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c097dc"
      ]
    ]
  ],
  "added": [
    [
      "00c0d060",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d084"
      ]
    ],
    [
      "00c0d0dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x168]",
        null,
        null
      ]
    ],
    [
      "00c0d0fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d118"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c09724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c09724) · [`00c09780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c09780) · [`00c097a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c097a0)
- 新版 [`00c0d0bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d018.md#insn-00c0d0bc)

~~~diff
- 00c09724 ["CBRANCH", null, ["local:b6:8", "register:101:1"]]
- 00c09724 bytes 20010054
- 00c09780 ["INT_ADD", "register:40f0:8", ["const:c09780:8", "const:4:8"]]
- 00c09780 ["CALL", null, ["callee:00c60ac0:8"]]
+ 00c0d0bc ["INT_ADD", "register:40f0:8", ["const:c0d0bc:8", "const:4:8"]]
+ 00c0d0bc ["CALL", null, ["callee:00c60ac0:8"]]
- 00c09780 bytes 884e0194
+ 00c0d0bc bytes 814e0194
- 00c097a0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:28:8"]]
- 00c097a0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4050:8"]]
- 00c097a0 bytes ea1700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c0b3c9e41146173442d6950c9ce11f7"></a>

### [`00c09b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md) → [`00c0d454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d454.md) FUN_00c0d454

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c09b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b10.md) · 呼出先 6件 [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)
- 新版 呼出元 1件 [`00c0d44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0d/00c0d44c.md) · 呼出先 6件 [`00c3b00c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b00c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) [`00c63180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63180.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 87.25% / 新版 87.25%

CFGの説明率　旧版 52.34% / 新版 49.56%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_condition` 3件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c09b5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c0d498"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c09c7c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c09b5c",
      "WRITE",
      [
        "storage",
        "Stack[-0x180]",
        null,
        null
      ]
    ],
    [
      "00c0d568",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c09c80"
      ]
    ],
    [
      "00c0d590",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c09c80"
      ]
    ]
  ],
  "added": [
    [
      "00c0d498",
      "WRITE",
      [
        "storage",
        "Stack[-0x180]",
        null,
        null
      ]
    ],
    [
      "00c0d568",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d5bc"
      ]
    ],
    [
      "00c0d590",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c0d5bc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c09b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09b5c) · [`00c09c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09c7c) · [`00c09c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09c94)

~~~diff
- 00c09b5c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c09b5c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:8"]]
- 00c09b5c bytes e50b00f9
- 00c09c7c ["CBRANCH", null, ["local:b42:8", "register:101:1"]]
- 00c09c7c bytes 400a0054
- 00c09c94 ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00c09c94 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c09c94 ["COPY", "tmp:0:8", ["register:4048:8"]]
- 00c09c94 ["COPY", "register:40c8:8", ["tmp:0:8"]]
- 00c09c94 bytes 5901899a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cff4f234446a094d44123b4e3060db8b"></a>

### [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) → [`00c0f184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md) _ZNKSt6__ndk17num_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_getES4_S4_RNS_8ios_baseERjRPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 12件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c0bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c0f878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_destination, store_value

命令の説明率　旧版 95.83% / 新版 95.83%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件, `store_destination` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0f1d0",
      "incomplete_value": true,
      "site": "00c0f1d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c0b894",
      "incomplete_value": true,
      "site": "00c0b894",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 12,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c0f64c",
      "incomplete_value": true,
      "site": "00c0f64c",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0bd10",
      "incomplete_value": true,
      "site": "00c0bd10",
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
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 33,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "00c0f1d8",
      "incomplete_value": true,
      "site": "00c0f1dc",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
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
      "definition_site": "00c0b89c",
      "incomplete_value": true,
      "site": "00c0b8a0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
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
      "00c0f1c8",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "00c0f1d0",
      "DATA",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0f1d4",
      "READ",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0f1c8",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c0f1d0",
      "DATA",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0f1d4",
      "READ",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md#insn-00c0b8c8) · [`00c0b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md#insn-00c0b908) · [`00c0bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md#insn-00c0bc10)
- 新版 [`00c0f204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md#insn-00c0f204) · [`00c0f244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md#insn-00c0f244) · [`00c0f54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f184.md#insn-00c0f54c)

~~~diff
- 00c0b8c8 ["INT_ADD", "register:40f0:8", ["const:c0b8c8:8", "const:4:8"]]
- 00c0b8c8 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c0f204 ["INT_ADD", "register:40f0:8", ["const:c0f204:8", "const:4:8"]]
+ 00c0f204 ["CALL", null, ["callee:00c62b30:8"]]
- 00c0b8c8 bytes 524e0194
+ 00c0f204 bytes 4b4e0194
- 00c0b908 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0b908 ["INT_ADD", "register:40f0:8", ["const:c0b908:8", "const:4:8"]]
- 00c0b908 ["CALLIND", null, ["register:0:8"]]
+ 00c0f244 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0f244 ["INT_ADD", "register:40f0:8", ["const:c0f244:8", "const:4:8"]]
+ 00c0f244 ["CALLIND", null, ["register:0:8"]]
- 00c0b908 bytes 00013fd6
+ 00c0f244 bytes 00013fd6
- 00c0bc10 ["INT_ADD", "register:40f0:8", ["const:c0bc10:8", "const:4:8"]]
- 00c0bc10 ["CALL", null, ["callee:00c0f878:8"]]
+ 00c0f54c ["INT_ADD", "register:40f0:8", ["const:c0f54c:8", "const:4:8"]]
+ 00c0f54c ["CALL", null, ["callee:00c0f878:8"]]
- 00c0bc10 bytes cb000094
+ 00c0f54c bytes cb000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eef6f7b23d9730dab973e42cb2e7b972"></a>

### [`00c0bff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bff0.md) → [`00c0f92c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f92c.md) _ZNSt6__ndk16__clocEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c5e550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e550.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c61e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61e70.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate, store_destination

命令の説明率　旧版 71.43% / 新版 71.43%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c0f988",
      "incomplete_value": true,
      "site": "00c0f988",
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
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0c04c",
      "incomplete_value": true,
      "site": "00c0c04c",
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
            "const:fd8:8"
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
      "definition_site": "00c0f968",
      "incomplete_value": false,
      "site": "00c0f96c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0c02c",
      "incomplete_value": false,
      "site": "00c0c030",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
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
      "definition_site": "00c0f978",
      "incomplete_value": false,
      "site": "00c0f984",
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
            "const:f4c:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0c03c",
      "incomplete_value": false,
      "site": "00c0c048",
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
            "const:16c:8"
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
      "00c0f948",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0f950",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0f968",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c0f948",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c0f950",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c0f968",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0c030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bff0.md#insn-00c0c030) · [`00c0c048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bff0.md#insn-00c0c048) · [`00c0c04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bff0.md#insn-00c0c04c)
- 新版 [`00c0f96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f92c.md#insn-00c0f96c) · [`00c0f984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f92c.md#insn-00c0f984) · [`00c0f988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f92c.md#insn-00c0f988)

~~~diff
- 00c0c030 ["INT_ADD", "register:40f0:8", ["const:c0c030:8", "const:4:8"]]
- 00c0c030 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c0f96c ["INT_ADD", "register:40f0:8", ["const:c0f96c:8", "const:4:8"]]
+ 00c0f96c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c0c030 bytes 54340194
+ 00c0f96c bytes 4d340194
- 00c0c048 ["INT_ADD", "register:40f0:8", ["const:c0c048:8", "const:4:8"]]
- 00c0c048 ["CALL", null, ["callee:00c61e70:8"]]
+ 00c0f984 ["INT_ADD", "register:40f0:8", ["const:c0f984:8", "const:4:8"]]
+ 00c0f984 ["CALL", null, ["callee:00c61e70:8"]]
- 00c0c048 bytes 42490194
+ 00c0f984 bytes 3b490194
- 00c0c04c ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:fd8:8"]]
- 00c0c04c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
+ 00c0f988 ["INT_ADD", "tmp:0:8", ["register:4098:8", "const:e48:8"]]
+ 00c0f988 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4000:8"]]
- 00c0c04c bytes 60ee07f9
+ 00c0f988 bytes 602607f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6854e15b6fd4bc7d337b2b6ec2148f35"></a>

### [`00c0c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md) → [`00c0f9b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f9b4.md) _ZNKSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_getES4_S4_RNS_8ios_baseERjRb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 7件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c0fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0fc40.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_target, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 90.07% / 新版 90.07%

CFGの説明率　旧版 80.00% / 新版 80.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `call_target` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 2件

アドレスに依存する影響 `branch_value` 2件, `call_argument_candidate` 2件, `store_condition` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c0fa38",
      "incomplete_value": true,
      "site": "00c0fa38",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0c0fc",
      "incomplete_value": true,
      "site": "00c0c0fc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
      "definition_site": "00c0fab0",
      "incomplete_value": true,
      "site": "00c0fab0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0c174",
      "incomplete_value": true,
      "site": "00c0c174",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ef8:8"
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
      "site": "00c0c18c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c0fa30",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c0fa38",
      "DATA",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0fa3c",
      "READ",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c0fa30",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c0fa38",
      "DATA",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c0fa3c",
      "READ",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md#insn-00c0c130) · [`00c0c180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md#insn-00c0c180) · [`00c0c18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md#insn-00c0c18c)
- 新版 [`00c0fa6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f9b4.md#insn-00c0fa6c) · [`00c0fabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f9b4.md#insn-00c0fabc)

~~~diff
- 00c0c130 ["INT_ADD", "register:40f0:8", ["const:c0c130:8", "const:4:8"]]
- 00c0c130 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c0fa6c ["INT_ADD", "register:40f0:8", ["const:c0fa6c:8", "const:4:8"]]
+ 00c0fa6c ["CALL", null, ["callee:00c62b30:8"]]
- 00c0c130 bytes 384c0194
+ 00c0fa6c bytes 314c0194
- 00c0c180 ["CBRANCH", null, ["local:b10:8", "register:101:1"]]
+ 00c0fabc ["CBRANCH", null, ["local:b11:8", "register:101:1"]]
- 00c0c180 bytes 60010054
+ 00c0fabc bytes 60010054
- 00c0c18c ["COPY", "tmp:0:8", ["register:8:8"]]
- 00c0c18c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c0c18c bytes e80300f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0155719935eb36263a2251668b4997d"></a>

### [`00c0c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md) → [`00c100bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c100bc.md) FUN_00c100bc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0c778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c778.md) · 呼出先 6件 [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c100b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c100b4.md) · 呼出先 6件 [`00c3adbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3adbc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, return_value_candidate, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.85% / 新版 81.85%

CFGの説明率　旧版 43.62% / 新版 43.16%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `return_value_candidate` 1件, `store_condition` 2件, `unresolved_branch_alignment` 13件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0c9b4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c102f0"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0c86c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0c86c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c101c4"
      ]
    ],
    [
      "00c101b0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0c898"
      ]
    ],
    [
      "00c101b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0c8a8"
      ]
    ]
  ],
  "added": [
    [
      "00c101a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c101c4"
      ]
    ],
    [
      "00c101b0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00c101d4"
      ]
    ],
    [
      "00c101b8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c101e4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c86c) · [`00c0c894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c894) · [`00c0c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c8a0)

~~~diff
- 00c0c86c ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00c0c86c bytes e0000054
- 00c0c894 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0c894 ["INT_ADD", "register:40f0:8", ["const:c0c894:8", "const:4:8"]]
- 00c0c894 ["CALLIND", null, ["register:0:8"]]
- 00c0c894 bytes 00013fd6
- 00c0c8a0 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c0c8a0 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00c0c8a0 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c0c8a0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0c8a0 bytes f503959a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74eccaef0427bd0e7864748b38793996"></a>

### [`00c0cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md) → [`00c104ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c104ec.md) FUN_00c104ec

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cba8.md) · 呼出先 6件 [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c104e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c104e4.md) · 呼出先 6件 [`00c3aee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3aee4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 79.84% / 新版 79.84%

CFGの説明率　旧版 37.86% / 新版 38.24%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `store_condition` 1件, `unresolved_branch_alignment` 10件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 13件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cbb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cbb8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0cbbc"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0cbb8",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0cbbc",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0cbc0",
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
      "00c104f4",
      "WRITE",
      [
        "storage",
        "Stack[-0x60]",
        null,
        null
      ]
    ],
    [
      "00c104f8",
      "WRITE",
      [
        "storage",
        "Stack[-0x50]",
        null,
        null
      ]
    ],
    [
      "00c104fc",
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

- 旧版 [`00c0cbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0cbb8) · [`00c0cbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0cbbc) · [`00c0cbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0cbc0)

~~~diff
- 00c0cbb8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c0cbb8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c0cbb8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:180:8"]]
- 00c0cbb8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cbb8 bytes fd7b18a9
- 00c0cbbc ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00c0cbbc ["COPY", "tmp:1:8", ["register:40d8:8"]]
- 00c0cbbc ["INT_ADD", "tmp:2:8", ["register:8:8", "const:190:8"]]
- 00c0cbbc ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cbbc bytes fc6f19a9
- 00c0cbc0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00c0cbc0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00c0cbc0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:1a0:8"]]
- 00c0cbc0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0cbc0 bytes fa671aa9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0876eb66f68248a119bcbe1a87b79d3b"></a>

### [`00c0d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md) → [`00c10d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c10d4c.md) FUN_00c10d4c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0d408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d408.md) · 呼出先 6件 [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c10d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c10d44.md) · 呼出先 6件 [`00c3b164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b164.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 85.89% / 新版 85.89%

CFGの説明率　旧版 53.68% / 新版 53.12%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0d450"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c10d8c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0d454"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0d450",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0d454",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c10db4"
      ]
    ],
    [
      "unmatched:00c0d4fc",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c10e54"
      ]
    ]
  ],
  "added": [
    [
      "00c10d8c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1d0]",
        null,
        null
      ]
    ],
    [
      "00c10d90",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c10db4"
      ]
    ],
    [
      "00c10e38",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c10e54"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0d450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d450) · [`00c0d454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d454) · [`00c0d498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d498)
- 新版 [`00c10dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c10/00c10d4c.md#insn-00c10dd4)

~~~diff
- 00c0d450 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c0d450 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4028:8"]]
- 00c0d450 bytes e50b00f9
- 00c0d454 ["CBRANCH", null, ["local:b5:8", "register:101:1"]]
- 00c0d454 bytes 20010054
- 00c0d498 ["INT_ADD", "register:40f0:8", ["const:c0d498:8", "const:4:8"]]
- 00c0d498 ["CALL", null, ["callee:00c631e0:8"]]
+ 00c10dd4 ["INT_ADD", "register:40f0:8", ["const:c10dd4:8", "const:4:8"]]
+ 00c10dd4 ["CALL", null, ["callee:00c631e0:8"]]
- 00c0d498 bytes 0a490194
+ 00c10dd4 bytes 03490194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23dbd9ef4192ba3d2c75203d6e49d9ce"></a>

### [`00c0dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md) → [`00c115ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c115ac.md) FUN_00c115ac

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0dc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc68.md) · 呼出先 6件 [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)
- 新版 呼出元 1件 [`00c115a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c115a4.md) · 呼出先 6件 [`00c3b400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b400.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment

命令の説明率　旧版 85.89% / 新版 85.89%

CFGの説明率　旧版 56.04% / 新版 54.84%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 2件, `unresolved_branch_alignment` 9件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0dd5c"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0dd90"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0dd94"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0dd5c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c116b4"
      ]
    ],
    [
      "00c116a0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0dd88"
      ]
    ],
    [
      "00c116a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0dd98"
      ]
    ]
  ],
  "added": [
    [
      "00c11698",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c116b4"
      ]
    ],
    [
      "00c116a0",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00c116c4"
      ]
    ],
    [
      "00c116a8",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c116d4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0dd5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dd5c) · [`00c0dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dd84) · [`00c0dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dd90)

~~~diff
- 00c0dd5c ["CBRANCH", null, ["local:b15:8", "register:101:1"]]
- 00c0dd5c bytes e0000054
- 00c0dd84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0dd84 ["INT_ADD", "register:40f0:8", ["const:c0dd84:8", "const:4:8"]]
- 00c0dd84 ["CALLIND", null, ["register:0:8"]]
- 00c0dd84 bytes 00013fd6
- 00c0dd90 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c0dd90 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00c0dd90 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c0dd90 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0dd90 bytes f503959a
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ecd47555b280516d7ff07159f8427a5"></a>

### [`00c0e098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e098.md) → [`00c119d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119d4.md) _ZNKSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_getES4_S4_RNS_8ios_baseERjRf

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `compiler_shape_candidate`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c119dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119dc.md)

変更の種類 cfg_edge_inventory

命令の説明率　旧版 0.00% / 新版 0.00%

CFGの説明率　旧版 0.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0e09c",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c119dc"
      ]
    ]
  ],
  "added": [
    [
      "00c119d8",
      "UNCONDITIONAL_CALL",
      [
        "mapped_function",
        "00c119dc"
      ]
    ]
  ]
}
~~~


<a id="compare-b44ec3c37a0f2b9580e9279832e19c1d"></a>

### [`00c0e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md) → [`00c119dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119dc.md) FUN_00c119dc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c0e098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e098.md) · 呼出先 6件 [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)
- 新版 呼出元 1件 [`00c119d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119d4.md) · 呼出先 6件 [`00c3b548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3b/00c3b548.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ac0.md) [`00c63190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63190.md) [`00c63200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63200.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.41% / 新版 77.41%

CFGの説明率　旧版 48.35% / 新版 50.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `unresolved_branch_alignment` 11件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0e0e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0e0e0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0e150"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0e0e0",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f0]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0e160",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c11ab8"
      ]
    ],
    [
      "00c11aa4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "unmatched:00c0e18c"
      ]
    ]
  ],
  "added": [
    [
      "00c11a1c",
      "WRITE",
      [
        "storage",
        "Stack[-0x1f0]",
        null,
        null
      ]
    ],
    [
      "00c11a9c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c11ab8"
      ]
    ],
    [
      "00c11aa4",
      "UNCONDITIONAL_JUMP",
      [
        "local_branch",
        "00c11ac8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e0e0) · [`00c0e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e0ec) · [`00c0e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e150)
- 新版 [`00c11a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c11/00c119dc.md#insn-00c11a28)

~~~diff
- 00c0e0e0 ["COPY", "tmp:0:8", ["register:4028:8"]]
- 00c0e0e0 ["COPY", "tmp:1:8", ["register:4020:8"]]
- 00c0e0e0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c0e0e0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0e0e0 bytes e51302a9
- 00c0e0ec ["INT_ADD", "register:40f0:8", ["const:c0e0ec:8", "const:4:8"]]
- 00c0e0ec ["CALL", null, ["callee:00c63200:8"]]
+ 00c11a28 ["INT_ADD", "register:40f0:8", ["const:c11a28:8", "const:4:8"]]
+ 00c11a28 ["CALL", null, ["callee:00c63200:8"]]
- 00c0e0ec bytes fd450194
+ 00c11a28 bytes f6450194
- 00c0e150 ["INT_ADD", "tmp:0:8", ["register:40a8:8", "const:18:8"]]
- 00c0e150 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c0e150 bytes a80e00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-597ee340c4e4966a75d7ca51ce4cabc6"></a>

### [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) → [`00c125f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c125f8.md) _ZNKSt6__ndk17num_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_getES4_S4_RNS_8ios_baseERjRPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 12件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c0bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 0件  · 呼出先 12件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c0f878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0f/00c0f878.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_condition_or_target, branch_value, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 74.11% / 新版 74.11%

CFGの説明率　旧版 47.83% / 新版 48.67%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 15件, `unresolved_call_alignment` 5件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 5件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c12644",
      "incomplete_value": true,
      "site": "00c12644",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0ed08",
      "incomplete_value": true,
      "site": "00c0ed08",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0eefc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0ef0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c1263c",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c12644",
      "DATA",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c12648",
      "READ",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c1263c",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c12644",
      "DATA",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c12648",
      "READ",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0ede4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md#insn-00c0ede4) · [`00c0ee18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md#insn-00c0ee18) · [`00c0ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md#insn-00c0ee1c)

~~~diff
- 00c0ede4 ["CBRANCH", null, ["local:b12:8", "register:101:1"]]
- 00c0ede4 bytes e0000054
- 00c0ee18 ["COPY", "tmp:0:8", ["const:0:8"]]
- 00c0ee18 ["COPY", "tmp:1:8", ["tmp:0:8"]]
- 00c0ee18 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c0ee18 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0ee18 bytes f503959a
- 00c0ee1c ["INT_EQUAL", "tmp:0:1", ["register:40a0:8", "const:0:8"]]
- 00c0ee1c ["CBRANCH", null, ["local:b10:8", "tmp:0:1"]]
- 00c0ee1c bytes f4feffb4
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60c80e815ad8e3872b956ab426675b7f"></a>

### [`00c0f3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md) → [`00c12cdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c12cdc.md) _ZNSt6__ndk19__num_getIcE19__stage2_float_prepERNS_8ios_baseEPcRcS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md) · 呼出先 5件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 1件 [`00c631a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631a0.md) · 呼出先 5件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 56.25% / 新版 56.25%

CFGの説明率　旧版 8.70% / 新版 8.70%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 14件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f3a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f3a8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f3ac"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0f3a8",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f3ac",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f3b0",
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
      "00c12ce4",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c12ce8",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c12cec",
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

- 旧版 [`00c0f3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md#insn-00c0f3a8) · [`00c0f3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md#insn-00c0f3ac) · [`00c0f3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f3a0.md#insn-00c0f3b0)

~~~diff
- 00c0f3a8 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c0f3a8 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c0f3a8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c0f3a8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f3a8 bytes fd7b02a9
- 00c0f3ac ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c0f3ac ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c0f3ac ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00c0f3ac ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f3ac bytes f85f03a9
- 00c0f3b0 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c0f3b0 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0f3b0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00c0f3b0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f3b0 bytes f65704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-022bcc0689696568f1eba51ff43aaa47"></a>

### [`00c0f538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f538.md) → [`00c12e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c12/00c12e74.md) _ZNSt6__ndk19__num_getIcE19__stage2_float_loopEcRbRcPcRS4_ccRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSE_RjS4_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f890.md) · 呼出先 1件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md)
- 新版 呼出元 1件 [`00c631b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631b0.md) · 呼出先 1件 [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 69.81% / 新版 69.81%

CFGの説明率　旧版 10.17% / 新版 9.68%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 8件, `unresolved_branch_alignment` 11件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 11件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f548"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f548"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f54c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0f548",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f54c",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f550",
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
      "00c12e84",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c12e88",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c12e8c",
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

- 旧版 [`00c0f548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f538.md#insn-00c0f548) · [`00c0f54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f538.md#insn-00c0f54c) · [`00c0f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f538.md#insn-00c0f550)

~~~diff
- 00c0f548 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c0f548 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c0f548 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:30:8"]]
- 00c0f548 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f548 bytes f85f03a9
- 00c0f54c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c0f54c ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0f54c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00c0f54c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f54c bytes f65704a9
- 00c0f550 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c0f550 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c0f550 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00c0f550 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f550 bytes f44f05a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59705fd65b0b59bad564c594cd7d4fd2"></a>

### [`00c0f7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f7b4.md) → [`00c130f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c130f0.md) _ZNSt6__ndk19__num_getIcE17__stage2_int_prepERNS_8ios_baseEPcRc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) · 呼出先 5件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 1件 [`00c63170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63170.md) · 呼出先 5件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 6.90% / 新版 7.41%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 8件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f7c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f7c8"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f7f0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0f7c8",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0f7e8",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00c0f7ec",
      "READ",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c13104",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c13124",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "00c13128",
      "READ",
      [
        "storage",
        "Stack[-0x58]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0f7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f7b4.md#insn-00c0f7c8) · [`00c0f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f7b4.md#insn-00c0f7f0) · [`00c0f7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f7b4.md#insn-00c0f7fc)

~~~diff
- 00c0f7c8 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c0f7c8 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c0f7c8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:50:8"]]
- 00c0f7c8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0f7c8 bytes f44f05a9
- 00c0f7f0 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:10:8"]]
- 00c0f7f0 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00c0f7f0 bytes f70b00f9
- 00c0f7fc ["CBRANCH", null, ["local:b14:8", "register:101:1"]]
- 00c0f7fc bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2082f462897874d28a8b0a06219ca353"></a>

### [`00c0f934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f934.md) → [`00c13270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13270.md) _ZNSt6__ndk19__num_getIwE19__stage2_float_prepERNS_8ios_baseEPwRwS5_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md) · 呼出先 5件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 1件 [`00c63200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63200.md) · 呼出先 5件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_value, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.21% / 新版 80.21%

CFGの説明率　旧版 56.25% / 新版 56.25%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 1件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c132a8",
      "incomplete_value": true,
      "site": "00c132b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c0f96c",
      "incomplete_value": true,
      "site": "00c0f974",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e70:8"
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
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0f9f4"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fa0c"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c132a8",
      "READ",
      [
        "storage",
        "00c9ce70",
        null,
        "pointer"
      ]
    ],
    [
      "00c132b0",
      "DATA",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c132b4",
      "READ",
      [
        "storage",
        "01129148",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c132a8",
      "READ",
      [
        "storage",
        "00ca0b90",
        null,
        "pointer"
      ]
    ],
    [
      "00c132b0",
      "DATA",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c132b4",
      "READ",
      [
        "storage",
        "01157fb8",
        "_ZNSt6__ndk15ctypeIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0f9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f934.md#insn-00c0f9a8) · [`00c0f9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f934.md#insn-00c0f9e4) · [`00c0f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0f934.md#insn-00c0f9f4)
- 新版 [`00c132e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13270.md#insn-00c132e4)

~~~diff
- 00c0f9a8 ["INT_ADD", "register:40f0:8", ["const:c0f9a8:8", "const:4:8"]]
- 00c0f9a8 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c132e4 ["INT_ADD", "register:40f0:8", ["const:c132e4:8", "const:4:8"]]
+ 00c132e4 ["CALL", null, ["callee:00c62b30:8"]]
- 00c0f9a8 bytes 1a3e0194
+ 00c132e4 bytes 133e0194
- 00c0f9e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0f9e4 ["INT_ADD", "register:40f0:8", ["const:c0f9e4:8", "const:4:8"]]
- 00c0f9e4 ["CALLIND", null, ["register:0:8"]]
- 00c0f9e4 bytes 00013fd6
- 00c0f9f4 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:8:8"]]
- 00c0f9f4 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00c0f9f4 bytes f70700f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0940e57eb1319d35ca29b0aff54fce25"></a>

### [`00c0facc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0facc.md) → [`00c13408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13408.md) _ZNSt6__ndk19__num_getIwE19__stage2_float_loopEwRbRcPcRS4_wwRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPjRSE_RjPw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8f0.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)
- 新版 呼出元 1件 [`00c63210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c63210.md) · 呼出先 1件 [`00c5d0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0a0.md)

変更の種類 branch_condition_or_target, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment

命令の説明率　旧版 94.16% / 新版 94.16%

CFGの説明率　旧版 59.57% / 新版 56.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_condition` 4件, `unresolved_branch_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fc30"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fcf8"
    }
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fd20"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0fc20",
      "READ",
      [
        "storage",
        "00c9cef0",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00c0fc28",
      "DATA",
      [
        "storage",
        "00310f1e",
        "_ZNSt6__ndk114__num_get_base5__srcE",
        "string"
      ]
    ],
    [
      "unmatched:00c0fc30",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c135c8"
      ]
    ]
  ],
  "added": [
    [
      "00c1355c",
      "READ",
      [
        "storage",
        "00ca0c10",
        null,
        "pointer"
      ]
    ],
    [
      "00c13564",
      "DATA",
      [
        "storage",
        "00312476",
        "_ZNSt6__ndk114__num_get_base5__srcE",
        "string"
      ]
    ],
    [
      "00c1356c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c135c8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c0fc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0facc.md#insn-00c0fc30) · [`00c0fcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0facc.md#insn-00c0fcf8) · [`00c0fd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0facc.md#insn-00c0fd20)

~~~diff
- 00c0fc30 ["CBRANCH", null, ["local:b19:8", "register:101:1"]]
- 00c0fc30 bytes e0020054
- 00c0fcf8 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c0fcf8 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00c0fcf8 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00c0fcf8 ["CBRANCH", null, ["local:b28:8", "tmp:2:1"]]
- 00c0fcf8 bytes 8c000054
- 00c0fd20 ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c0fd20 ["INT_EQUAL", "tmp:1:1", ["register:100:1", "register:103:1"]]
- 00c0fd20 ["BOOL_AND", "tmp:2:1", ["tmp:0:1", "tmp:1:1"]]
- 00c0fd20 ["CBRANCH", null, ["local:b13:8", "tmp:2:1"]]
- 00c0fd20 bytes ccf6ff54
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ca191412d431ab6d2c74afa254e89c4"></a>

### [`00c0fd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0fd34.md) → [`00c13670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13670.md) _ZNSt6__ndk19__num_getIwE17__stage2_int_prepERNS_8ios_baseEPwRw

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md) · 呼出先 5件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5f210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f210.md)
- 新版 呼出元 1件 [`00c631e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c63/00c631e0.md) · 呼出先 5件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md) [`00c62b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62b30.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 51.11% / 新版 51.11%

CFGの説明率　旧版 14.29% / 新版 15.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `unresolved_branch_alignment` 3件, `unresolved_call_alignment` 2件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 13件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fd3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fd3c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0fd40"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c0fd3c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0fd40",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c0fd44",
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
      "00c13678",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c1367c",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c13680",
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

- 旧版 [`00c0fd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0fd34.md#insn-00c0fd3c) · [`00c0fd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0fd34.md#insn-00c0fd40) · [`00c0fd44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0fd34.md#insn-00c0fd44)

~~~diff
- 00c0fd3c ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c0fd3c ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c0fd3c ["INT_ADD", "tmp:2:8", ["register:8:8", "const:20:8"]]
- 00c0fd3c ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0fd3c bytes fd7b02a9
- 00c0fd40 ["INT_ADD", "tmp:0:8", ["register:8:8", "const:30:8"]]
- 00c0fd40 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40b8:8"]]
- 00c0fd40 bytes f71b00f9
- 00c0fd44 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c0fd44 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c0fd44 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:40:8"]]
- 00c0fd44 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c0fd44 bytes f65704a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e605277de6cd88f700614fa66b9bdbcf"></a>

### [`00c0feb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0feb4.md) → [`00c137f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c137f0.md) _ZNKSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_putES4_RNS_8ios_baseEcb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 75.00% / 新版 75.00%

CFGの説明率　旧版 25.81% / 新版 25.81%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_condition` 2件, `unresolved_branch_alignment` 6件, `unresolved_store_alignment` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0ff1c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0ff34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c0ff38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c13850",
      "READ",
      [
        "storage",
        "00c9cee8",
        null,
        "pointer"
      ]
    ],
    [
      "unmatched:00c0ff1c",
      "DATA",
      [
        "storage",
        "011291c8",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ],
    [
      "unmatched:00c0ff1c",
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
      "00c13850",
      "READ",
      [
        "storage",
        "00ca0c08",
        null,
        "pointer"
      ]
    ],
    [
      "00c13858",
      "DATA",
      [
        "storage",
        "01158038",
        "_ZNSt6__ndk18numpunctIcE2idE",
        "undefined8"
      ]
    ],
    [
      "00c13858",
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

- 旧版 [`00c0ff0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0feb4.md#insn-00c0ff0c) · [`00c0ff1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0feb4.md#insn-00c0ff1c) · [`00c0ff28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0f/00c0feb4.md#insn-00c0ff28)
- 新版 [`00c13848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c137f0.md#insn-00c13848)

~~~diff
- 00c0ff0c ["INT_ADD", "register:40f0:8", ["const:c0ff0c:8", "const:4:8"]]
- 00c0ff0c ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c13848 ["INT_ADD", "register:40f0:8", ["const:c13848:8", "const:4:8"]]
+ 00c13848 ["CALL", null, ["callee:00c5cec0:8"]]
- 00c0ff0c bytes a5250194
+ 00c13848 bytes 9e250194
- 00c0ff1c ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c0ff1c ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff0:8"]]
- 00c0ff1c ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00c0ff1c bytes b6031ff8
- 00c0ff28 ["CBRANCH", null, ["local:b8:8", "register:101:1"]]
- 00c0ff28 bytes 60010054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a8f3d9accec5d23f46f4c2612d42ed4"></a>

### [`00c10094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md) → [`00c139d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139d0.md) FUN_00c139d0

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c10084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10084.md) · 呼出先 8件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c139c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139c0.md) · 呼出先 8件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c13bcc",
      "incomplete_value": true,
      "site": "00c13bcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c10290",
      "incomplete_value": true,
      "site": "00c10290",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:fd8:8"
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
      "definition_site": "00c13ab0",
      "incomplete_value": true,
      "site": "00c13ac8",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c10174",
      "incomplete_value": true,
      "site": "00c1018c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c13bac",
      "incomplete_value": false,
      "site": "00c13bb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c10270",
      "incomplete_value": false,
      "site": "00c10274",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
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
      "00c13aa4",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13ab0",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c13bac",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c13aa4",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13ab0",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c13bac",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c1018c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md#insn-00c1018c) · [`00c10274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md#insn-00c10274) · [`00c1028c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md#insn-00c1028c)
- 新版 [`00c13ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139d0.md#insn-00c13ac8) · [`00c13bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139d0.md#insn-00c13bb0) · [`00c13bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c139d0.md#insn-00c13bc8)

~~~diff
- 00c1018c ["INT_ADD", "register:40f0:8", ["const:c1018c:8", "const:4:8"]]
- 00c1018c ["CALL", null, ["callee:00c14df4:8"]]
+ 00c13ac8 ["INT_ADD", "register:40f0:8", ["const:c13ac8:8", "const:4:8"]]
+ 00c13ac8 ["CALL", null, ["callee:00c14df4:8"]]
- 00c1018c bytes cb040094
+ 00c13ac8 bytes cb040094
- 00c10274 ["INT_ADD", "register:40f0:8", ["const:c10274:8", "const:4:8"]]
- 00c10274 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c13bb0 ["INT_ADD", "register:40f0:8", ["const:c13bb0:8", "const:4:8"]]
+ 00c13bb0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c10274 bytes c3230194
+ 00c13bb0 bytes bc230194
- 00c1028c ["INT_ADD", "register:40f0:8", ["const:c1028c:8", "const:4:8"]]
- 00c1028c ["CALL", null, ["callee:00c61e70:8"]]
+ 00c13bc8 ["INT_ADD", "register:40f0:8", ["const:c13bc8:8", "const:4:8"]]
+ 00c13bc8 ["CALL", null, ["callee:00c61e70:8"]]
- 00c1028c bytes b1380194
+ 00c13bc8 bytes aa380194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5df25f18af2249700925753c880c939"></a>

### [`00c102e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md) → [`00c13c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13c1c.md) FUN_00c13c1c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c102d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102d0.md) · 呼出先 8件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c13c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13c0c.md) · 呼出先 8件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.36% / 新版 86.36%

CFGの説明率　旧版 82.61% / 新版 84.44%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c104dc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c13e18"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10394"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c13cf0",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13cfc",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00c104bc",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c13cf0",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13cfc",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c13df8",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c10394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md#insn-00c10394) · [`00c103d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md#insn-00c103d8) · [`00c104c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md#insn-00c104c0)
- 新版 [`00c13d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13c1c.md#insn-00c13d14)

~~~diff
- 00c10394 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00c10394 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c10394 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00c10394 ["INT_ZEXT", "register:4048:8", ["tmp:0:4"]]
- 00c10394 bytes 4901891a
- 00c103d8 ["INT_ADD", "register:40f0:8", ["const:c103d8:8", "const:4:8"]]
- 00c103d8 ["CALL", null, ["callee:00c14df4:8"]]
+ 00c13d14 ["INT_ADD", "register:40f0:8", ["const:c13d14:8", "const:4:8"]]
+ 00c13d14 ["CALL", null, ["callee:00c14df4:8"]]
- 00c103d8 bytes 38040094
+ 00c13d14 bytes 38040094
- 00c104c0 ["INT_ADD", "register:40f0:8", ["const:c104c0:8", "const:4:8"]]
- 00c104c0 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c104c0 bytes 30230194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b92e6cfa448a9fd068bb8d8550773217"></a>

### [`00c1052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md) → [`00c13e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13e68.md) FUN_00c13e68

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c1051c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1051c.md) · 呼出先 8件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c13e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13e58.md) · 呼出先 8件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.40% / 新版 86.40%

CFGの説明率　旧版 89.74% / 新版 85.37%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_call_alignment` 2件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10560"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1070c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c13e9c"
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
      "unmatched:00c10560",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00c13f20",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13f2c",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c13e9c",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00c13f20",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c13f2c",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c10560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md#insn-00c10560) · [`00c10608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md#insn-00c10608) · [`00c106f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md#insn-00c106f0)
- 新版 [`00c13f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13e68.md#insn-00c13f44) · [`00c1402c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c13/00c13e68.md#insn-00c1402c)

~~~diff
- 00c10560 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:18:8"]]
- 00c10560 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c10560 bytes a80f00f9
- 00c10608 ["INT_ADD", "register:40f0:8", ["const:c10608:8", "const:4:8"]]
- 00c10608 ["CALL", null, ["callee:00c14df4:8"]]
+ 00c13f44 ["INT_ADD", "register:40f0:8", ["const:c13f44:8", "const:4:8"]]
+ 00c13f44 ["CALL", null, ["callee:00c14df4:8"]]
- 00c10608 bytes ac030094
+ 00c13f44 bytes ac030094
- 00c106f0 ["INT_ADD", "register:40f0:8", ["const:c106f0:8", "const:4:8"]]
- 00c106f0 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c1402c ["INT_ADD", "register:40f0:8", ["const:c1402c:8", "const:4:8"]]
+ 00c1402c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c106f0 bytes a4220194
+ 00c1402c bytes 9d220194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e58bb0728ad6805bcb72bd981fa2f24"></a>

### [`00c1075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md) → [`00c14098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14098.md) FUN_00c14098

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c1074c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1074c.md) · 呼出先 8件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c14088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14088.md) · 呼出先 8件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 83.20% / 新版 83.20%

CFGの説明率　旧版 47.92% / 新版 47.92%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10790"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1093c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c140cc"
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
      "unmatched:00c10790",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00c14150",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00c10820",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c140cc",
      "WRITE",
      [
        "storage",
        "Stack[-0x28]",
        null,
        null
      ]
    ],
    [
      "00c14150",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c1415c",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c10790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md#insn-00c10790) · [`00c10838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md#insn-00c10838) · [`00c1085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md#insn-00c1085c)
- 新版 [`00c14174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14098.md#insn-00c14174)

~~~diff
- 00c10790 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:18:8"]]
- 00c10790 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c10790 bytes a80f00f9
- 00c10838 ["INT_ADD", "register:40f0:8", ["const:c10838:8", "const:4:8"]]
- 00c10838 ["CALL", null, ["callee:00c14df4:8"]]
+ 00c14174 ["INT_ADD", "register:40f0:8", ["const:c14174:8", "const:4:8"]]
+ 00c14174 ["CALL", null, ["callee:00c14df4:8"]]
- 00c10838 bytes 20030094
+ 00c14174 bytes 20030094
- 00c1085c ["BOOL_NEGATE", "tmp:0:1", ["register:101:1"]]
- 00c1085c ["CBRANCH", null, ["local:b24:8", "tmp:0:1"]]
- 00c1085c bytes 81020054
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2cc2c440b596b309e4a90d858a460dc"></a>

### [`00c1098c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md) → [`00c142c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c142c8.md) FUN_00c142c8

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c1097c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1097c.md) · 呼出先 12件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c1ccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c142b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c142b8.md) · 呼出先 12件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c20630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c20/00c20630.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_return_alignment, unresolved_store_alignment

命令の説明率　旧版 67.44% / 新版 67.44%

CFGの説明率　旧版 44.34% / 新版 44.34%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 8件, `unresolved_call_alignment` 10件, `unresolved_return_alignment` 1件, `unresolved_store_alignment` 15件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c1099c"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c109a0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c109a0"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c1099c",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c109a0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c109a4",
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
      "00c142d8",
      "WRITE",
      [
        "storage",
        "Stack[-0x48]",
        null,
        null
      ]
    ],
    [
      "00c142dc",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c142e0",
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

- 旧版 [`00c1099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md#insn-00c1099c) · [`00c109a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md#insn-00c109a0) · [`00c109a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md#insn-00c109a4)

~~~diff
- 00c1099c ["INT_ADD", "tmp:0:8", ["register:8:8", "const:a8:8"]]
- 00c1099c ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:40d8:8"]]
- 00c1099c bytes fb5700f9
- 00c109a0 ["COPY", "tmp:0:8", ["register:40d0:8"]]
- 00c109a0 ["COPY", "tmp:1:8", ["register:40c8:8"]]
- 00c109a0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:b0:8"]]
- 00c109a0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c109a0 bytes fa670ba9
- 00c109a4 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c109a4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c109a4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:c0:8"]]
- 00c109a4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c109a4 bytes f85f0ca9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1b6db0cc97a38f47e999e1f5474cd43"></a>

### [`00c10e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md) → [`00c14758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14758.md) FUN_00c14758

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c10e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e0c.md) · 呼出先 12件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c1ccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c14748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14748.md) · 呼出先 12件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c20630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c20/00c20630.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 77.73% / 新版 77.73%

CFGの説明率　旧版 78.02% / 新版 78.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件, `unresolved_branch_alignment` 2件, `unresolved_call_alignment` 7件, `unresolved_store_alignment` 9件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10e34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10e34"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c10e38"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c10e34",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c10e38",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c10e54",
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
      "00c14770",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c14774",
      "WRITE",
      [
        "storage",
        "Stack[-0x10]",
        null,
        null
      ]
    ],
    [
      "00c14790",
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

- 旧版 [`00c10e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md#insn-00c10e34) · [`00c10e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md#insn-00c10e38) · [`00c10e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md#insn-00c10e54)

~~~diff
- 00c10e34 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c10e34 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c10e34 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:d0:8"]]
- 00c10e34 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c10e34 bytes f6570da9
- 00c10e38 ["COPY", "tmp:0:8", ["register:40a0:8"]]
- 00c10e38 ["COPY", "tmp:1:8", ["register:4098:8"]]
- 00c10e38 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:e0:8"]]
- 00c10e38 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c10e38 bytes f44f0ea9
- 00c10e54 ["INT_ADD", "tmp:0:8", ["register:40e8:8", "const:18:8"]]
- 00c10e54 ["STORE", null, ["const:1b1:8", "tmp:0:8", "register:4040:8"]]
- 00c10e54 bytes a80f00f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a1d8e6ea9f5358d41cd3e6201f2f589"></a>

### [`00c11294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11294.md) → [`00c14bd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14bd0.md) _ZNKSt6__ndk17num_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_putES4_RNS_8ios_baseEcPKv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 0件  · 呼出先 10件 [`004599d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/004599d8.md) [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0045bc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045bc08.md) [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md)

変更の種類 branch_condition_or_target, branch_value, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_condition, store_value, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 84.13% / 新版 84.13%

CFGの説明率　旧版 68.75% / 新版 70.97%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c14cc4",
      "incomplete_value": true,
      "site": "00c14cc4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "00c11388",
      "incomplete_value": true,
      "site": "00c11388",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c11478"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c14db4"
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
      "unmatched:00c112c0",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00c112d8",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00c112e0",
      "PARAM",
      [
        "storage",
        "002a62df",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c14bfc",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c14c14",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c14c1c",
      "PARAM",
      [
        "storage",
        "002a6faa",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c112f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11294.md#insn-00c112f4) · [`00c113b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11294.md#insn-00c113b8) · [`00c1145c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11294.md#insn-00c1145c)
- 新版 [`00c14c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14bd0.md#insn-00c14c30) · [`00c14cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14bd0.md#insn-00c14cf4)

~~~diff
- 00c112f4 ["INT_ADD", "register:40f0:8", ["const:c112f4:8", "const:4:8"]]
- 00c112f4 ["CALL", null, ["callee:00c14df4:8"]]
+ 00c14c30 ["INT_ADD", "register:40f0:8", ["const:c14c30:8", "const:4:8"]]
+ 00c14c30 ["CALL", null, ["callee:00c14df4:8"]]
- 00c112f4 bytes 71000094
+ 00c14c30 bytes 71000094
- 00c113b8 ["INT_ADD", "register:40f0:8", ["const:c113b8:8", "const:4:8"]]
- 00c113b8 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c14cf4 ["INT_ADD", "register:40f0:8", ["const:c14cf4:8", "const:4:8"]]
+ 00c14cf4 ["CALL", null, ["callee:00c62b30:8"]]
- 00c113b8 bytes 96370194
+ 00c14cf4 bytes 8f370194
- 00c1145c ["INT_ADD", "register:40f0:8", ["const:c1145c:8", "const:4:8"]]
- 00c1145c ["CALL", null, ["callee:00c5caa0:8"]]
- 00c1145c bytes 491f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f53a6b25b7114084a9c19d02236a64"></a>

### [`00c115e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c115e8.md) → [`00c14f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14f24.md) _ZNKSt6__ndk17num_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_putES4_RNS_8ios_baseEwb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c0726c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c0726c.md) [`00c372cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c372cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c0aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c0a/00c0aba8.md) [`00c3ac08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3a/00c3ac08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md) [`00c5cee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cee0.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 99.04% / 新版 99.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 1件, `store_condition` 2件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "00c14f8c",
      "incomplete_value": true,
      "site": "00c14f8c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c11650",
      "incomplete_value": true,
      "site": "00c11650",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ef8:8"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "00c14f94",
      "incomplete_value": true,
      "site": "00c14f98",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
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
      "definition_site": "00c11658",
      "incomplete_value": true,
      "site": "00c1165c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_ADD",
            "8",
            [
              "LOAD",
              [
                "leaf",
                "const:1:8"
              ]
            ]
          ],
          [
            "leaf",
            "const:0:8"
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
      "definition_site": "00c14fb8",
      "incomplete_value": true,
      "site": "00c14fc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:c18:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c1167c",
      "incomplete_value": true,
      "site": "00c11684",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:ef8:8"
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
      "00c14f84",
      "READ",
      [
        "storage",
        "00c9cef8",
        null,
        "pointer"
      ]
    ],
    [
      "00c14f8c",
      "DATA",
      [
        "storage",
        "011291d8",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c14f90",
      "READ",
      [
        "storage",
        "011291d8",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c14f84",
      "READ",
      [
        "storage",
        "00ca0c18",
        null,
        "pointer"
      ]
    ],
    [
      "00c14f8c",
      "DATA",
      [
        "storage",
        "01158048",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ],
    [
      "00c14f90",
      "READ",
      [
        "storage",
        "01158048",
        "_ZNSt6__ndk18numpunctIwE2idE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c11684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c115e8.md#insn-00c11684) · [`00c11640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c115e8.md#insn-00c11640) · [`00c11644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c115e8.md#insn-00c11644)
- 新版 [`00c14fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14f24.md#insn-00c14fc0) · [`00c14f7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14f24.md#insn-00c14f7c) · [`00c14f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14f24.md#insn-00c14f80)

~~~diff
- 00c11684 ["INT_ADD", "register:40f0:8", ["const:c11684:8", "const:4:8"]]
- 00c11684 ["CALL", null, ["callee:00c62b30:8"]]
+ 00c14fc0 ["INT_ADD", "register:40f0:8", ["const:c14fc0:8", "const:4:8"]]
+ 00c14fc0 ["CALL", null, ["callee:00c62b30:8"]]
- 00c11684 bytes e3360194
+ 00c14fc0 bytes dc360194
- 00c11640 ["INT_ADD", "register:40f0:8", ["const:c11640:8", "const:4:8"]]
- 00c11640 ["CALL", null, ["callee:00c5cec0:8"]]
+ 00c14f7c ["INT_ADD", "register:40f0:8", ["const:c14f7c:8", "const:4:8"]]
+ 00c14f7c ["CALL", null, ["callee:00c5cec0:8"]]
- 00c11640 bytes d81f0194
+ 00c14f7c bytes d11f0194
- 00c11644 ["COPY", "register:40b0:8", ["const:c9c000:8"]]
+ 00c14f80 ["COPY", "register:40b0:8", ["const:ca0000:8"]]
- 00c11644 bytes 560400f0
+ 00c14f80 bytes 76040090
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b8c6f48695dd7bbd31e53f70e2300e7"></a>

### [`00c117c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md) → [`00c15104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15104.md) FUN_00c15104

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c117b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117b8.md) · 呼出先 8件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c150f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c150f4.md) · 呼出先 8件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_store_alignment

命令の説明率　旧版 84.09% / 新版 84.09%

CFGの説明率　旧版 68.75% / 新版 68.75%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 17件, `store_destination` 1件, `unresolved_branch_alignment` 1件, `unresolved_store_alignment` 9件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c117d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c117d0"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c117d4"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c117d0",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c117d4",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c117d8",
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
      "00c1510c",
      "WRITE",
      [
        "storage",
        "Stack[-0x40]",
        null,
        null
      ]
    ],
    [
      "00c15110",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c15114",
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

- 旧版 [`00c117d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md#insn-00c117d0) · [`00c117d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md#insn-00c117d4) · [`00c117d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md#insn-00c117d8)

~~~diff
- 00c117d0 ["COPY", "tmp:0:8", ["register:40e8:8"]]
- 00c117d0 ["COPY", "tmp:1:8", ["register:40f0:8"]]
- 00c117d0 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:f0:8"]]
- 00c117d0 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c117d0 bytes fd7b0fa9
- 00c117d4 ["COPY", "tmp:0:8", ["register:40e0:8"]]
- 00c117d4 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c117d4 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:100:8"]]
- 00c117d4 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c117d4 bytes fc5f10a9
- 00c117d8 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c117d8 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c117d8 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:110:8"]]
- 00c117d8 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c117d8 bytes f65711a9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ec3dbd22c46872c007ae23a09dd2f91"></a>

### [`00c11a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md) → [`00c15350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15350.md) FUN_00c15350

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c11a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a04.md) · 呼出先 8件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c15340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15340.md) · 呼出先 8件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, cfg_edge_inventory, constant, control_flow, operands_and_dependencies, operation_sequence, store_destination

命令の説明率　旧版 93.94% / 新版 93.94%

CFGの説明率　旧版 90.91% / 新版 88.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "00c1554c",
      "incomplete_value": true,
      "site": "00c1554c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:e48:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c11c10",
      "incomplete_value": true,
      "site": "00c11c10",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "live",
            "register:40b8:8"
          ],
          [
            "leaf",
            "const:fd8:8"
          ]
        ]
      ]
    },
    "ordinal": 13,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c15430",
      "incomplete_value": true,
      "site": "00c15448",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:e48:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c11af4",
      "incomplete_value": true,
      "site": "00c11b0c",
      "value": [
        "LOAD",
        "8",
        [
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
                "const:fd8:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 0,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "00c1552c",
      "incomplete_value": false,
      "site": "00c15530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1157000:8"
          ],
          [
            "leaf",
            "const:e50:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "00c11bf0",
      "incomplete_value": false,
      "site": "00c11bf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:1128000:8"
          ],
          [
            "leaf",
            "const:fe0:8"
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
      "00c15424",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "00c15430",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "00c1552c",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c15424",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c15430",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c1552c",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c11b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md#insn-00c11b0c) · [`00c11bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md#insn-00c11bf4) · [`00c11c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md#insn-00c11c0c)
- 新版 [`00c15448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15350.md#insn-00c15448) · [`00c15530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15350.md#insn-00c15530) · [`00c15548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15350.md#insn-00c15548)

~~~diff
- 00c11b0c ["INT_ADD", "register:40f0:8", ["const:c11b0c:8", "const:4:8"]]
- 00c11b0c ["CALL", null, ["callee:00c14df4:8"]]
+ 00c15448 ["INT_ADD", "register:40f0:8", ["const:c15448:8", "const:4:8"]]
+ 00c15448 ["CALL", null, ["callee:00c14df4:8"]]
- 00c11b0c bytes 6bfeff97
+ 00c15448 bytes 6bfeff97
- 00c11bf4 ["INT_ADD", "register:40f0:8", ["const:c11bf4:8", "const:4:8"]]
- 00c11bf4 ["CALL", null, ["callee:00c5caa0:8"]]
+ 00c15530 ["INT_ADD", "register:40f0:8", ["const:c15530:8", "const:4:8"]]
+ 00c15530 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c11bf4 bytes 631d0194
+ 00c15530 bytes 5c1d0194
- 00c11c0c ["INT_ADD", "register:40f0:8", ["const:c11c0c:8", "const:4:8"]]
- 00c11c0c ["CALL", null, ["callee:00c61e70:8"]]
+ 00c15548 ["INT_ADD", "register:40f0:8", ["const:c15548:8", "const:4:8"]]
+ 00c15548 ["CALL", null, ["callee:00c61e70:8"]]
- 00c11c0c bytes 51320194
+ 00c15548 bytes 4a320194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-424c91e62a2c40c96feb96168123aca2"></a>

### [`00c11c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md) → [`00c1559c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c1559c.md) FUN_00c1559c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c11c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c50.md) · 呼出先 8件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c1558c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c1558c.md) · 呼出先 8件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, memory_read, memory_read_count, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 86.40% / 新版 86.40%

CFGの説明率　旧版 72.50% / 新版 72.50%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `unresolved_branch_alignment` 1件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c11e40"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c1577c"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c11e28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "00c15654",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00c11d24",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ],
    [
      "unmatched:00c11e20",
      "PARAM",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "00c15654",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c15660",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ],
    [
      "00c1575c",
      "PARAM",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c11d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md#insn-00c11d3c) · [`00c11e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md#insn-00c11e24) · [`00c11e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md#insn-00c11e28)
- 新版 [`00c15678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c1559c.md#insn-00c15678)

~~~diff
- 00c11d3c ["INT_ADD", "register:40f0:8", ["const:c11d3c:8", "const:4:8"]]
- 00c11d3c ["CALL", null, ["callee:00c14df4:8"]]
+ 00c15678 ["INT_ADD", "register:40f0:8", ["const:c15678:8", "const:4:8"]]
+ 00c15678 ["CALL", null, ["callee:00c14df4:8"]]
- 00c11d3c bytes dffdff97
+ 00c15678 bytes dffdff97
- 00c11e24 ["INT_ADD", "register:40f0:8", ["const:c11e24:8", "const:4:8"]]
- 00c11e24 ["CALL", null, ["callee:00c5caa0:8"]]
- 00c11e24 bytes d71c0194
- 00c11e28 ["INT_EQUAL", "tmp:0:1", ["register:4000:4", "const:0:4"]]
- 00c11e28 ["CBRANCH", null, ["local:b12:8", "tmp:0:1"]]
- 00c11e28 bytes e0f7ff34
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c9e560bf4bfdf9bdf5727d0426e0d27"></a>

### [`00c11e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md) → [`00c157cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c157cc.md) FUN_00c157cc

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c11e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e80.md) · 呼出先 8件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md) [`00c595a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c157bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c157bc.md) · 呼出先 8件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md) [`00c5cec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cec0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, cfg_edge_inventory, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 80.80% / 新版 80.80%

CFGの説明率　旧版 43.64% / 新版 45.28%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 7件, `unresolved_branch_alignment` 5件, `unresolved_call_alignment` 3件, `unresolved_store_alignment` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12070"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": {
      "site": "00c159ac"
    },
    "old": null
  },
  {
    "confidence": "limited",
    "kind": "branch_position_unpaired",
    "new": null,
    "old": {
      "site": "00c11f28"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c11f48",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00c11f50",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c15988"
      ]
    ],
    [
      "00c15890",
      "READ",
      [
        "storage",
        "01128fd8",
        null,
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "00c15884",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c1588c",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c15988"
      ]
    ],
    [
      "00c15890",
      "READ",
      [
        "storage",
        "01157e48",
        null,
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c11f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md#insn-00c11f28) · [`00c11f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md#insn-00c11f50) · [`00c11f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md#insn-00c11f6c)
- 新版 [`00c158a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c157cc.md#insn-00c158a8)

~~~diff
- 00c11f28 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00c11f28 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c11f28 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00c11f28 ["INT_ZEXT", "register:4048:8", ["tmp:0:4"]]
- 00c11f28 bytes 4901891a
- 00c11f50 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00c11f50 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00c11f50 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00c11f50 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 00c11f50 bytes e8070036
- 00c11f6c ["INT_ADD", "register:40f0:8", ["const:c11f6c:8", "const:4:8"]]
- 00c11f6c ["CALL", null, ["callee:00c14df4:8"]]
+ 00c158a8 ["INT_ADD", "register:40f0:8", ["const:c158a8:8", "const:4:8"]]
+ 00c158a8 ["CALL", null, ["callee:00c14df4:8"]]
- 00c11f6c bytes 53fdff97
+ 00c158a8 bytes 53fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7590dfbb8466e013fa993995c8080631"></a>

### [`00c120c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md) → [`00c159fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c159fc.md) FUN_00c159fc

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c120b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120b0.md) · 呼出先 12件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c1ccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c159ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c159ec.md) · 呼出先 12件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c20630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c20/00c20630.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_condition_or_target, call, call_argument_candidate, call_count, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 81.40% / 新版 81.40%

CFGの説明率　旧版 70.21% / 新版 70.21%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件, `store_destination` 2件, `unresolved_branch_alignment` 4件, `unresolved_call_alignment` 5件, `unresolved_store_alignment` 3件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c121bc"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12404"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12444"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c121bc",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c121c0",
      "READ",
      [
        "storage",
        "01128fe0",
        null,
        "undefined1"
      ]
    ],
    [
      "unmatched:00c121c4",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c15dcc"
      ]
    ]
  ],
  "added": [
    [
      "00c15af8",
      "WRITE",
      [
        "storage",
        "Stack[-0x98]",
        null,
        null
      ]
    ],
    [
      "00c15afc",
      "READ",
      [
        "storage",
        "01157e50",
        null,
        "undefined1"
      ]
    ],
    [
      "00c15b00",
      "CONDITIONAL_JUMP",
      [
        "local_branch",
        "00c15dcc"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c121a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md#insn-00c121a4) · [`00c121bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md#insn-00c121bc) · [`00c121c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md#insn-00c121c4)

~~~diff
- 00c121a4 ["COPY", "tmp:0:4", ["register:4050:4"]]
- 00c121a4 ["CBRANCH", null, ["const:2:4", "register:101:1"]]
- 00c121a4 ["COPY", "tmp:0:4", ["register:4048:4"]]
- 00c121a4 ["INT_ZEXT", "register:4048:8", ["tmp:0:4"]]
- 00c121a4 bytes 4901891a
- 00c121bc ["COPY", "tmp:0:8", ["register:4050:8"]]
- 00c121bc ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:ffffffffffffffc8:8"]]
- 00c121bc ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00c121bc bytes aa831cf8
- 00c121c4 ["INT_RIGHT", "tmp:0:4", ["register:4040:4", "const:0:4"]]
- 00c121c4 ["INT_AND", "tmp:1:4", ["tmp:0:4", "const:1:4"]]
- 00c121c4 ["INT_EQUAL", "tmp:2:1", ["tmp:1:4", "const:0:4"]]
- 00c121c4 ["INT_EQUAL", "tmp:3:1", ["tmp:2:1", "const:1:1"]]
- 00c121c4 bytes 68160036
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7228bc0faf95d1f2a64597123529e7d5"></a>

### [`00c12550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md) → [`00c15e8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15e8c.md) FUN_00c15e8c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved` · `cfg_change`

- 旧版 呼出元 1件 [`00c12540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12540.md) · 呼出先 12件 [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) [`00c1ccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md) [`00c59180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59180.md) [`00c591a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591a0.md)
- 新版 呼出元 1件 [`00c15e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c15/00c15e7c.md) · 呼出先 12件 [`00c14df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c14/00c14df4.md) [`00c16534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c16/00c16534.md) [`00c20630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c20/00c20630.md) [`00c5caa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caa0.md) [`00c5cac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cac0.md)

変更の種類 branch_condition_or_target, call_argument_candidate, comparison, comparison_count, constant, control_flow, control_flow_count, local_def_use, memory_write, memory_write_count, operands_and_dependencies, operation_sequence, store_destination, unresolved_branch_alignment, unresolved_call_alignment, unresolved_store_alignment

命令の説明率　旧版 74.61% / 新版 74.61%

CFGの説明率　旧版 36.89% / 新版 36.89%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `unresolved_branch_alignment` 7件, `unresolved_call_alignment` 8件, `unresolved_store_alignment` 9件

アドレスに依存する影響 `call_argument_candidate` 1件, `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12564"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12564"
    }
  },
  {
    "confidence": "limited",
    "kind": "store_position_unpaired",
    "new": null,
    "old": {
      "site": "00c12568"
    }
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "unmatched:00c12564",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c12568",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "unmatched:00c12588",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "00c15ea0",
      "WRITE",
      [
        "storage",
        "Stack[-0x30]",
        null,
        null
      ]
    ],
    [
      "00c15ea4",
      "WRITE",
      [
        "storage",
        "Stack[-0x20]",
        null,
        null
      ]
    ],
    [
      "00c15ec4",
      "WRITE",
      [
        "storage",
        "Stack[-0x68]",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`00c12564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md#insn-00c12564) · [`00c12568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md#insn-00c12568) · [`00c12588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md#insn-00c12588)

~~~diff
- 00c12564 ["COPY", "tmp:0:8", ["register:40c0:8"]]
- 00c12564 ["COPY", "tmp:1:8", ["register:40b8:8"]]
- 00c12564 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:170:8"]]
- 00c12564 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c12564 bytes f85f17a9
- 00c12568 ["COPY", "tmp:0:8", ["register:40b0:8"]]
- 00c12568 ["COPY", "tmp:1:8", ["register:40a8:8"]]
- 00c12568 ["INT_ADD", "tmp:2:8", ["register:8:8", "const:180:8"]]
- 00c12568 ["STORE", null, ["const:1b1:8", "tmp:2:8", "tmp:0:8"]]
- 00c12568 bytes f65718a9
- 00c12588 ["COPY", "tmp:0:8", ["register:4040:8"]]
- 00c12588 ["INT_ADD", "tmp:1:8", ["register:40e8:8", "const:fffffffffffffff8:8"]]
- 00c12588 ["STORE", null, ["const:1b1:8", "tmp:1:8", "tmp:0:8"]]
- 00c12588 bytes a8831ff8
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

