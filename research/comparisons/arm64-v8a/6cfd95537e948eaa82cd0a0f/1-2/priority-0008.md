# v16.0.4 → v16.1.0 · 最優先の変更候補 (8)

[一覧の目次](README.md)

<a id="compare-29805af910467cacd25bc9aaf596196a"></a>

### [`004b7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md) → [`004ba1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md) _ZN5Botan6BigIntmLERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59df0.md) · 呼出先 10件 [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`004b9450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9450.md) [`004b9550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9550.md) [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 1件 [`00c5d710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d710.md) · 呼出先 10件 [`004badf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md) [`004bb680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb680.md) [`004bb780`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb780.md) [`004d9408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md) [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.21% / 新版 98.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ba4c8",
      "incomplete_value": true,
      "site": "004ba4c8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004b8298",
      "incomplete_value": true,
      "site": "004b8298",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ba4f4",
      "incomplete_value": true,
      "site": "004ba4f4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004b82c4",
      "incomplete_value": true,
      "site": "004b82c4",
      "value": [
        "LOAD",
        "8",
        [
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
      "004ba4b8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ba4e4",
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
      "004ba4b8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004ba4e4",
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

- 旧版 [`004b8298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md#insn-004b8298) · [`004b82c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md#insn-004b82c4) · [`004b80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md#insn-004b80b4)
- 新版 [`004ba4c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md#insn-004ba4c8) · [`004ba4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md#insn-004ba4f4) · [`004ba2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md#insn-004ba2e4)

~~~diff
- 004b8298 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b8298 ["INT_ADD", "register:40f0:8", ["const:4b8298:8", "const:4:8"]]
- 004b8298 ["CALLIND", null, ["register:0:8"]]
+ 004ba4c8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ba4c8 ["INT_ADD", "register:40f0:8", ["const:4ba4c8:8", "const:4:8"]]
+ 004ba4c8 ["CALLIND", null, ["register:0:8"]]
- 004b8298 bytes 20013fd6
+ 004ba4c8 bytes 20013fd6
- 004b82c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b82c4 ["INT_ADD", "register:40f0:8", ["const:4b82c4:8", "const:4:8"]]
- 004b82c4 ["CALLIND", null, ["register:0:8"]]
+ 004ba4f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ba4f4 ["INT_ADD", "register:40f0:8", ["const:4ba4f4:8", "const:4:8"]]
+ 004ba4f4 ["CALLIND", null, ["register:0:8"]]
- 004b82c4 bytes 20013fd6
+ 004ba4f4 bytes 20013fd6
- 004b80b4 ["INT_ADD", "register:40f0:8", ["const:4b80b4:8", "const:4:8"]]
- 004b80b4 ["CALL", null, ["callee:00542ec0:8"]]
+ 004ba2e4 ["INT_ADD", "register:40f0:8", ["const:4ba2e4:8", "const:4:8"]]
+ 004ba2e4 ["CALL", null, ["callee:00542ec0:8"]]
- 004b80b4 bytes f7220294
+ 004ba2e4 bytes f7220294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4fc95e695470183cf1f774f1d625c97"></a>

### [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) → [`004ba568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md) _ZN5Botan6BigIntpLERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c59e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e00.md) · 呼出先 10件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004d6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md)
- 新版 呼出元 1件 [`00c5d720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d720.md) · 呼出先 10件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004badf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md) [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) [`004bb10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md) [`004d9164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9164.md)

変更の種類 call_target, constant, operands_and_dependencies, operation_sequence

命令の説明率　旧版 98.03% / 新版 98.03%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ba788",
      "incomplete_value": true,
      "site": "004ba788",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004b8558",
      "incomplete_value": true,
      "site": "004b8558",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004ba77c",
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
      "004ba77c",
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

- 旧版 [`004b8558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md#insn-004b8558) · [`004b83f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md#insn-004b83f4) · [`004b8430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md#insn-004b8430)
- 新版 [`004ba788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md#insn-004ba788) · [`004ba624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md#insn-004ba624) · [`004ba660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md#insn-004ba660)

~~~diff
- 004b8558 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b8558 ["INT_ADD", "register:40f0:8", ["const:4b8558:8", "const:4:8"]]
- 004b8558 ["CALLIND", null, ["register:0:8"]]
+ 004ba788 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ba788 ["INT_ADD", "register:40f0:8", ["const:4ba788:8", "const:4:8"]]
+ 004ba788 ["CALLIND", null, ["register:0:8"]]
- 004b8558 bytes 20013fd6
+ 004ba788 bytes 20013fd6
- 004b83f4 ["INT_ADD", "register:40f0:8", ["const:4b83f4:8", "const:4:8"]]
- 004b83f4 ["CALL", null, ["callee:00542ec0:8"]]
+ 004ba624 ["INT_ADD", "register:40f0:8", ["const:4ba624:8", "const:4:8"]]
+ 004ba624 ["CALL", null, ["callee:00542ec0:8"]]
- 004b83f4 bytes 27220294
+ 004ba624 bytes 27220294
- 004b8430 ["INT_ADD", "register:40f0:8", ["const:4b8430:8", "const:4:8"]]
- 004b8430 ["CALL", null, ["callee:004d9164:8"]]
+ 004ba660 ["INT_ADD", "register:40f0:8", ["const:4ba660:8", "const:4:8"]]
+ 004ba660 ["CALL", null, ["callee:004d9164:8"]]
- 004b8430 bytes c17a0094
+ 004ba660 bytes c17a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0438f696a14dbb5f619c4b60b6178b54"></a>

### [`004b85c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b85c0.md) → [`004ba7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba7f0.md) _ZN5BotanlsERNSt6__ndk113basic_ostreamIcNS0_11char_traitsIcEEEERKNS_6BigIntE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 93.67% / 新版 93.67%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件, `call_target` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ba888",
      "incomplete_value": true,
      "site": "004ba888",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004b8658",
      "incomplete_value": true,
      "site": "004b8658",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004ba8d8",
      "incomplete_value": true,
      "site": "004ba8d8",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004b86a8",
      "incomplete_value": true,
      "site": "004b86a8",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ba8ec",
      "incomplete_value": false,
      "site": "004ba8f8",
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
            "const:c59:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b86bc",
      "incomplete_value": false,
      "site": "004b86c8",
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
            "const:f46:8"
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
      "004ba878",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ba8c8",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004ba8ec",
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
      "004ba878",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004ba8c8",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004ba8ec",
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

- 旧版 [`004b8658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b85c0.md#insn-004b8658) · [`004b86a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b85c0.md#insn-004b86a8) · [`004b86c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b85c0.md#insn-004b86c8)
- 新版 [`004ba888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba7f0.md#insn-004ba888) · [`004ba8d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba7f0.md#insn-004ba8d8) · [`004ba8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba7f0.md#insn-004ba8f8)

~~~diff
- 004b8658 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b8658 ["INT_ADD", "register:40f0:8", ["const:4b8658:8", "const:4:8"]]
- 004b8658 ["CALLIND", null, ["register:0:8"]]
+ 004ba888 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ba888 ["INT_ADD", "register:40f0:8", ["const:4ba888:8", "const:4:8"]]
+ 004ba888 ["CALLIND", null, ["register:0:8"]]
- 004b8658 bytes 20013fd6
+ 004ba888 bytes 20013fd6
- 004b86a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b86a8 ["INT_ADD", "register:40f0:8", ["const:4b86a8:8", "const:4:8"]]
- 004b86a8 ["CALLIND", null, ["register:0:8"]]
+ 004ba8d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ba8d8 ["INT_ADD", "register:40f0:8", ["const:4ba8d8:8", "const:4:8"]]
+ 004ba8d8 ["CALLIND", null, ["register:0:8"]]
- 004b86a8 bytes 20013fd6
+ 004ba8d8 bytes 20013fd6
- 004b86c8 ["INT_ADD", "register:40f0:8", ["const:4b86c8:8", "const:4:8"]]
- 004b86c8 ["CALL", null, ["callee:00c5d8c0:8"]]
+ 004ba8f8 ["INT_ADD", "register:40f0:8", ["const:4ba8f8:8", "const:4:8"]]
+ 004ba8f8 ["CALL", null, ["callee:00c5d8c0:8"]]
- 004b86c8 bytes 36861e94
+ 004ba8f8 bytes f28b1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-87a45b506bb58cd1650bad19ad759e1b"></a>

### [`004b88b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b88b0.md) → [`004baae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baae0.md) _ZN5BotanrsERNSt6__ndk113basic_istreamIcNS0_11char_traitsIcEEEERNS_6BigIntE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 14件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543898.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 14件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00545ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545ac8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.25% / 新版 97.25%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bab30",
      "incomplete_value": true,
      "site": "004bab34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004b8900",
      "incomplete_value": true,
      "site": "004b8904",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "kind": "call_target",
    "new": {
      "definition_site": "004babf0",
      "incomplete_value": true,
      "site": "004babf0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004b89c0",
      "incomplete_value": true,
      "site": "004b89c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bac48",
      "incomplete_value": false,
      "site": "004bac50",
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
            "const:256:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b8a18",
      "incomplete_value": false,
      "site": "004b8a20",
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
            "const:58b:8"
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
      "004bab30",
      "READ",
      [
        "storage",
        "00c9bf60",
        null,
        "pointer"
      ]
    ],
    [
      "004bab30",
      "PARAM",
      [
        "storage",
        "01129158",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004babe0",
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
      "004bab30",
      "READ",
      [
        "storage",
        "00c9fc80",
        null,
        "pointer"
      ]
    ],
    [
      "004bab30",
      "PARAM",
      [
        "storage",
        "01157fc8",
        "_ZNSt6__ndk15ctypeIcE2idE",
        "undefined8"
      ]
    ],
    [
      "004babe0",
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

- 旧版 [`004b8904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b88b0.md#insn-004b8904) · [`004b89c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b88b0.md#insn-004b89c0) · [`004b8a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b88b0.md#insn-004b8a20)
- 新版 [`004bab34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baae0.md#insn-004bab34) · [`004babf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baae0.md#insn-004babf0) · [`004bac50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baae0.md#insn-004bac50)

~~~diff
- 004b8904 ["INT_ADD", "register:40f0:8", ["const:4b8904:8", "const:4:8"]]
- 004b8904 ["CALL", null, ["callee:00c5ced0:8"]]
+ 004bab34 ["INT_ADD", "register:40f0:8", ["const:4bab34:8", "const:4:8"]]
+ 004bab34 ["CALL", null, ["callee:00c5ced0:8"]]
- 004b8904 bytes 2b831e94
+ 004bab34 bytes e7881e94
- 004b89c0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b89c0 ["INT_ADD", "register:40f0:8", ["const:4b89c0:8", "const:4:8"]]
- 004b89c0 ["CALLIND", null, ["register:0:8"]]
+ 004babf0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004babf0 ["INT_ADD", "register:40f0:8", ["const:4babf0:8", "const:4:8"]]
+ 004babf0 ["CALLIND", null, ["register:0:8"]]
- 004b89c0 bytes 20013fd6
+ 004babf0 bytes 20013fd6
- 004b8a20 ["INT_ADD", "register:40f0:8", ["const:4b8a20:8", "const:4:8"]]
- 004b8a20 ["CALL", null, ["callee:00440378:8"]]
+ 004bac50 ["INT_ADD", "register:40f0:8", ["const:4bac50:8", "const:4:8"]]
+ 004bac50 ["CALL", null, ["callee:00440378:8"]]
- 004b8a20 bytes ca15fe97
+ 004bac50 bytes ca15fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-892ecf5523ee9f3ed6b2e026952c8d80"></a>

### [`004b8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md) → [`004badf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md) FUN_004badf0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 8件 [`004a16c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a16c4.md) [`004b7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md) [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004ba564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba564.md) [`004db8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004db8d4.md) · 呼出先 7件 [`005366a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005366a4.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 8件 [`004a38f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a3/004a38f4.md) [`004ba1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md) [`004ba568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md) [`004bc794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc794.md) [`004ddb04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004dd/004ddb04.md) · 呼出先 7件 [`005388d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/005388d4.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004baeb8",
      "incomplete_value": true,
      "site": "004baec0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004b8c88",
      "incomplete_value": true,
      "site": "004b8c90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004baebc",
      "incomplete_value": true,
      "site": "004baec0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004b8c8c",
      "incomplete_value": true,
      "site": "004b8c90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004baeb8",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004baeb8",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004baebc",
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
      "004baeb8",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "004baeb8",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ],
    [
      "004baebc",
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

- 旧版 [`004b8c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md#insn-004b8c90) · [`004b8c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md#insn-004b8c0c) · [`004b8c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8bc0.md#insn-004b8c58)
- 新版 [`004baec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md#insn-004baec0) · [`004bae3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md#insn-004bae3c) · [`004bae88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004badf0.md#insn-004bae88)

~~~diff
- 004b8c90 ["INT_ADD", "register:40f0:8", ["const:4b8c90:8", "const:4:8"]]
- 004b8c90 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004baec0 ["INT_ADD", "register:40f0:8", ["const:4baec0:8", "const:4:8"]]
+ 004baec0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004b8c90 bytes 6c811e94
+ 004baec0 bytes 28871e94
- 004b8c0c ["INT_ADD", "register:40f0:8", ["const:4b8c0c:8", "const:4:8"]]
- 004b8c0c ["CALL", null, ["callee:00c5d680:8"]]
+ 004bae3c ["INT_ADD", "register:40f0:8", ["const:4bae3c:8", "const:4:8"]]
+ 004bae3c ["CALL", null, ["callee:00c5d680:8"]]
- 004b8c0c bytes 55841e94
+ 004bae3c bytes 118a1e94
- 004b8c58 ["INT_ADD", "register:40f0:8", ["const:4b8c58:8", "const:4:8"]]
- 004b8c58 ["CALL", null, ["callee:005388d4:8"]]
+ 004bae88 ["INT_ADD", "register:40f0:8", ["const:4bae88:8", "const:4:8"]]
+ 004bae88 ["CALL", null, ["callee:005388d4:8"]]
- 004b8c58 bytes 93f60194
+ 004bae88 bytes 93f60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f88ef2f16e401709af6248174c7cd74e"></a>

### [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) → [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) FUN_004baeec

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 5件 [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004ba128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md) [`004ba2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 5件 [`004ba568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md) [`004bc358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md) [`004bc4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md) [`004d9930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md) [`004d9ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md) · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.52% / 新版 96.52%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bb094",
      "incomplete_value": false,
      "site": "004bb0b4",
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
            "const:28f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b8e64",
      "incomplete_value": false,
      "site": "004b8e84",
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
            "const:5c4:8"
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
      "definition_site": "004bb09c",
      "incomplete_value": false,
      "site": "004bb0b4",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b8e6c",
      "incomplete_value": false,
      "site": "004b8e84",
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
            "const:9d:8"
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
      "definition_site": "004bb0a4",
      "incomplete_value": false,
      "site": "004bb0b4",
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
            "const:b47:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b8e74",
      "incomplete_value": false,
      "site": "004b8e84",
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
            "const:d88:8"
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
      "004bb094",
      "PARAM",
      [
        "storage",
        "002a65c4",
        null,
        "string"
      ]
    ],
    [
      "004bb09c",
      "PARAM",
      [
        "storage",
        "002b609d",
        null,
        "string"
      ]
    ],
    [
      "004bb0a4",
      "PARAM",
      [
        "storage",
        "002b4d88",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bb094",
      "PARAM",
      [
        "storage",
        "002a728f",
        null,
        "string"
      ]
    ],
    [
      "004bb09c",
      "PARAM",
      [
        "storage",
        "002b6e7d",
        null,
        "string"
      ]
    ],
    [
      "004bb0a4",
      "PARAM",
      [
        "storage",
        "002b5b47",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004b8e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md#insn-004b8e84) · [`004b8e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md#insn-004b8e60) · [`004b8e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md#insn-004b8e64)
- 新版 [`004bb0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md#insn-004bb0b4) · [`004bb090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md#insn-004bb090) · [`004bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md#insn-004bb094)

~~~diff
- 004b8e84 ["INT_ADD", "register:40f0:8", ["const:4b8e84:8", "const:4:8"]]
- 004b8e84 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bb0b4 ["INT_ADD", "register:40f0:8", ["const:4bb0b4:8", "const:4:8"]]
+ 004bb0b4 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004b8e84 bytes bf821e94
+ 004bb0b4 bytes 7b881e94
- 004b8e60 ["COPY", "register:4000:8", ["const:2a6000:8"]]
+ 004bb090 ["COPY", "register:4000:8", ["const:2a7000:8"]]
- 004b8e60 bytes 60efffd0
+ 004bb090 bytes 60efff90
- 004b8e64 ["COPY", "tmp:0:8", ["const:5c4:8"]]
- 004b8e64 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004b8e64 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004b8e64 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004bb094 ["COPY", "tmp:0:8", ["const:28f:8"]]
+ 004bb094 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004bb094 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004bb094 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004b8e64 bytes 00101791
+ 004bb094 bytes 003c0a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f810d3910d2dbeef552013689dd3f1d4"></a>

### [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) → [`004bb10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md) FUN_004bb10c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 4件 [`004ba568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md) [`004bb2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md) [`004d9930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md) [`004d9ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md) · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.23% / 新版 96.23%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bb290",
      "incomplete_value": false,
      "site": "004bb2b0",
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
            "const:28f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b9060",
      "incomplete_value": false,
      "site": "004b9080",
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
            "const:5c4:8"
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
      "definition_site": "004bb298",
      "incomplete_value": false,
      "site": "004bb2b0",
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
            "const:e7d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b9068",
      "incomplete_value": false,
      "site": "004b9080",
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
            "const:9d:8"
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
      "definition_site": "004bb2a0",
      "incomplete_value": false,
      "site": "004bb2b0",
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
            "const:638:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b9070",
      "incomplete_value": false,
      "site": "004b9080",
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
            "const:981:8"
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
      "004bb290",
      "PARAM",
      [
        "storage",
        "002a65c4",
        null,
        "string"
      ]
    ],
    [
      "004bb298",
      "PARAM",
      [
        "storage",
        "002b609d",
        null,
        "string"
      ]
    ],
    [
      "004bb2a0",
      "PARAM",
      [
        "storage",
        "002af981",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bb290",
      "PARAM",
      [
        "storage",
        "002a728f",
        null,
        "string"
      ]
    ],
    [
      "004bb298",
      "PARAM",
      [
        "storage",
        "002b6e7d",
        null,
        "string"
      ]
    ],
    [
      "004bb2a0",
      "PARAM",
      [
        "storage",
        "002b0638",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004b9080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md#insn-004b9080) · [`004b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md#insn-004b905c) · [`004b9060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md#insn-004b9060)
- 新版 [`004bb2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md#insn-004bb2b0) · [`004bb28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md#insn-004bb28c) · [`004bb290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md#insn-004bb290)

~~~diff
- 004b9080 ["INT_ADD", "register:40f0:8", ["const:4b9080:8", "const:4:8"]]
- 004b9080 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bb2b0 ["INT_ADD", "register:40f0:8", ["const:4bb2b0:8", "const:4:8"]]
+ 004bb2b0 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004b9080 bytes 40821e94
+ 004bb2b0 bytes fc871e94
- 004b905c ["COPY", "register:4000:8", ["const:2a6000:8"]]
+ 004bb28c ["COPY", "register:4000:8", ["const:2a7000:8"]]
- 004b905c bytes 60efffb0
+ 004bb28c bytes 60efff90
- 004b9060 ["COPY", "tmp:0:8", ["const:5c4:8"]]
- 004b9060 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004b9060 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004b9060 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004bb290 ["COPY", "tmp:0:8", ["const:28f:8"]]
+ 004bb290 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004bb290 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004bb290 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004b9060 bytes 00101791
+ 004bb290 bytes 003c0a91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bfa1f335a0c8691da758eef141745c6"></a>

### [`004b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md) → [`004bb2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md) _ZN5Botan6BigIntmIERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f70.md) · 呼出先 6件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004b92c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b92c4.md) [`004d6f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d6/004d6f34.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 1件 [`00c5d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d890.md) · 呼出先 6件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004bb10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md) [`004bb4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb4f4.md) [`004d9164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9164.md) [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 call, call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.31% / 新版 99.31%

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
      "site": "004bb3e4",
      "value": [
        "leaf",
        "ram:4bb4f4:8"
      ]
    },
    "old": {
      "definition_site": null,
      "incomplete_value": true,
      "site": "004b91b4",
      "value": [
        "leaf",
        "ram:4b92c4:8"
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
      "004bb3e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "004b92c4"
      ]
    ]
  ],
  "added": [
    [
      "004bb3e4",
      "UNCONDITIONAL_CALL",
      [
        "unresolved_target",
        "004bb4f4"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004b91b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md#insn-004b91b4) · [`004b9104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md#insn-004b9104) · [`004b9144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md#insn-004b9144)
- 新版 [`004bb3e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md#insn-004bb3e4) · [`004bb334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md#insn-004bb334) · [`004bb374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md#insn-004bb374)

~~~diff
- 004b91b4 ["INT_ADD", "register:40f0:8", ["const:4b91b4:8", "const:4:8"]]
- 004b91b4 ["CALL", null, ["ram:4b92c4:8"]]
+ 004bb3e4 ["INT_ADD", "register:40f0:8", ["const:4bb3e4:8", "const:4:8"]]
+ 004bb3e4 ["CALL", null, ["ram:4bb4f4:8"]]
- 004b91b4 bytes 44000094
+ 004bb3e4 bytes 44000094
- 004b9104 ["INT_ADD", "register:40f0:8", ["const:4b9104:8", "const:4:8"]]
- 004b9104 ["CALL", null, ["callee:004bad54:8"]]
+ 004bb334 ["INT_ADD", "register:40f0:8", ["const:4bb334:8", "const:4:8"]]
+ 004bb334 ["CALL", null, ["callee:004bad54:8"]]
- 004b9104 bytes 88feff97
+ 004bb334 bytes 88feff97
- 004b9144 ["INT_ADD", "register:40f0:8", ["const:4b9144:8", "const:4:8"]]
- 004b9144 ["CALL", null, ["callee:00542ec0:8"]]
+ 004bb374 ["INT_ADD", "register:40f0:8", ["const:4bb374:8", "const:4:8"]]
+ 004bb374 ["CALL", null, ["callee:00542ec0:8"]]
- 004b9144 bytes d31e0294
+ 004bb374 bytes d31e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46bef87d6be72994e4e01ef8b192fabb"></a>

### [`004b99ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b99ec.md) → [`004bbc1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbc1c.md) _ZN5BotanrmERKNS_6BigIntES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c59fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fd0.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5d8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d8f0.md) · 呼出先 11件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.56% / 新版 95.56%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004bbcd0",
      "incomplete_value": true,
      "site": "004bbcd4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004b9aa0",
      "incomplete_value": true,
      "site": "004b9aa4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bbcf4",
      "incomplete_value": true,
      "site": "004bbcf8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b9ac4",
      "incomplete_value": true,
      "site": "004b9ac8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:138:8"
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
      "definition_site": "004bbcf0",
      "incomplete_value": false,
      "site": "004bbcf8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004b9ac0",
      "incomplete_value": false,
      "site": "004b9ac8",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "004bbcbc",
      "READ",
      [
        "storage",
        "00c9c130",
        null,
        "pointer"
      ]
    ],
    [
      "004bbcd4",
      "DATA",
      [
        "storage",
        "00c6af90",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004bbcf0",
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
      "004bbcbc",
      "READ",
      [
        "storage",
        "00c9fe50",
        null,
        "pointer"
      ]
    ],
    [
      "004bbcd4",
      "DATA",
      [
        "storage",
        "00c6e8b0",
        null,
        "undefined1[40]"
      ]
    ],
    [
      "004bbcf0",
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

- 旧版 [`004b9ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b99ec.md#insn-004b9ac8) · [`004b9b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b99ec.md#insn-004b9b50) · [`004b9bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b99ec.md#insn-004b9bc4)
- 新版 [`004bbcf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbc1c.md#insn-004bbcf8) · [`004bbd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbc1c.md#insn-004bbd80) · [`004bbdf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbc1c.md#insn-004bbdf4)

~~~diff
- 004b9ac8 ["INT_ADD", "register:40f0:8", ["const:4b9ac8:8", "const:4:8"]]
- 004b9ac8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bbcf8 ["INT_ADD", "register:40f0:8", ["const:4bbcf8:8", "const:4:8"]]
+ 004bbcf8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004b9ac8 bytes de7d1e94
+ 004bbcf8 bytes 9a831e94
- 004b9b50 ["COPY", "register:0:8", ["register:4048:8"]]
- 004b9b50 ["INT_ADD", "register:40f0:8", ["const:4b9b50:8", "const:4:8"]]
- 004b9b50 ["CALLIND", null, ["register:0:8"]]
+ 004bbd80 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bbd80 ["INT_ADD", "register:40f0:8", ["const:4bbd80:8", "const:4:8"]]
+ 004bbd80 ["CALLIND", null, ["register:0:8"]]
- 004b9b50 bytes 20013fd6
+ 004bbd80 bytes 20013fd6
- 004b9bc4 ["INT_ADD", "register:40f0:8", ["const:4b9bc4:8", "const:4:8"]]
- 004b9bc4 ["CALL", null, ["callee:00440378:8"]]
+ 004bbdf4 ["INT_ADD", "register:40f0:8", ["const:4bbdf4:8", "const:4:8"]]
+ 004bbdf4 ["CALL", null, ["callee:00440378:8"]]
- 004b9bc4 bytes 6111fe97
+ 004bbdf4 bytes 6111fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10c518a5d01fa481fef9911c7f72f0fa"></a>

### [`004b9c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9c6c.md) → [`004bbe9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbe9c.md) _ZN5Botan6BigIntrMEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`004bbedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004be10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.95% / 新版 96.95%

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
      "definition_site": "004bc098",
      "incomplete_value": true,
      "site": "004bc09c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004b9e68",
      "incomplete_value": true,
      "site": "004b9e6c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bc0a0",
      "incomplete_value": true,
      "site": "004bc0a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004b9e70",
      "incomplete_value": true,
      "site": "004b9e74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:138:8"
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
      "definition_site": "004bc08c",
      "incomplete_value": false,
      "site": "004bc0a4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004b9e5c",
      "incomplete_value": false,
      "site": "004b9e74",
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
      "004bc078",
      "READ",
      [
        "storage",
        "00c9c130",
        null,
        "pointer"
      ]
    ],
    [
      "004bc08c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bc09c",
      "DATA",
      [
        "storage",
        "00c6af90",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004bc078",
      "READ",
      [
        "storage",
        "00c9fe50",
        null,
        "pointer"
      ]
    ],
    [
      "004bc08c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bc09c",
      "DATA",
      [
        "storage",
        "00c6e8b0",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004b9e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9c6c.md#insn-004b9e74) · [`004b9cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9c6c.md#insn-004b9cc0) · [`004b9d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9c6c.md#insn-004b9d14)
- 新版 [`004bc0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbe9c.md#insn-004bc0a4) · [`004bbef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbe9c.md#insn-004bbef0) · [`004bbf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbe9c.md#insn-004bbf44)

~~~diff
- 004b9e74 ["INT_ADD", "register:40f0:8", ["const:4b9e74:8", "const:4:8"]]
- 004b9e74 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bc0a4 ["INT_ADD", "register:40f0:8", ["const:4bc0a4:8", "const:4:8"]]
+ 004bc0a4 ["CALL", null, ["callee:00c5cb60:8"]]
- 004b9e74 bytes f37c1e94
+ 004bc0a4 bytes af821e94
- 004b9cc0 ["INT_ADD", "register:40f0:8", ["const:4b9cc0:8", "const:4:8"]]
- 004b9cc0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004bbef0 ["INT_ADD", "register:40f0:8", ["const:4bbef0:8", "const:4:8"]]
+ 004bbef0 ["CALL", null, ["callee:00c5cce0:8"]]
- 004b9cc0 bytes c07d1e94
+ 004bbef0 bytes 7c831e94
- 004b9d14 ["INT_ADD", "register:40f0:8", ["const:4b9d14:8", "const:4:8"]]
- 004b9d14 ["CALL", null, ["callee:004be10c:8"]]
+ 004bbf44 ["INT_ADD", "register:40f0:8", ["const:4bbf44:8", "const:4:8"]]
+ 004bbf44 ["CALL", null, ["callee:004be10c:8"]]
- 004b9d14 bytes 72080094
+ 004bbf44 bytes 72080094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee9d34500944bda17e987511111d87c0"></a>

### [`004ba808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba808.md) → [`004bca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bca38.md) _ZN5BotanrmERKNS_6BigIntEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a000.md) · 呼出先 4件 [`004bbedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5d920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d920.md) · 呼出先 4件 [`004be10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 95.51% / 新版 95.51%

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
      "definition_site": "004bcb8c",
      "incomplete_value": true,
      "site": "004bcb90",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004ba95c",
      "incomplete_value": true,
      "site": "004ba960",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bcb94",
      "incomplete_value": true,
      "site": "004bcb98",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e58:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004ba964",
      "incomplete_value": true,
      "site": "004ba968",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:138:8"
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
      "definition_site": "004bcb80",
      "incomplete_value": false,
      "site": "004bcb98",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004ba950",
      "incomplete_value": false,
      "site": "004ba968",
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
      "004bcb6c",
      "READ",
      [
        "storage",
        "00c9c130",
        null,
        "pointer"
      ]
    ],
    [
      "004bcb80",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bcb90",
      "DATA",
      [
        "storage",
        "00c6af90",
        null,
        "undefined1[40]"
      ]
    ]
  ],
  "added": [
    [
      "004bcb6c",
      "READ",
      [
        "storage",
        "00c9fe50",
        null,
        "pointer"
      ]
    ],
    [
      "004bcb80",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bcb90",
      "DATA",
      [
        "storage",
        "00c6e8b0",
        null,
        "undefined1[40]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004ba968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba808.md#insn-004ba968) · [`004ba8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba808.md#insn-004ba8a4) · [`004ba904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba808.md#insn-004ba904)
- 新版 [`004bcb98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bca38.md#insn-004bcb98) · [`004bcad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bca38.md#insn-004bcad4) · [`004bcb34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bca38.md#insn-004bcb34)

~~~diff
- 004ba968 ["INT_ADD", "register:40f0:8", ["const:4ba968:8", "const:4:8"]]
- 004ba968 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bcb98 ["INT_ADD", "register:40f0:8", ["const:4bcb98:8", "const:4:8"]]
+ 004bcb98 ["CALL", null, ["callee:00c5cb60:8"]]
- 004ba968 bytes 367a1e94
+ 004bcb98 bytes f27f1e94
- 004ba8a4 ["INT_ADD", "register:40f0:8", ["const:4ba8a4:8", "const:4:8"]]
- 004ba8a4 ["CALL", null, ["callee:004be10c:8"]]
+ 004bcad4 ["INT_ADD", "register:40f0:8", ["const:4bcad4:8", "const:4:8"]]
+ 004bcad4 ["CALL", null, ["callee:004be10c:8"]]
- 004ba8a4 bytes 8e050094
+ 004bcad4 bytes 8e050094
- 004ba904 ["INT_ADD", "register:40f0:8", ["const:4ba904:8", "const:4:8"]]
- 004ba904 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004bcb34 ["INT_ADD", "register:40f0:8", ["const:4bcb34:8", "const:4:8"]]
+ 004bcb34 ["CALL", null, ["callee:00c5cb40:8"]]
- 004ba904 bytes 477a1e94
+ 004bcb34 bytes 03801e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1869b7aaabfc3f7d6b4d86ba64dbbf1f"></a>

### [`004bb49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb49c.md) → [`004bd6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd6cc.md) _ZNK5Botan6BigInt13get_substringEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a040.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5d960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d960.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.52% / 新版 98.52%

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
      "definition_site": "004bd898",
      "incomplete_value": false,
      "site": "004bd8a0",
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
            "const:c04:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bb668",
      "incomplete_value": false,
      "site": "004bb670",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29e000:8"
          ],
          [
            "leaf",
            "const:f84:8"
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
      "definition_site": "004bd8d4",
      "incomplete_value": true,
      "site": "004bd8e0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bb6a4",
      "incomplete_value": true,
      "site": "004bb6b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bd8d0",
      "incomplete_value": false,
      "site": "004bd8e0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bb6a0",
      "incomplete_value": false,
      "site": "004bb6b0",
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
      "004bd898",
      "PARAM",
      [
        "storage",
        "0029ef84",
        null,
        "string"
      ]
    ],
    [
      "004bd8d0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bd8d4",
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
      "004bd898",
      "PARAM",
      [
        "storage",
        "0029fc04",
        null,
        "string"
      ]
    ],
    [
      "004bd8d0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bd8d4",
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

- 旧版 [`004bb670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb49c.md#insn-004bb670) · [`004bb6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb49c.md#insn-004bb6b0) · [`004bb65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb49c.md#insn-004bb65c)
- 新版 [`004bd8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd6cc.md#insn-004bd8a0) · [`004bd8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd6cc.md#insn-004bd8e0) · [`004bd88c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd6cc.md#insn-004bd88c)

~~~diff
- 004bb670 ["INT_ADD", "register:40f0:8", ["const:4bb670:8", "const:4:8"]]
- 004bb670 ["CALL", null, ["callee:00440378:8"]]
+ 004bd8a0 ["INT_ADD", "register:40f0:8", ["const:4bd8a0:8", "const:4:8"]]
+ 004bd8a0 ["CALL", null, ["callee:00440378:8"]]
- 004bb670 bytes b60afe97
+ 004bd8a0 bytes b60afe97
- 004bb6b0 ["INT_ADD", "register:40f0:8", ["const:4bb6b0:8", "const:4:8"]]
- 004bb6b0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bd8e0 ["INT_ADD", "register:40f0:8", ["const:4bd8e0:8", "const:4:8"]]
+ 004bd8e0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bb6b0 bytes e4761e94
+ 004bd8e0 bytes a07c1e94
- 004bb65c ["INT_ADD", "register:40f0:8", ["const:4bb65c:8", "const:4:8"]]
- 004bb65c ["CALL", null, ["callee:00c5cb40:8"]]
+ 004bd88c ["INT_ADD", "register:40f0:8", ["const:4bd88c:8", "const:4:8"]]
+ 004bd88c ["CALL", null, ["callee:00c5cb40:8"]]
- 004bb65c bytes f1761e94
+ 004bd88c bytes ad7c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fff0c6a18efe1a9890e95ad1dcc7ca3e"></a>

### [`004bb704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb704.md) → [`004bd934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd934.md) _ZNK5Botan6BigInt9to_u32bitEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004bda1c",
      "incomplete_value": false,
      "site": "004bda24",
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
            "const:635:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bb7ec",
      "incomplete_value": false,
      "site": "004bb7f4",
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
            "const:893:8"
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
      "definition_site": "004bda58",
      "incomplete_value": true,
      "site": "004bda64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bb828",
      "incomplete_value": true,
      "site": "004bb834",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bda54",
      "incomplete_value": false,
      "site": "004bda64",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bb824",
      "incomplete_value": false,
      "site": "004bb834",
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
      "004bda1c",
      "PARAM",
      [
        "storage",
        "002bd893",
        null,
        "string"
      ]
    ],
    [
      "004bda54",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bda58",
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
      "004bda1c",
      "PARAM",
      [
        "storage",
        "002be635",
        null,
        "string"
      ]
    ],
    [
      "004bda54",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bda58",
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

- 旧版 [`004bb7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb704.md#insn-004bb7f4) · [`004bb834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb704.md#insn-004bb834) · [`004bb858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb704.md#insn-004bb858)
- 新版 [`004bda24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd934.md#insn-004bda24) · [`004bda64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd934.md#insn-004bda64) · [`004bda88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd934.md#insn-004bda88)

~~~diff
- 004bb7f4 ["INT_ADD", "register:40f0:8", ["const:4bb7f4:8", "const:4:8"]]
- 004bb7f4 ["CALL", null, ["callee:00440378:8"]]
+ 004bda24 ["INT_ADD", "register:40f0:8", ["const:4bda24:8", "const:4:8"]]
+ 004bda24 ["CALL", null, ["callee:00440378:8"]]
- 004bb7f4 bytes 550afe97
+ 004bda24 bytes 550afe97
- 004bb834 ["INT_ADD", "register:40f0:8", ["const:4bb834:8", "const:4:8"]]
- 004bb834 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bda64 ["INT_ADD", "register:40f0:8", ["const:4bda64:8", "const:4:8"]]
+ 004bda64 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bb834 bytes 83761e94
+ 004bda64 bytes 3f7c1e94
- 004bb858 ["INT_ADD", "register:40f0:8", ["const:4bb858:8", "const:4:8"]]
- 004bb858 ["CALL", null, ["callee:00440378:8"]]
+ 004bda88 ["INT_ADD", "register:40f0:8", ["const:4bda88:8", "const:4:8"]]
+ 004bda88 ["CALL", null, ["callee:00440378:8"]]
- 004bb858 bytes 3c0afe97
+ 004bda88 bytes 3c0afe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d8e889c7677944af3bf7333a133a6ba"></a>

### [`004bbaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbaa0.md) → [`004bdcd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdcd0.md) _ZN5Botan6BigInt17const_time_lookupERNSt6__ndk16vectorIjNS_16secure_allocatorIjEEEERKNS2_IS0_NS1_9allocatorIS0_EEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a050.md) · 呼出先 2件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`00c5d970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d970.md) · 呼出先 2件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.04% / 新版 96.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bde40",
      "incomplete_value": false,
      "site": "004bde60",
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
            "const:f5b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bbc10",
      "incomplete_value": false,
      "site": "004bbc30",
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
            "const:206:8"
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
      "definition_site": "004bde48",
      "incomplete_value": false,
      "site": "004bde60",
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
            "const:c32:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bbc18",
      "incomplete_value": false,
      "site": "004bbc30",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:29e000:8"
          ],
          [
            "leaf",
            "const:fb2:8"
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
      "definition_site": "004bde50",
      "incomplete_value": false,
      "site": "004bde60",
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
            "const:231:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bbc20",
      "incomplete_value": false,
      "site": "004bbc30",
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
            "const:51e:8"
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
      "004bde40",
      "PARAM",
      [
        "storage",
        "002b8206",
        null,
        "string"
      ]
    ],
    [
      "004bde48",
      "PARAM",
      [
        "storage",
        "0029efb2",
        null,
        "string"
      ]
    ],
    [
      "004bde50",
      "PARAM",
      [
        "storage",
        "002bc51e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bde40",
      "PARAM",
      [
        "storage",
        "002b8f5b",
        null,
        "string"
      ]
    ],
    [
      "004bde48",
      "PARAM",
      [
        "storage",
        "0029fc32",
        null,
        "string"
      ]
    ],
    [
      "004bde50",
      "PARAM",
      [
        "storage",
        "002bd231",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bbc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbaa0.md#insn-004bbc30) · [`004bbad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbaa0.md#insn-004bbad8) · [`004bbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbaa0.md#insn-004bbc10)
- 新版 [`004bde60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdcd0.md#insn-004bde60) · [`004bdd08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdcd0.md#insn-004bdd08) · [`004bde40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdcd0.md#insn-004bde40)

~~~diff
- 004bbc30 ["INT_ADD", "register:40f0:8", ["const:4bbc30:8", "const:4:8"]]
- 004bbc30 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bde60 ["INT_ADD", "register:40f0:8", ["const:4bde60:8", "const:4:8"]]
+ 004bde60 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bbc30 bytes 54771e94
+ 004bde60 bytes 107d1e94
- 004bbad8 ["INT_ADD", "register:40f0:8", ["const:4bbad8:8", "const:4:8"]]
- 004bbad8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004bdd08 ["INT_ADD", "register:40f0:8", ["const:4bdd08:8", "const:4:8"]]
+ 004bdd08 ["CALL", null, ["callee:00c5cce0:8"]]
- 004bbad8 bytes 3a761e94
+ 004bdd08 bytes f67b1e94
- 004bbc10 ["COPY", "tmp:0:8", ["const:206:8"]]
- 004bbc10 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004bbc10 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004bbc10 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004bde40 ["COPY", "tmp:0:8", ["const:f5b:8"]]
+ 004bde40 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004bde40 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004bde40 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004bbc10 bytes 00180891
+ 004bde40 bytes 006c3d91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c79f17eedd521836ee7057b8c774d22f"></a>

### [`004bbc34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbc34.md) → [`004bde64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bde64.md) FUN_004bde64

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004b6a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b6a98.md) · 呼出先 7件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) [`00c59f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f70.md)
- 新版 呼出元 1件 [`004b8cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8cc8.md) · 呼出先 7件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md) [`00c5d890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d890.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.13% / 新版 96.13%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004bdff4",
      "incomplete_value": true,
      "site": "004bdff4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004bbdc4",
      "incomplete_value": true,
      "site": "004bbdc4",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004be084",
      "incomplete_value": true,
      "site": "004be084",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004bbe54",
      "incomplete_value": true,
      "site": "004bbe54",
      "value": [
        "LOAD",
        "8",
        [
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
    "ordinal": 6,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004be0b4",
      "incomplete_value": true,
      "site": "004be0b4",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004bbe84",
      "incomplete_value": true,
      "site": "004bbe84",
      "value": [
        "LOAD",
        "8",
        [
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
      "004bdfe4",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004be074",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004be0a4",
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
      "004bdfe4",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004be074",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004be0a4",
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

- 旧版 [`004bbdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbc34.md#insn-004bbdc4) · [`004bbe54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbc34.md#insn-004bbe54) · [`004bbe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbc34.md#insn-004bbe84)
- 新版 [`004bdff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bde64.md#insn-004bdff4) · [`004be084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bde64.md#insn-004be084) · [`004be0b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bde64.md#insn-004be0b4)

~~~diff
- 004bbdc4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bbdc4 ["INT_ADD", "register:40f0:8", ["const:4bbdc4:8", "const:4:8"]]
- 004bbdc4 ["CALLIND", null, ["register:0:8"]]
+ 004bdff4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bdff4 ["INT_ADD", "register:40f0:8", ["const:4bdff4:8", "const:4:8"]]
+ 004bdff4 ["CALLIND", null, ["register:0:8"]]
- 004bbdc4 bytes 20013fd6
+ 004bdff4 bytes 20013fd6
- 004bbe54 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bbe54 ["INT_ADD", "register:40f0:8", ["const:4bbe54:8", "const:4:8"]]
- 004bbe54 ["CALLIND", null, ["register:0:8"]]
+ 004be084 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004be084 ["INT_ADD", "register:40f0:8", ["const:4be084:8", "const:4:8"]]
+ 004be084 ["CALLIND", null, ["register:0:8"]]
- 004bbe54 bytes 20013fd6
+ 004be084 bytes 20013fd6
- 004bbe84 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bbe84 ["INT_ADD", "register:40f0:8", ["const:4bbe84:8", "const:4:8"]]
- 004bbe84 ["CALLIND", null, ["register:0:8"]]
+ 004be0b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004be0b4 ["INT_ADD", "register:40f0:8", ["const:4be0b4:8", "const:4:8"]]
+ 004be0b4 ["CALLIND", null, ["register:0:8"]]
- 004bbe84 bytes 20013fd6
+ 004be0b4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a872f2f1454754a33826344d633a30e"></a>

### [`004bbedc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md) → [`004be10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md) FUN_004be10c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004b6a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b6a98.md) [`004b9c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9c6c.md) [`004ba808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba808.md) [`004de278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004de278.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 4件 [`004b8cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8cc8.md) [`004bbe9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bbe9c.md) [`004bca38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bca38.md) [`004e04a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e04a8.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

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
      "definition_site": "004be178",
      "incomplete_value": false,
      "site": "004be180",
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
            "const:b53:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bbf48",
      "incomplete_value": false,
      "site": "004bbf50",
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
            "const:d94:8"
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
      "definition_site": "004be1b4",
      "incomplete_value": true,
      "site": "004be1c0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bbf84",
      "incomplete_value": true,
      "site": "004bbf90",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004be1b0",
      "incomplete_value": false,
      "site": "004be1c0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bbf80",
      "incomplete_value": false,
      "site": "004bbf90",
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
      "004be178",
      "PARAM",
      [
        "storage",
        "002b4d94",
        null,
        "string"
      ]
    ],
    [
      "004be1b0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004be1b4",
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
      "004be178",
      "PARAM",
      [
        "storage",
        "002b5b53",
        null,
        "string"
      ]
    ],
    [
      "004be1b0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004be1b4",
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

- 旧版 [`004bbf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md#insn-004bbf50) · [`004bbf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md#insn-004bbf90) · [`004bbf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bbedc.md#insn-004bbf3c)
- 新版 [`004be180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md#insn-004be180) · [`004be1c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md#insn-004be1c0) · [`004be16c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be10c.md#insn-004be16c)

~~~diff
- 004bbf50 ["INT_ADD", "register:40f0:8", ["const:4bbf50:8", "const:4:8"]]
- 004bbf50 ["CALL", null, ["callee:00440378:8"]]
+ 004be180 ["INT_ADD", "register:40f0:8", ["const:4be180:8", "const:4:8"]]
+ 004be180 ["CALL", null, ["callee:00440378:8"]]
- 004bbf50 bytes 7e08fe97
+ 004be180 bytes 7e08fe97
- 004bbf90 ["INT_ADD", "register:40f0:8", ["const:4bbf90:8", "const:4:8"]]
- 004bbf90 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004be1c0 ["INT_ADD", "register:40f0:8", ["const:4be1c0:8", "const:4:8"]]
+ 004be1c0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bbf90 bytes ac741e94
+ 004be1c0 bytes 687a1e94
- 004bbf3c ["INT_ADD", "register:40f0:8", ["const:4bbf3c:8", "const:4:8"]]
- 004bbf3c ["CALL", null, ["callee:00c5cb40:8"]]
+ 004be16c ["INT_ADD", "register:40f0:8", ["const:4be16c:8", "const:4:8"]]
+ 004be16c ["CALL", null, ["callee:00c5cb40:8"]]
- 004bbf3c bytes b9741e94
+ 004be16c bytes 757a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1317fd264d5c236b90099fd907b22d08"></a>

### [`004bc370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc370.md) → [`004be5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be5a0.md) _ZN5Botan11BlockCipher15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004be618",
      "incomplete_value": false,
      "site": "004be620",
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
            "const:dcb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bc3e8",
      "incomplete_value": false,
      "site": "004bc3f0",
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
            "const:100:8"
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
      "definition_site": "004be658",
      "incomplete_value": true,
      "site": "004be664",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bc428",
      "incomplete_value": true,
      "site": "004bc434",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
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
      "definition_site": "004be654",
      "incomplete_value": false,
      "site": "004be664",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bc424",
      "incomplete_value": false,
      "site": "004bc434",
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
      "004be618",
      "PARAM",
      [
        "storage",
        "002a4100",
        null,
        "string"
      ]
    ],
    [
      "004be654",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004be658",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004be618",
      "PARAM",
      [
        "storage",
        "002a4dcb",
        null,
        "string"
      ]
    ],
    [
      "004be654",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004be658",
      "READ",
      [
        "storage",
        "00c9fe78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bc3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc370.md#insn-004bc3f0) · [`004bc434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc370.md#insn-004bc434) · [`004bc3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc370.md#insn-004bc3a4)
- 新版 [`004be620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be5a0.md#insn-004be620) · [`004be664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be5a0.md#insn-004be664) · [`004be5d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be5a0.md#insn-004be5d4)

~~~diff
- 004bc3f0 ["INT_ADD", "register:40f0:8", ["const:4bc3f0:8", "const:4:8"]]
- 004bc3f0 ["CALL", null, ["callee:00440378:8"]]
+ 004be620 ["INT_ADD", "register:40f0:8", ["const:4be620:8", "const:4:8"]]
+ 004be620 ["CALL", null, ["callee:00440378:8"]]
- 004bc3f0 bytes 5607fe97
+ 004be620 bytes 5607fe97
- 004bc434 ["INT_ADD", "register:40f0:8", ["const:4bc434:8", "const:4:8"]]
- 004bc434 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004be664 ["INT_ADD", "register:40f0:8", ["const:4be664:8", "const:4:8"]]
+ 004be664 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bc434 bytes 83731e94
+ 004be664 bytes 3f791e94
- 004bc3a4 ["INT_ADD", "register:40f0:8", ["const:4bc3a4:8", "const:4:8"]]
- 004bc3a4 ["CALL", null, ["callee:00c5d980:8"]]
+ 004be5d4 ["INT_ADD", "register:40f0:8", ["const:4be5d4:8", "const:4:8"]]
+ 004be5d4 ["CALL", null, ["callee:00c5d980:8"]]
- 004bc3a4 bytes 2f771e94
+ 004be5d4 bytes eb7c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f49f37c4a72ff5028e7e29b1eb0cdc3"></a>

### [`004bc728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md) → [`004be958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be958.md) _ZN5Botan8CBC_ModeC2EPNS_11BlockCipherEPNS_28BlockCipherModePaddingMethodE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a090.md) · 呼出先 9件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9b0.md) · 呼出先 9件 [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.64% / 新版 93.64%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004be990",
      "incomplete_value": true,
      "site": "004be990",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bc760",
      "incomplete_value": true,
      "site": "004bc760",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bea34",
      "incomplete_value": false,
      "site": "004bea40",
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
            "const:81:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bc804",
      "incomplete_value": false,
      "site": "004bc810",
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
            "const:36e:8"
          ]
        ]
      ]
    },
    "ordinal": 6,
    "slot": 3
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bea60",
      "incomplete_value": false,
      "site": "004bea68",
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
            "const:85b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bc830",
      "incomplete_value": false,
      "site": "004bc838",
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
            "const:bfc:8"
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
      "004be980",
      "READ",
      [
        "storage",
        "00c9c160",
        null,
        "pointer"
      ]
    ],
    [
      "004be990",
      "DATA",
      [
        "storage",
        "00c67750",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004bea34",
      "PARAM",
      [
        "storage",
        "002bb36e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004be980",
      "READ",
      [
        "storage",
        "00c9fe80",
        null,
        "pointer"
      ]
    ],
    [
      "004be990",
      "DATA",
      [
        "storage",
        "00c6b070",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004bea34",
      "PARAM",
      [
        "storage",
        "002bc081",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bc810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md#insn-004bc810) · [`004bc838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md#insn-004bc838) · [`004bc884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md#insn-004bc884)
- 新版 [`004bea40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be958.md#insn-004bea40) · [`004bea68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be958.md#insn-004bea68) · [`004beab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be958.md#insn-004beab4)

~~~diff
- 004bc810 ["INT_ADD", "register:40f0:8", ["const:4bc810:8", "const:4:8"]]
- 004bc810 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004bea40 ["INT_ADD", "register:40f0:8", ["const:4bea40:8", "const:4:8"]]
+ 004bea40 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004bc810 bytes a0721e94
+ 004bea40 bytes 5c781e94
- 004bc838 ["INT_ADD", "register:40f0:8", ["const:4bc838:8", "const:4:8"]]
- 004bc838 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004bea68 ["INT_ADD", "register:40f0:8", ["const:4bea68:8", "const:4:8"]]
+ 004bea68 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bc838 bytes 9a721e94
+ 004bea68 bytes 56781e94
- 004bc884 ["INT_ADD", "register:40f0:8", ["const:4bc884:8", "const:4:8"]]
- 004bc884 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004beab4 ["INT_ADD", "register:40f0:8", ["const:4beab4:8", "const:4:8"]]
+ 004beab4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bc884 bytes 87721e94
+ 004beab4 bytes 43781e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d695acc4cf5aca10f5479d6f8961969a"></a>

### [`004bcaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcaa8.md) → [`004becd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004becd8.md) _ZNK5Botan8CBC_Mode4nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0a0.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`00c5d9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9c0.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.44% / 新版 94.44%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bed20",
      "incomplete_value": false,
      "site": "004bed28",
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
            "const:dd8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bcaf0",
      "incomplete_value": false,
      "site": "004bcaf8",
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
            "const:10d:8"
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
      "definition_site": "004bedcc",
      "incomplete_value": false,
      "site": "004bedd4",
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
            "const:c9d:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bcb9c",
      "incomplete_value": false,
      "site": "004bcba4",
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
            "const:1d:8"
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
      "definition_site": "004bee60",
      "incomplete_value": false,
      "site": "004bee80",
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
            "const:508:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bcc30",
      "incomplete_value": false,
      "site": "004bcc50",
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
            "const:888:8"
          ]
        ]
      ]
    },
    "ordinal": 9,
    "slot": 1
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004bed20",
      "PARAM",
      [
        "storage",
        "002a410d",
        null,
        "string"
      ]
    ],
    [
      "004bedcc",
      "PARAM",
      [
        "storage",
        "002a001d",
        null,
        "string"
      ]
    ],
    [
      "004bee60",
      "PARAM",
      [
        "storage",
        "002ac888",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bed20",
      "PARAM",
      [
        "storage",
        "002a4dd8",
        null,
        "string"
      ]
    ],
    [
      "004bedcc",
      "PARAM",
      [
        "storage",
        "002a0c9d",
        null,
        "string"
      ]
    ],
    [
      "004bee60",
      "PARAM",
      [
        "storage",
        "002ad508",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bcaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcaa8.md#insn-004bcaf8) · [`004bcba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcaa8.md#insn-004bcba4) · [`004bcc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcaa8.md#insn-004bcc50)
- 新版 [`004bed28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004becd8.md#insn-004bed28) · [`004bedd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004becd8.md#insn-004bedd4) · [`004bee80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004becd8.md#insn-004bee80)

~~~diff
- 004bcaf8 ["INT_ADD", "register:40f0:8", ["const:4bcaf8:8", "const:4:8"]]
- 004bcaf8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004bed28 ["INT_ADD", "register:40f0:8", ["const:4bed28:8", "const:4:8"]]
+ 004bed28 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bcaf8 bytes ea711e94
+ 004bed28 bytes a6771e94
- 004bcba4 ["INT_ADD", "register:40f0:8", ["const:4bcba4:8", "const:4:8"]]
- 004bcba4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004bedd4 ["INT_ADD", "register:40f0:8", ["const:4bedd4:8", "const:4:8"]]
+ 004bedd4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bcba4 bytes bf711e94
+ 004bedd4 bytes 7b771e94
- 004bcc50 ["INT_ADD", "register:40f0:8", ["const:4bcc50:8", "const:4:8"]]
- 004bcc50 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bee80 ["INT_ADD", "register:40f0:8", ["const:4bee80:8", "const:4:8"]]
+ 004bee80 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bcc50 bytes 4c731e94
+ 004bee80 bytes 08791e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b4692bed21d8bb51e2df2776cdf7048"></a>

### [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) → [`004befa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md) FUN_004befa0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`004bcd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd68.md) [`004bf7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7b4.md) [`004c43d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md) [`004c4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md) [`004c507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md) · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0b0.md)
- 新版 呼出元 10件 [`004bef98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bef98.md) [`004c19e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c19e4.md) [`004c6608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md) [`004c6a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md) [`004c72ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c72ac.md) · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d9d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9d0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.51% / 新版 98.51%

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
      "definition_site": "004bf098",
      "incomplete_value": true,
      "site": "004bf0a4",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e88:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bce68",
      "incomplete_value": true,
      "site": "004bce74",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:168:8"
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
      "definition_site": "004bf094",
      "incomplete_value": false,
      "site": "004bf0a4",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bce64",
      "incomplete_value": false,
      "site": "004bce74",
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
      "004bf094",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bf098",
      "READ",
      [
        "storage",
        "00c9c168",
        null,
        "pointer"
      ]
    ],
    [
      "004bf098",
      "PARAM",
      [
        "storage",
        "00c68158",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bf094",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bf098",
      "READ",
      [
        "storage",
        "00c9fe88",
        null,
        "pointer"
      ]
    ],
    [
      "004bf098",
      "PARAM",
      [
        "storage",
        "00c6ba78",
        "_ZTIN5Botan18Invalid_Key_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bce74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bce74) · [`004bcda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bcda8) · [`004bcde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md#insn-004bcde8)
- 新版 [`004bf0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md#insn-004bf0a4) · [`004befd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md#insn-004befd8) · [`004bf018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md#insn-004bf018)

~~~diff
- 004bce74 ["INT_ADD", "register:40f0:8", ["const:4bce74:8", "const:4:8"]]
- 004bce74 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bf0a4 ["INT_ADD", "register:40f0:8", ["const:4bf0a4:8", "const:4:8"]]
+ 004bf0a4 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bce74 bytes f3701e94
+ 004bf0a4 bytes af761e94
- 004bcda8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bcda8 ["INT_ADD", "register:40f0:8", ["const:4bcda8:8", "const:4:8"]]
- 004bcda8 ["CALLIND", null, ["register:0:8"]]
+ 004befd8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004befd8 ["INT_ADD", "register:40f0:8", ["const:4befd8:8", "const:4:8"]]
+ 004befd8 ["CALLIND", null, ["register:0:8"]]
- 004bcda8 bytes 20013fd6
+ 004befd8 bytes 20013fd6
- 004bcde8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bcde8 ["INT_ADD", "register:40f0:8", ["const:4bcde8:8", "const:4:8"]]
- 004bcde8 ["CALLIND", null, ["register:0:8"]]
+ 004bf018 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf018 ["INT_ADD", "register:40f0:8", ["const:4bf018:8", "const:4:8"]]
+ 004bf018 ["CALLIND", null, ["register:0:8"]]
- 004bcde8 bytes 00013fd6
+ 004bf018 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7c776d0b89c3f07d2ac55fe73da6117"></a>

### [`004bcec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md) → [`004bf0f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf0f4.md) _ZN5Botan8CBC_Mode9start_msgEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00545960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545960.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.46% / 新版 98.46%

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
      "definition_site": "004bf1e4",
      "incomplete_value": true,
      "site": "004bf1f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bcfb4",
      "incomplete_value": true,
      "site": "004bcfc0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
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
      "definition_site": "004bf1e0",
      "incomplete_value": false,
      "site": "004bf1f0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bcfb0",
      "incomplete_value": false,
      "site": "004bcfc0",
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
      "004bf1e0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004bf1e4",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004bf1e4",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004bf1e0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004bf1e4",
      "READ",
      [
        "storage",
        "00c9fe90",
        null,
        "pointer"
      ]
    ],
    [
      "004bf1e4",
      "PARAM",
      [
        "storage",
        "00c6b100",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bcfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcfc0) · [`004bcefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcefc) · [`004bcf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcec4.md#insn-004bcf64)
- 新版 [`004bf1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf0f4.md#insn-004bf1f0) · [`004bf12c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf0f4.md#insn-004bf12c) · [`004bf194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf0f4.md#insn-004bf194)

~~~diff
- 004bcfc0 ["INT_ADD", "register:40f0:8", ["const:4bcfc0:8", "const:4:8"]]
- 004bcfc0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004bf1f0 ["INT_ADD", "register:40f0:8", ["const:4bf1f0:8", "const:4:8"]]
+ 004bf1f0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bcfc0 bytes a0701e94
+ 004bf1f0 bytes 5c761e94
- 004bcefc ["COPY", "register:0:8", ["register:4040:8"]]
- 004bcefc ["INT_ADD", "register:40f0:8", ["const:4bcefc:8", "const:4:8"]]
- 004bcefc ["CALLIND", null, ["register:0:8"]]
+ 004bf12c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf12c ["INT_ADD", "register:40f0:8", ["const:4bf12c:8", "const:4:8"]]
+ 004bf12c ["CALLIND", null, ["register:0:8"]]
- 004bcefc bytes 00013fd6
+ 004bf12c bytes 00013fd6
- 004bcf64 ["INT_ADD", "register:40f0:8", ["const:4bcf64:8", "const:4:8"]]
- 004bcf64 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004bf194 ["INT_ADD", "register:40f0:8", ["const:4bf194:8", "const:4:8"]]
+ 004bf194 ["CALL", null, ["callee:00c5cb40:8"]]
- 004bcf64 bytes af701e94
+ 004bf194 bytes 6b761e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4215a9b17c267660b0e674cc0fcb590b"></a>

### [`004bd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md) → [`004bf248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf248.md) _ZNK5Botan14CBC_Encryption13output_lengthEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 84.00% / 新版 84.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf288",
      "incomplete_value": false,
      "site": "004bf2a8",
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
            "const:d32:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd058",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:b2:8"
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
      "definition_site": "004bf290",
      "incomplete_value": false,
      "site": "004bf2a8",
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
            "const:223:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd060",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:5a3:8"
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
      "definition_site": "004bf298",
      "incomplete_value": false,
      "site": "004bf2a8",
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
            "const:75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd068",
      "incomplete_value": false,
      "site": "004bd078",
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
            "const:320:8"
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
      "004bf288",
      "PARAM",
      [
        "storage",
        "002a20b2",
        null,
        "string"
      ]
    ],
    [
      "004bf290",
      "PARAM",
      [
        "storage",
        "002ab5a3",
        null,
        "string"
      ]
    ],
    [
      "004bf298",
      "PARAM",
      [
        "storage",
        "002b8320",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf288",
      "PARAM",
      [
        "storage",
        "002a2d32",
        null,
        "string"
      ]
    ],
    [
      "004bf290",
      "PARAM",
      [
        "storage",
        "002ac223",
        null,
        "string"
      ]
    ],
    [
      "004bf298",
      "PARAM",
      [
        "storage",
        "002b9075",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd078) · [`004bd058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd058) · [`004bd05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd018.md#insn-004bd05c)
- 新版 [`004bf2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf248.md#insn-004bf2a8) · [`004bf288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf248.md#insn-004bf288) · [`004bf28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf248.md#insn-004bf28c)

~~~diff
- 004bd078 ["INT_ADD", "register:40f0:8", ["const:4bd078:8", "const:4:8"]]
- 004bd078 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bf2a8 ["INT_ADD", "register:40f0:8", ["const:4bf2a8:8", "const:4:8"]]
+ 004bf2a8 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bd078 bytes 42721e94
+ 004bf2a8 bytes fe771e94
- 004bd058 ["COPY", "tmp:0:8", ["const:b2:8"]]
- 004bd058 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004bd058 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004bd058 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004bf288 ["COPY", "tmp:0:8", ["const:d32:8"]]
+ 004bf288 ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004bf288 ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004bf288 ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004bd058 bytes 00c80291
+ 004bf288 bytes 00c83491
- 004bd05c ["COPY", "register:4008:8", ["const:2ab000:8"]]
+ 004bf28c ["COPY", "register:4008:8", ["const:2ac000:8"]]
- 004bd05c bytes 61efffd0
+ 004bf28c bytes 61efffb0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3227f0efd0d3ca4481d1d275c0354428"></a>

### [`004bd07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md) → [`004bf2ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf2ac.md) _ZN5Botan14CBC_Encryption7processEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00543bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543bc8.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00545df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545df8.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.42% / 新版 97.42%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf4f4",
      "incomplete_value": false,
      "site": "004bf514",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2c4",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:c91:8"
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
      "definition_site": "004bf4fc",
      "incomplete_value": false,
      "site": "004bf514",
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
            "const:ca6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2cc",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:26:8"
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
      "definition_site": "004bf504",
      "incomplete_value": false,
      "site": "004bf514",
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
            "const:dde:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd2d4",
      "incomplete_value": false,
      "site": "004bd2e4",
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
            "const:113:8"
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
      "004bf4f4",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bf4fc",
      "PARAM",
      [
        "storage",
        "002a0026",
        null,
        "string"
      ]
    ],
    [
      "004bf504",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf4f4",
      "PARAM",
      [
        "storage",
        "002a98f0",
        null,
        "string"
      ]
    ],
    [
      "004bf4fc",
      "PARAM",
      [
        "storage",
        "002a0ca6",
        null,
        "string"
      ]
    ],
    [
      "004bf504",
      "PARAM",
      [
        "storage",
        "002a4dde",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd2e4) · [`004bd15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd15c) · [`004bd178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd07c.md#insn-004bd178)
- 新版 [`004bf514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf2ac.md#insn-004bf514) · [`004bf38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf2ac.md#insn-004bf38c) · [`004bf3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf2ac.md#insn-004bf3a8)

~~~diff
- 004bd2e4 ["INT_ADD", "register:40f0:8", ["const:4bd2e4:8", "const:4:8"]]
- 004bd2e4 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bf514 ["INT_ADD", "register:40f0:8", ["const:4bf514:8", "const:4:8"]]
+ 004bf514 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bd2e4 bytes a7711e94
+ 004bf514 bytes 63771e94
- 004bd15c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bd15c ["INT_ADD", "register:40f0:8", ["const:4bd15c:8", "const:4:8"]]
- 004bd15c ["CALLIND", null, ["register:0:8"]]
+ 004bf38c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf38c ["INT_ADD", "register:40f0:8", ["const:4bf38c:8", "const:4:8"]]
+ 004bf38c ["CALLIND", null, ["register:0:8"]]
- 004bd15c bytes 00013fd6
+ 004bf38c bytes 00013fd6
- 004bd178 ["INT_ADD", "register:40f0:8", ["const:4bd178:8", "const:4:8"]]
- 004bd178 ["CALL", null, ["callee:00545df8:8"]]
+ 004bf3a8 ["INT_ADD", "register:40f0:8", ["const:4bf3a8:8", "const:4:8"]]
+ 004bf3a8 ["CALL", null, ["callee:00545df8:8"]]
- 004bd178 bytes 941a0294
+ 004bf3a8 bytes 941a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24c7dbff822d70ec2154995b24e3cbb5"></a>

### [`004bd2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md) → [`004bf518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf518.md) _ZN5Botan14CBC_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 90.34% / 新版 90.34%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bf63c",
      "incomplete_value": false,
      "site": "004bf65c",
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
            "const:3ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd40c",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:74b:8"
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
      "definition_site": "004bf644",
      "incomplete_value": false,
      "site": "004bf65c",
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
            "const:acc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd414",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:d0d:8"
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
      "definition_site": "004bf64c",
      "incomplete_value": false,
      "site": "004bf65c",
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
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd41c",
      "incomplete_value": false,
      "site": "004bd42c",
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
            "const:234:8"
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
      "004bf63c",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004bf644",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ],
    [
      "004bf64c",
      "PARAM",
      [
        "storage",
        "002ba234",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bf63c",
      "PARAM",
      [
        "storage",
        "002ae3ec",
        null,
        "string"
      ]
    ],
    [
      "004bf644",
      "PARAM",
      [
        "storage",
        "002b5acc",
        null,
        "string"
      ]
    ],
    [
      "004bf64c",
      "PARAM",
      [
        "storage",
        "002baf68",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd42c) · [`004bd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd464) · [`004bd498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd2e8.md#insn-004bd498)
- 新版 [`004bf65c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf518.md#insn-004bf65c) · [`004bf694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf518.md#insn-004bf694) · [`004bf6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf518.md#insn-004bf6c8)

~~~diff
- 004bd42c ["INT_ADD", "register:40f0:8", ["const:4bd42c:8", "const:4:8"]]
- 004bd42c ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bf65c ["INT_ADD", "register:40f0:8", ["const:4bf65c:8", "const:4:8"]]
+ 004bf65c ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bd42c bytes 55711e94
+ 004bf65c bytes 11771e94
- 004bd464 ["INT_ADD", "register:40f0:8", ["const:4bd464:8", "const:4:8"]]
- 004bd464 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bf694 ["INT_ADD", "register:40f0:8", ["const:4bf694:8", "const:4:8"]]
+ 004bf694 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bd464 bytes 47711e94
+ 004bf694 bytes 03771e94
- 004bd498 ["INT_ADD", "register:40f0:8", ["const:4bd498:8", "const:4:8"]]
- 004bd498 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004bf6c8 ["INT_ADD", "register:40f0:8", ["const:4bf6c8:8", "const:4:8"]]
+ 004bf6c8 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004bd498 bytes 7e6f1e94
+ 004bf6c8 bytes 3a751e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8beae6fce6e7f00dae410352804ef739"></a>

### [`004bd5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md) → [`004bf7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf7f8.md) _ZN5Botan14CTS_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 95.19% / 新版 95.19%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 14件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004bfab0",
      "incomplete_value": true,
      "site": "004bfab0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bd880",
      "incomplete_value": true,
      "site": "004bd880",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 10,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bfb70",
      "incomplete_value": false,
      "site": "004bfb90",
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
            "const:3ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd940",
      "incomplete_value": false,
      "site": "004bd960",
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
            "const:74b:8"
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
      "definition_site": "004bfb78",
      "incomplete_value": false,
      "site": "004bfb90",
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
            "const:acc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bd948",
      "incomplete_value": false,
      "site": "004bd960",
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
            "const:d0d:8"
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
      "004bfaa0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004bfb70",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004bfb78",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bfaa0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004bfb70",
      "PARAM",
      [
        "storage",
        "002ae3ec",
        null,
        "string"
      ]
    ],
    [
      "004bfb78",
      "PARAM",
      [
        "storage",
        "002b5acc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bd880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd880) · [`004bd960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd960) · [`004bd988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bd5c8.md#insn-004bd988)
- 新版 [`004bfab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf7f8.md#insn-004bfab0) · [`004bfb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf7f8.md#insn-004bfb90) · [`004bfbb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bf7f8.md#insn-004bfbb8)

~~~diff
- 004bd880 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bd880 ["INT_ADD", "register:40f0:8", ["const:4bd880:8", "const:4:8"]]
- 004bd880 ["CALLIND", null, ["register:0:8"]]
+ 004bfab0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bfab0 ["INT_ADD", "register:40f0:8", ["const:4bfab0:8", "const:4:8"]]
+ 004bfab0 ["CALLIND", null, ["register:0:8"]]
- 004bd880 bytes 20013fd6
+ 004bfab0 bytes 20013fd6
- 004bd960 ["INT_ADD", "register:40f0:8", ["const:4bd960:8", "const:4:8"]]
- 004bd960 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bfb90 ["INT_ADD", "register:40f0:8", ["const:4bfb90:8", "const:4:8"]]
+ 004bfb90 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bd960 bytes 08701e94
+ 004bfb90 bytes c4751e94
- 004bd988 ["INT_ADD", "register:40f0:8", ["const:4bd988:8", "const:4:8"]]
- 004bd988 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004bfbb8 ["INT_ADD", "register:40f0:8", ["const:4bfbb8:8", "const:4:8"]]
+ 004bfbb8 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bd988 bytes 466e1e94
+ 004bfbb8 bytes 02741e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2190cee0a0b95d77f58a119d36438387"></a>

### [`004bdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md) → [`004bfd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bfd1c.md) _ZN5Botan14CBC_Decryption7processEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.32% / 新版 97.32%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004bff4c",
      "incomplete_value": false,
      "site": "004bff6c",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd1c",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:c91:8"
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
      "definition_site": "004bff54",
      "incomplete_value": false,
      "site": "004bff6c",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd24",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:b17:8"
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
      "definition_site": "004bff5c",
      "incomplete_value": false,
      "site": "004bff6c",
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
            "const:dde:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdd2c",
      "incomplete_value": false,
      "site": "004bdd3c",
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
            "const:113:8"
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
      "004bff4c",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004bff54",
      "PARAM",
      [
        "storage",
        "002b0b17",
        null,
        "string"
      ]
    ],
    [
      "004bff5c",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004bff4c",
      "PARAM",
      [
        "storage",
        "002a98f0",
        null,
        "string"
      ]
    ],
    [
      "004bff54",
      "PARAM",
      [
        "storage",
        "002b17ce",
        null,
        "string"
      ]
    ],
    [
      "004bff5c",
      "PARAM",
      [
        "storage",
        "002a4dde",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bdd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdd3c) · [`004bdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdb84) · [`004bdc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdaec.md#insn-004bdc8c)
- 新版 [`004bff6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bfd1c.md#insn-004bff6c) · [`004bfdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bfd1c.md#insn-004bfdb4) · [`004bfebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bfd1c.md#insn-004bfebc)

~~~diff
- 004bdd3c ["INT_ADD", "register:40f0:8", ["const:4bdd3c:8", "const:4:8"]]
- 004bdd3c ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004bff6c ["INT_ADD", "register:40f0:8", ["const:4bff6c:8", "const:4:8"]]
+ 004bff6c ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bdd3c bytes 116f1e94
+ 004bff6c bytes cd741e94
- 004bdb84 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bdb84 ["INT_ADD", "register:40f0:8", ["const:4bdb84:8", "const:4:8"]]
- 004bdb84 ["CALLIND", null, ["register:0:8"]]
+ 004bfdb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bfdb4 ["INT_ADD", "register:40f0:8", ["const:4bfdb4:8", "const:4:8"]]
+ 004bfdb4 ["CALLIND", null, ["register:0:8"]]
- 004bdb84 bytes 00013fd6
+ 004bfdb4 bytes 00013fd6
- 004bdc8c ["INT_ADD", "register:40f0:8", ["const:4bdc8c:8", "const:4:8"]]
- 004bdc8c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004bfebc ["INT_ADD", "register:40f0:8", ["const:4bfebc:8", "const:4:8"]]
+ 004bfebc ["CALL", null, ["callee:00c5cb90:8"]]
- 004bdc8c bytes 796d1e94
+ 004bfebc bytes 35731e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be75dceb709b2260df537ce076200304"></a>

### [`004bdd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md) → [`004bff70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bff70.md) _ZN5Botan14CBC_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 94.30% / 新版 94.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 11件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c0140",
      "incomplete_value": false,
      "site": "004c0148",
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
            "const:da9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bdf10",
      "incomplete_value": false,
      "site": "004bdf18",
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
            "const:dd:8"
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
      "definition_site": "004c0190",
      "incomplete_value": true,
      "site": "004c019c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bdf60",
      "incomplete_value": true,
      "site": "004bdf6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c018c",
      "incomplete_value": false,
      "site": "004c019c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bdf5c",
      "incomplete_value": false,
      "site": "004bdf6c",
      "value": [
        "leaf",
        "const:535bd8:8"
      ]
    },
    "ordinal": 10,
    "slot": 3
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c0140",
      "PARAM",
      [
        "storage",
        "002c10dd",
        null,
        "string"
      ]
    ],
    [
      "004c018c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c0190",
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
      "004c0140",
      "PARAM",
      [
        "storage",
        "002c1da9",
        null,
        "string"
      ]
    ],
    [
      "004c018c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c0190",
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

- 旧版 [`004bdf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdf18) · [`004bdf6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdf6c) · [`004bdfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bd/004bdd40.md#insn-004bdfa8)
- 新版 [`004c0148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bff70.md#insn-004c0148) · [`004c019c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bff70.md#insn-004c019c) · [`004c01d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bf/004bff70.md#insn-004c01d8)

~~~diff
- 004bdf18 ["INT_ADD", "register:40f0:8", ["const:4bdf18:8", "const:4:8"]]
- 004bdf18 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c0148 ["INT_ADD", "register:40f0:8", ["const:4c0148:8", "const:4:8"]]
+ 004c0148 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bdf18 bytes e26c1e94
+ 004c0148 bytes 9e721e94
- 004bdf6c ["INT_ADD", "register:40f0:8", ["const:4bdf6c:8", "const:4:8"]]
- 004bdf6c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c019c ["INT_ADD", "register:40f0:8", ["const:4c019c:8", "const:4:8"]]
+ 004c019c ["CALL", null, ["callee:00c5cb60:8"]]
- 004bdf6c bytes b56c1e94
+ 004c019c bytes 71721e94
- 004bdfa8 ["INT_ADD", "register:40f0:8", ["const:4bdfa8:8", "const:4:8"]]
- 004bdfa8 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c01d8 ["INT_ADD", "register:40f0:8", ["const:4c01d8:8", "const:4:8"]]
+ 004c01d8 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bdfa8 bytes 766e1e94
+ 004c01d8 bytes 32741e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34806a403f111ee5b129f41666bfa417"></a>

### [`004be14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md) → [`004c037c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c037c.md) _ZN5Botan14CTS_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 13件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 13件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 94.99% / 新版 94.99%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 18件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c0700",
      "incomplete_value": true,
      "site": "004c0700",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004be4d0",
      "incomplete_value": true,
      "site": "004be4d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 9,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c07cc",
      "incomplete_value": false,
      "site": "004c07ec",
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
            "const:3ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004be59c",
      "incomplete_value": false,
      "site": "004be5bc",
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
            "const:74b:8"
          ]
        ]
      ]
    },
    "ordinal": 11,
    "slot": 1
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c07d4",
      "incomplete_value": false,
      "site": "004c07ec",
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
            "const:acc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004be5a4",
      "incomplete_value": false,
      "site": "004be5bc",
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
            "const:d0d:8"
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
      "004c06f0",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c07cc",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004c07d4",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c06f0",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004c07cc",
      "PARAM",
      [
        "storage",
        "002ae3ec",
        null,
        "string"
      ]
    ],
    [
      "004c07d4",
      "PARAM",
      [
        "storage",
        "002b5acc",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004be4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be4d0) · [`004be5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be5bc) · [`004be5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be14c.md#insn-004be5e4)
- 新版 [`004c0700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c037c.md#insn-004c0700) · [`004c07ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c037c.md#insn-004c07ec) · [`004c0814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c037c.md#insn-004c0814)

~~~diff
- 004be4d0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004be4d0 ["INT_ADD", "register:40f0:8", ["const:4be4d0:8", "const:4:8"]]
- 004be4d0 ["CALLIND", null, ["register:0:8"]]
+ 004c0700 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c0700 ["INT_ADD", "register:40f0:8", ["const:4c0700:8", "const:4:8"]]
+ 004c0700 ["CALLIND", null, ["register:0:8"]]
- 004be4d0 bytes 20013fd6
+ 004c0700 bytes 20013fd6
- 004be5bc ["INT_ADD", "register:40f0:8", ["const:4be5bc:8", "const:4:8"]]
- 004be5bc ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c07ec ["INT_ADD", "register:40f0:8", ["const:4c07ec:8", "const:4:8"]]
+ 004c07ec ["CALL", null, ["callee:00c5d2a0:8"]]
- 004be5bc bytes f16c1e94
+ 004c07ec bytes ad721e94
- 004be5e4 ["INT_ADD", "register:40f0:8", ["const:4be5e4:8", "const:4:8"]]
- 004be5e4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c0814 ["INT_ADD", "register:40f0:8", ["const:4c0814:8", "const:4:8"]]
+ 004c0814 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004be5e4 bytes 2f6b1e94
+ 004c0814 bytes eb701e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c14d719c650a47edabf69d7a9b315f33"></a>

### [`004be794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md) → [`004c09c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c09c4.md) _ZN5Botan5CPUID9to_stringEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0d0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5d9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9f0.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 branch_value, constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.80% / 新版 97.80%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c0d74",
      "incomplete_value": true,
      "site": "004c0d74",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2cb000:8"
              ],
              [
                "leaf",
                "const:6d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004beb44",
      "incomplete_value": true,
      "site": "004beb44",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ca000:8"
              ],
              [
                "leaf",
                "const:a28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 54,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c0e34",
      "incomplete_value": true,
      "site": "004c0e34",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2cb000:8"
              ],
              [
                "leaf",
                "const:6d0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bec04",
      "incomplete_value": true,
      "site": "004bec04",
      "value": [
        "LOAD",
        "8",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ca000:8"
              ],
              [
                "leaf",
                "const:a28:8"
              ]
            ]
          ]
        ]
      ]
    },
    "ordinal": 59,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004c0a08",
      "incomplete_value": true,
      "site": "004c0a08",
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
              "LOAD"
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
      "definition_site": "004be7d8",
      "incomplete_value": true,
      "site": "004be7d8",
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
              "LOAD"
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
      "004c09f4",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004c09fc",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004c0b14",
      "READ",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004c09f4",
      "READ",
      [
        "storage",
        "00c9fd68",
        null,
        "pointer"
      ]
    ],
    [
      "004c09fc",
      "READ",
      [
        "storage",
        "00caa2b8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ],
    [
      "004c0b14",
      "READ",
      [
        "storage",
        "00caa2b8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004be7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7bc) · [`004be7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7c4) · [`004be7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be794.md#insn-004be7f8)
- 新版 [`004c09ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c09c4.md#insn-004c09ec) · [`004c09f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c09c4.md#insn-004c09f4) · [`004c0a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c09c4.md#insn-004c0a28)

~~~diff
- 004be7bc ["COPY", "register:40c0:8", ["const:c9c000:8"]]
+ 004c09ec ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 004be7bc bytes f83e00d0
+ 004c09ec bytes f83e00f0
- 004be7c4 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:48:8"]]
- 004be7c4 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c09f4 ["INT_ADD", "tmp:0:8", ["register:40c0:8", "const:d68:8"]]
+ 004c09f4 ["LOAD", "register:40c0:8", ["const:1b1:8", "tmp:0:8"]]
- 004be7c4 bytes 182740f9
+ 004c09f4 bytes 18b746f9
- 004be7f8 ["INT_ADD", "register:40f0:8", ["const:4be7f8:8", "const:4:8"]]
- 004be7f8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c0a28 ["INT_ADD", "register:40f0:8", ["const:4c0a28:8", "const:4:8"]]
+ 004c0a28 ["CALL", null, ["callee:00c5cae0:8"]]
- 004be7f8 bytes 726a1e94
+ 004c0a28 bytes 2e701e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d956ca7428d57bab2a8ec6b4091b3471"></a>

### [`004bef0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md) → [`004c113c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c113c.md) _ZN5Botan5CPUID5printERNSt6__ndk113basic_ostreamIcNS1_11char_traitsIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0d0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9f0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.24% / 新版 95.24%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1158",
      "incomplete_value": false,
      "site": "004c1168",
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
            "const:277:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bef28",
      "incomplete_value": false,
      "site": "004bef38",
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
            "const:5ac:8"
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
      "definition_site": "004c11a0",
      "incomplete_value": false,
      "site": "004c11a8",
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
            "const:98f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bef70",
      "incomplete_value": false,
      "site": "004bef78",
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
            "const:bd0:8"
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
      "004c1158",
      "PARAM",
      [
        "storage",
        "002a65ac",
        null,
        "string"
      ]
    ],
    [
      "004c11a0",
      "PARAM",
      [
        "storage",
        "002b4bd0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c1158",
      "PARAM",
      [
        "storage",
        "002a7277",
        null,
        "string"
      ]
    ],
    [
      "004c11a0",
      "PARAM",
      [
        "storage",
        "002b598f",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bef38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef38) · [`004bef78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef78) · [`004bef24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bef0c.md#insn-004bef24)
- 新版 [`004c1168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c113c.md#insn-004c1168) · [`004c11a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c113c.md#insn-004c11a8) · [`004c1154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c113c.md#insn-004c1154)

~~~diff
- 004bef38 ["INT_ADD", "register:40f0:8", ["const:4bef38:8", "const:4:8"]]
- 004bef38 ["CALL", null, ["callee:0045ba70:8"]]
+ 004c1168 ["INT_ADD", "register:40f0:8", ["const:4c1168:8", "const:4:8"]]
+ 004c1168 ["CALL", null, ["callee:0045ba70:8"]]
- 004bef38 bytes 426afe97
+ 004c1168 bytes 426afe97
- 004bef78 ["INT_ADD", "register:40f0:8", ["const:4bef78:8", "const:4:8"]]
- 004bef78 ["CALL", null, ["callee:0045ba70:8"]]
+ 004c11a8 ["INT_ADD", "register:40f0:8", ["const:4c11a8:8", "const:4:8"]]
+ 004c11a8 ["CALL", null, ["callee:0045ba70:8"]]
- 004bef78 bytes 326afe97
+ 004c11a8 bytes 326afe97
- 004bef24 ["COPY", "register:4008:8", ["const:2a6000:8"]]
+ 004c1154 ["COPY", "register:4008:8", ["const:2a7000:8"]]
- 004bef24 bytes 41efff90
+ 004c1154 bytes 21efffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-497911c6ed39f3273d8154d20b0930b9"></a>

### [`004befe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md) → [`004c1210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1210.md) _ZN5Botan5CPUID10initializeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies, store_destination

命令の説明率　旧版 60.00% / 新版 60.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_destination",
    "new": {
      "definition_site": "004c121c",
      "incomplete_value": true,
      "site": "004c121c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d68:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004befec",
      "incomplete_value": true,
      "site": "004befec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:48:8"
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
      "004c1218",
      "READ",
      [
        "storage",
        "00c9c048",
        null,
        "pointer"
      ]
    ],
    [
      "004c121c",
      "WRITE",
      [
        "storage",
        "00ca6578",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ],
  "added": [
    [
      "004c1218",
      "READ",
      [
        "storage",
        "00c9fd68",
        null,
        "pointer"
      ]
    ],
    [
      "004c121c",
      "WRITE",
      [
        "storage",
        "00caa2b8",
        "_ZN5Botan5CPUID20g_processor_featuresE",
        "undefined8"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004befe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md#insn-004befe0) · [`004befe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004befe0.md#insn-004befe8)
- 新版 [`004c1210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1210.md#insn-004c1210) · [`004c1218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1210.md#insn-004c1218)

~~~diff
- 004befe0 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c1210 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004befe0 bytes e83e00d0
+ 004c1210 bytes e83e00d0
- 004befe8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:48:8"]]
- 004befe8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c1218 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:d68:8"]]
+ 004c1218 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004befe8 bytes 082540f9
+ 004c1218 bytes 08b546f9
~~~


<a id="compare-becf0c9673facbdd1a6d74677c724eea"></a>

### [`004bf29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md) → [`004c14cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c14cc.md) _ZN5Botan8ECB_ModeC2EPNS_11BlockCipherEPNS_28BlockCipherModePaddingMethodE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0e0.md) · 呼出先 8件 [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5da00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da00.md) · 呼出先 8件 [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.14% / 新版 93.14%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c1508",
      "incomplete_value": true,
      "site": "004c1508",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004bf2d8",
      "incomplete_value": true,
      "site": "004bf2d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c1588",
      "incomplete_value": false,
      "site": "004c1594",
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
            "const:81:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf358",
      "incomplete_value": false,
      "site": "004bf364",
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
            "const:36e:8"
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
      "definition_site": "004c15b4",
      "incomplete_value": false,
      "site": "004c15bc",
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
            "const:85b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf384",
      "incomplete_value": false,
      "site": "004bf38c",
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
            "const:bfc:8"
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
      "004c14f4",
      "READ",
      [
        "storage",
        "00c9c178",
        null,
        "pointer"
      ]
    ],
    [
      "004c1508",
      "DATA",
      [
        "storage",
        "00c67808",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c1588",
      "PARAM",
      [
        "storage",
        "002bb36e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c14f4",
      "READ",
      [
        "storage",
        "00c9fe98",
        null,
        "pointer"
      ]
    ],
    [
      "004c1508",
      "DATA",
      [
        "storage",
        "00c6b128",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c1588",
      "PARAM",
      [
        "storage",
        "002bc081",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf364) · [`004bf38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf38c) · [`004bf3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md#insn-004bf3d8)
- 新版 [`004c1594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c14cc.md#insn-004c1594) · [`004c15bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c14cc.md#insn-004c15bc) · [`004c1608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c14cc.md#insn-004c1608)

~~~diff
- 004bf364 ["INT_ADD", "register:40f0:8", ["const:4bf364:8", "const:4:8"]]
- 004bf364 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c1594 ["INT_ADD", "register:40f0:8", ["const:4c1594:8", "const:4:8"]]
+ 004c1594 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004bf364 bytes cb671e94
+ 004c1594 bytes 876d1e94
- 004bf38c ["INT_ADD", "register:40f0:8", ["const:4bf38c:8", "const:4:8"]]
- 004bf38c ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c15bc ["INT_ADD", "register:40f0:8", ["const:4c15bc:8", "const:4:8"]]
+ 004c15bc ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bf38c bytes c5671e94
+ 004c15bc bytes 816d1e94
- 004bf3d8 ["INT_ADD", "register:40f0:8", ["const:4bf3d8:8", "const:4:8"]]
- 004bf3d8 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c1608 ["INT_ADD", "register:40f0:8", ["const:4c1608:8", "const:4:8"]]
+ 004c1608 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bf3d8 bytes b2671e94
+ 004c1608 bytes 6e6d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdbc61047e461e77809a24f1b73ffe75"></a>

### [`004bf5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md) → [`004c17d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c17d8.md) _ZNK5Botan8ECB_Mode4nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 1件 [`00c5da10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da10.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.61% / 新版 98.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1818",
      "incomplete_value": false,
      "site": "004c1820",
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
            "const:285:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf5e8",
      "incomplete_value": false,
      "site": "004bf5f0",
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
            "const:5ba:8"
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
      "004c1818",
      "PARAM",
      [
        "storage",
        "002a65ba",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c1818",
      "PARAM",
      [
        "storage",
        "002a7285",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5f0) · [`004bf5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5e0) · [`004bf5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf5a8.md#insn-004bf5e4)
- 新版 [`004c1820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c17d8.md#insn-004c1820) · [`004c1810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c17d8.md#insn-004c1810) · [`004c1814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c17d8.md#insn-004c1814)

~~~diff
- 004bf5f0 ["INT_ADD", "register:40f0:8", ["const:4bf5f0:8", "const:4:8"]]
- 004bf5f0 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c1820 ["INT_ADD", "register:40f0:8", ["const:4c1820:8", "const:4:8"]]
+ 004c1820 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bf5f0 bytes 2c671e94
+ 004c1820 bytes e86c1e94
- 004bf5e0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bf5e0 ["INT_ADD", "register:40f0:8", ["const:4bf5e0:8", "const:4:8"]]
- 004bf5e0 ["CALLIND", null, ["register:0:8"]]
+ 004c1810 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c1810 ["INT_ADD", "register:40f0:8", ["const:4c1810:8", "const:4:8"]]
+ 004c1810 ["CALLIND", null, ["register:0:8"]]
- 004bf5e0 bytes 20013fd6
+ 004c1810 bytes 20013fd6
- 004bf5e4 ["COPY", "register:4008:8", ["const:2a6000:8"]]
+ 004c1814 ["COPY", "register:4008:8", ["const:2a7000:8"]]
- 004bf5e4 bytes 21effff0
+ 004c1814 bytes 21efffd0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3908f9c57423ff7d5bf50cf2b45f919d"></a>

### [`004bf7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md) → [`004c19ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c19ec.md) _ZN5Botan8ECB_Mode9start_msgEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.87% / 新版 97.87%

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
      "definition_site": "004c1a94",
      "incomplete_value": true,
      "site": "004c1aa0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf864",
      "incomplete_value": true,
      "site": "004bf870",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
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
      "definition_site": "004c1a90",
      "incomplete_value": false,
      "site": "004c1aa0",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bf860",
      "incomplete_value": false,
      "site": "004bf870",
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
      "004c1a90",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c1a94",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004c1a94",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c1a90",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c1a94",
      "READ",
      [
        "storage",
        "00c9fe90",
        null,
        "pointer"
      ]
    ],
    [
      "004c1a94",
      "PARAM",
      [
        "storage",
        "00c6b100",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf870) · [`004bf814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf814) · [`004bf82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf7bc.md#insn-004bf82c)
- 新版 [`004c1aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c19ec.md#insn-004c1aa0) · [`004c1a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c19ec.md#insn-004c1a44) · [`004c1a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c19ec.md#insn-004c1a5c)

~~~diff
- 004bf870 ["INT_ADD", "register:40f0:8", ["const:4bf870:8", "const:4:8"]]
- 004bf870 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c1aa0 ["INT_ADD", "register:40f0:8", ["const:4c1aa0:8", "const:4:8"]]
+ 004c1aa0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bf870 bytes 74661e94
+ 004c1aa0 bytes 306c1e94
- 004bf814 ["INT_ADD", "register:40f0:8", ["const:4bf814:8", "const:4:8"]]
- 004bf814 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004c1a44 ["INT_ADD", "register:40f0:8", ["const:4c1a44:8", "const:4:8"]]
+ 004c1a44 ["CALL", null, ["callee:00c5cb40:8"]]
- 004bf814 bytes 83661e94
+ 004c1a44 bytes 3f6c1e94
- 004bf82c ["COPY", "register:0:8", ["register:4048:8"]]
- 004bf82c ["INT_ADD", "register:40f0:8", ["const:4bf82c:8", "const:4:8"]]
- 004bf82c ["CALLIND", null, ["register:0:8"]]
+ 004c1a5c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c1a5c ["INT_ADD", "register:40f0:8", ["const:4c1a5c:8", "const:4:8"]]
+ 004c1a5c ["CALLIND", null, ["register:0:8"]]
- 004bf82c bytes 20013fd6
+ 004c1a5c bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-237b9eb19f9bc7546dd3a73dec287033"></a>

### [`004bf8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md) → [`004c1afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1afc.md) _ZNK5Botan14ECB_Encryption13output_lengthEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 86.21% / 新版 86.21%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1b4c",
      "incomplete_value": false,
      "site": "004c1b6c",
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
            "const:d32:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf91c",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:b2:8"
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
      "definition_site": "004c1b54",
      "incomplete_value": false,
      "site": "004c1b6c",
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
            "const:223:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf924",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:5a3:8"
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
      "definition_site": "004c1b5c",
      "incomplete_value": false,
      "site": "004c1b6c",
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
            "const:75:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf92c",
      "incomplete_value": false,
      "site": "004bf93c",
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
            "const:320:8"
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
      "004c1b4c",
      "PARAM",
      [
        "storage",
        "002a20b2",
        null,
        "string"
      ]
    ],
    [
      "004c1b54",
      "PARAM",
      [
        "storage",
        "002ab5a3",
        null,
        "string"
      ]
    ],
    [
      "004c1b5c",
      "PARAM",
      [
        "storage",
        "002b8320",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c1b4c",
      "PARAM",
      [
        "storage",
        "002a2d32",
        null,
        "string"
      ]
    ],
    [
      "004c1b54",
      "PARAM",
      [
        "storage",
        "002ac223",
        null,
        "string"
      ]
    ],
    [
      "004c1b5c",
      "PARAM",
      [
        "storage",
        "002b9075",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf93c) · [`004bf8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf8e8) · [`004bf91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf8cc.md#insn-004bf91c)
- 新版 [`004c1b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1afc.md#insn-004c1b6c) · [`004c1b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1afc.md#insn-004c1b18) · [`004c1b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1afc.md#insn-004c1b4c)

~~~diff
- 004bf93c ["INT_ADD", "register:40f0:8", ["const:4bf93c:8", "const:4:8"]]
- 004bf93c ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c1b6c ["INT_ADD", "register:40f0:8", ["const:4c1b6c:8", "const:4:8"]]
+ 004c1b6c ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bf93c bytes 11681e94
+ 004c1b6c bytes cd6d1e94
- 004bf8e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf8e8 ["INT_ADD", "register:40f0:8", ["const:4bf8e8:8", "const:4:8"]]
- 004bf8e8 ["CALLIND", null, ["register:0:8"]]
+ 004c1b18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1b18 ["INT_ADD", "register:40f0:8", ["const:4c1b18:8", "const:4:8"]]
+ 004c1b18 ["CALLIND", null, ["register:0:8"]]
- 004bf8e8 bytes 00013fd6
+ 004c1b18 bytes 00013fd6
- 004bf91c ["COPY", "tmp:0:8", ["const:b2:8"]]
- 004bf91c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
- 004bf91c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
- 004bf91c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
+ 004c1b4c ["COPY", "tmp:0:8", ["const:d32:8"]]
+ 004c1b4c ["INT_CARRY", "register:105:1", ["register:4000:8", "tmp:0:8"]]
+ 004c1b4c ["INT_SCARRY", "register:106:1", ["register:4000:8", "tmp:0:8"]]
+ 004c1b4c ["INT_ADD", "tmp:1:8", ["register:4000:8", "tmp:0:8"]]
- 004bf91c bytes 00c80291
+ 004c1b4c bytes 00c83491
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0ec7a7eb5741ade2b126a8ebd4fc00e"></a>

### [`004bf940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md) → [`004c1b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1b70.md) _ZN5Botan14ECB_Encryption7processEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1bd8",
      "incomplete_value": false,
      "site": "004c1bf8",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf9a8",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:c91:8"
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
      "definition_site": "004c1be0",
      "incomplete_value": false,
      "site": "004c1bf8",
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
            "const:dd4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf9b0",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:e8:8"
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
      "definition_site": "004c1be8",
      "incomplete_value": false,
      "site": "004c1bf8",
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
            "const:dde:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bf9b8",
      "incomplete_value": false,
      "site": "004bf9c8",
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
            "const:113:8"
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
      "004c1bd8",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004c1be0",
      "PARAM",
      [
        "storage",
        "002a30e8",
        null,
        "string"
      ]
    ],
    [
      "004c1be8",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c1bd8",
      "PARAM",
      [
        "storage",
        "002a98f0",
        null,
        "string"
      ]
    ],
    [
      "004c1be0",
      "PARAM",
      [
        "storage",
        "002a3dd4",
        null,
        "string"
      ]
    ],
    [
      "004c1be8",
      "PARAM",
      [
        "storage",
        "002a4dde",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bf9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf9c8) · [`004bf968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf968) · [`004bf98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf940.md#insn-004bf98c)
- 新版 [`004c1bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1b70.md#insn-004c1bf8) · [`004c1b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1b70.md#insn-004c1b98) · [`004c1bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1b70.md#insn-004c1bbc)

~~~diff
- 004bf9c8 ["INT_ADD", "register:40f0:8", ["const:4bf9c8:8", "const:4:8"]]
- 004bf9c8 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c1bf8 ["INT_ADD", "register:40f0:8", ["const:4c1bf8:8", "const:4:8"]]
+ 004c1bf8 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bf9c8 bytes ee671e94
+ 004c1bf8 bytes aa6d1e94
- 004bf968 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf968 ["INT_ADD", "register:40f0:8", ["const:4bf968:8", "const:4:8"]]
- 004bf968 ["CALLIND", null, ["register:0:8"]]
+ 004c1b98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1b98 ["INT_ADD", "register:40f0:8", ["const:4c1b98:8", "const:4:8"]]
+ 004c1b98 ["CALLIND", null, ["register:0:8"]]
- 004bf968 bytes 00013fd6
+ 004c1b98 bytes 00013fd6
- 004bf98c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf98c ["INT_ADD", "register:40f0:8", ["const:4bf98c:8", "const:4:8"]]
- 004bf98c ["CALLIND", null, ["register:0:8"]]
+ 004c1bbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1bbc ["INT_ADD", "register:40f0:8", ["const:4c1bbc:8", "const:4:8"]]
+ 004c1bbc ["CALLIND", null, ["register:0:8"]]
- 004bf98c bytes 00013fd6
+ 004c1bbc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-889015d4e135889d06d7cdc4b8930df1"></a>

### [`004bf9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md) → [`004c1bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1bfc.md) _ZN5Botan14ECB_Encryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 92.37% / 新版 92.37%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1d28",
      "incomplete_value": false,
      "site": "004c1d48",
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
            "const:3ec:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfaf8",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:74b:8"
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
      "definition_site": "004c1d30",
      "incomplete_value": false,
      "site": "004c1d48",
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
            "const:acc:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfb00",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:d0d:8"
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
      "definition_site": "004c1d38",
      "incomplete_value": false,
      "site": "004c1d48",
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
            "const:f68:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfb08",
      "incomplete_value": false,
      "site": "004bfb18",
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
            "const:234:8"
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
      "004c1d28",
      "PARAM",
      [
        "storage",
        "002ad74b",
        null,
        "string"
      ]
    ],
    [
      "004c1d30",
      "PARAM",
      [
        "storage",
        "002b4d0d",
        null,
        "string"
      ]
    ],
    [
      "004c1d38",
      "PARAM",
      [
        "storage",
        "002ba234",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c1d28",
      "PARAM",
      [
        "storage",
        "002ae3ec",
        null,
        "string"
      ]
    ],
    [
      "004c1d30",
      "PARAM",
      [
        "storage",
        "002b5acc",
        null,
        "string"
      ]
    ],
    [
      "004c1d38",
      "PARAM",
      [
        "storage",
        "002baf68",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bfb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb18) · [`004bfb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb44) · [`004bfb98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf9cc.md#insn-004bfb98)
- 新版 [`004c1d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1bfc.md#insn-004c1d48) · [`004c1d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1bfc.md#insn-004c1d74) · [`004c1dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1bfc.md#insn-004c1dc8)

~~~diff
- 004bfb18 ["INT_ADD", "register:40f0:8", ["const:4bfb18:8", "const:4:8"]]
- 004bfb18 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c1d48 ["INT_ADD", "register:40f0:8", ["const:4c1d48:8", "const:4:8"]]
+ 004c1d48 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bfb18 bytes 9a671e94
+ 004c1d48 bytes 566d1e94
- 004bfb44 ["INT_ADD", "register:40f0:8", ["const:4bfb44:8", "const:4:8"]]
- 004bfb44 ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c1d74 ["INT_ADD", "register:40f0:8", ["const:4c1d74:8", "const:4:8"]]
+ 004c1d74 ["CALL", null, ["callee:00c5cbb0:8"]]
- 004bfb44 bytes d3651e94
+ 004c1d74 bytes 8f6b1e94
- 004bfb98 ["INT_ADD", "register:40f0:8", ["const:4bfb98:8", "const:4:8"]]
- 004bfb98 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c1dc8 ["INT_ADD", "register:40f0:8", ["const:4c1dc8:8", "const:4:8"]]
+ 004c1dc8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bfb98 bytes aa651e94
+ 004c1dc8 bytes 666b1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2173e2ba371544c873877c9bf922327"></a>

### [`004bfc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md) → [`004c1e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1e90.md) _ZN5Botan14ECB_Decryption7processEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 88.57% / 新版 88.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c1ef8",
      "incomplete_value": false,
      "site": "004c1f18",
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
            "const:8f0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcc8",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:c91:8"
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
      "definition_site": "004c1f00",
      "incomplete_value": false,
      "site": "004c1f18",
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
            "const:7ce:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcd0",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:b17:8"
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
      "definition_site": "004c1f08",
      "incomplete_value": false,
      "site": "004c1f18",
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
            "const:dde:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfcd8",
      "incomplete_value": false,
      "site": "004bfce8",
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
            "const:113:8"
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
      "004c1ef8",
      "PARAM",
      [
        "storage",
        "002a8c91",
        null,
        "string"
      ]
    ],
    [
      "004c1f00",
      "PARAM",
      [
        "storage",
        "002b0b17",
        null,
        "string"
      ]
    ],
    [
      "004c1f08",
      "PARAM",
      [
        "storage",
        "002a4113",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c1ef8",
      "PARAM",
      [
        "storage",
        "002a98f0",
        null,
        "string"
      ]
    ],
    [
      "004c1f00",
      "PARAM",
      [
        "storage",
        "002b17ce",
        null,
        "string"
      ]
    ],
    [
      "004c1f08",
      "PARAM",
      [
        "storage",
        "002a4dde",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004bfce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfce8) · [`004bfc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfc88) · [`004bfcac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfc60.md#insn-004bfcac)
- 新版 [`004c1f18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1e90.md#insn-004c1f18) · [`004c1eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1e90.md#insn-004c1eb8) · [`004c1edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1e90.md#insn-004c1edc)

~~~diff
- 004bfce8 ["INT_ADD", "register:40f0:8", ["const:4bfce8:8", "const:4:8"]]
- 004bfce8 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c1f18 ["INT_ADD", "register:40f0:8", ["const:4c1f18:8", "const:4:8"]]
+ 004c1f18 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bfce8 bytes 26671e94
+ 004c1f18 bytes e26c1e94
- 004bfc88 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bfc88 ["INT_ADD", "register:40f0:8", ["const:4bfc88:8", "const:4:8"]]
- 004bfc88 ["CALLIND", null, ["register:0:8"]]
+ 004c1eb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1eb8 ["INT_ADD", "register:40f0:8", ["const:4c1eb8:8", "const:4:8"]]
+ 004c1eb8 ["CALLIND", null, ["register:0:8"]]
- 004bfc88 bytes 00013fd6
+ 004c1eb8 bytes 00013fd6
- 004bfcac ["COPY", "register:0:8", ["register:4040:8"]]
- 004bfcac ["INT_ADD", "register:40f0:8", ["const:4bfcac:8", "const:4:8"]]
- 004bfcac ["CALLIND", null, ["register:0:8"]]
+ 004c1edc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1edc ["INT_ADD", "register:40f0:8", ["const:4c1edc:8", "const:4:8"]]
+ 004c1edc ["CALLIND", null, ["register:0:8"]]
- 004bfcac bytes 00013fd6
+ 004c1edc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c72b43343d3f553d4d4bfa959dd11e3"></a>

### [`004bfcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md) → [`004c1f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1f1c.md) _ZN5Botan14ECB_Decryption6finishERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 93.10% / 新版 93.10%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 10件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c208c",
      "incomplete_value": false,
      "site": "004c2094",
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
            "const:da9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004bfe5c",
      "incomplete_value": false,
      "site": "004bfe64",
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
            "const:dd:8"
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
      "definition_site": "004c20dc",
      "incomplete_value": true,
      "site": "004c20e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004bfeac",
      "incomplete_value": true,
      "site": "004bfeb8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c20d8",
      "incomplete_value": false,
      "site": "004c20e8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004bfea8",
      "incomplete_value": false,
      "site": "004bfeb8",
      "value": [
        "leaf",
        "const:535bd8:8"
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
      "004c208c",
      "PARAM",
      [
        "storage",
        "002c10dd",
        null,
        "string"
      ]
    ],
    [
      "004c20d8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c20dc",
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
      "004c208c",
      "PARAM",
      [
        "storage",
        "002c1da9",
        null,
        "string"
      ]
    ],
    [
      "004c20d8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c20dc",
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

- 旧版 [`004bfe64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfe64) · [`004bfeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfeb8) · [`004bfef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bfcec.md#insn-004bfef0)
- 新版 [`004c2094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1f1c.md#insn-004c2094) · [`004c20e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1f1c.md#insn-004c20e8) · [`004c2120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1f1c.md#insn-004c2120)

~~~diff
- 004bfe64 ["INT_ADD", "register:40f0:8", ["const:4bfe64:8", "const:4:8"]]
- 004bfe64 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c2094 ["INT_ADD", "register:40f0:8", ["const:4c2094:8", "const:4:8"]]
+ 004c2094 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004bfe64 bytes 0f651e94
+ 004c2094 bytes cb6a1e94
- 004bfeb8 ["INT_ADD", "register:40f0:8", ["const:4bfeb8:8", "const:4:8"]]
- 004bfeb8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c20e8 ["INT_ADD", "register:40f0:8", ["const:4c20e8:8", "const:4:8"]]
+ 004c20e8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004bfeb8 bytes e2641e94
+ 004c20e8 bytes 9e6a1e94
- 004bfef0 ["INT_ADD", "register:40f0:8", ["const:4bfef0:8", "const:4:8"]]
- 004bfef0 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c2120 ["INT_ADD", "register:40f0:8", ["const:4c2120:8", "const:4:8"]]
+ 004c2120 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004bfef0 bytes a4661e94
+ 004c2120 bytes 606c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a69fe28c1ebdfd0fd7ad2a9fca5e210"></a>

### [`004c0074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md) → [`004c22a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c22a4.md) _ZN5Botan13EMSA_PKCS1v1511encoding_ofERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmRNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004c23d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.61% / 新版 96.61%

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
      "definition_site": "004c2344",
      "incomplete_value": false,
      "site": "004c234c",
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
            "const:adb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0114",
      "incomplete_value": false,
      "site": "004c011c",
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
            "const:d1c:8"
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
      "definition_site": "004c237c",
      "incomplete_value": true,
      "site": "004c2388",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c014c",
      "incomplete_value": true,
      "site": "004c0158",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c2378",
      "incomplete_value": false,
      "site": "004c2388",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c0148",
      "incomplete_value": false,
      "site": "004c0158",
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
      "004c2344",
      "PARAM",
      [
        "storage",
        "002b4d1c",
        null,
        "string"
      ]
    ],
    [
      "004c2378",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c237c",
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
      "004c2344",
      "PARAM",
      [
        "storage",
        "002b5adb",
        null,
        "string"
      ]
    ],
    [
      "004c2378",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c237c",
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

- 旧版 [`004c011c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c011c) · [`004c0158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c0158) · [`004c00bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md#insn-004c00bc)
- 新版 [`004c234c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c22a4.md#insn-004c234c) · [`004c2388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c22a4.md#insn-004c2388) · [`004c22ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c22a4.md#insn-004c22ec)

~~~diff
- 004c011c ["INT_ADD", "register:40f0:8", ["const:4c011c:8", "const:4:8"]]
- 004c011c ["CALL", null, ["callee:00440378:8"]]
+ 004c234c ["INT_ADD", "register:40f0:8", ["const:4c234c:8", "const:4:8"]]
+ 004c234c ["CALL", null, ["callee:00440378:8"]]
- 004c011c bytes 0bf8fd97
+ 004c234c bytes 0bf8fd97
- 004c0158 ["INT_ADD", "register:40f0:8", ["const:4c0158:8", "const:4:8"]]
- 004c0158 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c2388 ["INT_ADD", "register:40f0:8", ["const:4c2388:8", "const:4:8"]]
+ 004c2388 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c0158 bytes 3a641e94
+ 004c2388 bytes f6691e94
- 004c00bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004c00bc ["INT_ADD", "register:40f0:8", ["const:4c00bc:8", "const:4:8"]]
- 004c00bc ["CALLIND", null, ["register:0:8"]]
+ 004c22ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c22ec ["INT_ADD", "register:40f0:8", ["const:4c22ec:8", "const:4:8"]]
+ 004c22ec ["CALLIND", null, ["register:0:8"]]
- 004c00bc bytes 00013fd6
+ 004c22ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2703aafa810f4e2b5a5605ac6a26b171"></a>

### [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) → [`004c23d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md) FUN_004c23d8

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 4件 [`004c0074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0074.md) [`004c03e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md) [`004c1a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1a7c.md) [`004c1a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1a94.md) · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 4件 [`004c22a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c22a4.md) [`004c2614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2614.md) [`004c3cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3cac.md) [`004c3cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3cc4.md) · 呼出先 10件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.04% / 新版 95.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c2538",
      "incomplete_value": false,
      "site": "004c2540",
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
            "const:9ee:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0308",
      "incomplete_value": false,
      "site": "004c0310",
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
            "const:d8f:8"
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
      "definition_site": "004c2570",
      "incomplete_value": true,
      "site": "004c257c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c0340",
      "incomplete_value": true,
      "site": "004c034c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 6,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c256c",
      "incomplete_value": false,
      "site": "004c257c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c033c",
      "incomplete_value": false,
      "site": "004c034c",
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
      "004c2538",
      "PARAM",
      [
        "storage",
        "002a8d8f",
        null,
        "string"
      ]
    ],
    [
      "004c256c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c2570",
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
      "004c2538",
      "PARAM",
      [
        "storage",
        "002a99ee",
        null,
        "string"
      ]
    ],
    [
      "004c256c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c2570",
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

- 旧版 [`004c0310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c0310) · [`004c034c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c034c) · [`004c0384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md#insn-004c0384)
- 新版 [`004c2540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md#insn-004c2540) · [`004c257c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md#insn-004c257c) · [`004c25b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md#insn-004c25b4)

~~~diff
- 004c0310 ["INT_ADD", "register:40f0:8", ["const:4c0310:8", "const:4:8"]]
- 004c0310 ["CALL", null, ["callee:00440378:8"]]
+ 004c2540 ["INT_ADD", "register:40f0:8", ["const:4c2540:8", "const:4:8"]]
+ 004c2540 ["CALL", null, ["callee:00440378:8"]]
- 004c0310 bytes 8ef7fd97
+ 004c2540 bytes 8ef7fd97
- 004c034c ["INT_ADD", "register:40f0:8", ["const:4c034c:8", "const:4:8"]]
- 004c034c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c257c ["INT_ADD", "register:40f0:8", ["const:4c257c:8", "const:4:8"]]
+ 004c257c ["CALL", null, ["callee:00c5cb60:8"]]
- 004c034c bytes bd631e94
+ 004c257c bytes 79691e94
- 004c0384 ["INT_ADD", "register:40f0:8", ["const:4c0384:8", "const:4:8"]]
- 004c0384 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c25b4 ["INT_ADD", "register:40f0:8", ["const:4c25b4:8", "const:4:8"]]
+ 004c25b4 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004c0384 bytes 7f651e94
+ 004c25b4 bytes 3b6b1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0acb21d5e612d7c108be2d220b77db8"></a>

### [`004c03e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md) → [`004c2614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2614.md) _ZN5Botan13EMSA_PKCS1v156verifyERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEES7_m

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004c01a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c01a8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004c23d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c23d8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 96.97% / 新版 96.97%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c26d8",
      "incomplete_value": true,
      "site": "004c26d8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c04a8",
      "incomplete_value": true,
      "site": "004c04a8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c26c8",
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
      "004c26c8",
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

- 旧版 [`004c04a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c04a8) · [`004c042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c042c) · [`004c044c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c03e4.md#insn-004c044c)
- 新版 [`004c26d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2614.md#insn-004c26d8) · [`004c265c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2614.md#insn-004c265c) · [`004c267c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2614.md#insn-004c267c)

~~~diff
- 004c04a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c04a8 ["INT_ADD", "register:40f0:8", ["const:4c04a8:8", "const:4:8"]]
- 004c04a8 ["CALLIND", null, ["register:0:8"]]
+ 004c26d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c26d8 ["INT_ADD", "register:40f0:8", ["const:4c26d8:8", "const:4:8"]]
+ 004c26d8 ["CALLIND", null, ["register:0:8"]]
- 004c04a8 bytes 20013fd6
+ 004c26d8 bytes 20013fd6
- 004c042c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c042c ["INT_ADD", "register:40f0:8", ["const:4c042c:8", "const:4:8"]]
- 004c042c ["CALLIND", null, ["register:0:8"]]
+ 004c265c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c265c ["INT_ADD", "register:40f0:8", ["const:4c265c:8", "const:4:8"]]
+ 004c265c ["CALLIND", null, ["register:0:8"]]
- 004c042c bytes 00013fd6
+ 004c265c bytes 00013fd6
- 004c044c ["INT_ADD", "register:40f0:8", ["const:4c044c:8", "const:4:8"]]
- 004c044c ["CALL", null, ["callee:004c23d8:8"]]
+ 004c267c ["INT_ADD", "register:40f0:8", ["const:4c267c:8", "const:4:8"]]
+ 004c267c ["CALL", null, ["callee:004c23d8:8"]]
- 004c044c bytes 57ffff97
+ 004c267c bytes 57ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85708bbdca2ecee6b3e83f9a33a80ced"></a>

### [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) → [`004c2728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md) _ZNK5Botan13EMSA_PKCS1v1515config_for_x509ERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 15件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) [`004c0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 15件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004c2d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md) [`004c2f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2f08.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.96% / 新版 96.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 5件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c2864",
      "incomplete_value": true,
      "site": "004c2864",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c0634",
      "incomplete_value": true,
      "site": "004c0634",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c28ac",
      "incomplete_value": false,
      "site": "004c28b4",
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
            "const:fe0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c067c",
      "incomplete_value": false,
      "site": "004c0684",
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
            "const:336:8"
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
      "definition_site": "004c2a68",
      "incomplete_value": false,
      "site": "004c2a70",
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
            "const:de6:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0838",
      "incomplete_value": false,
      "site": "004c0840",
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
            "const:11b:8"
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
      "004c2858",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004c2864",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c28ac",
      "PARAM",
      [
        "storage",
        "002a5336",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c2858",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "004c2864",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c28ac",
      "PARAM",
      [
        "storage",
        "002a5fe0",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c0684) · [`004c0840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c0840) · [`004c087c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md#insn-004c087c)
- 新版 [`004c28b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md#insn-004c28b4) · [`004c2a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md#insn-004c2a70) · [`004c2aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md#insn-004c2aac)

~~~diff
- 004c0684 ["INT_ADD", "register:40f0:8", ["const:4c0684:8", "const:4:8"]]
- 004c0684 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c28b4 ["INT_ADD", "register:40f0:8", ["const:4c28b4:8", "const:4:8"]]
+ 004c28b4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c0684 bytes 07631e94
+ 004c28b4 bytes c3681e94
- 004c0840 ["INT_ADD", "register:40f0:8", ["const:4c0840:8", "const:4:8"]]
- 004c0840 ["CALL", null, ["callee:00440378:8"]]
+ 004c2a70 ["INT_ADD", "register:40f0:8", ["const:4c2a70:8", "const:4:8"]]
+ 004c2a70 ["CALL", null, ["callee:00440378:8"]]
- 004c0840 bytes 42f6fd97
+ 004c2a70 bytes 42f6fd97
- 004c087c ["INT_ADD", "register:40f0:8", ["const:4c087c:8", "const:4:8"]]
- 004c087c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c2aac ["INT_ADD", "register:40f0:8", ["const:4c2aac:8", "const:4:8"]]
+ 004c2aac ["CALL", null, ["callee:00c5cb60:8"]]
- 004c087c bytes 71621e94
+ 004c2aac bytes 2d681e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54f05ba43325aeabd2d0e71ef86861e2"></a>

### [`004c0cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md) → [`004c2f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2f08.md) FUN_004c2f08

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md)
- 新版 呼出元 1件 [`004c2728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md)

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
      "definition_site": "004c2f40",
      "incomplete_value": false,
      "site": "004c2f4c",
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
            "const:ba4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c0d10",
      "incomplete_value": false,
      "site": "004c0d1c",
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
            "const:e96:8"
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
      "definition_site": "004c2f6c",
      "incomplete_value": false,
      "site": "004c2f74",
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
      "definition_site": "004c0d3c",
      "incomplete_value": false,
      "site": "004c0d44",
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
      "004c2f40",
      "PARAM",
      [
        "storage",
        "002bee96",
        null,
        "string"
      ]
    ],
    [
      "004c2f6c",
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
      "004c2f40",
      "PARAM",
      [
        "storage",
        "002bfba4",
        null,
        "string"
      ]
    ],
    [
      "004c2f6c",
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

- 旧版 [`004c0d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d1c) · [`004c0d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d44) · [`004c0d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0cd8.md#insn-004c0d08)
- 新版 [`004c2f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2f08.md#insn-004c2f4c) · [`004c2f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2f08.md#insn-004c2f74) · [`004c2f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2f08.md#insn-004c2f38)

~~~diff
- 004c0d1c ["INT_ADD", "register:40f0:8", ["const:4c0d1c:8", "const:4:8"]]
- 004c0d1c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c2f4c ["INT_ADD", "register:40f0:8", ["const:4c2f4c:8", "const:4:8"]]
+ 004c2f4c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004c0d1c bytes 5d611e94
+ 004c2f4c bytes 19671e94
- 004c0d44 ["INT_ADD", "register:40f0:8", ["const:4c0d44:8", "const:4:8"]]
- 004c0d44 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c2f74 ["INT_ADD", "register:40f0:8", ["const:4c2f74:8", "const:4:8"]]
+ 004c2f74 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c0d44 bytes 57611e94
+ 004c2f74 bytes 13671e94
- 004c0d08 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c0d08 ["INT_ADD", "register:40f0:8", ["const:4c0d08:8", "const:4:8"]]
- 004c0d08 ["CALLIND", null, ["register:0:8"]]
+ 004c2f38 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c2f38 ["INT_ADD", "register:40f0:8", ["const:4c2f38:8", "const:4:8"]]
+ 004c2f38 ["CALLIND", null, ["register:0:8"]]
- 004c0d08 bytes 20013fd6
+ 004c2f38 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c3a0a7fe75a01cd5b949b75daa546a5"></a>

### [`004c0e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md) → [`004c305c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c305c.md) _ZN5Botan13EMSA_PKCS1v15C2EPNS_12HashFunctionE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a840.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md)
- 新版 呼出元 1件 [`00c5e160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e160.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5da30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.16% / 新版 92.16%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c308c",
      "incomplete_value": true,
      "site": "004c3098",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c0e5c",
      "incomplete_value": true,
      "site": "004c0e68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c3080",
      "READ",
      [
        "storage",
        "00c9c180",
        null,
        "pointer"
      ]
    ],
    [
      "004c3098",
      "DATA",
      [
        "storage",
        "00c678a8",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c3080",
      "READ",
      [
        "storage",
        "00c9fea0",
        null,
        "pointer"
      ]
    ],
    [
      "004c3098",
      "DATA",
      [
        "storage",
        "00c6b1c8",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md#insn-004c0e44) · [`004c0e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md#insn-004c0e50) · [`004c0e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0e2c.md#insn-004c0e54)
- 新版 [`004c3074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c305c.md#insn-004c3074) · [`004c3080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c305c.md#insn-004c3080)

~~~diff
- 004c0e44 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c3074 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c0e44 bytes e93e0090
+ 004c3074 bytes e93e0090
- 004c0e50 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:180:8"]]
- 004c0e50 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c3080 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ea0:8"]]
+ 004c3080 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c0e50 bytes 29c140f9
+ 004c3080 bytes 295147f9
- 004c0e54 ["COPY", "register:4098:8", ["register:4000:8"]]
- 004c0e54 bytes f30300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d64061f5b3252ec78264ca59e9983256"></a>

### [`004c0f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md) → [`004c3184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3184.md) _ZN5Botan12pkcs_hash_idERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md) · 呼出先 9件 [`00442204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442204.md) [`004cc4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5da30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da30.md) · 呼出先 9件 [`00444434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444434.md) [`004ce72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce72c.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.57% / 新版 90.57%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c32dc",
      "incomplete_value": true,
      "site": "004c32ec",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2cb000:8"
              ],
              [
                "leaf",
                "const:bfe:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c10ac",
      "incomplete_value": true,
      "site": "004c10bc",
      "value": [
        "LOAD",
        "16",
        [
          [
            "leaf",
            "const:1b1:8"
          ],
          [
            "INT_ADD",
            "8",
            [
              [
                "leaf",
                "const:2ca000:8"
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
    "ordinal": 15,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c339c",
      "incomplete_value": false,
      "site": "004c33a4",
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
            "const:45b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c116c",
      "incomplete_value": false,
      "site": "004c1174",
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
            "const:7a4:8"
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
      "definition_site": "004c33cc",
      "incomplete_value": false,
      "site": "004c33d4",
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
      "definition_site": "004c119c",
      "incomplete_value": false,
      "site": "004c11a4",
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
      "004c32dc",
      "READ",
      [
        "storage",
        "002caf56",
        null,
        null
      ]
    ],
    [
      "004c339c",
      "PARAM",
      [
        "storage",
        "002ae7a4",
        null,
        "string"
      ]
    ],
    [
      "004c33c0",
      "PARAM",
      [
        "storage",
        "002caf86",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004c32dc",
      "READ",
      [
        "storage",
        "002cbbfe",
        null,
        null
      ]
    ],
    [
      "004c339c",
      "PARAM",
      [
        "storage",
        "002af45b",
        null,
        "string"
      ]
    ],
    [
      "004c33c0",
      "PARAM",
      [
        "storage",
        "002cbc2e",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c1174) · [`004c11a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c11a4) · [`004c11d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md#insn-004c11d4)
- 新版 [`004c33a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3184.md#insn-004c33a4) · [`004c33d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3184.md#insn-004c33d4) · [`004c3404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3184.md#insn-004c3404)

~~~diff
- 004c1174 ["INT_ADD", "register:40f0:8", ["const:4c1174:8", "const:4:8"]]
- 004c1174 ["CALL", null, ["callee:00444434:8"]]
+ 004c33a4 ["INT_ADD", "register:40f0:8", ["const:4c33a4:8", "const:4:8"]]
+ 004c33a4 ["CALL", null, ["callee:00444434:8"]]
- 004c1174 bytes 2404fe97
+ 004c33a4 bytes 2404fe97
- 004c11a4 ["INT_ADD", "register:40f0:8", ["const:4c11a4:8", "const:4:8"]]
- 004c11a4 ["CALL", null, ["callee:00444434:8"]]
+ 004c33d4 ["INT_ADD", "register:40f0:8", ["const:4c33d4:8", "const:4:8"]]
+ 004c33d4 ["CALL", null, ["callee:00444434:8"]]
- 004c11a4 bytes 1804fe97
+ 004c33d4 bytes 1804fe97
- 004c11d4 ["INT_ADD", "register:40f0:8", ["const:4c11d4:8", "const:4:8"]]
- 004c11d4 ["CALL", null, ["callee:00444434:8"]]
+ 004c3404 ["INT_ADD", "register:40f0:8", ["const:4c3404:8", "const:4:8"]]
+ 004c3404 ["CALL", null, ["callee:00444434:8"]]
- 004c11d4 bytes 0c04fe97
+ 004c3404 bytes 0c04fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-870d31fe0dfbadf290f8473908f300c3"></a>

### [`004c1494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md) → [`004c36c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c36c4.md) _ZN5Botan17EMSA_PKCS1v15_RawC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a830.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a110.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)
- 新版 呼出元 1件 [`00c5e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e150.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5da30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da30.md) [`00c5da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da40.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 96.30% / 新版 96.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c36f8",
      "incomplete_value": true,
      "site": "004c3700",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c14c8",
      "incomplete_value": true,
      "site": "004c14d0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c36e8",
      "READ",
      [
        "storage",
        "00c9c188",
        null,
        "pointer"
      ]
    ],
    [
      "004c3700",
      "DATA",
      [
        "storage",
        "00c67900",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c36e8",
      "READ",
      [
        "storage",
        "00c9fea8",
        null,
        "pointer"
      ]
    ],
    [
      "004c3700",
      "DATA",
      [
        "storage",
        "00c6b220",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c14ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c14ac) · [`004c14b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c14b8) · [`004c1510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1494.md#insn-004c1510)
- 新版 [`004c36dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c36c4.md#insn-004c36dc) · [`004c36e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c36c4.md#insn-004c36e8) · [`004c3740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c36c4.md#insn-004c3740)

~~~diff
- 004c14ac ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c36dc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c14ac bytes c83e00f0
+ 004c36dc bytes e83e0090
- 004c14b8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:188:8"]]
- 004c14b8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c36e8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ea8:8"]]
+ 004c36e8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c14b8 bytes 08c540f9
+ 004c36e8 bytes 085547f9
- 004c1510 ["INT_ADD", "register:40f0:8", ["const:4c1510:8", "const:4:8"]]
- 004c1510 ["CALL", null, ["callee:00c5da30:8"]]
+ 004c3740 ["INT_ADD", "register:40f0:8", ["const:4c3740:8", "const:4:8"]]
+ 004c3740 ["CALL", null, ["callee:00c5da30:8"]]
- 004c1510 bytes 00631e94
+ 004c3740 bytes bc681e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f8e59127a9298b1d8716ae1c8d4a61d"></a>

### [`004c1950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md) → [`004c3b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b80.md) _ZN5Botan17EMSA_PKCS1v15_Raw8raw_dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.30% / 新版 96.30%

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
      "definition_site": "004c3c08",
      "incomplete_value": false,
      "site": "004c3c10",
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
            "const:d94:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c19d8",
      "incomplete_value": false,
      "site": "004c19e0",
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
            "const:fb4:8"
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
      "definition_site": "004c3c44",
      "incomplete_value": true,
      "site": "004c3c50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c1a14",
      "incomplete_value": true,
      "site": "004c1a20",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 3,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c3c40",
      "incomplete_value": false,
      "site": "004c3c50",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c1a10",
      "incomplete_value": false,
      "site": "004c1a20",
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
      "004c3c08",
      "PARAM",
      [
        "storage",
        "002b5fb4",
        null,
        "string"
      ]
    ],
    [
      "004c3c40",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c3c44",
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
      "004c3c08",
      "PARAM",
      [
        "storage",
        "002b6d94",
        null,
        "string"
      ]
    ],
    [
      "004c3c40",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c3c44",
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

- 旧版 [`004c19e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c19e0) · [`004c1a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c1a20) · [`004c19cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1950.md#insn-004c19cc)
- 新版 [`004c3c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b80.md#insn-004c3c10) · [`004c3c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b80.md#insn-004c3c50) · [`004c3bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b80.md#insn-004c3bfc)

~~~diff
- 004c19e0 ["INT_ADD", "register:40f0:8", ["const:4c19e0:8", "const:4:8"]]
- 004c19e0 ["CALL", null, ["callee:00440378:8"]]
+ 004c3c10 ["INT_ADD", "register:40f0:8", ["const:4c3c10:8", "const:4:8"]]
+ 004c3c10 ["CALL", null, ["callee:00440378:8"]]
- 004c19e0 bytes daf1fd97
+ 004c3c10 bytes daf1fd97
- 004c1a20 ["INT_ADD", "register:40f0:8", ["const:4c1a20:8", "const:4:8"]]
- 004c1a20 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c3c50 ["INT_ADD", "register:40f0:8", ["const:4c3c50:8", "const:4:8"]]
+ 004c3c50 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c1a20 bytes 085e1e94
+ 004c3c50 bytes c4631e94
- 004c19cc ["INT_ADD", "register:40f0:8", ["const:4c19cc:8", "const:4:8"]]
- 004c19cc ["CALL", null, ["callee:00c5cb40:8"]]
+ 004c3bfc ["INT_ADD", "register:40f0:8", ["const:4c3bfc:8", "const:4:8"]]
+ 004c3bfc ["CALL", null, ["callee:00c5cb40:8"]]
- 004c19cc bytes 155e1e94
+ 004c3bfc bytes d1631e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67d2f8300e2a4c3bfe6a2462ea624539"></a>

### [`004c1b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md) → [`004c3dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3dc0.md) _ZN5Botan4PSSRC2EPNS_12HashFunctionE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "004c3de0",
      "incomplete_value": true,
      "site": "004c3de4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c1bb0",
      "incomplete_value": true,
      "site": "004c1bb4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c3dd8",
      "READ",
      [
        "storage",
        "00c9c190",
        null,
        "pointer"
      ]
    ],
    [
      "004c3de4",
      "DATA",
      [
        "storage",
        "00c67958",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c3dd8",
      "READ",
      [
        "storage",
        "00c9feb0",
        null,
        "pointer"
      ]
    ],
    [
      "004c3de4",
      "DATA",
      [
        "storage",
        "00c6b278",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1b9c) · [`004c1ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1ba8) · [`004c1bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1b90.md#insn-004c1bc0)
- 新版 [`004c3dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3dc0.md#insn-004c3dcc) · [`004c3dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3dc0.md#insn-004c3dd8) · [`004c3df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3dc0.md#insn-004c3df0)

~~~diff
- 004c1b9c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c3dcc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c1b9c bytes c83e00f0
+ 004c3dcc bytes e83e0090
- 004c1ba8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:190:8"]]
- 004c1ba8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c3dd8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:eb0:8"]]
+ 004c3dd8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c1ba8 bytes 08c940f9
+ 004c3dd8 bytes 085947f9
- 004c1bc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c1bc0 ["INT_ADD", "register:40f0:8", ["const:4c1bc0:8", "const:4:8"]]
- 004c1bc0 ["CALLIND", null, ["register:0:8"]]
+ 004c3df0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c3df0 ["INT_ADD", "register:40f0:8", ["const:4c3df0:8", "const:4:8"]]
+ 004c3df0 ["CALLIND", null, ["register:0:8"]]
- 004c1bc0 bytes 00013fd6
+ 004c3df0 bytes 00013fd6
~~~


<a id="compare-a3b4daedc2d7fcdb1a234da41e24591c"></a>

### [`004c1d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md) → [`004c3fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3fb0.md) FUN_004c3fb0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004c1c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c84.md) [`004c320c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c320c.md) · 呼出先 11件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 2件 [`004c3eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3eb4.md) [`004c543c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c543c.md) · 呼出先 11件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 98.30% / 新版 98.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件

アドレスに依存する影響 `call_argument_candidate` 2件, `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c4260",
      "incomplete_value": true,
      "site": "004c4260",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c2030",
      "incomplete_value": true,
      "site": "004c2030",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 18,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c42b0",
      "incomplete_value": false,
      "site": "004c42b8",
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
            "const:430:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c2080",
      "incomplete_value": false,
      "site": "004c2088",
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
            "const:689:8"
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
      "definition_site": "004c42ec",
      "incomplete_value": true,
      "site": "004c42f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c20bc",
      "incomplete_value": true,
      "site": "004c20c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c4250",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004c42b0",
      "PARAM",
      [
        "storage",
        "002bc689",
        null,
        "string"
      ]
    ],
    [
      "004c42e8",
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
      "004c4250",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004c42b0",
      "PARAM",
      [
        "storage",
        "002bd430",
        null,
        "string"
      ]
    ],
    [
      "004c42e8",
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

- 旧版 [`004c2030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c2030) · [`004c2088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c2088) · [`004c20c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1d80.md#insn-004c20c8)
- 新版 [`004c4260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3fb0.md#insn-004c4260) · [`004c42b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3fb0.md#insn-004c42b8) · [`004c42f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3fb0.md#insn-004c42f8)

~~~diff
- 004c2030 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2030 ["INT_ADD", "register:40f0:8", ["const:4c2030:8", "const:4:8"]]
- 004c2030 ["CALLIND", null, ["register:0:8"]]
+ 004c4260 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c4260 ["INT_ADD", "register:40f0:8", ["const:4c4260:8", "const:4:8"]]
+ 004c4260 ["CALLIND", null, ["register:0:8"]]
- 004c2030 bytes 20013fd6
+ 004c4260 bytes 20013fd6
- 004c2088 ["INT_ADD", "register:40f0:8", ["const:4c2088:8", "const:4:8"]]
- 004c2088 ["CALL", null, ["callee:00440378:8"]]
+ 004c42b8 ["INT_ADD", "register:40f0:8", ["const:4c42b8:8", "const:4:8"]]
+ 004c42b8 ["CALL", null, ["callee:00440378:8"]]
- 004c2088 bytes 30f0fd97
+ 004c42b8 bytes 30f0fd97
- 004c20c8 ["INT_ADD", "register:40f0:8", ["const:4c20c8:8", "const:4:8"]]
- 004c20c8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c42f8 ["INT_ADD", "register:40f0:8", ["const:4c42f8:8", "const:4:8"]]
+ 004c42f8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c20c8 bytes 5e5c1e94
+ 004c42f8 bytes 1a621e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d54302bff912f68dece2622f92116403"></a>

### [`004c21b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md) → [`004c43e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43e4.md) FUN_004c43e4

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004c21ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21ac.md) [`004c3308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3308.md) · 呼出先 10件 [`004b1764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b1764.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`004c0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md) [`00540614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540614.md) [`00543bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543bc8.md)
- 新版 呼出元 2件 [`004c43dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43dc.md) [`004c5538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5538.md) · 呼出先 10件 [`004b3994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b3/004b3994.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`004c2244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2244.md) [`00542844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542844.md) [`00545df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545df8.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 99.22% / 新版 99.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c47d0",
      "incomplete_value": true,
      "site": "004c47d0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c25a0",
      "incomplete_value": true,
      "site": "004c25a0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c47c0",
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
      "004c47c0",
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

- 旧版 [`004c25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c25a0) · [`004c21f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c21f4) · [`004c225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md#insn-004c225c)
- 新版 [`004c47d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43e4.md#insn-004c47d0) · [`004c4424`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43e4.md#insn-004c4424) · [`004c448c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43e4.md#insn-004c448c)

~~~diff
- 004c25a0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c25a0 ["INT_ADD", "register:40f0:8", ["const:4c25a0:8", "const:4:8"]]
- 004c25a0 ["CALLIND", null, ["register:0:8"]]
+ 004c47d0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c47d0 ["INT_ADD", "register:40f0:8", ["const:4c47d0:8", "const:4:8"]]
+ 004c47d0 ["CALLIND", null, ["register:0:8"]]
- 004c25a0 bytes 20013fd6
+ 004c47d0 bytes 20013fd6
- 004c21f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c21f4 ["INT_ADD", "register:40f0:8", ["const:4c21f4:8", "const:4:8"]]
- 004c21f4 ["CALLIND", null, ["register:0:8"]]
+ 004c4424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c4424 ["INT_ADD", "register:40f0:8", ["const:4c4424:8", "const:4:8"]]
+ 004c4424 ["CALLIND", null, ["register:0:8"]]
- 004c21f4 bytes 00013fd6
+ 004c4424 bytes 00013fd6
- 004c225c ["INT_ADD", "register:40f0:8", ["const:4c225c:8", "const:4:8"]]
- 004c225c ["CALL", null, ["callee:00542844:8"]]
+ 004c448c ["INT_ADD", "register:40f0:8", ["const:4c448c:8", "const:4:8"]]
+ 004c448c ["CALL", null, ["callee:00542844:8"]]
- 004c225c bytes eef80194
+ 004c448c bytes eef80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a3bd1987c7f9af23e1ed10f1e49a7b2"></a>

### [`004c2600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md) → [`004c4830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4830.md) _ZNK5Botan4PSSR4nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c4870",
      "incomplete_value": false,
      "site": "004c487c",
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
            "const:c5b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c2640",
      "incomplete_value": false,
      "site": "004c264c",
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
            "const:f48:8"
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
      "definition_site": "004c489c",
      "incomplete_value": false,
      "site": "004c48a4",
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
            "const:425:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c266c",
      "incomplete_value": false,
      "site": "004c2674",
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
            "const:784:8"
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
      "definition_site": "004c490c",
      "incomplete_value": false,
      "site": "004c4914",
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
      "definition_site": "004c26dc",
      "incomplete_value": false,
      "site": "004c26e4",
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
      "004c4870",
      "PARAM",
      [
        "storage",
        "002b8f48",
        null,
        "string"
      ]
    ],
    [
      "004c489c",
      "PARAM",
      [
        "storage",
        "002ad784",
        null,
        "string"
      ]
    ],
    [
      "004c490c",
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
      "004c4870",
      "PARAM",
      [
        "storage",
        "002b9c5b",
        null,
        "string"
      ]
    ],
    [
      "004c489c",
      "PARAM",
      [
        "storage",
        "002ae425",
        null,
        "string"
      ]
    ],
    [
      "004c490c",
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

- 旧版 [`004c264c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c264c) · [`004c2674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c2674) · [`004c26e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c2600.md#insn-004c26e4)
- 新版 [`004c487c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4830.md#insn-004c487c) · [`004c48a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4830.md#insn-004c48a4) · [`004c4914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4830.md#insn-004c4914)

~~~diff
- 004c264c ["INT_ADD", "register:40f0:8", ["const:4c264c:8", "const:4:8"]]
- 004c264c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c487c ["INT_ADD", "register:40f0:8", ["const:4c487c:8", "const:4:8"]]
+ 004c487c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004c264c bytes 115b1e94
+ 004c487c bytes cd601e94
- 004c2674 ["INT_ADD", "register:40f0:8", ["const:4c2674:8", "const:4:8"]]
- 004c2674 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c48a4 ["INT_ADD", "register:40f0:8", ["const:4c48a4:8", "const:4:8"]]
+ 004c48a4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c2674 bytes 0b5b1e94
+ 004c48a4 bytes c7601e94
- 004c26e4 ["INT_ADD", "register:40f0:8", ["const:4c26e4:8", "const:4:8"]]
- 004c26e4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c4914 ["INT_ADD", "register:40f0:8", ["const:4c4914:8", "const:4:8"]]
+ 004c4914 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c26e4 bytes ef5a1e94
+ 004c4914 bytes ab601e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86a5a506f3b164328963411948075d7a"></a>

### [`004c286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md) → [`004c4a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md) _ZNK5Botan4PSSR15config_for_x509ERKNS_11Private_KeyERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 22件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004a7120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7120.md) [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00535ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535ef0.md)
- 新版 呼出元 0件  · 呼出先 22件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004a9350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a9350.md) [`004c2d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00538120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538120.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.99% / 新版 94.99%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `call_target` 4件, `store_value` 2件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c4bd8",
      "incomplete_value": true,
      "site": "004c4bd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c29a8",
      "incomplete_value": true,
      "site": "004c29a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4c18",
      "incomplete_value": true,
      "site": "004c4c18",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:6f0:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c29e8",
      "incomplete_value": true,
      "site": "004c29e8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:a2e:8"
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
    "kind": "call_target",
    "new": {
      "definition_site": "004c4d94",
      "incomplete_value": true,
      "site": "004c4d94",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004c2b64",
      "incomplete_value": true,
      "site": "004c2b64",
      "value": [
        "LOAD",
        "8",
        [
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
      "004c4bcc",
      "READ",
      [
        "storage",
        "00c9c068",
        null,
        "pointer"
      ]
    ],
    [
      "004c4bd8",
      "DATA",
      [
        "storage",
        "00c674d8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c4c00",
      "READ",
      [
        "storage",
        "002b1a2e",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c4bcc",
      "READ",
      [
        "storage",
        "00c9fd88",
        null,
        "pointer"
      ]
    ],
    [
      "004c4bd8",
      "DATA",
      [
        "storage",
        "00c6adf8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c4c00",
      "READ",
      [
        "storage",
        "002b26f0",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c2b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c2b64) · [`004c2bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c2bc4) · [`004c2cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md#insn-004c2cbc)
- 新版 [`004c4d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md#insn-004c4d94) · [`004c4df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md#insn-004c4df4) · [`004c4eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md#insn-004c4eec)

~~~diff
- 004c2b64 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2b64 ["INT_ADD", "register:40f0:8", ["const:4c2b64:8", "const:4:8"]]
- 004c2b64 ["CALLIND", null, ["register:0:8"]]
+ 004c4d94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c4d94 ["INT_ADD", "register:40f0:8", ["const:4c4d94:8", "const:4:8"]]
+ 004c4d94 ["CALLIND", null, ["register:0:8"]]
- 004c2b64 bytes 20013fd6
+ 004c4d94 bytes 20013fd6
- 004c2bc4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2bc4 ["INT_ADD", "register:40f0:8", ["const:4c2bc4:8", "const:4:8"]]
- 004c2bc4 ["CALLIND", null, ["register:0:8"]]
+ 004c4df4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c4df4 ["INT_ADD", "register:40f0:8", ["const:4c4df4:8", "const:4:8"]]
+ 004c4df4 ["CALLIND", null, ["register:0:8"]]
- 004c2bc4 bytes 20013fd6
+ 004c4df4 bytes 20013fd6
- 004c2cbc ["COPY", "register:0:8", ["register:4048:8"]]
- 004c2cbc ["INT_ADD", "register:40f0:8", ["const:4c2cbc:8", "const:4:8"]]
- 004c2cbc ["CALLIND", null, ["register:0:8"]]
+ 004c4eec ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c4eec ["INT_ADD", "register:40f0:8", ["const:4c4eec:8", "const:4:8"]]
+ 004c4eec ["CALLIND", null, ["register:0:8"]]
- 004c2cbc bytes 20013fd6
+ 004c4eec bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db38b82bf7e883ab722c62e9aad321a3"></a>

### [`004c3024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md) → [`004c5254`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5254.md) _ZN5Botan8PSSR_RawC1EPNS_12HashFunctionE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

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
      "definition_site": "004c5274",
      "incomplete_value": true,
      "site": "004c5278",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c3044",
      "incomplete_value": true,
      "site": "004c3048",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c526c",
      "READ",
      [
        "storage",
        "00c9c198",
        null,
        "pointer"
      ]
    ],
    [
      "004c5278",
      "DATA",
      [
        "storage",
        "00c679b0",
        null,
        "undefined1[88]"
      ]
    ]
  ],
  "added": [
    [
      "004c526c",
      "READ",
      [
        "storage",
        "00c9feb8",
        null,
        "pointer"
      ]
    ],
    [
      "004c5278",
      "DATA",
      [
        "storage",
        "00c6b2d0",
        null,
        "undefined1[88]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c3030) · [`004c303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c303c) · [`004c3054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3024.md#insn-004c3054)
- 新版 [`004c5260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5254.md#insn-004c5260) · [`004c526c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5254.md#insn-004c526c) · [`004c5284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5254.md#insn-004c5284)

~~~diff
- 004c3030 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c5260 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c3030 bytes c83e00b0
+ 004c5260 bytes c83e00d0
- 004c303c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:198:8"]]
- 004c303c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c526c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:eb8:8"]]
+ 004c526c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c303c bytes 08cd40f9
+ 004c526c bytes 085d47f9
- 004c3054 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c3054 ["INT_ADD", "register:40f0:8", ["const:4c3054:8", "const:4:8"]]
- 004c3054 ["CALLIND", null, ["register:0:8"]]
+ 004c5284 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c5284 ["INT_ADD", "register:40f0:8", ["const:4c5284:8", "const:4:8"]]
+ 004c5284 ["CALLIND", null, ["register:0:8"]]
- 004c3054 bytes 00013fd6
+ 004c5284 bytes 00013fd6
~~~


<a id="compare-734bac457cb0065c888d81abb467a277"></a>

### [`004c30c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md) → [`004c52f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c52f4.md) _ZN5Botan8PSSR_Raw8raw_dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.67% / 新版 96.67%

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
      "definition_site": "004c5398",
      "incomplete_value": false,
      "site": "004c53a0",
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
            "const:ded:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3168",
      "incomplete_value": false,
      "site": "004c3170",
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
            "const:101:8"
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
      "definition_site": "004c53d0",
      "incomplete_value": true,
      "site": "004c53dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c31a0",
      "incomplete_value": true,
      "site": "004c31ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 4,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c53cc",
      "incomplete_value": false,
      "site": "004c53dc",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c319c",
      "incomplete_value": false,
      "site": "004c31ac",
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
      "004c5398",
      "PARAM",
      [
        "storage",
        "002a3101",
        null,
        "string"
      ]
    ],
    [
      "004c53cc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c53d0",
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
      "004c5398",
      "PARAM",
      [
        "storage",
        "002a3ded",
        null,
        "string"
      ]
    ],
    [
      "004c53cc",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c53d0",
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

- 旧版 [`004c3170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c3170) · [`004c31ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c31ac) · [`004c3118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c30c4.md#insn-004c3118)
- 新版 [`004c53a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c52f4.md#insn-004c53a0) · [`004c53dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c52f4.md#insn-004c53dc) · [`004c5348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c52f4.md#insn-004c5348)

~~~diff
- 004c3170 ["INT_ADD", "register:40f0:8", ["const:4c3170:8", "const:4:8"]]
- 004c3170 ["CALL", null, ["callee:00440378:8"]]
+ 004c53a0 ["INT_ADD", "register:40f0:8", ["const:4c53a0:8", "const:4:8"]]
+ 004c53a0 ["CALL", null, ["callee:00440378:8"]]
- 004c3170 bytes f6ebfd97
+ 004c53a0 bytes f6ebfd97
- 004c31ac ["INT_ADD", "register:40f0:8", ["const:4c31ac:8", "const:4:8"]]
- 004c31ac ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c53dc ["INT_ADD", "register:40f0:8", ["const:4c53dc:8", "const:4:8"]]
+ 004c53dc ["CALL", null, ["callee:00c5cb60:8"]]
- 004c31ac bytes 25581e94
+ 004c53dc bytes e15d1e94
- 004c3118 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c3118 ["INT_ADD", "register:40f0:8", ["const:4c3118:8", "const:4:8"]]
- 004c3118 ["CALLIND", null, ["register:0:8"]]
+ 004c5348 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c5348 ["INT_ADD", "register:40f0:8", ["const:4c5348:8", "const:4:8"]]
+ 004c5348 ["CALLIND", null, ["register:0:8"]]
- 004c3118 bytes 20013fd6
+ 004c5348 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-509dfc0849a19780b2615ac973225889"></a>

### [`004c3310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md) → [`004c5540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5540.md) _ZNK5Botan8PSSR_Raw4nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59290.md) [`00c592a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592a0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbb0.md) [`00c5cbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbc0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.09% / 新版 97.09%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c5580",
      "incomplete_value": false,
      "site": "004c558c",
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
            "const:ce1:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3350",
      "incomplete_value": false,
      "site": "004c335c",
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
            "const:61:8"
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
      "definition_site": "004c55ac",
      "incomplete_value": false,
      "site": "004c55b4",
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
            "const:425:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c337c",
      "incomplete_value": false,
      "site": "004c3384",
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
            "const:784:8"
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
      "definition_site": "004c561c",
      "incomplete_value": false,
      "site": "004c5624",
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
      "definition_site": "004c33ec",
      "incomplete_value": false,
      "site": "004c33f4",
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
      "004c5580",
      "PARAM",
      [
        "storage",
        "002a1061",
        null,
        "string"
      ]
    ],
    [
      "004c55ac",
      "PARAM",
      [
        "storage",
        "002ad784",
        null,
        "string"
      ]
    ],
    [
      "004c561c",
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
      "004c5580",
      "PARAM",
      [
        "storage",
        "002a1ce1",
        null,
        "string"
      ]
    ],
    [
      "004c55ac",
      "PARAM",
      [
        "storage",
        "002ae425",
        null,
        "string"
      ]
    ],
    [
      "004c561c",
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

- 旧版 [`004c335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c335c) · [`004c3384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c3384) · [`004c33f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3310.md#insn-004c33f4)
- 新版 [`004c558c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5540.md#insn-004c558c) · [`004c55b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5540.md#insn-004c55b4) · [`004c5624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5540.md#insn-004c5624)

~~~diff
- 004c335c ["INT_ADD", "register:40f0:8", ["const:4c335c:8", "const:4:8"]]
- 004c335c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c558c ["INT_ADD", "register:40f0:8", ["const:4c558c:8", "const:4:8"]]
+ 004c558c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004c335c bytes cd571e94
+ 004c558c bytes 895d1e94
- 004c3384 ["INT_ADD", "register:40f0:8", ["const:4c3384:8", "const:4:8"]]
- 004c3384 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c55b4 ["INT_ADD", "register:40f0:8", ["const:4c55b4:8", "const:4:8"]]
+ 004c55b4 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c3384 bytes c7571e94
+ 004c55b4 bytes 835d1e94
- 004c33f4 ["INT_ADD", "register:40f0:8", ["const:4c33f4:8", "const:4:8"]]
- 004c33f4 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c5624 ["INT_ADD", "register:40f0:8", ["const:4c5624:8", "const:4:8"]]
+ 004c5624 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c33f4 bytes ab571e94
+ 004c5624 bytes 675d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6b96f920de2f0ca68cf386008594bc5"></a>

### [`004c357c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md) → [`004c57ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c57ac.md) _ZN5Botan14Entropy_Source6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `bounded` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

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
      "definition_site": "004c5870",
      "incomplete_value": false,
      "site": "004c5878",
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
            "const:8d8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3640",
      "incomplete_value": false,
      "site": "004c3648",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "leaf",
            "const:c6a000:8"
          ],
          [
            "leaf",
            "const:fb8:8"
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
      "004c5878",
      "DATA",
      [
        "storage",
        "00c6afb8",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004c5878",
      "DATA",
      [
        "storage",
        "00c6e8d8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md#insn-004c3638) · [`004c363c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md#insn-004c363c) · [`004c3640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c357c.md#insn-004c3640)
- 新版 [`004c5868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c57ac.md#insn-004c5868) · [`004c586c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c57ac.md#insn-004c586c) · [`004c5870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c57ac.md#insn-004c5870)

~~~diff
- 004c3638 ["INT_ADD", "register:40f0:8", ["const:4c3638:8", "const:4:8"]]
- 004c3638 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c5868 ["INT_ADD", "register:40f0:8", ["const:4c5868:8", "const:4:8"]]
+ 004c5868 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c3638 bytes e2561e94
+ 004c5868 bytes 9e5c1e94
- 004c363c ["COPY", "register:4048:8", ["const:c6a000:8"]]
+ 004c586c ["COPY", "register:4048:8", ["const:c6e000:8"]]
- 004c363c bytes 293d00f0
+ 004c586c bytes 493d00b0
- 004c3640 ["COPY", "tmp:0:8", ["const:fb8:8"]]
- 004c3640 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
- 004c3640 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
- 004c3640 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
+ 004c5870 ["COPY", "tmp:0:8", ["const:8d8:8"]]
+ 004c5870 ["INT_CARRY", "register:105:1", ["register:4048:8", "tmp:0:8"]]
+ 004c5870 ["INT_SCARRY", "register:106:1", ["register:4048:8", "tmp:0:8"]]
+ 004c5870 ["INT_ADD", "tmp:1:8", ["register:4048:8", "tmp:0:8"]]
- 004c3640 bytes 29e13e91
+ 004c5870 bytes 29612391
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecc6df607d9ef8bf7c3a2fa127371734"></a>

### [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) → [`004c60dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md) _ZN5Botan15Entropy_Sources14global_sourcesEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00440e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440e70.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004c420c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md) [`00c59160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59160.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004430a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004430a0.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004c643c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c643c.md) [`00c5ca80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ca80.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, return_value_candidate

命令の説明率　旧版 87.94% / 新版 87.94%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 13件, `return_value_candidate` 1件

アドレスに依存する影響 `call_argument_candidate` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6144",
      "incomplete_value": false,
      "site": "004c6148",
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
            "const:2e0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f14",
      "incomplete_value": false,
      "site": "004c3f18",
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
            "const:5a0:8"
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
      "definition_site": "004c6154",
      "incomplete_value": false,
      "site": "004c6160",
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
            "const:b08:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f24",
      "incomplete_value": false,
      "site": "004c3f30",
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
            "const:d49:8"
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
      "definition_site": "004c616c",
      "incomplete_value": false,
      "site": "004c6174",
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
            "const:871:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c3f3c",
      "incomplete_value": false,
      "site": "004c3f44",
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
            "const:c12:8"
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
      "004c6108",
      "READ",
      [
        "storage",
        "00ca65a0",
        null,
        "undefined1"
      ]
    ],
    [
      "004c6124",
      "DATA",
      [
        "storage",
        "00ca6588",
        null,
        null
      ]
    ],
    [
      "004c6144",
      "PARAM",
      [
        "storage",
        "00ca65a0",
        null,
        "undefined1"
      ]
    ]
  ],
  "added": [
    [
      "004c6108",
      "READ",
      [
        "storage",
        "00caa2e0",
        null,
        "undefined1"
      ]
    ],
    [
      "004c6124",
      "DATA",
      [
        "storage",
        "00caa2c8",
        null,
        null
      ]
    ],
    [
      "004c6144",
      "PARAM",
      [
        "storage",
        "00caa2e0",
        null,
        "undefined1"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c3f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f18) · [`004c3f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f30) · [`004c3f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md#insn-004c3f44)
- 新版 [`004c6148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md#insn-004c6148) · [`004c6160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md#insn-004c6160) · [`004c6174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md#insn-004c6174)

~~~diff
- 004c3f18 ["INT_ADD", "register:40f0:8", ["const:4c3f18:8", "const:4:8"]]
- 004c3f18 ["CALL", null, ["callee:00c5caa0:8"]]
+ 004c6148 ["INT_ADD", "register:40f0:8", ["const:4c6148:8", "const:4:8"]]
+ 004c6148 ["CALL", null, ["callee:00c5caa0:8"]]
- 004c3f18 bytes 9a541e94
+ 004c6148 bytes 565a1e94
- 004c3f30 ["INT_ADD", "register:40f0:8", ["const:4c3f30:8", "const:4:8"]]
- 004c3f30 ["CALL", null, ["callee:00440378:8"]]
+ 004c6160 ["INT_ADD", "register:40f0:8", ["const:4c6160:8", "const:4:8"]]
+ 004c6160 ["CALL", null, ["callee:00440378:8"]]
- 004c3f30 bytes 86e8fd97
+ 004c6160 bytes 86e8fd97
- 004c3f44 ["INT_ADD", "register:40f0:8", ["const:4c3f44:8", "const:4:8"]]
- 004c3f44 ["CALL", null, ["callee:00440378:8"]]
+ 004c6174 ["INT_ADD", "register:40f0:8", ["const:4c6174:8", "const:4:8"]]
+ 004c6174 ["CALL", null, ["callee:00440378:8"]]
- 004c3f44 bytes 81e8fd97
+ 004c6174 bytes 81e8fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7932eb3c811bc0cddd6ce700ca2688c"></a>

### [`004c4288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md) → [`004c64b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c64b8.md) _ZN5Botan19StreamCipher_FilterC1EPNS_12StreamCipherE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 7件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 87.50% / 新版 87.50%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c64ec",
      "incomplete_value": true,
      "site": "004c64f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c42bc",
      "incomplete_value": true,
      "site": "004c42c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6528",
      "incomplete_value": true,
      "site": "004c6530",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c42f8",
      "incomplete_value": true,
      "site": "004c4300",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c65a8",
      "incomplete_value": true,
      "site": "004c65b0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c4378",
      "incomplete_value": true,
      "site": "004c4380",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c64d8",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c64f4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c651c",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c64d8",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c64f4",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c651c",
      "READ",
      [
        "storage",
        "00c9fec8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c4380) · [`004c429c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c429c) · [`004c42a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4288.md#insn-004c42a8)
- 新版 [`004c65b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c64b8.md#insn-004c65b0) · [`004c64cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c64b8.md#insn-004c64cc) · [`004c64d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c64b8.md#insn-004c64d8)

~~~diff
- 004c4380 ["INT_ADD", "register:40f0:8", ["const:4c4380:8", "const:4:8"]]
- 004c4380 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c65b0 ["INT_ADD", "register:40f0:8", ["const:4c65b0:8", "const:4:8"]]
+ 004c65b0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c4380 bytes b0531e94
+ 004c65b0 bytes 6c591e94
- 004c429c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c64cc ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c429c bytes c83e0090
+ 004c64cc bytes c83e00b0
- 004c42a8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c42a8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c64d8 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c64d8 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c42a8 bytes 08d140f9
+ 004c64d8 bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68d86cd7a0a61e4d898cb87155d2abe2"></a>

### [`004c43d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md) → [`004c6608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md) _ZN5Botan19StreamCipher_FilterC1EPNS_12StreamCipherERKNS_11OctetStringE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 8件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 8件 [`004befa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6644",
      "incomplete_value": true,
      "site": "004c664c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4414",
      "incomplete_value": true,
      "site": "004c441c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6684",
      "incomplete_value": true,
      "site": "004c668c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4454",
      "incomplete_value": true,
      "site": "004c445c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6718",
      "incomplete_value": true,
      "site": "004c6720",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c44e8",
      "incomplete_value": true,
      "site": "004c44f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c6630",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c664c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6674",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c6630",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c664c",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6674",
      "READ",
      [
        "storage",
        "00c9fec8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c44f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c44f0) · [`004c43f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c43f4) · [`004c4400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c43d8.md#insn-004c4400)
- 新版 [`004c6720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md#insn-004c6720) · [`004c6624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md#insn-004c6624) · [`004c6630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6608.md#insn-004c6630)

~~~diff
- 004c44f0 ["INT_ADD", "register:40f0:8", ["const:4c44f0:8", "const:4:8"]]
- 004c44f0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c6720 ["INT_ADD", "register:40f0:8", ["const:4c6720:8", "const:4:8"]]
+ 004c6720 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c44f0 bytes 54531e94
+ 004c6720 bytes 10591e94
- 004c43f4 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c6624 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c43f4 bytes c93e0090
+ 004c6624 bytes c93e00b0
- 004c4400 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c4400 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6630 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c6630 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4400 bytes 29d140f9
+ 004c6630 bytes 296147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5c09f601ec6c43acd143491ff2b747c"></a>

### [`004c4570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md) → [`004c67a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c67a0.md) _ZN5Botan19StreamCipher_FilterC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 9件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 9件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 89.04% / 新版 89.04%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c67d4",
      "incomplete_value": true,
      "site": "004c67dc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c45a4",
      "incomplete_value": true,
      "site": "004c45ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6814",
      "incomplete_value": true,
      "site": "004c681c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c45e4",
      "incomplete_value": true,
      "site": "004c45ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c68b4",
      "incomplete_value": true,
      "site": "004c68bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c4684",
      "incomplete_value": true,
      "site": "004c468c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c67c0",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c67dc",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6804",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c67c0",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c67dc",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6804",
      "READ",
      [
        "storage",
        "00c9fec8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c468c) · [`004c4584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c4584) · [`004c4590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4570.md#insn-004c4590)
- 新版 [`004c68bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c67a0.md#insn-004c68bc) · [`004c67b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c67a0.md#insn-004c67b4) · [`004c67c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c67a0.md#insn-004c67c0)

~~~diff
- 004c468c ["INT_ADD", "register:40f0:8", ["const:4c468c:8", "const:4:8"]]
- 004c468c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c68bc ["INT_ADD", "register:40f0:8", ["const:4c68bc:8", "const:4:8"]]
+ 004c68bc ["CALL", null, ["callee:00c5cb60:8"]]
- 004c468c bytes ed521e94
+ 004c68bc bytes a9581e94
- 004c4584 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c67b4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c4584 bytes c83e0090
+ 004c67b4 bytes c83e00b0
- 004c4590 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c4590 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c67c0 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c67c0 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4590 bytes 08d140f9
+ 004c67c0 bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7fed846e76592bed6f4a25933605e91"></a>

### [`004c4704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md) → [`004c6934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6934.md) _ZN5Botan12StreamCipher15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a180.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5daa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5daa0.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004c69ac",
      "incomplete_value": false,
      "site": "004c69b4",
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
            "const:fcf:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c477c",
      "incomplete_value": false,
      "site": "004c4784",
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
            "const:29b:8"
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
      "definition_site": "004c69ec",
      "incomplete_value": true,
      "site": "004c69f8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c47bc",
      "incomplete_value": true,
      "site": "004c47c8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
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
      "definition_site": "004c69e8",
      "incomplete_value": false,
      "site": "004c69f8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c47b8",
      "incomplete_value": false,
      "site": "004c47c8",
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
      "004c69ac",
      "PARAM",
      [
        "storage",
        "002ba29b",
        null,
        "string"
      ]
    ],
    [
      "004c69e8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c69ec",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c69ac",
      "PARAM",
      [
        "storage",
        "002bafcf",
        null,
        "string"
      ]
    ],
    [
      "004c69e8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c69ec",
      "READ",
      [
        "storage",
        "00c9fe78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c4784) · [`004c47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c47c8) · [`004c4738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4704.md#insn-004c4738)
- 新版 [`004c69b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6934.md#insn-004c69b4) · [`004c69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6934.md#insn-004c69f8) · [`004c6968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6934.md#insn-004c6968)

~~~diff
- 004c4784 ["INT_ADD", "register:40f0:8", ["const:4c4784:8", "const:4:8"]]
- 004c4784 ["CALL", null, ["callee:00440378:8"]]
+ 004c69b4 ["INT_ADD", "register:40f0:8", ["const:4c69b4:8", "const:4:8"]]
+ 004c69b4 ["CALL", null, ["callee:00440378:8"]]
- 004c4784 bytes 71e6fd97
+ 004c69b4 bytes 71e6fd97
- 004c47c8 ["INT_ADD", "register:40f0:8", ["const:4c47c8:8", "const:4:8"]]
- 004c47c8 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c69f8 ["INT_ADD", "register:40f0:8", ["const:4c69f8:8", "const:4:8"]]
+ 004c69f8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c47c8 bytes 9e521e94
+ 004c69f8 bytes 5a581e94
- 004c4738 ["INT_ADD", "register:40f0:8", ["const:4c4738:8", "const:4:8"]]
- 004c4738 ["CALL", null, ["callee:00c5dab0:8"]]
+ 004c6968 ["INT_ADD", "register:40f0:8", ["const:4c6968:8", "const:4:8"]]
+ 004c6968 ["CALL", null, ["callee:00c5dab0:8"]]
- 004c4738 bytes 96561e94
+ 004c6968 bytes 525c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52fa66bc025ac4b9277f5b9c1f4519b2"></a>

### [`004c4818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md) → [`004c6a48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md) _ZN5Botan19StreamCipher_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS_11OctetStringE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 10件 [`004befa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 90.00% / 新版 90.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件, `store_value` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6a84",
      "incomplete_value": true,
      "site": "004c6a8c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4854",
      "incomplete_value": true,
      "site": "004c485c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6ac4",
      "incomplete_value": true,
      "site": "004c6acc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4894",
      "incomplete_value": true,
      "site": "004c489c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c6b78",
      "incomplete_value": true,
      "site": "004c6b80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c4948",
      "incomplete_value": true,
      "site": "004c4950",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004c6a70",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6a8c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6ab4",
      "READ",
      [
        "storage",
        "00c9c1a8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c6a70",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6a8c",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6ab4",
      "READ",
      [
        "storage",
        "00c9fec8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c4950) · [`004c4834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c4834) · [`004c4840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4818.md#insn-004c4840)
- 新版 [`004c6b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md#insn-004c6b80) · [`004c6a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md#insn-004c6a64) · [`004c6a70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6a48.md#insn-004c6a70)

~~~diff
- 004c4950 ["INT_ADD", "register:40f0:8", ["const:4c4950:8", "const:4:8"]]
- 004c4950 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c6b80 ["INT_ADD", "register:40f0:8", ["const:4c6b80:8", "const:4:8"]]
+ 004c6b80 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c4950 bytes 3c521e94
+ 004c6b80 bytes f8571e94
- 004c4834 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c6a64 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c4834 bytes c93e0090
+ 004c6a64 bytes c93e00b0
- 004c4840 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c4840 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6a70 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c6a70 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4840 bytes 29d140f9
+ 004c6a70 bytes 296147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-984e9cf14e310c7c693875fedfe43749"></a>

### [`004c4a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md) → [`004c6c94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c94.md) _ZN5Botan11Hash_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dac0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c6cd0",
      "incomplete_value": true,
      "site": "004c6cd8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4aa0",
      "incomplete_value": true,
      "site": "004c4aa8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6d04",
      "incomplete_value": true,
      "site": "004c6d0c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4ad4",
      "incomplete_value": true,
      "site": "004c4adc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c6cbc",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6cd8",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6cf8",
      "READ",
      [
        "storage",
        "00c9c1b0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c6cbc",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6cd8",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c6cf8",
      "READ",
      [
        "storage",
        "00c9fed0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4a80) · [`004c4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4a8c) · [`004c4ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4a64.md#insn-004c4ac0)
- 新版 [`004c6cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c94.md#insn-004c6cb0) · [`004c6cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c94.md#insn-004c6cbc) · [`004c6cf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c94.md#insn-004c6cf0)

~~~diff
- 004c4a80 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c6cb0 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c4a80 bytes c93e0090
+ 004c6cb0 bytes c93e00b0
- 004c4a8c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c4a8c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6cbc ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c6cbc ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4a8c bytes 29d140f9
+ 004c6cbc bytes 296147f9
- 004c4ac0 ["INT_ADD", "register:40f0:8", ["const:4c4ac0:8", "const:4:8"]]
- 004c4ac0 ["CALL", null, ["callee:005461fc:8"]]
+ 004c6cf0 ["INT_ADD", "register:40f0:8", ["const:4c6cf0:8", "const:4:8"]]
+ 004c6cf0 ["CALL", null, ["callee:005461fc:8"]]
- 004c4ac0 bytes 43fd0194
+ 004c6cf0 bytes 43fd0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8c817d4501beef7680ce1d46ba925bc"></a>

### [`004c4b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md) → [`004c6db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6db8.md) _ZN5Botan6FilterC2Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 82.61% / 新版 82.61%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c6ddc",
      "incomplete_value": true,
      "site": "004c6de0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4bac",
      "incomplete_value": true,
      "site": "004c4bb0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c6dd4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6de0",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004c6dd4",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c6de0",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md#insn-004c4b98) · [`004c4ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md#insn-004c4ba4) · [`004c4ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4b88.md#insn-004c4ba8)
- 新版 [`004c6dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6db8.md#insn-004c6dc8) · [`004c6dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6db8.md#insn-004c6dd4)

~~~diff
- 004c4b98 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c6dc8 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c4b98 bytes c83e0090
+ 004c6dc8 bytes c83e00b0
- 004c4ba4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c4ba4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c6dd4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c6dd4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4ba4 bytes 08d140f9
+ 004c6dd4 bytes 086147f9
- 004c4ba8 ["COPY", "register:40a0:8", ["register:4000:8"]]
- 004c4ba8 bytes f40300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab77fb26d9f358cb6d0354878e63cd14"></a>

### [`004c4c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md) → [`004c6e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6e3c.md) _ZN5Botan12HashFunction15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1a0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5dac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dac0.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004c6eb4",
      "incomplete_value": false,
      "site": "004c6ebc",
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
            "const:c0f:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4c84",
      "incomplete_value": false,
      "site": "004c4c8c",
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
            "const:f8f:8"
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
      "definition_site": "004c6ef4",
      "incomplete_value": true,
      "site": "004c6f00",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4cc4",
      "incomplete_value": true,
      "site": "004c4cd0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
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
      "definition_site": "004c6ef0",
      "incomplete_value": false,
      "site": "004c6f00",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c4cc0",
      "incomplete_value": false,
      "site": "004c4cd0",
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
      "004c6eb4",
      "PARAM",
      [
        "storage",
        "002a1f8f",
        null,
        null
      ]
    ],
    [
      "004c6ef0",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c6ef4",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c6eb4",
      "PARAM",
      [
        "storage",
        "002a2c0f",
        null,
        null
      ]
    ],
    [
      "004c6ef0",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c6ef4",
      "READ",
      [
        "storage",
        "00c9fe78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4c8c) · [`004c4cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4cd0) · [`004c4c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4c0c.md#insn-004c4c40)
- 新版 [`004c6ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6e3c.md#insn-004c6ebc) · [`004c6f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6e3c.md#insn-004c6f00) · [`004c6e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6e3c.md#insn-004c6e70)

~~~diff
- 004c4c8c ["INT_ADD", "register:40f0:8", ["const:4c4c8c:8", "const:4:8"]]
- 004c4c8c ["CALL", null, ["callee:00440378:8"]]
+ 004c6ebc ["INT_ADD", "register:40f0:8", ["const:4c6ebc:8", "const:4:8"]]
+ 004c6ebc ["CALL", null, ["callee:00440378:8"]]
- 004c4c8c bytes 2fe5fd97
+ 004c6ebc bytes 2fe5fd97
- 004c4cd0 ["INT_ADD", "register:40f0:8", ["const:4c4cd0:8", "const:4:8"]]
- 004c4cd0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c6f00 ["INT_ADD", "register:40f0:8", ["const:4c6f00:8", "const:4:8"]]
+ 004c6f00 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c4cd0 bytes 5c511e94
+ 004c6f00 bytes 18571e94
- 004c4c40 ["INT_ADD", "register:40f0:8", ["const:4c4c40:8", "const:4:8"]]
- 004c4c40 ["CALL", null, ["callee:00c5da40:8"]]
+ 004c6e70 ["INT_ADD", "register:40f0:8", ["const:4c6e70:8", "const:4:8"]]
+ 004c6e70 ["CALL", null, ["callee:00c5da40:8"]]
- 004c4c40 bytes 38551e94
+ 004c6e70 bytes f45a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd38cef5466d37e97f7428f6480b6fbf"></a>

### [`004c4e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md) → [`004c7074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7074.md) _ZN5Botan10MAC_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 4件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dad0.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c70b0",
      "incomplete_value": true,
      "site": "004c70b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4e80",
      "incomplete_value": true,
      "site": "004c4e88",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c70e4",
      "incomplete_value": true,
      "site": "004c70ec",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c4eb4",
      "incomplete_value": true,
      "site": "004c4ebc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c709c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c70b8",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c70d8",
      "READ",
      [
        "storage",
        "00c9c1b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c709c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c70b8",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c70d8",
      "READ",
      [
        "storage",
        "00c9fed8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4e60) · [`004c4e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4e6c) · [`004c4ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4e44.md#insn-004c4ea0)
- 新版 [`004c7090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7074.md#insn-004c7090) · [`004c709c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7074.md#insn-004c709c) · [`004c70d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7074.md#insn-004c70d0)

~~~diff
- 004c4e60 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c7090 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c4e60 bytes c93e0090
+ 004c7090 bytes c93e0090
- 004c4e6c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c4e6c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c709c ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c709c ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c4e6c bytes 29d140f9
+ 004c709c bytes 296147f9
- 004c4ea0 ["INT_ADD", "register:40f0:8", ["const:4c4ea0:8", "const:4:8"]]
- 004c4ea0 ["CALL", null, ["callee:005461fc:8"]]
+ 004c70d0 ["INT_ADD", "register:40f0:8", ["const:4c70d0:8", "const:4:8"]]
+ 004c70d0 ["CALL", null, ["callee:005461fc:8"]]
- 004c4ea0 bytes 4bfc0194
+ 004c70d0 bytes 4bfc0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33a00185b91b4115dd6d24dbb4720ee8"></a>

### [`004c4f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md) → [`004c7198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7198.md) _ZN5Botan25MessageAuthenticationCode15create_or_throwERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5dad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dad0.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.08% / 新版 96.08%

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
      "definition_site": "004c7210",
      "incomplete_value": false,
      "site": "004c7218",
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
            "const:3c9:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c4fe0",
      "incomplete_value": false,
      "site": "004c4fe8",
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
            "const:749:8"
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
      "definition_site": "004c7250",
      "incomplete_value": true,
      "site": "004c725c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e78:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5020",
      "incomplete_value": true,
      "site": "004c502c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:158:8"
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
      "definition_site": "004c724c",
      "incomplete_value": false,
      "site": "004c725c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c501c",
      "incomplete_value": false,
      "site": "004c502c",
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
      "004c7210",
      "PARAM",
      [
        "storage",
        "002ac749",
        null,
        null
      ]
    ],
    [
      "004c724c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c7250",
      "READ",
      [
        "storage",
        "00c9c158",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7210",
      "PARAM",
      [
        "storage",
        "002ad3c9",
        null,
        null
      ]
    ],
    [
      "004c724c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c7250",
      "READ",
      [
        "storage",
        "00c9fe78",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c4fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c4fe8) · [`004c502c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c502c) · [`004c4f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c4f68.md#insn-004c4f9c)
- 新版 [`004c7218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7198.md#insn-004c7218) · [`004c725c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7198.md#insn-004c725c) · [`004c71cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7198.md#insn-004c71cc)

~~~diff
- 004c4fe8 ["INT_ADD", "register:40f0:8", ["const:4c4fe8:8", "const:4:8"]]
- 004c4fe8 ["CALL", null, ["callee:00440378:8"]]
+ 004c7218 ["INT_ADD", "register:40f0:8", ["const:4c7218:8", "const:4:8"]]
+ 004c7218 ["CALL", null, ["callee:00440378:8"]]
- 004c4fe8 bytes 58e4fd97
+ 004c7218 bytes 58e4fd97
- 004c502c ["INT_ADD", "register:40f0:8", ["const:4c502c:8", "const:4:8"]]
- 004c502c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c725c ["INT_ADD", "register:40f0:8", ["const:4c725c:8", "const:4:8"]]
+ 004c725c ["CALL", null, ["callee:00c5cb60:8"]]
- 004c502c bytes 85501e94
+ 004c725c bytes 41561e94
- 004c4f9c ["INT_ADD", "register:40f0:8", ["const:4c4f9c:8", "const:4:8"]]
- 004c4f9c ["CALL", null, ["callee:00c5dae0:8"]]
+ 004c71cc ["INT_ADD", "register:40f0:8", ["const:4c71cc:8", "const:4:8"]]
+ 004c71cc ["CALL", null, ["callee:00c5dae0:8"]]
- 004c4f9c bytes 89541e94
+ 004c71cc bytes 455a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-693554529582b05e302ef8694590dc3e"></a>

### [`004c507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md) → [`004c72ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c72ac.md) _ZN5Botan10MAC_FilterC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS_11OctetStringEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 5件 [`004bcd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bcd70.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1b0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`004befa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004befa0.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dad0.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 92.98% / 新版 92.98%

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
      "definition_site": "004c72ec",
      "incomplete_value": true,
      "site": "004c72f4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c50bc",
      "incomplete_value": true,
      "site": "004c50c4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c7320",
      "incomplete_value": true,
      "site": "004c7328",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c50f0",
      "incomplete_value": true,
      "site": "004c50f8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c72d4",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c72f4",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7314",
      "READ",
      [
        "storage",
        "00c9c1b8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c72d4",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c72f4",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7314",
      "READ",
      [
        "storage",
        "00c9fed8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c5098) · [`004c50a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c50a4) · [`004c50c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c507c.md#insn-004c50c0)
- 新版 [`004c72c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c72ac.md#insn-004c72c8) · [`004c72d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c72ac.md#insn-004c72d4)

~~~diff
- 004c5098 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c72c8 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c5098 bytes a93e00f0
+ 004c72c8 bytes c93e0090
- 004c50a4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c50a4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c72d4 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c72d4 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c50a4 bytes 29d140f9
+ 004c72d4 bytes 296147f9
- 004c50c0 ["COPY", "register:40b8:8", ["register:4000:8"]]
- 004c50c0 bytes f70300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ea7788df8d8b42003c9a57cfb2661c5"></a>

### [`004c52fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md) → [`004c752c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c752c.md) _ZN5Botan12Keyed_Filter6set_ivERKNS_11OctetStringE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c5a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a0c0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d9e0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 98.00% / 新版 98.00%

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
      "definition_site": "004c75e0",
      "incomplete_value": true,
      "site": "004c75ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:e90:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c53b0",
      "incomplete_value": true,
      "site": "004c53bc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:170:8"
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
      "definition_site": "004c75dc",
      "incomplete_value": false,
      "site": "004c75ec",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c53ac",
      "incomplete_value": false,
      "site": "004c53bc",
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
      "004c75dc",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c75e0",
      "READ",
      [
        "storage",
        "00c9c170",
        null,
        "pointer"
      ]
    ],
    [
      "004c75e0",
      "PARAM",
      [
        "storage",
        "00c677e0",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004c75dc",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c75e0",
      "READ",
      [
        "storage",
        "00c9fe90",
        null,
        "pointer"
      ]
    ],
    [
      "004c75e0",
      "PARAM",
      [
        "storage",
        "00c6b100",
        "_ZTIN5Botan17Invalid_IV_LengthE",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c53bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c53bc) · [`004c535c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c535c) · [`004c5374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c52fc.md#insn-004c5374)
- 新版 [`004c75ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c752c.md#insn-004c75ec) · [`004c758c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c752c.md#insn-004c758c) · [`004c75a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c752c.md#insn-004c75a4)

~~~diff
- 004c53bc ["INT_ADD", "register:40f0:8", ["const:4c53bc:8", "const:4:8"]]
- 004c53bc ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c75ec ["INT_ADD", "register:40f0:8", ["const:4c75ec:8", "const:4:8"]]
+ 004c75ec ["CALL", null, ["callee:00c5cb60:8"]]
- 004c53bc bytes a14f1e94
+ 004c75ec bytes 5d551e94
- 004c535c ["INT_ADD", "register:40f0:8", ["const:4c535c:8", "const:4:8"]]
- 004c535c ["CALL", null, ["callee:00c5cb40:8"]]
+ 004c758c ["INT_ADD", "register:40f0:8", ["const:4c758c:8", "const:4:8"]]
+ 004c758c ["CALL", null, ["callee:00c5cb40:8"]]
- 004c535c bytes b14f1e94
+ 004c758c bytes 6d551e94
- 004c5374 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c5374 ["INT_ADD", "register:40f0:8", ["const:4c5374:8", "const:4:8"]]
- 004c5374 ["CALLIND", null, ["register:0:8"]]
+ 004c75a4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c75a4 ["INT_ADD", "register:40f0:8", ["const:4c75a4:8", "const:4:8"]]
+ 004c75a4 ["CALLIND", null, ["register:0:8"]]
- 004c5374 bytes 20013fd6
+ 004c75a4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b222179c178fee91f9f92c99baef563e"></a>

### [`004c5410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md) → [`004c7640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7640.md) _ZN5Botan5ChainC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 97.12% / 新版 97.12%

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
      "definition_site": "004c7678",
      "incomplete_value": true,
      "site": "004c767c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5448",
      "incomplete_value": true,
      "site": "004c544c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c76a8",
      "incomplete_value": true,
      "site": "004c76ac",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5478",
      "incomplete_value": true,
      "site": "004c547c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c7660",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c767c",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c769c",
      "READ",
      [
        "storage",
        "00c9c1c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7660",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c767c",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c769c",
      "READ",
      [
        "storage",
        "00c9fee0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c5428) · [`004c5430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c5430) · [`004c5464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5410.md#insn-004c5464)
- 新版 [`004c7658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7640.md#insn-004c7658) · [`004c7660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7640.md#insn-004c7660) · [`004c7694`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7640.md#insn-004c7694)

~~~diff
- 004c5428 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c7658 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c5428 bytes a83e00f0
+ 004c7658 bytes c83e0090
- 004c5430 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c5430 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7660 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c7660 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5430 bytes 08d140f9
+ 004c7660 bytes 086147f9
- 004c5464 ["INT_ADD", "register:40f0:8", ["const:4c5464:8", "const:4:8"]]
- 004c5464 ["CALL", null, ["callee:005461fc:8"]]
+ 004c7694 ["INT_ADD", "register:40f0:8", ["const:4c7694:8", "const:4:8"]]
+ 004c7694 ["CALL", null, ["callee:005461fc:8"]]
- 004c5464 bytes dafa0194
+ 004c7694 bytes dafa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd5f602177db3073f73563657991fcbe"></a>

### [`004c55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md) → [`004c7808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7808.md) _ZN5Botan5ChainC1EPPNS_6FilterEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.44% / 新版 94.44%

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
      "definition_site": "004c7834",
      "incomplete_value": true,
      "site": "004c7838",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5604",
      "incomplete_value": true,
      "site": "004c5608",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c7864",
      "incomplete_value": true,
      "site": "004c7868",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5634",
      "incomplete_value": true,
      "site": "004c5638",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c7824",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7838",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7858",
      "READ",
      [
        "storage",
        "00c9c1c0",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7824",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7838",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7858",
      "READ",
      [
        "storage",
        "00c9fee0",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c55e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c55e8) · [`004c55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c55f4) · [`004c5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c55d8.md#insn-004c5620)
- 新版 [`004c7818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7808.md#insn-004c7818) · [`004c7824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7808.md#insn-004c7824) · [`004c7850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7808.md#insn-004c7850)

~~~diff
- 004c55e8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c7818 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c55e8 bytes a83e00f0
+ 004c7818 bytes c83e0090
- 004c55f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c55f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7824 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c7824 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c55f4 bytes 08d140f9
+ 004c7824 bytes 086147f9
- 004c5620 ["INT_ADD", "register:40f0:8", ["const:4c5620:8", "const:4:8"]]
- 004c5620 ["CALL", null, ["callee:005461fc:8"]]
+ 004c7850 ["INT_ADD", "register:40f0:8", ["const:4c7850:8", "const:4:8"]]
+ 004c7850 ["CALL", null, ["callee:005461fc:8"]]
- 004c5620 bytes 6bfa0194
+ 004c7850 bytes 6bfa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9dc4a2629627d9b168c8cc3cacf61722"></a>

### [`004c56f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md) → [`004c7928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7928.md) _ZN5Botan4ForkC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 0件  · 呼出先 3件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`0054410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`0054633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 94.12% / 新版 94.12%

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
      "definition_site": "004c7970",
      "incomplete_value": true,
      "site": "004c7978",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5740",
      "incomplete_value": true,
      "site": "004c5748",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c79a8",
      "incomplete_value": true,
      "site": "004c79b0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5778",
      "incomplete_value": true,
      "site": "004c5780",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c7954",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7978",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c799c",
      "READ",
      [
        "storage",
        "00c9c1c8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7954",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7978",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c799c",
      "READ",
      [
        "storage",
        "00c9fee8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md#insn-004c5718) · [`004c5724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md#insn-004c5724) · [`004c5744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c56f8.md#insn-004c5744)
- 新版 [`004c7948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7928.md#insn-004c7948) · [`004c7954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7928.md#insn-004c7954)

~~~diff
- 004c5718 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c7948 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c5718 bytes a93e00f0
+ 004c7948 bytes c93e0090
- 004c5724 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:1a0:8"]]
- 004c5724 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7954 ["INT_ADD", "tmp:0:8", ["register:4048:8", "const:ec0:8"]]
+ 004c7954 ["LOAD", "register:4048:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5724 bytes 29d140f9
+ 004c7954 bytes 296147f9
- 004c5744 ["COPY", "register:40c0:8", ["register:4000:8"]]
- 004c5744 bytes f80300aa
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6349e53c7aacebc929c3175d88a0c669"></a>

### [`004c5850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md) → [`004c7a80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7a80.md) _ZN5Botan4ForkC1EPPNS_6FilterEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`0054410c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054410c.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`0054633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054633c.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 93.18% / 新版 93.18%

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
      "definition_site": "004c7aac",
      "incomplete_value": true,
      "site": "004c7ab0",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c587c",
      "incomplete_value": true,
      "site": "004c5880",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c7ae0",
      "incomplete_value": true,
      "site": "004c7ae8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c58b0",
      "incomplete_value": true,
      "site": "004c58b8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c7a9c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7ab0",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7ad0",
      "READ",
      [
        "storage",
        "00c9c1c8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7a9c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7ab0",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c7ad0",
      "READ",
      [
        "storage",
        "00c9fee8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c5860) · [`004c586c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c586c) · [`004c5898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5850.md#insn-004c5898)
- 新版 [`004c7a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7a80.md#insn-004c7a90) · [`004c7a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7a80.md#insn-004c7a9c) · [`004c7ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7a80.md#insn-004c7ac8)

~~~diff
- 004c5860 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c7a90 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c5860 bytes a83e00f0
+ 004c7a90 bytes c83e0090
- 004c586c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c586c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7a9c ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c7a9c ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c586c bytes 08d140f9
+ 004c7a9c bytes 086147f9
- 004c5898 ["INT_ADD", "register:40f0:8", ["const:4c5898:8", "const:4:8"]]
- 004c5898 ["CALL", null, ["callee:005461fc:8"]]
+ 004c7ac8 ["INT_ADD", "register:40f0:8", ["const:4c7ac8:8", "const:4:8"]]
+ 004c7ac8 ["CALL", null, ["callee:005461fc:8"]]
- 004c5898 bytes cdf90194
+ 004c7ac8 bytes cdf90194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddb572d08214a2e14b5e5f54476b1e5d"></a>

### [`004c5958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md) → [`004c7b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7b88.md) _ZN5Botan15Buffered_FilterC2Emm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1d0.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5daf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5daf0.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 91.36% / 新版 91.36%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `call_argument_candidate` 2件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c7bbc",
      "incomplete_value": true,
      "site": "004c7bbc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c598c",
      "incomplete_value": true,
      "site": "004c598c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c7c28",
      "incomplete_value": false,
      "site": "004c7c30",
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
            "const:e28:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c59f8",
      "incomplete_value": false,
      "site": "004c5a00",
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
            "const:15d:8"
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
      "definition_site": "004c7c60",
      "incomplete_value": true,
      "site": "004c7c6c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c5a30",
      "incomplete_value": true,
      "site": "004c5a3c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c7bb0",
      "READ",
      [
        "storage",
        "00c9c1d0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7bbc",
      "DATA",
      [
        "storage",
        "00c67bd8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c7c28",
      "PARAM",
      [
        "storage",
        "002a415d",
        null,
        "string"
      ]
    ]
  ],
  "added": [
    [
      "004c7bb0",
      "READ",
      [
        "storage",
        "00c9fef0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7bbc",
      "DATA",
      [
        "storage",
        "00c6b4f8",
        null,
        "undefined1[48]"
      ]
    ],
    [
      "004c7c28",
      "PARAM",
      [
        "storage",
        "002a4e28",
        null,
        "string"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a00) · [`004c5a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a3c) · [`004c5a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5958.md#insn-004c5a5c)
- 新版 [`004c7c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7b88.md#insn-004c7c30) · [`004c7c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7b88.md#insn-004c7c6c) · [`004c7c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7b88.md#insn-004c7c8c)

~~~diff
- 004c5a00 ["INT_ADD", "register:40f0:8", ["const:4c5a00:8", "const:4:8"]]
- 004c5a00 ["CALL", null, ["callee:00440378:8"]]
+ 004c7c30 ["INT_ADD", "register:40f0:8", ["const:4c7c30:8", "const:4:8"]]
+ 004c7c30 ["CALL", null, ["callee:00440378:8"]]
- 004c5a00 bytes d2e1fd97
+ 004c7c30 bytes d2e1fd97
- 004c5a3c ["INT_ADD", "register:40f0:8", ["const:4c5a3c:8", "const:4:8"]]
- 004c5a3c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c7c6c ["INT_ADD", "register:40f0:8", ["const:4c7c6c:8", "const:4:8"]]
+ 004c7c6c ["CALL", null, ["callee:00c5cb60:8"]]
- 004c5a3c bytes 014e1e94
+ 004c7c6c bytes bd531e94
- 004c5a5c ["INT_ADD", "register:40f0:8", ["const:4c5a5c:8", "const:4:8"]]
- 004c5a5c ["CALL", null, ["callee:00440378:8"]]
+ 004c7c8c ["INT_ADD", "register:40f0:8", ["const:4c7c8c:8", "const:4:8"]]
+ 004c7c8c ["CALL", null, ["callee:00440378:8"]]
- 004c5a5c bytes bbe1fd97
+ 004c7c8c bytes bbe1fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-007c3127b308e946a4ad4bd5de2a1cc7"></a>

### [`004c5c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md) → [`004c7e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7e74.md) _ZN5Botan15Buffered_Filter7end_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1f0.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5db10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db10.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.10% / 新版 97.10%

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
      "definition_site": "004c7f3c",
      "incomplete_value": false,
      "site": "004c7f44",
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
            "const:e1b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c5d0c",
      "incomplete_value": false,
      "site": "004c5d14",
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
            "const:12f:8"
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
      "definition_site": "004c7f74",
      "incomplete_value": true,
      "site": "004c7f80",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c5d44",
      "incomplete_value": true,
      "site": "004c5d50",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c7f70",
      "incomplete_value": false,
      "site": "004c7f80",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c5d40",
      "incomplete_value": false,
      "site": "004c5d50",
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
      "004c7f3c",
      "PARAM",
      [
        "storage",
        "002a312f",
        null,
        "string"
      ]
    ],
    [
      "004c7f70",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c7f74",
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
      "004c7f3c",
      "PARAM",
      [
        "storage",
        "002a3e1b",
        null,
        "string"
      ]
    ],
    [
      "004c7f70",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c7f74",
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

- 旧版 [`004c5d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5d14) · [`004c5d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5d50) · [`004c5cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5c44.md#insn-004c5cb0)
- 新版 [`004c7f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7e74.md#insn-004c7f44) · [`004c7f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7e74.md#insn-004c7f80) · [`004c7ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7e74.md#insn-004c7ee0)

~~~diff
- 004c5d14 ["INT_ADD", "register:40f0:8", ["const:4c5d14:8", "const:4:8"]]
- 004c5d14 ["CALL", null, ["callee:00440378:8"]]
+ 004c7f44 ["INT_ADD", "register:40f0:8", ["const:4c7f44:8", "const:4:8"]]
+ 004c7f44 ["CALL", null, ["callee:00440378:8"]]
- 004c5d14 bytes 0de1fd97
+ 004c7f44 bytes 0de1fd97
- 004c5d50 ["INT_ADD", "register:40f0:8", ["const:4c5d50:8", "const:4:8"]]
- 004c5d50 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c7f80 ["INT_ADD", "register:40f0:8", ["const:4c7f80:8", "const:4:8"]]
+ 004c7f80 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c5d50 bytes 3c4d1e94
+ 004c7f80 bytes f8521e94
- 004c5cb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c5cb0 ["INT_ADD", "register:40f0:8", ["const:4c5cb0:8", "const:4:8"]]
- 004c5cb0 ["CALLIND", null, ["register:0:8"]]
+ 004c7ee0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c7ee0 ["INT_ADD", "register:40f0:8", ["const:4c7ee0:8", "const:4:8"]]
+ 004c7ee0 ["CALLIND", null, ["register:0:8"]]
- 004c5cb0 bytes 00013fd6
+ 004c7ee0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e5d29ed5f797d38e56e3359bbbdd6fd"></a>

### [`004c5da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md) → [`004c7fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7fd0.md) _ZN5Botan18Cipher_Mode_FilterC1EPNS_11Cipher_ModeE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2c0.md) · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5dbe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbe0.md) · 呼出先 7件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 90.62% / 新版 90.62%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 4件, `store_value` 1件

アドレスに依存する影響 `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c7ff8",
      "incomplete_value": true,
      "site": "004c7ffc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5dc8",
      "incomplete_value": true,
      "site": "004c5dcc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c8028",
      "incomplete_value": true,
      "site": "004c802c",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5df8",
      "incomplete_value": true,
      "site": "004c5dfc",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c809c",
      "incomplete_value": true,
      "site": "004c80a4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c5e6c",
      "incomplete_value": true,
      "site": "004c5e74",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c7fec",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7ffc",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c801c",
      "READ",
      [
        "storage",
        "00c9c1d8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c7fec",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c7ffc",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c801c",
      "READ",
      [
        "storage",
        "00c9fef8",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c5f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5f1c) · [`004c5db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5db4) · [`004c5dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5da0.md#insn-004c5dbc)
- 新版 [`004c814c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7fd0.md#insn-004c814c) · [`004c7fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7fd0.md#insn-004c7fe4) · [`004c7fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7fd0.md#insn-004c7fec)

~~~diff
- 004c5f1c ["INT_ADD", "register:40f0:8", ["const:4c5f1c:8", "const:4:8"]]
- 004c5f1c ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004c814c ["INT_ADD", "register:40f0:8", ["const:4c814c:8", "const:4:8"]]
+ 004c814c ["CALL", null, ["callee:00c5d2a0:8"]]
- 004c5f1c bytes 994e1e94
+ 004c814c bytes 55541e94
- 004c5db4 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c7fe4 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c5db4 bytes a83e00f0
+ 004c7fe4 bytes c83e0090
- 004c5dbc ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c5dbc ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c7fec ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c7fec ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c5dbc bytes 08d140f9
+ 004c7fec bytes 086147f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f44c9f79686253771d709b592679b615"></a>

### [`004c6168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md) → [`004c8398`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8398.md) _ZN5Botan18Cipher_Mode_Filter9start_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.39% / 新版 96.39%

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
      "definition_site": "004c8450",
      "incomplete_value": false,
      "site": "004c845c",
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
            "const:a0:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6220",
      "incomplete_value": false,
      "site": "004c622c",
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
            "const:2c0:8"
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
      "definition_site": "004c847c",
      "incomplete_value": false,
      "site": "004c8484",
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
            "const:392:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c624c",
      "incomplete_value": false,
      "site": "004c6254",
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
            "const:712:8"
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
      "definition_site": "004c84d0",
      "incomplete_value": true,
      "site": "004c84dc",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c62a0",
      "incomplete_value": true,
      "site": "004c62ac",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004c8450",
      "PARAM",
      [
        "storage",
        "002b72c0",
        null,
        "string"
      ]
    ],
    [
      "004c847c",
      "PARAM",
      [
        "storage",
        "002ac712",
        null,
        "string"
      ]
    ],
    [
      "004c84cc",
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
      "004c8450",
      "PARAM",
      [
        "storage",
        "002b80a0",
        null,
        "string"
      ]
    ],
    [
      "004c847c",
      "PARAM",
      [
        "storage",
        "002ad392",
        null,
        "string"
      ]
    ],
    [
      "004c84cc",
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

- 旧版 [`004c622c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c622c) · [`004c6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c6254) · [`004c62ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6168.md#insn-004c62ac)
- 新版 [`004c845c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8398.md#insn-004c845c) · [`004c8484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8398.md#insn-004c8484) · [`004c84dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8398.md#insn-004c84dc)

~~~diff
- 004c622c ["INT_ADD", "register:40f0:8", ["const:4c622c:8", "const:4:8"]]
- 004c622c ["CALL", null, ["callee:00c5cbb0:8"]]
+ 004c845c ["INT_ADD", "register:40f0:8", ["const:4c845c:8", "const:4:8"]]
+ 004c845c ["CALL", null, ["callee:00c5cbb0:8"]]
- 004c622c bytes 194c1e94
+ 004c845c bytes d5511e94
- 004c6254 ["INT_ADD", "register:40f0:8", ["const:4c6254:8", "const:4:8"]]
- 004c6254 ["CALL", null, ["callee:00c5cbc0:8"]]
+ 004c8484 ["INT_ADD", "register:40f0:8", ["const:4c8484:8", "const:4:8"]]
+ 004c8484 ["CALL", null, ["callee:00c5cbc0:8"]]
- 004c6254 bytes 134c1e94
+ 004c8484 bytes cf511e94
- 004c62ac ["INT_ADD", "register:40f0:8", ["const:4c62ac:8", "const:4:8"]]
- 004c62ac ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c84dc ["INT_ADD", "register:40f0:8", ["const:4c84dc:8", "const:4:8"]]
+ 004c84dc ["CALL", null, ["callee:00c5cb60:8"]]
- 004c62ac bytes e54b1e94
+ 004c84dc bytes a1511e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a84110bec5e7c1d379f8f106c0193235"></a>

### [`004c6524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md) → [`004c8754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8754.md) _ZN5Botan15DataSink_Stream5writeEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 96.15% / 新版 96.15%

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
      "definition_site": "004c87d0",
      "incomplete_value": false,
      "site": "004c87dc",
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
            "const:a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c65a0",
      "incomplete_value": false,
      "site": "004c65ac",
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
            "const:2c8:8"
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
      "definition_site": "004c8810",
      "incomplete_value": true,
      "site": "004c881c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c65e0",
      "incomplete_value": true,
      "site": "004c65ec",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c880c",
      "incomplete_value": false,
      "site": "004c881c",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c65dc",
      "incomplete_value": false,
      "site": "004c65ec",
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
      "004c87d0",
      "PARAM",
      [
        "storage",
        "002b72c8",
        null,
        "string"
      ]
    ],
    [
      "004c880c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c8810",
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
      "004c87d0",
      "PARAM",
      [
        "storage",
        "002b80a8",
        null,
        "string"
      ]
    ],
    [
      "004c880c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c8810",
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

- 旧版 [`004c65ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c65ac) · [`004c65ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c65ec) · [`004c654c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6524.md#insn-004c654c)
- 新版 [`004c87dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8754.md#insn-004c87dc) · [`004c881c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8754.md#insn-004c881c) · [`004c877c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8754.md#insn-004c877c)

~~~diff
- 004c65ac ["INT_ADD", "register:40f0:8", ["const:4c65ac:8", "const:4:8"]]
- 004c65ac ["CALL", null, ["callee:00c5cd00:8"]]
+ 004c87dc ["INT_ADD", "register:40f0:8", ["const:4c87dc:8", "const:4:8"]]
+ 004c87dc ["CALL", null, ["callee:00c5cd00:8"]]
- 004c65ac bytes 8d4b1e94
+ 004c87dc bytes 49511e94
- 004c65ec ["INT_ADD", "register:40f0:8", ["const:4c65ec:8", "const:4:8"]]
- 004c65ec ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c881c ["INT_ADD", "register:40f0:8", ["const:4c881c:8", "const:4:8"]]
+ 004c881c ["CALL", null, ["callee:00c5cb60:8"]]
- 004c65ec bytes 154b1e94
+ 004c881c bytes d1501e94
- 004c654c ["INT_ADD", "register:40f0:8", ["const:4c654c:8", "const:4:8"]]
- 004c654c ["CALL", null, ["callee:00c5d8c0:8"]]
+ 004c877c ["INT_ADD", "register:40f0:8", ["const:4c877c:8", "const:4:8"]]
+ 004c877c ["CALL", null, ["callee:00c5d8c0:8"]]
- 004c654c bytes 954e1e94
+ 004c877c bytes 51541e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1e4ff9611995ec5c637030e30dc0b19"></a>

### [`004c6648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md) → [`004c8878`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8878.md) _ZN5Botan15DataSink_StreamC2ERNSt6__ndk113basic_ostreamIcNS1_11char_traitsIcEEEERKNS1_12basic_stringIcS4_NS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md)

変更の種類 constant, operands_and_dependencies, store_value

命令の説明率　旧版 92.50% / 新版 92.50%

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
      "definition_site": "004c88a4",
      "incomplete_value": true,
      "site": "004c88a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6674",
      "incomplete_value": true,
      "site": "004c6678",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c88d4",
      "incomplete_value": true,
      "site": "004c88d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c66a4",
      "incomplete_value": true,
      "site": "004c66a8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004c8894",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c88a8",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c88c8",
      "READ",
      [
        "storage",
        "00c9c1e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c8894",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c88a8",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c88c8",
      "READ",
      [
        "storage",
        "00c9ff08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6658) · [`004c6664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6664) · [`004c6690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6648.md#insn-004c6690)
- 新版 [`004c8888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8878.md#insn-004c8888) · [`004c8894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8878.md#insn-004c8894) · [`004c88c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8878.md#insn-004c88c0)

~~~diff
- 004c6658 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c8888 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c6658 bytes a83e00d0
+ 004c8888 bytes a83e00f0
- 004c6664 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:1a0:8"]]
- 004c6664 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8894 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:ec0:8"]]
+ 004c8894 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6664 bytes 08d140f9
+ 004c8894 bytes 086147f9
- 004c6690 ["INT_ADD", "register:40f0:8", ["const:4c6690:8", "const:4:8"]]
- 004c6690 ["CALL", null, ["callee:005461fc:8"]]
+ 004c88c0 ["INT_ADD", "register:40f0:8", ["const:4c88c0:8", "const:4:8"]]
+ 004c88c0 ["CALL", null, ["callee:005461fc:8"]]
- 004c6690 bytes 4ff60194
+ 004c88c0 bytes 4ff60194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-513b2c459ec28bfa07704ce155e78f6b"></a>

### [`004c6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md) → [`004c8954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8954.md) _ZN5Botan15DataSink_StreamC2ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004c6944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004c8b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8b74.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.38% / 新版 94.38%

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
      "definition_site": "004c8990",
      "incomplete_value": true,
      "site": "004c8998",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6760",
      "incomplete_value": true,
      "site": "004c6768",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c89c4",
      "incomplete_value": true,
      "site": "004c89c8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c6794",
      "incomplete_value": true,
      "site": "004c6798",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c8a68",
      "incomplete_value": false,
      "site": "004c8a74",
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
            "const:7e3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6838",
      "incomplete_value": false,
      "site": "004c6844",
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
            "const:b2c:8"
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
      "004c897c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8998",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c89b8",
      "READ",
      [
        "storage",
        "00c9c1e8",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004c897c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8998",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004c89b8",
      "READ",
      [
        "storage",
        "00c9ff08",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c6844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6844) · [`004c6880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6880) · [`004c6740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md#insn-004c6740)
- 新版 [`004c8a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8954.md#insn-004c8a74) · [`004c8ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8954.md#insn-004c8ab0) · [`004c8970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8954.md#insn-004c8970)

~~~diff
- 004c6844 ["INT_ADD", "register:40f0:8", ["const:4c6844:8", "const:4:8"]]
- 004c6844 ["CALL", null, ["callee:00c5cd00:8"]]
+ 004c8a74 ["INT_ADD", "register:40f0:8", ["const:4c8a74:8", "const:4:8"]]
+ 004c8a74 ["CALL", null, ["callee:00c5cd00:8"]]
- 004c6844 bytes e74a1e94
+ 004c8a74 bytes a3501e94
- 004c6880 ["INT_ADD", "register:40f0:8", ["const:4c6880:8", "const:4:8"]]
- 004c6880 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c8ab0 ["INT_ADD", "register:40f0:8", ["const:4c8ab0:8", "const:4:8"]]
+ 004c8ab0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c6880 bytes 704a1e94
+ 004c8ab0 bytes 2c501e94
- 004c6740 ["COPY", "register:4048:8", ["const:c9c000:8"]]
+ 004c8970 ["COPY", "register:4048:8", ["const:c9f000:8"]]
- 004c6740 bytes a93e00d0
+ 004c8970 bytes a93e00f0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4645c06ae6c9f1b476d8e7c9e0ff7085"></a>

### [`004c6944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md) → [`004c8b74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8b74.md) FUN_004c8b74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004c6724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6724.md) · 呼出先 4件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a230.md) [`00c5a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a240.md)
- 新版 呼出元 1件 [`004c8954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8954.md) · 呼出先 4件 [`00c5ce30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce30.md) [`00c5cef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cef0.md) [`00c5db50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db50.md) [`00c5db60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db60.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 85.45% / 新版 85.45%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 3件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c8bb8",
      "incomplete_value": true,
      "site": "004c8bb8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004c6988",
      "incomplete_value": true,
      "site": "004c6988",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004c8bb0",
      "incomplete_value": true,
      "site": "004c8bbc",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004c6980",
      "incomplete_value": true,
      "site": "004c698c",
      "value": [
        "LOAD",
        "8",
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
      "definition_site": "004c8bc4",
      "incomplete_value": true,
      "site": "004c8bc4",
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
      "definition_site": "004c6994",
      "incomplete_value": true,
      "site": "004c6994",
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
      "004c8b98",
      "READ",
      [
        "storage",
        "00c9c1f0",
        null,
        "pointer"
      ]
    ],
    [
      "004c8b9c",
      "READ",
      [
        "storage",
        "00c9c1f8",
        null,
        "pointer"
      ]
    ],
    [
      "004c8bb0",
      "READ",
      [
        "storage",
        "00c94400",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ],
  "added": [
    [
      "004c8b98",
      "READ",
      [
        "storage",
        "00c9ff10",
        null,
        "pointer"
      ]
    ],
    [
      "004c8b9c",
      "READ",
      [
        "storage",
        "00c9ff18",
        null,
        "pointer"
      ]
    ],
    [
      "004c8bb0",
      "READ",
      [
        "storage",
        "00c98120",
        null,
        "pointer __((offset(0x18)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c695c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c695c) · [`004c6960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c6960) · [`004c6968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6944.md#insn-004c6968)
- 新版 [`004c8b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8b74.md#insn-004c8b8c) · [`004c8b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8b74.md#insn-004c8b90) · [`004c8b98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8b74.md#insn-004c8b98)

~~~diff
- 004c695c ["COPY", "register:40c8:8", ["const:c9c000:8"]]
+ 004c8b8c ["COPY", "register:40c8:8", ["const:c9f000:8"]]
- 004c695c bytes b93e00d0
+ 004c8b8c bytes b93e00f0
- 004c6960 ["COPY", "register:40c0:8", ["const:c9c000:8"]]
+ 004c8b90 ["COPY", "register:40c0:8", ["const:c9f000:8"]]
- 004c6960 bytes b83e00d0
+ 004c8b90 bytes b83e00f0
- 004c6968 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:1f0:8"]]
- 004c6968 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
+ 004c8b98 ["INT_ADD", "tmp:0:8", ["register:40c8:8", "const:f10:8"]]
+ 004c8b98 ["LOAD", "register:40c8:8", ["const:1b1:8", "tmp:0:8"]]
- 004c6968 bytes 39fb40f9
+ 004c8b98 bytes 398b47f9
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58012276377de2bc3b3b098eec870b9a"></a>

### [`004c6d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md) → [`004c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8fa4.md) _ZN5Botan6Filter8set_portEm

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
      "definition_site": "004c9010",
      "incomplete_value": false,
      "site": "004c9018",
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
            "const:dd3:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c6de0",
      "incomplete_value": false,
      "site": "004c6de8",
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
            "const:107:8"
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
      "definition_site": "004c904c",
      "incomplete_value": true,
      "site": "004c9058",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c6e1c",
      "incomplete_value": true,
      "site": "004c6e28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c9048",
      "incomplete_value": false,
      "site": "004c9058",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c6e18",
      "incomplete_value": false,
      "site": "004c6e28",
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
      "004c9010",
      "PARAM",
      [
        "storage",
        "002c1107",
        null,
        "string"
      ]
    ],
    [
      "004c9048",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c904c",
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
      "004c9010",
      "PARAM",
      [
        "storage",
        "002c1dd3",
        null,
        "string"
      ]
    ],
    [
      "004c9048",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c904c",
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

- 旧版 [`004c6de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6de8) · [`004c6e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6e28) · [`004c6dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6d74.md#insn-004c6dd4)
- 新版 [`004c9018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8fa4.md#insn-004c9018) · [`004c9058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8fa4.md#insn-004c9058) · [`004c9004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8fa4.md#insn-004c9004)

~~~diff
- 004c6de8 ["INT_ADD", "register:40f0:8", ["const:4c6de8:8", "const:4:8"]]
- 004c6de8 ["CALL", null, ["callee:00440378:8"]]
+ 004c9018 ["INT_ADD", "register:40f0:8", ["const:4c9018:8", "const:4:8"]]
+ 004c9018 ["CALL", null, ["callee:00440378:8"]]
- 004c6de8 bytes d8dcfd97
+ 004c9018 bytes d8dcfd97
- 004c6e28 ["INT_ADD", "register:40f0:8", ["const:4c6e28:8", "const:4:8"]]
- 004c6e28 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c9058 ["INT_ADD", "register:40f0:8", ["const:4c9058:8", "const:4:8"]]
+ 004c9058 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c6e28 bytes 06491e94
+ 004c9058 bytes c24e1e94
- 004c6dd4 ["INT_ADD", "register:40f0:8", ["const:4c6dd4:8", "const:4:8"]]
- 004c6dd4 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004c9004 ["INT_ADD", "register:40f0:8", ["const:4c9004:8", "const:4:8"]]
+ 004c9004 ["CALL", null, ["callee:00c5cb40:8"]]
- 004c6dd4 bytes 13491e94
+ 004c9004 bytes cf4e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82ad1731d7aca0abf5d6afaa8624bbfd"></a>

### [`004c6eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md) → [`004c90e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c90e4.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10Cipher_DirE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md) · 呼出先 8件 [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5dbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbc0.md) · 呼出先 8件 [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 97.78% / 新版 97.78%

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
      "definition_site": "004c9188",
      "incomplete_value": true,
      "site": "004c9190",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c6f58",
      "incomplete_value": true,
      "site": "004c6f60",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 5,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004c9184",
      "incomplete_value": false,
      "site": "004c9190",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c6f54",
      "incomplete_value": false,
      "site": "004c6f60",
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
      "004c9184",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004c9188",
      "READ",
      [
        "storage",
        "00c9c200",
        null,
        "pointer"
      ]
    ],
    [
      "004c9188",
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
      "004c9184",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004c9188",
      "READ",
      [
        "storage",
        "00c9ff20",
        null,
        "pointer"
      ]
    ],
    [
      "004c9188",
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

- 旧版 [`004c6f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6f60) · [`004c6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6ee0) · [`004c6ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6eb4.md#insn-004c6ef0)
- 新版 [`004c9190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c90e4.md#insn-004c9190) · [`004c9110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c90e4.md#insn-004c9110) · [`004c9120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c90e4.md#insn-004c9120)

~~~diff
- 004c6f60 ["INT_ADD", "register:40f0:8", ["const:4c6f60:8", "const:4:8"]]
- 004c6f60 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004c9190 ["INT_ADD", "register:40f0:8", ["const:4c9190:8", "const:4:8"]]
+ 004c9190 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c6f60 bytes b8481e94
+ 004c9190 bytes 744e1e94
- 004c6ee0 ["INT_ADD", "register:40f0:8", ["const:4c6ee0:8", "const:4:8"]]
- 004c6ee0 ["CALL", null, ["callee:00c5dbd0:8"]]
+ 004c9110 ["INT_ADD", "register:40f0:8", ["const:4c9110:8", "const:4:8"]]
+ 004c9110 ["CALL", null, ["callee:00c5dbd0:8"]]
- 004c6ee0 bytes f44c1e94
+ 004c9110 bytes b0521e94
- 004c6ef0 ["INT_ADD", "register:40f0:8", ["const:4c6ef0:8", "const:4:8"]]
- 004c6ef0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c9120 ["INT_ADD", "register:40f0:8", ["const:4c9120:8", "const:4:8"]]
+ 004c9120 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c6ef0 bytes b4481e94
+ 004c9120 bytes 704e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8503178eab589b8dbbba10a08652762f"></a>

### [`004c6fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md) → [`004c91e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c91e8.md) _ZN5Botan15get_cipher_modeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10Cipher_DirES8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2b0.md) · 呼出先 27件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00459840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00459/00459840.md) [`004d1e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1e94.md) [`004d1f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1f2c.md) [`00547edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547edc.md)
- 新版 呼出元 1件 [`00c5dbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbd0.md) · 呼出先 27件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0045ba70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045b/0045ba70.md) [`004d40c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d40c4.md) [`004d415c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d415c.md) [`0054a10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a10c.md)

変更の種類 constant, operands_and_dependencies, store_destination, store_value

命令の説明率　旧版 97.00% / 新版 97.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `store_destination` 1件, `store_value` 6件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c9248",
      "incomplete_value": true,
      "site": "004c9248",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c7018",
      "incomplete_value": true,
      "site": "004c7018",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004c92a4",
      "incomplete_value": false,
      "site": "004c92b0",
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
      "definition_site": "004c7074",
      "incomplete_value": false,
      "site": "004c7080",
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
    "ordinal": 16,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004c9374",
      "incomplete_value": true,
      "site": "004c9378",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "definition_site": "004c7144",
      "incomplete_value": true,
      "site": "004c7148",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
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
      "004c9240",
      "READ",
      [
        "storage",
        "00c9c208",
        null,
        "pointer"
      ]
    ],
    [
      "004c9248",
      "DATA",
      [
        "storage",
        "00c6b090",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c92b0",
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
      "004c9240",
      "READ",
      [
        "storage",
        "00c9ff28",
        null,
        "pointer"
      ]
    ],
    [
      "004c9248",
      "DATA",
      [
        "storage",
        "00c6e9b0",
        null,
        "undefined1[160]"
      ]
    ],
    [
      "004c92b0",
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

- 旧版 [`004c6ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c6ff4) · [`004c7004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c7004) · [`004c7008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6fb8.md#insn-004c7008)
- 新版 [`004c9224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c91e8.md#insn-004c9224) · [`004c9234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c91e8.md#insn-004c9234) · [`004c9238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c91e8.md#insn-004c9238)

~~~diff
- 004c6ff4 ["INT_ADD", "register:40f0:8", ["const:4c6ff4:8", "const:4:8"]]
- 004c6ff4 ["CALL", null, ["callee:00c5dab0:8"]]
+ 004c9224 ["INT_ADD", "register:40f0:8", ["const:4c9224:8", "const:4:8"]]
+ 004c9224 ["CALL", null, ["callee:00c5dab0:8"]]
- 004c6ff4 bytes 674c1e94
+ 004c9224 bytes 23521e94
- 004c7004 ["INT_ADD", "register:40f0:8", ["const:4c7004:8", "const:4:8"]]
- 004c7004 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c9234 ["INT_ADD", "register:40f0:8", ["const:4c9234:8", "const:4:8"]]
+ 004c9234 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c7004 bytes 6f481e94
+ 004c9234 bytes 2b4e1e94
- 004c7008 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004c9238 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c7008 bytes a83e00b0
+ 004c9238 bytes a83e00d0
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-750b469b6493a768239ed8ec8c064253"></a>

### [`004c7bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md) → [`004c9dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9dec.md) _ZN5Botan11SecureQueue4readEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a320.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`0112b058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0112b/0112b058.md)
- 新版 呼出元 1件 [`00c5dc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc40.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md) [`0115a058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0115a/0115a058.md)

変更の種類 call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.22% / 新版 97.22%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004c9ec0",
      "incomplete_value": true,
      "site": "004c9ec0",
      "value": [
        "LOAD",
        "8",
        [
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
      "definition_site": "004c7c90",
      "incomplete_value": true,
      "site": "004c7c90",
      "value": [
        "LOAD",
        "8",
        [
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
      "004c9eb0",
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
      "004c9eb0",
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

- 旧版 [`004c7c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7c90) · [`004c7bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7bf0) · [`004c7c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7bbc.md#insn-004c7c40)
- 新版 [`004c9ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9dec.md#insn-004c9ec0) · [`004c9e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9dec.md#insn-004c9e20) · [`004c9e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9dec.md#insn-004c9e70)

~~~diff
- 004c7c90 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c7c90 ["INT_ADD", "register:40f0:8", ["const:4c7c90:8", "const:4:8"]]
- 004c7c90 ["CALLIND", null, ["register:0:8"]]
+ 004c9ec0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c9ec0 ["INT_ADD", "register:40f0:8", ["const:4c9ec0:8", "const:4:8"]]
+ 004c9ec0 ["CALLIND", null, ["register:0:8"]]
- 004c7c90 bytes 20013fd6
+ 004c9ec0 bytes 20013fd6
- 004c7bf0 ["COPY", "register:40d0:8", ["const:c68000:8"]]
+ 004c9e20 ["COPY", "register:40d0:8", ["const:c6c000:8"]]
- 004c7bf0 bytes 1a3d00b0
+ 004c9e20 bytes 1a3d00f0
- 004c7c40 ["INT_ADD", "register:40f0:8", ["const:4c7c40:8", "const:4:8"]]
- 004c7c40 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004c9e70 ["INT_ADD", "register:40f0:8", ["const:4c9e70:8", "const:4:8"]]
+ 004c9e70 ["CALL", null, ["callee:00c5cb90:8"]]
- 004c7c40 bytes 8c451e94
+ 004c9e70 bytes 484b1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbe0d025ea3e122a6fd399ba8cc66706"></a>

### [`004c7e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md) → [`004ca068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca068.md) FUN_004ca068

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`004c8f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8f88.md) · 呼出先 3件 [`0054423c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/0054423c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59980.md)
- 新版 呼出元 1件 [`004cb1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb1b8.md) · 呼出先 3件 [`0054646c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/0054646c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2a0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 89.74% / 新版 89.74%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 8件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca140",
      "incomplete_value": false,
      "site": "004ca160",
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
            "const:878:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f10",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:c19:8"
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
      "definition_site": "004ca148",
      "incomplete_value": false,
      "site": "004ca160",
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
            "const:87e:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f18",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:c1f:8"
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
      "definition_site": "004ca150",
      "incomplete_value": false,
      "site": "004ca160",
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
            "const:28b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c7f20",
      "incomplete_value": false,
      "site": "004c7f30",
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
            "const:5c0:8"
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
      "004ca140",
      "PARAM",
      [
        "storage",
        "002a9c19",
        null,
        "string"
      ]
    ],
    [
      "004ca148",
      "PARAM",
      [
        "storage",
        "002a9c1f",
        null,
        "string"
      ]
    ],
    [
      "004ca150",
      "PARAM",
      [
        "storage",
        "002a65c0",
        null,
        null
      ]
    ]
  ],
  "added": [
    [
      "004ca140",
      "PARAM",
      [
        "storage",
        "002aa878",
        null,
        "string"
      ]
    ],
    [
      "004ca148",
      "PARAM",
      [
        "storage",
        "002aa87e",
        null,
        "string"
      ]
    ],
    [
      "004ca150",
      "PARAM",
      [
        "storage",
        "002a728b",
        null,
        null
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c7f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7f30) · [`004c7f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7f68) · [`004c7eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7e38.md#insn-004c7eac)
- 新版 [`004ca160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca068.md#insn-004ca160) · [`004ca198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca068.md#insn-004ca198) · [`004ca0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca068.md#insn-004ca0dc)

~~~diff
- 004c7f30 ["INT_ADD", "register:40f0:8", ["const:4c7f30:8", "const:4:8"]]
- 004c7f30 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004ca160 ["INT_ADD", "register:40f0:8", ["const:4ca160:8", "const:4:8"]]
+ 004ca160 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004c7f30 bytes 94461e94
+ 004ca160 bytes 504c1e94
- 004c7f68 ["INT_ADD", "register:40f0:8", ["const:4c7f68:8", "const:4:8"]]
- 004c7f68 ["CALL", null, ["callee:00c5d2a0:8"]]
+ 004ca198 ["INT_ADD", "register:40f0:8", ["const:4ca198:8", "const:4:8"]]
+ 004ca198 ["CALL", null, ["callee:00c5d2a0:8"]]
- 004c7f68 bytes 86461e94
+ 004ca198 bytes 424c1e94
- 004c7eac ["INT_ADD", "register:40f0:8", ["const:4c7eac:8", "const:4:8"]]
- 004c7eac ["CALL", null, ["callee:0054646c:8"]]
+ 004ca0dc ["INT_ADD", "register:40f0:8", ["const:4ca0dc:8", "const:4:8"]]
+ 004ca0dc ["CALL", null, ["callee:0054646c:8"]]
- 004c7eac bytes e4f00194
+ 004ca0dc bytes e4f00194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd7a48c5cbe97493dd8a122f348376aa"></a>

### [`004c80e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md) → [`004ca318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca318.md) _ZN5Botan4PipeC1EPNS_6FilterES2_S2_S2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5dc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc60.md)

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
      "definition_site": "004ca34c",
      "incomplete_value": true,
      "site": "004ca354",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c811c",
      "incomplete_value": true,
      "site": "004c8124",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004ca338",
      "READ",
      [
        "storage",
        "00c9c230",
        null,
        "pointer"
      ]
    ],
    [
      "004ca354",
      "DATA",
      [
        "storage",
        "00c67d70",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004ca338",
      "READ",
      [
        "storage",
        "00c9ff50",
        null,
        "pointer"
      ]
    ],
    [
      "004ca354",
      "DATA",
      [
        "storage",
        "00c6b690",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c80fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c80fc) · [`004c8108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c8108) · [`004c812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c80e8.md#insn-004c812c)
- 新版 [`004ca32c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca318.md#insn-004ca32c) · [`004ca338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca318.md#insn-004ca338) · [`004ca35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca318.md#insn-004ca35c)

~~~diff
- 004c80fc ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004ca32c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c80fc bytes a83e0090
+ 004ca32c bytes a83e00b0
- 004c8108 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
- 004c8108 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ca338 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f50:8"]]
+ 004ca338 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c8108 bytes 081941f9
+ 004ca338 bytes 08a947f9
- 004c812c ["INT_ADD", "register:40f0:8", ["const:4c812c:8", "const:4:8"]]
- 004c812c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ca35c ["INT_ADD", "register:40f0:8", ["const:4ca35c:8", "const:4:8"]]
+ 004ca35c ["CALL", null, ["callee:00c5cae0:8"]]
- 004c812c bytes 25441e94
+ 004ca35c bytes e1491e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ba553c2b74b8b1c52b0ac78ed00da5b"></a>

### [`004c81a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md) → [`004ca3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca3d8.md) _ZN5Botan4PipeC2ESt16initializer_listIPNS_6FilterEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5dc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc60.md)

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
      "definition_site": "004ca404",
      "incomplete_value": true,
      "site": "004ca408",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c81d4",
      "incomplete_value": true,
      "site": "004c81d8",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "004ca3f4",
      "READ",
      [
        "storage",
        "00c9c230",
        null,
        "pointer"
      ]
    ],
    [
      "004ca408",
      "DATA",
      [
        "storage",
        "00c67d70",
        null,
        "undefined1[80]"
      ]
    ]
  ],
  "added": [
    [
      "004ca3f4",
      "READ",
      [
        "storage",
        "00c9ff50",
        null,
        "pointer"
      ]
    ],
    [
      "004ca408",
      "DATA",
      [
        "storage",
        "00c6b690",
        null,
        "undefined1[80]"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c81b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81b8) · [`004c81c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81c4) · [`004c81e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c81a8.md#insn-004c81e0)
- 新版 [`004ca3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca3d8.md#insn-004ca3e8) · [`004ca3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca3d8.md#insn-004ca3f4) · [`004ca410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca3d8.md#insn-004ca410)

~~~diff
- 004c81b8 ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004ca3e8 ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c81b8 bytes a83e0090
+ 004ca3e8 bytes a83e00b0
- 004c81c4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:230:8"]]
- 004c81c4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ca3f4 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f50:8"]]
+ 004ca3f4 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c81c4 bytes 081941f9
+ 004ca3f4 bytes 08a947f9
- 004c81e0 ["INT_ADD", "register:40f0:8", ["const:4c81e0:8", "const:4:8"]]
- 004c81e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ca410 ["INT_ADD", "register:40f0:8", ["const:4ca410:8", "const:4:8"]]
+ 004ca410 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c81e0 bytes f8431e94
+ 004ca410 bytes b4491e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4db404955eac435b9afede75300fd5ca"></a>

### [`004c8248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md) → [`004ca478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca478.md) _ZN5Botan4Pipe9do_appendEPNS_6FilterE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a340.md) · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5dc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc60.md) · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.96% / 新版 94.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004ca4ac",
      "incomplete_value": true,
      "site": "004ca4b0",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "004c827c",
      "incomplete_value": true,
      "site": "004c8280",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
    "ordinal": 1,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004ca544",
      "incomplete_value": false,
      "site": "004ca54c",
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
            "const:794:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8314",
      "incomplete_value": false,
      "site": "004c831c",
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
            "const:a90:8"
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
      "definition_site": "004ca580",
      "incomplete_value": true,
      "site": "004ca58c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8350",
      "incomplete_value": true,
      "site": "004c835c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004ca4a0",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ],
    [
      "004ca544",
      "PARAM",
      [
        "storage",
        "002b2a90",
        null,
        "string"
      ]
    ],
    [
      "004ca57c",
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
      "004ca4a0",
      "READ",
      [
        "storage",
        "00c9ff58",
        null,
        "pointer"
      ]
    ],
    [
      "004ca544",
      "PARAM",
      [
        "storage",
        "002b3794",
        null,
        "string"
      ]
    ],
    [
      "004ca57c",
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

- 旧版 [`004c831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c831c) · [`004c835c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c835c) · [`004c8380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8248.md#insn-004c8380)
- 新版 [`004ca54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca478.md#insn-004ca54c) · [`004ca58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca478.md#insn-004ca58c) · [`004ca5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca478.md#insn-004ca5b0)

~~~diff
- 004c831c ["INT_ADD", "register:40f0:8", ["const:4c831c:8", "const:4:8"]]
- 004c831c ["CALL", null, ["callee:00440378:8"]]
+ 004ca54c ["INT_ADD", "register:40f0:8", ["const:4ca54c:8", "const:4:8"]]
+ 004ca54c ["CALL", null, ["callee:00440378:8"]]
- 004c831c bytes 8bd7fd97
+ 004ca54c bytes 8bd7fd97
- 004c835c ["INT_ADD", "register:40f0:8", ["const:4c835c:8", "const:4:8"]]
- 004c835c ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ca58c ["INT_ADD", "register:40f0:8", ["const:4ca58c:8", "const:4:8"]]
+ 004ca58c ["CALL", null, ["callee:00c5cb60:8"]]
- 004c835c bytes b9431e94
+ 004ca58c bytes 75491e94
- 004c8380 ["INT_ADD", "register:40f0:8", ["const:4c8380:8", "const:4:8"]]
- 004c8380 ["CALL", null, ["callee:00440378:8"]]
+ 004ca5b0 ["INT_ADD", "register:40f0:8", ["const:4ca5b0:8", "const:4:8"]]
+ 004ca5b0 ["CALL", null, ["callee:00440378:8"]]
- 004c8380 bytes 72d7fd97
+ 004ca5b0 bytes 72d7fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d906e2188e3d5c6c1f624b9c38d193b"></a>

### [`004c8508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md) → [`004ca738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca738.md) _ZN5Botan4Pipe8destructEPNS_6FilterE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md) · 呼出先 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)
- 新版 呼出元 1件 [`00c5dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc70.md) · 呼出先 1件 [`00c5dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc70.md)

変更の種類 branch_value, constant, operands_and_dependencies

命令の説明率　旧版 88.89% / 新版 88.89%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004ca760",
      "incomplete_value": true,
      "site": "004ca764",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "004c8530",
      "incomplete_value": true,
      "site": "004c8534",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "004ca754",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca754",
      "READ",
      [
        "storage",
        "00c9ff58",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c851c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c851c) · [`004c8524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c8524) · [`004c8554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8508.md#insn-004c8554)
- 新版 [`004ca74c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca738.md#insn-004ca74c) · [`004ca754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca738.md#insn-004ca754) · [`004ca784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca738.md#insn-004ca784)

~~~diff
- 004c851c ["COPY", "register:4040:8", ["const:c9c000:8"]]
+ 004ca74c ["COPY", "register:4040:8", ["const:c9f000:8"]]
- 004c851c bytes a83e0090
+ 004ca74c bytes a83e00b0
- 004c8524 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:238:8"]]
- 004c8524 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
+ 004ca754 ["INT_ADD", "tmp:0:8", ["register:4040:8", "const:f58:8"]]
+ 004ca754 ["LOAD", "register:4040:8", ["const:1b1:8", "tmp:0:8"]]
- 004c8524 bytes 081d41f9
+ 004ca754 bytes 08ad47f9
- 004c8554 ["INT_ADD", "register:40f0:8", ["const:4c8554:8", "const:4:8"]]
- 004c8554 ["CALL", null, ["callee:00c5dc70:8"]]
+ 004ca784 ["INT_ADD", "register:40f0:8", ["const:4ca784:8", "const:4:8"]]
+ 004ca784 ["CALL", null, ["callee:00c5dc70:8"]]
- 004c8554 bytes 7f471e94
+ 004ca784 bytes 3b4d1e94
~~~


<a id="compare-cecb34c6a4dd82c195a9bef6f65a5426"></a>

### [`004c8608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md) → [`004ca838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca838.md) _ZNK5Botan4Pipe9remainingEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md) · 呼出先 5件 [`004c9a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9a7c.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 1件 [`00c5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc90.md) · 呼出先 5件 [`004cbcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cbcac.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, store_value

命令の説明率　旧版 94.87% / 新版 94.87%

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
      "definition_site": "004ca86c",
      "incomplete_value": true,
      "site": "004ca86c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:b0f:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c863c",
      "incomplete_value": true,
      "site": "004c863c",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:d50:8"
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
      "definition_site": "004ca960",
      "incomplete_value": true,
      "site": "004ca968",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:f60:8"
              ]
            ]
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8730",
      "incomplete_value": true,
      "site": "004c8738",
      "value": [
        "LOAD",
        "8",
        [
          [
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
                "const:240:8"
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
      "definition_site": "004ca95c",
      "incomplete_value": false,
      "site": "004ca968",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c872c",
      "incomplete_value": false,
      "site": "004c8738",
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
      "004ca858",
      "READ",
      [
        "storage",
        "002b4d50",
        null,
        "string"
      ]
    ],
    [
      "004ca95c",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004ca960",
      "READ",
      [
        "storage",
        "00c9c240",
        null,
        "pointer"
      ]
    ]
  ],
  "added": [
    [
      "004ca858",
      "READ",
      [
        "storage",
        "002b5b0f",
        null,
        "string"
      ]
    ],
    [
      "004ca95c",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004ca960",
      "READ",
      [
        "storage",
        "00c9ff60",
        null,
        "pointer"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c8738) · [`004c861c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c861c) · [`004c8620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8608.md#insn-004c8620)
- 新版 [`004ca968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca838.md#insn-004ca968) · [`004ca84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca838.md#insn-004ca84c) · [`004ca850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca838.md#insn-004ca850)

~~~diff
- 004c8738 ["INT_ADD", "register:40f0:8", ["const:4c8738:8", "const:4:8"]]
- 004c8738 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004ca968 ["INT_ADD", "register:40f0:8", ["const:4ca968:8", "const:4:8"]]
+ 004ca968 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8738 bytes c2421e94
+ 004ca968 bytes 7e481e94
- 004c861c ["COPY", "register:4050:8", ["const:2b4000:8"]]
+ 004ca84c ["COPY", "register:4050:8", ["const:2b5000:8"]]
- 004c861c bytes 6aefff90
+ 004ca84c bytes 4aeffff0
- 004c8620 ["COPY", "tmp:0:8", ["const:d50:8"]]
- 004c8620 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
- 004c8620 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
- 004c8620 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
+ 004ca850 ["COPY", "tmp:0:8", ["const:b0f:8"]]
+ 004ca850 ["INT_CARRY", "register:105:1", ["register:4050:8", "tmp:0:8"]]
+ 004ca850 ["INT_SCARRY", "register:106:1", ["register:4050:8", "tmp:0:8"]]
+ 004ca850 ["INT_ADD", "tmp:1:8", ["register:4050:8", "tmp:0:8"]]
- 004c8620 bytes 4a413591
+ 004ca850 bytes 4a3d2c91
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be4ef3bca904b7d12ae7f56dfabef69e"></a>

### [`004c8780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md) → [`004ca9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca9b0.md) _ZN5Botan4Pipe15set_default_msgEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.83% / 新版 95.83%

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
      "definition_site": "004caa20",
      "incomplete_value": false,
      "site": "004caa28",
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
            "const:884:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c87f0",
      "incomplete_value": false,
      "site": "004c87f8",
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
            "const:bc2:8"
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
      "definition_site": "004caa5c",
      "incomplete_value": true,
      "site": "004caa68",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c882c",
      "incomplete_value": true,
      "site": "004c8838",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004caa58",
      "incomplete_value": false,
      "site": "004caa68",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c8828",
      "incomplete_value": false,
      "site": "004c8838",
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
      "004caa20",
      "PARAM",
      [
        "storage",
        "002b1bc2",
        null,
        "string"
      ]
    ],
    [
      "004caa58",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004caa5c",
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
      "004caa20",
      "PARAM",
      [
        "storage",
        "002b2884",
        null,
        "string"
      ]
    ],
    [
      "004caa58",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004caa5c",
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

- 旧版 [`004c87f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c87f8) · [`004c8838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c8838) · [`004c87e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8780.md#insn-004c87e4)
- 新版 [`004caa28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca9b0.md#insn-004caa28) · [`004caa68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca9b0.md#insn-004caa68) · [`004caa14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca9b0.md#insn-004caa14)

~~~diff
- 004c87f8 ["INT_ADD", "register:40f0:8", ["const:4c87f8:8", "const:4:8"]]
- 004c87f8 ["CALL", null, ["callee:00440378:8"]]
+ 004caa28 ["INT_ADD", "register:40f0:8", ["const:4caa28:8", "const:4:8"]]
+ 004caa28 ["CALL", null, ["callee:00440378:8"]]
- 004c87f8 bytes 54d6fd97
+ 004caa28 bytes 54d6fd97
- 004c8838 ["INT_ADD", "register:40f0:8", ["const:4c8838:8", "const:4:8"]]
- 004c8838 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004caa68 ["INT_ADD", "register:40f0:8", ["const:4caa68:8", "const:4:8"]]
+ 004caa68 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8838 bytes 82421e94
+ 004caa68 bytes 3e481e94
- 004c87e4 ["INT_ADD", "register:40f0:8", ["const:4c87e4:8", "const:4:8"]]
- 004c87e4 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004caa14 ["INT_ADD", "register:40f0:8", ["const:4caa14:8", "const:4:8"]]
+ 004caa14 ["CALL", null, ["callee:00c5cb40:8"]]
- 004c87e4 bytes 8f421e94
+ 004caa14 bytes 4b481e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ce592931ecdb6b29b2c49d82998f81a"></a>

### [`004c88e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md) → [`004cab10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cab10.md) _ZN5Botan4Pipe9start_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `instruction_positions_unresolved`

- 旧版 呼出元 1件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) · 呼出先 10件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00543fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fcc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) · 呼出先 10件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`005461fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies, operation_sequence, store_value

命令の説明率　旧版 89.33% / 新版 89.33%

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
      "definition_site": "004cab64",
      "incomplete_value": true,
      "site": "004cab68",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c8934",
      "incomplete_value": true,
      "site": "004c8938",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "confidence": "bounded",
    "kind": "store_value",
    "new": {
      "definition_site": "004cab88",
      "incomplete_value": false,
      "site": "004cab94",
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
            "const:7a8:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8958",
      "incomplete_value": false,
      "site": "004c8964",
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
            "const:e88:8"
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
      "definition_site": "004cabf0",
      "incomplete_value": false,
      "site": "004cabf8",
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
            "const:49b:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c89c0",
      "incomplete_value": false,
      "site": "004c89c8",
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
            "const:85d:8"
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
      "004cab5c",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004cab68",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cab94",
      "DATA",
      [
        "storage",
        "00c67e88",
        null,
        "undefined *"
      ]
    ]
  ],
  "added": [
    [
      "004cab5c",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004cab68",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cab94",
      "DATA",
      [
        "storage",
        "00c6b7a8",
        null,
        "undefined *"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c89c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c89c8) · [`004c8a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c8a04) · [`004c891c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c88e0.md#insn-004c891c)
- 新版 [`004cabf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cab10.md#insn-004cabf8) · [`004cac34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cab10.md#insn-004cac34) · [`004cab4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cab10.md#insn-004cab4c)

~~~diff
- 004c89c8 ["INT_ADD", "register:40f0:8", ["const:4c89c8:8", "const:4:8"]]
- 004c89c8 ["CALL", null, ["callee:00440378:8"]]
+ 004cabf8 ["INT_ADD", "register:40f0:8", ["const:4cabf8:8", "const:4:8"]]
+ 004cabf8 ["CALL", null, ["callee:00440378:8"]]
- 004c89c8 bytes e0d5fd97
+ 004cabf8 bytes e0d5fd97
- 004c8a04 ["INT_ADD", "register:40f0:8", ["const:4c8a04:8", "const:4:8"]]
- 004c8a04 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cac34 ["INT_ADD", "register:40f0:8", ["const:4cac34:8", "const:4:8"]]
+ 004cac34 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8a04 bytes 0f421e94
+ 004cac34 bytes cb471e94
- 004c891c ["INT_ADD", "register:40f0:8", ["const:4c891c:8", "const:4:8"]]
- 004c891c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004cab4c ["INT_ADD", "register:40f0:8", ["const:4cab4c:8", "const:4:8"]]
+ 004cab4c ["CALL", null, ["callee:00c5cae0:8"]]
- 004c891c bytes 29421e94
+ 004cab4c bytes e5471e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8ee74c6839c414748afc0b2718f03d2e"></a>

### [`004c8a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md) → [`004cacb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cacb0.md) _ZN5Botan4Pipe5writeEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 1件 [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md) · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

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
      "definition_site": "004cad1c",
      "incomplete_value": false,
      "site": "004cad24",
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
            "const:ceb:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c8aec",
      "incomplete_value": false,
      "site": "004c8af4",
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
            "const:6b:8"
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
      "definition_site": "004cad58",
      "incomplete_value": true,
      "site": "004cad64",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8b28",
      "incomplete_value": true,
      "site": "004c8b34",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cad54",
      "incomplete_value": false,
      "site": "004cad64",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c8b24",
      "incomplete_value": false,
      "site": "004c8b34",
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
      "004cad1c",
      "PARAM",
      [
        "storage",
        "002a106b",
        null,
        "string"
      ]
    ],
    [
      "004cad54",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cad58",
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
      "004cad1c",
      "PARAM",
      [
        "storage",
        "002a1ceb",
        null,
        "string"
      ]
    ],
    [
      "004cad54",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004cad58",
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

- 旧版 [`004c8af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8af4) · [`004c8b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8b34) · [`004c8ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8a80.md#insn-004c8ae0)
- 新版 [`004cad24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cacb0.md#insn-004cad24) · [`004cad64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cacb0.md#insn-004cad64) · [`004cad10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cacb0.md#insn-004cad10)

~~~diff
- 004c8af4 ["INT_ADD", "register:40f0:8", ["const:4c8af4:8", "const:4:8"]]
- 004c8af4 ["CALL", null, ["callee:00440378:8"]]
+ 004cad24 ["INT_ADD", "register:40f0:8", ["const:4cad24:8", "const:4:8"]]
+ 004cad24 ["CALL", null, ["callee:00440378:8"]]
- 004c8af4 bytes 95d5fd97
+ 004cad24 bytes 95d5fd97
- 004c8b34 ["INT_ADD", "register:40f0:8", ["const:4c8b34:8", "const:4:8"]]
- 004c8b34 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cad64 ["INT_ADD", "register:40f0:8", ["const:4cad64:8", "const:4:8"]]
+ 004cad64 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8b34 bytes c3411e94
+ 004cad64 bytes 7f471e94
- 004c8ae0 ["INT_ADD", "register:40f0:8", ["const:4c8ae0:8", "const:4:8"]]
- 004c8ae0 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004cad10 ["INT_ADD", "register:40f0:8", ["const:4cad10:8", "const:4:8"]]
+ 004cad10 ["CALL", null, ["callee:00c5cb40:8"]]
- 004c8ae0 bytes d0411e94
+ 004cad10 bytes 8c471e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56229589ef7386b60b14832d3d051533"></a>

### [`004c8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md) → [`004cadb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cadb8.md) _ZN5Botan4Pipe7end_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 1件 [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md) · 呼出先 12件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`004c7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md) · 呼出先 12件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`004ca200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 branch_value, call_argument_candidate, call_target, constant, operands_and_dependencies, store_condition, store_value

命令の説明率　旧版 93.75% / 新版 93.75%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `branch_value` 1件, `call_argument_candidate` 2件, `store_condition` 1件

アドレスに依存する影響 `call_argument_candidate` 1件, `call_target` 1件, `store_value` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "store_value",
    "new": {
      "definition_site": "004cae20",
      "incomplete_value": true,
      "site": "004cae24",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
      "definition_site": "004c8bf0",
      "incomplete_value": true,
      "site": "004c8bf4",
      "value": [
        "INT_ADD",
        "8",
        [
          [
            "LOAD",
            "8",
            [
              [
                "leaf",
                "const:1b1:8"
              ],
              "INT_ADD"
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
    "kind": "branch_value",
    "new": {
      "definition_site": "004cae10",
      "incomplete_value": true,
      "site": "004cae10",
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
      "definition_site": "004c8be0",
      "incomplete_value": true,
      "site": "004c8be0",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004cae58",
      "incomplete_value": true,
      "site": "004cae58",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8c28",
      "incomplete_value": true,
      "site": "004c8c28",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004cae18",
      "READ",
      [
        "storage",
        "00c9c1a0",
        null,
        "pointer"
      ]
    ],
    [
      "004cae24",
      "DATA",
      [
        "storage",
        "00c67d08",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cae48",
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
      "004cae18",
      "READ",
      [
        "storage",
        "00c9fec0",
        null,
        "pointer"
      ]
    ],
    [
      "004cae24",
      "DATA",
      [
        "storage",
        "00c6b628",
        null,
        "undefined1[80]"
      ]
    ],
    [
      "004cae48",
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

- 旧版 [`004c8c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8c28) · [`004c8c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8c84) · [`004c8cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md#insn-004c8cc0)
- 新版 [`004cae58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cadb8.md#insn-004cae58) · [`004caeb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cadb8.md#insn-004caeb4) · [`004caef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cadb8.md#insn-004caef0)

~~~diff
- 004c8c28 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c8c28 ["INT_ADD", "register:40f0:8", ["const:4c8c28:8", "const:4:8"]]
- 004c8c28 ["CALLIND", null, ["register:0:8"]]
+ 004cae58 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cae58 ["INT_ADD", "register:40f0:8", ["const:4cae58:8", "const:4:8"]]
+ 004cae58 ["CALLIND", null, ["register:0:8"]]
- 004c8c28 bytes 20013fd6
+ 004cae58 bytes 20013fd6
- 004c8c84 ["INT_ADD", "register:40f0:8", ["const:4c8c84:8", "const:4:8"]]
- 004c8c84 ["CALL", null, ["callee:00440378:8"]]
+ 004caeb4 ["INT_ADD", "register:40f0:8", ["const:4caeb4:8", "const:4:8"]]
+ 004caeb4 ["CALL", null, ["callee:00440378:8"]]
- 004c8c84 bytes 31d5fd97
+ 004caeb4 bytes 31d5fd97
- 004c8cc0 ["INT_ADD", "register:40f0:8", ["const:4c8cc0:8", "const:4:8"]]
- 004c8cc0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004caef0 ["INT_ADD", "register:40f0:8", ["const:4caef0:8", "const:4:8"]]
+ 004caef0 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8cc0 bytes 60411e94
+ 004caef0 bytes 1c471e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-524b39fea155f7061f8d391feb629ee2"></a>

### [`004c8e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md) → [`004cb054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb054.md) _ZN5Botan4Pipe5writeERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3d0.md) · 呼出先 9件 [`00c38eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c38/00c38eb8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) [`00c59240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59240.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)
- 新版 呼出元 1件 [`00c5dcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcf0.md) · 呼出先 9件 [`00c3c7f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c3c/00c3c7f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md) [`00c5cb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb60.md) [`00c5d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2b0.md)

変更の種類 call_argument_candidate, call_target, constant, operands_and_dependencies

命令の説明率　旧版 97.30% / 新版 97.30%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 2件

アドレスに依存する影響 `call_target` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "call_target",
    "new": {
      "definition_site": "004cb110",
      "incomplete_value": true,
      "site": "004cb110",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8ee0",
      "incomplete_value": true,
      "site": "004c8ee0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cb16c",
      "incomplete_value": true,
      "site": "004cb174",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8f3c",
      "incomplete_value": true,
      "site": "004c8f44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
    "ordinal": 8,
    "slot": 2
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cb170",
      "incomplete_value": true,
      "site": "004cb174",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c8f40",
      "incomplete_value": true,
      "site": "004c8f44",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "004cb0fc",
      "READ",
      [
        "storage",
        "00c68a68",
        null,
        "pointer"
      ]
    ],
    [
      "004cb16c",
      "READ",
      [
        "storage",
        "00c9c118",
        null,
        "pointer"
      ]
    ],
    [
      "004cb16c",
      "PARAM",
      [
        "storage",
        "00c979c8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ],
  "added": [
    [
      "004cb0fc",
      "READ",
      [
        "storage",
        "00c6c388",
        null,
        "pointer"
      ]
    ],
    [
      "004cb16c",
      "READ",
      [
        "storage",
        "00c9fe38",
        null,
        "pointer"
      ]
    ],
    [
      "004cb16c",
      "PARAM",
      [
        "storage",
        "00c9b6e8",
        "_ZTISt9bad_alloc",
        "pointer __((offset(0x10)))"
      ]
    ]
  ]
}
~~~


#### 変更候補の命令位置

- 旧版 [`004c8ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8ee0) · [`004c8f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8f44) · [`004c8e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8e24.md#insn-004c8e64)
- 新版 [`004cb110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb054.md#insn-004cb110) · [`004cb174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb054.md#insn-004cb174) · [`004cb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb054.md#insn-004cb094)

~~~diff
- 004c8ee0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c8ee0 ["INT_ADD", "register:40f0:8", ["const:4c8ee0:8", "const:4:8"]]
- 004c8ee0 ["CALLIND", null, ["register:0:8"]]
+ 004cb110 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cb110 ["INT_ADD", "register:40f0:8", ["const:4cb110:8", "const:4:8"]]
+ 004cb110 ["CALLIND", null, ["register:0:8"]]
- 004c8ee0 bytes 20013fd6
+ 004cb110 bytes 20013fd6
- 004c8f44 ["INT_ADD", "register:40f0:8", ["const:4c8f44:8", "const:4:8"]]
- 004c8f44 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cb174 ["INT_ADD", "register:40f0:8", ["const:4cb174:8", "const:4:8"]]
+ 004cb174 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c8f44 bytes bf401e94
+ 004cb174 bytes 7b461e94
- 004c8e64 ["INT_ADD", "register:40f0:8", ["const:4c8e64:8", "const:4:8"]]
- 004c8e64 ["CALL", null, ["callee:00c5d680:8"]]
+ 004cb094 ["INT_ADD", "register:40f0:8", ["const:4cb094:8", "const:4:8"]]
+ 004cb094 ["CALL", null, ["callee:00c5d680:8"]]
- 004c8e64 bytes bf431e94
+ 004cb094 bytes 7b491e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-617b531d46290b7ca8888f356283110f"></a>

### [`004c90d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md) → [`004cb308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb308.md) _ZN5Botan4Pipe13append_filterEPNS_6FilterE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.65% / 新版 95.65%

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
      "definition_site": "004cb370",
      "incomplete_value": false,
      "site": "004cb378",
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
            "const:155:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c9140",
      "incomplete_value": false,
      "site": "004c9148",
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
            "const:4ab:8"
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
      "definition_site": "004cb3ac",
      "incomplete_value": true,
      "site": "004cb3b8",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c917c",
      "incomplete_value": true,
      "site": "004c9188",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004cb3a8",
      "incomplete_value": false,
      "site": "004cb3b8",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c9178",
      "incomplete_value": false,
      "site": "004c9188",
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
      "004cb370",
      "PARAM",
      [
        "storage",
        "002a54ab",
        null,
        "string"
      ]
    ],
    [
      "004cb3a8",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cb3ac",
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
      "004cb370",
      "PARAM",
      [
        "storage",
        "002a6155",
        null,
        "string"
      ]
    ],
    [
      "004cb3a8",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004cb3ac",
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

- 旧版 [`004c9148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9148) · [`004c9188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9188) · [`004c9134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c90d8.md#insn-004c9134)
- 新版 [`004cb378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb308.md#insn-004cb378) · [`004cb3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb308.md#insn-004cb3b8) · [`004cb364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb308.md#insn-004cb364)

~~~diff
- 004c9148 ["INT_ADD", "register:40f0:8", ["const:4c9148:8", "const:4:8"]]
- 004c9148 ["CALL", null, ["callee:00440378:8"]]
+ 004cb378 ["INT_ADD", "register:40f0:8", ["const:4cb378:8", "const:4:8"]]
+ 004cb378 ["CALL", null, ["callee:00440378:8"]]
- 004c9148 bytes 00d4fd97
+ 004cb378 bytes 00d4fd97
- 004c9188 ["INT_ADD", "register:40f0:8", ["const:4c9188:8", "const:4:8"]]
- 004c9188 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cb3b8 ["INT_ADD", "register:40f0:8", ["const:4cb3b8:8", "const:4:8"]]
+ 004cb3b8 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c9188 bytes 2e401e94
+ 004cb3b8 bytes ea451e94
- 004c9134 ["INT_ADD", "register:40f0:8", ["const:4c9134:8", "const:4:8"]]
- 004c9134 ["CALL", null, ["callee:00c5cb40:8"]]
+ 004cb364 ["INT_ADD", "register:40f0:8", ["const:4cb364:8", "const:4:8"]]
+ 004cb364 ["CALL", null, ["callee:00c5cb40:8"]]
- 004c9134 bytes 3b401e94
+ 004cb364 bytes f7451e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-160087d8fd662540bd3eae1a0680cd7d"></a>

### [`004c91dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md) → [`004cb40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb40c.md) _ZN5Botan4Pipe7prependEPNS_6FilterE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 branch_value, call_argument_candidate, constant, operands_and_dependencies, store_condition

命令の説明率　旧版 94.96% / 新版 94.96%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

優先判定に残った影響 `call_argument_candidate` 6件

アドレスに依存する影響 `branch_value` 1件, `call_argument_candidate` 3件, `store_condition` 1件

~~~json
[
  {
    "confidence": "limited",
    "kind": "branch_value",
    "new": {
      "definition_site": "004cb448",
      "incomplete_value": true,
      "site": "004cb44c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
      "definition_site": "004c9218",
      "incomplete_value": true,
      "site": "004c921c",
      "value": [
        "INT_EQUAL",
        "1",
        [
          [
            "INT_SUB",
            "8",
            [
              "LOAD",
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
    "ordinal": 2,
    "slot": 0
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cb4d8",
      "incomplete_value": false,
      "site": "004cb4e0",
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
            "const:e23:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c92a8",
      "incomplete_value": false,
      "site": "004c92b0",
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
            "const:43:8"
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
      "definition_site": "004cb514",
      "incomplete_value": true,
      "site": "004cb520",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c92e4",
      "incomplete_value": true,
      "site": "004c92f0",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  }
]
~~~


参照の変更（対応した命令位置）

~~~json
{
  "removed": [
    [
      "004cb43c",
      "READ",
      [
        "storage",
        "00c9c238",
        null,
        "pointer"
      ]
    ],
    [
      "004cb4d8",
      "PARAM",
      [
        "storage",
        "002b6043",
        null,
        "string"
      ]
    ],
    [
      "004cb510",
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
      "004cb43c",
      "READ",
      [
        "storage",
        "00c9ff58",
        null,
        "pointer"
      ]
    ],
    [
      "004cb4d8",
      "PARAM",
      [
        "storage",
        "002b6e23",
        null,
        "string"
      ]
    ],
    [
      "004cb510",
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

- 旧版 [`004c92b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c92b0) · [`004c92f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c92f0) · [`004c9314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c91dc.md#insn-004c9314)
- 新版 [`004cb4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb40c.md#insn-004cb4e0) · [`004cb520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb40c.md#insn-004cb520) · [`004cb544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb40c.md#insn-004cb544)

~~~diff
- 004c92b0 ["INT_ADD", "register:40f0:8", ["const:4c92b0:8", "const:4:8"]]
- 004c92b0 ["CALL", null, ["callee:00440378:8"]]
+ 004cb4e0 ["INT_ADD", "register:40f0:8", ["const:4cb4e0:8", "const:4:8"]]
+ 004cb4e0 ["CALL", null, ["callee:00440378:8"]]
- 004c92b0 bytes a6d3fd97
+ 004cb4e0 bytes a6d3fd97
- 004c92f0 ["INT_ADD", "register:40f0:8", ["const:4c92f0:8", "const:4:8"]]
- 004c92f0 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cb520 ["INT_ADD", "register:40f0:8", ["const:4cb520:8", "const:4:8"]]
+ 004cb520 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c92f0 bytes d43f1e94
+ 004cb520 bytes 90451e94
- 004c9314 ["INT_ADD", "register:40f0:8", ["const:4c9314:8", "const:4:8"]]
- 004c9314 ["CALL", null, ["callee:00440378:8"]]
+ 004cb544 ["INT_ADD", "register:40f0:8", ["const:4cb544:8", "const:4:8"]]
+ 004cb544 ["CALL", null, ["callee:00440378:8"]]
- 004c9314 bytes 8dd3fd97
+ 004cb544 bytes 8dd3fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9063e827fb08cc83fbb3c4e2d80dbf6e"></a>

### [`004c9414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md) → [`004cb644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb644.md) _ZN5Botan4Pipe3popEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `changed` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043e148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043e148.md) [`004aefd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004aefd4.md) [`00535bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535bd8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00440378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00440/00440378.md) [`004b1204`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1204.md) [`00537e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00537/00537e08.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb40.md)

変更の種類 call_argument_candidate, constant, operands_and_dependencies

命令の説明率　旧版 95.40% / 新版 95.40%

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
      "definition_site": "004cb6f0",
      "incomplete_value": false,
      "site": "004cb6f8",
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
            "const:1b4:8"
          ]
        ]
      ]
    },
    "old": {
      "definition_site": "004c94c0",
      "incomplete_value": false,
      "site": "004c94c8",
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
            "const:50a:8"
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
      "definition_site": "004cb72c",
      "incomplete_value": true,
      "site": "004cb738",
      "value": [
        "LOAD",
        "8",
        [
          [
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
      "definition_site": "004c94fc",
      "incomplete_value": true,
      "site": "004c9508",
      "value": [
        "LOAD",
        "8",
        [
          [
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
  },
  {
    "confidence": "limited",
    "kind": "call_argument_candidate",
    "new": {
      "definition_site": "004cb728",
      "incomplete_value": false,
      "site": "004cb738",
      "value": [
        "leaf",
        "const:537e08:8"
      ]
    },
    "old": {
      "definition_site": "004c94f8",
      "incomplete_value": false,
      "site": "004c9508",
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
      "004cb6f0",
      "PARAM",
      [
        "storage",
        "002a550a",
        null,
        "string"
      ]
    ],
    [
      "004cb728",
      "PARAM",
      [
        "storage",
        "00535bd8",
        null,
        null
      ]
    ],
    [
      "004cb72c",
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
      "004cb6f0",
      "PARAM",
      [
        "storage",
        "002a61b4",
        null,
        "string"
      ]
    ],
    [
      "004cb728",
      "PARAM",
      [
        "storage",
        "00537e08",
        null,
        null
      ]
    ],
    [
      "004cb72c",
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

- 旧版 [`004c94c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c94c8) · [`004c9508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c9508) · [`004c952c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9414.md#insn-004c952c)
- 新版 [`004cb6f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb644.md#insn-004cb6f8) · [`004cb738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb644.md#insn-004cb738) · [`004cb75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb644.md#insn-004cb75c)

~~~diff
- 004c94c8 ["INT_ADD", "register:40f0:8", ["const:4c94c8:8", "const:4:8"]]
- 004c94c8 ["CALL", null, ["callee:00440378:8"]]
+ 004cb6f8 ["INT_ADD", "register:40f0:8", ["const:4cb6f8:8", "const:4:8"]]
+ 004cb6f8 ["CALL", null, ["callee:00440378:8"]]
- 004c94c8 bytes 20d3fd97
+ 004cb6f8 bytes 20d3fd97
- 004c9508 ["INT_ADD", "register:40f0:8", ["const:4c9508:8", "const:4:8"]]
- 004c9508 ["CALL", null, ["callee:00c5cb60:8"]]
+ 004cb738 ["INT_ADD", "register:40f0:8", ["const:4cb738:8", "const:4:8"]]
+ 004cb738 ["CALL", null, ["callee:00c5cb60:8"]]
- 004c9508 bytes 4e3f1e94
+ 004cb738 bytes 0a451e94
- 004c952c ["INT_ADD", "register:40f0:8", ["const:4c952c:8", "const:4:8"]]
- 004c952c ["CALL", null, ["callee:00440378:8"]]
+ 004cb75c ["INT_ADD", "register:40f0:8", ["const:4cb75c:8", "const:4:8"]]
+ 004cb75c ["CALL", null, ["callee:00440378:8"]]
- 004c952c bytes 07d3fd97
+ 004cb75c bytes 07d3fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

