# v16.0.4 → v16.1.0 · 要調査の変更候補 (5)

[一覧の目次](README.md)

<a id="compare-002174d201ccfcb767da028e6eda22ee"></a>

### [`00493298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md) → [`004954c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004954c8.md) FUN_004954c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 24件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007af314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af314.md) [`007af8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af8cc.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 5件 [`00493378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 22件 [`004850ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00485/004850ac.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) [`007b276c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b2/007b276c.md) [`007d0e38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007d0/007d0e38.md) [`008183bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00818/008183bc.md) · 呼出先 5件 [`004955a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004955a8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004932d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-004932d8) · [`004932ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-004932ec) · [`00493300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-00493300)
- 新版 [`00495508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004954c8.md#insn-00495508) · [`0049551c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004954c8.md#insn-0049551c) · [`00495530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/004954c8.md#insn-00495530)

~~~diff
- 004932d8 ["INT_ADD", "register:40f0:8", ["const:4932d8:8", "const:4:8"]]
- 004932d8 ["CALL", null, ["callee:004955a8:8"]]
+ 00495508 ["INT_ADD", "register:40f0:8", ["const:495508:8", "const:4:8"]]
+ 00495508 ["CALL", null, ["callee:004955a8:8"]]
- 004932d8 bytes 28000094
+ 00495508 bytes 28000094
- 004932ec ["INT_ADD", "register:40f0:8", ["const:4932ec:8", "const:4:8"]]
- 004932ec ["CALL", null, ["callee:00c58950:8"]]
+ 0049551c ["INT_ADD", "register:40f0:8", ["const:49551c:8", "const:4:8"]]
+ 0049551c ["CALL", null, ["callee:00c58950:8"]]
- 004932ec bytes 4d071f94
+ 0049551c bytes 0d0d1f94
- 00493300 ["INT_ADD", "register:40f0:8", ["const:493300:8", "const:4:8"]]
- 00493300 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00495530 ["INT_ADD", "register:40f0:8", ["const:495530:8", "const:4:8"]]
+ 00495530 ["CALL", null, ["callee:00c5cb00:8"]]
- 00493300 bytes b8171f94
+ 00495530 bytes 741d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9af9ff9ecb051202e4edd9c2bce85b82"></a>

### [`00493a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md) → [`00495c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495c30.md) FUN_00495c30

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 16件 [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 5件 [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 16件 [`005b3de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3de4.md) [`005b41b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b41b0.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00615498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00615/00615498.md) [`0076c270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0076c/0076c270.md) · 呼出先 5件 [`00552fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00552/00552fb0.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a44) · [`00493a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a70) · [`00493a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a80)
- 新版 [`00495c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495c30.md#insn-00495c74) · [`00495ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495c30.md#insn-00495ca0) · [`00495cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495c30.md#insn-00495cb0)

~~~diff
- 00493a44 ["INT_ADD", "register:40f0:8", ["const:493a44:8", "const:4:8"]]
- 00493a44 ["CALL", null, ["callee:00552fb0:8"]]
+ 00495c74 ["INT_ADD", "register:40f0:8", ["const:495c74:8", "const:4:8"]]
+ 00495c74 ["CALL", null, ["callee:00552fb0:8"]]
- 00493a44 bytes cff40294
+ 00495c74 bytes cff40294
- 00493a70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00493a70 ["INT_ADD", "register:40f0:8", ["const:493a70:8", "const:4:8"]]
- 00493a70 ["CALLIND", null, ["register:0:8"]]
+ 00495ca0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495ca0 ["INT_ADD", "register:40f0:8", ["const:495ca0:8", "const:4:8"]]
+ 00495ca0 ["CALLIND", null, ["register:0:8"]]
- 00493a70 bytes 00013fd6
+ 00495ca0 bytes 00013fd6
- 00493a80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00493a80 ["INT_ADD", "register:40f0:8", ["const:493a80:8", "const:4:8"]]
- 00493a80 ["CALLIND", null, ["register:0:8"]]
+ 00495cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495cb0 ["INT_ADD", "register:40f0:8", ["const:495cb0:8", "const:4:8"]]
+ 00495cb0 ["CALLIND", null, ["register:0:8"]]
- 00493a80 bytes 00013fd6
+ 00495cb0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8834d5203f0c4cf9a1c7027133c2e54"></a>

### [`00493c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md) → [`00495e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md) FUN_00495e74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`0047a35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a35c.md) [`007ade04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md) [`007adf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md) [`007af1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af1d0.md) [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 8件 [`0047c58c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c58c.md) [`007aeda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aeda0.md) [`007b043c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b043c.md) [`007b0578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007b0/007b0578.md) [`00882ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00882/00882ebc.md) · 呼出先 3件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c70) · [`00493c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c88) · [`00493c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c9c)
- 新版 [`00495ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md#insn-00495ea0) · [`00495eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md#insn-00495eb8) · [`00495ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495e74.md#insn-00495ecc)

~~~diff
- 00493c70 ["COPY", "register:0:8", ["register:4048:8"]]
- 00493c70 ["INT_ADD", "register:40f0:8", ["const:493c70:8", "const:4:8"]]
- 00493c70 ["CALLIND", null, ["register:0:8"]]
+ 00495ea0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00495ea0 ["INT_ADD", "register:40f0:8", ["const:495ea0:8", "const:4:8"]]
+ 00495ea0 ["CALLIND", null, ["register:0:8"]]
- 00493c70 bytes 20013fd6
+ 00495ea0 bytes 20013fd6
- 00493c88 ["INT_ADD", "register:40f0:8", ["const:493c88:8", "const:4:8"]]
- 00493c88 ["CALL", null, ["callee:00c58950:8"]]
+ 00495eb8 ["INT_ADD", "register:40f0:8", ["const:495eb8:8", "const:4:8"]]
+ 00495eb8 ["CALL", null, ["callee:00c58950:8"]]
- 00493c88 bytes e6041f94
+ 00495eb8 bytes a60a1f94
- 00493c9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00493c9c ["INT_ADD", "register:40f0:8", ["const:493c9c:8", "const:4:8"]]
- 00493c9c ["CALLIND", null, ["register:0:8"]]
+ 00495ecc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495ecc ["INT_ADD", "register:40f0:8", ["const:495ecc:8", "const:4:8"]]
+ 00495ecc ["CALLIND", null, ["register:0:8"]]
- 00493c9c bytes 00013fd6
+ 00495ecc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1229bf4b2f50a6e3860a2a19e2694af2"></a>

### [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) → [`00495f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md) FUN_00495f38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 50件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) [`005f4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md) [`006126e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md) [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) [`00645694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00645/00645694.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 50件 [`0043fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043f/0043fd1c.md) [`005f6d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005f6/005f6d10.md) [`00614730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00614/00614730.md) [`00631144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00631/00631144.md) [`006476e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00647/006476e8.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md#insn-00493d74)
- 新版 [`00495fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495f38.md#insn-00495fa4)

~~~diff
- 00493d74 ["INT_ADD", "register:40f0:8", ["const:493d74:8", "const:4:8"]]
- 00493d74 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00495fa4 ["INT_ADD", "register:40f0:8", ["const:495fa4:8", "const:4:8"]]
+ 00495fa4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00493d74 bytes 83151f94
+ 00495fa4 bytes 3f1b1f94
~~~


<a id="compare-0952658e078621ec21b4308519379af3"></a>

### [`00493db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md) → [`00495fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495fe8.md) FUN_00495fe8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`00b2d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d764.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 4件 [`0086846c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086846c.md) [`00899518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00899/00899518.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) [`00b310a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b310a0.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e44) · [`00493e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e64) · [`00493e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e84)
- 新版 [`00496074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495fe8.md#insn-00496074) · [`00496094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495fe8.md#insn-00496094) · [`004960b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495fe8.md#insn-004960b4)

~~~diff
- 00493e44 ["INT_ADD", "register:40f0:8", ["const:493e44:8", "const:4:8"]]
- 00493e44 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00496074 ["INT_ADD", "register:40f0:8", ["const:496074:8", "const:4:8"]]
+ 00496074 ["CALL", null, ["callee:00c5cae0:8"]]
- 00493e44 bytes df141f94
+ 00496074 bytes 9b1a1f94
- 00493e64 ["INT_ADD", "register:40f0:8", ["const:493e64:8", "const:4:8"]]
- 00493e64 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00496094 ["INT_ADD", "register:40f0:8", ["const:496094:8", "const:4:8"]]
+ 00496094 ["CALL", null, ["callee:00c5cb90:8"]]
- 00493e64 bytes 03151f94
+ 00496094 bytes bf1a1f94
- 00493e84 ["INT_ADD", "register:40f0:8", ["const:493e84:8", "const:4:8"]]
- 00493e84 ["CALL", null, ["callee:00444ebc:8"]]
+ 004960b4 ["INT_ADD", "register:40f0:8", ["const:4960b4:8", "const:4:8"]]
+ 004960b4 ["CALL", null, ["callee:00444ebc:8"]]
- 00493e84 bytes 82bbfe97
+ 004960b4 bytes 82bbfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c83beea6ef7d8cf4f375cc71bb1b3e4"></a>

### [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) → [`00496220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496220.md) FUN_00496220

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md)
- 新版 呼出元 7件 [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) [`0086846c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086846c.md) [`00897904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/00897904.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md#insn-00494004)
- 新版 [`00496234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496220.md#insn-00496234)

~~~diff
- 00494004 ["INT_ADD", "register:40f0:8", ["const:494004:8", "const:4:8"]]
- 00494004 ["CALL", null, ["callee:00496368:8"]]
+ 00496234 ["INT_ADD", "register:40f0:8", ["const:496234:8", "const:4:8"]]
+ 00496234 ["CALL", null, ["callee:00496368:8"]]
- 00494004 bytes 4d000094
+ 00496234 bytes 4d000094
~~~


<a id="compare-327eab0a1d89f49d78a7adee378c02db"></a>

### [`00494058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md) → [`00496288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496288.md) FUN_00496288

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 7件 [`007aefa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007aefa4.md) [`0086846c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086846c.md) [`00897904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/00897904.md) [`0089f7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0089f/0089f7d4.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004940c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md#insn-004940c8) · [`004940f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md#insn-004940f0)
- 新版 [`004962f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496288.md#insn-004962f8) · [`00496320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496288.md#insn-00496320)

~~~diff
- 004940c8 ["INT_ADD", "register:40f0:8", ["const:4940c8:8", "const:4:8"]]
- 004940c8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004962f8 ["INT_ADD", "register:40f0:8", ["const:4962f8:8", "const:4:8"]]
+ 004962f8 ["CALL", null, ["callee:00c5cca0:8"]]
- 004940c8 bytes ae141f94
+ 004962f8 bytes 6a1a1f94
- 004940f0 ["INT_ADD", "register:40f0:8", ["const:4940f0:8", "const:4:8"]]
- 004940f0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00496320 ["INT_ADD", "register:40f0:8", ["const:496320:8", "const:4:8"]]
+ 00496320 ["CALL", null, ["callee:00c5cca0:8"]]
- 004940f0 bytes a4141f94
+ 00496320 bytes 601a1f94
~~~


<a id="compare-3560a203e417db0e0a43fffeb44de4b4"></a>

### [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) → [`00496368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md) FUN_00496368

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) [`00563fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md) [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`0087e60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e60c.md) [`00b5afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 7件 [`00496220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496220.md) [`00566200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00566/00566200.md) [`005cf71c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf71c.md) [`00880df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00880/00880df4.md) [`00b5e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b5e/00b5e8f4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004941a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md#insn-004941a4) · [`00494200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md#insn-00494200)
- 新版 [`004963d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md#insn-004963d4) · [`00496430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496368.md#insn-00496430)

~~~diff
- 004941a4 ["INT_ADD", "register:40f0:8", ["const:4941a4:8", "const:4:8"]]
- 004941a4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004963d4 ["INT_ADD", "register:40f0:8", ["const:4963d4:8", "const:4:8"]]
+ 004963d4 ["CALL", null, ["callee:00c5cca0:8"]]
- 004941a4 bytes 77141f94
+ 004963d4 bytes 331a1f94
- 00494200 ["INT_ADD", "register:40f0:8", ["const:494200:8", "const:4:8"]]
- 00494200 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00496430 ["INT_ADD", "register:40f0:8", ["const:496430:8", "const:4:8"]]
+ 00496430 ["CALL", null, ["callee:00c5cca0:8"]]
- 00494200 bytes 60141f94
+ 00496430 bytes 1c1a1f94
~~~


<a id="compare-4345e0d7805c0958bc4de660fc87bc0d"></a>

### [`00494678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md) → [`004968a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004968a8.md) FUN_004968a8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004946e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-004946e8) · [`004946fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-004946fc) · [`00494704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-00494704)
- 新版 [`00496918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004968a8.md#insn-00496918) · [`0049692c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004968a8.md#insn-0049692c) · [`00496934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/004968a8.md#insn-00496934)

~~~diff
- 004946e8 ["INT_ADD", "register:40f0:8", ["const:4946e8:8", "const:4:8"]]
- 004946e8 ["CALL", null, ["callee:00c58950:8"]]
+ 00496918 ["INT_ADD", "register:40f0:8", ["const:496918:8", "const:4:8"]]
+ 00496918 ["CALL", null, ["callee:00c58950:8"]]
- 004946e8 bytes 4e021f94
+ 00496918 bytes 0e081f94
- 004946fc ["COPY", "register:0:8", ["register:4040:8"]]
- 004946fc ["INT_ADD", "register:40f0:8", ["const:4946fc:8", "const:4:8"]]
- 004946fc ["CALLIND", null, ["register:0:8"]]
+ 0049692c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049692c ["INT_ADD", "register:40f0:8", ["const:49692c:8", "const:4:8"]]
+ 0049692c ["CALLIND", null, ["register:0:8"]]
- 004946fc bytes 00013fd6
+ 0049692c bytes 00013fd6
- 00494704 ["INT_ADD", "register:40f0:8", ["const:494704:8", "const:4:8"]]
- 00494704 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00496934 ["INT_ADD", "register:40f0:8", ["const:496934:8", "const:4:8"]]
+ 00496934 ["CALL", null, ["callee:00c5cad0:8"]]
- 00494704 bytes ab121f94
+ 00496934 bytes 67181f94
~~~


<a id="compare-b5aa98c881927001f276cbb3934e3d1f"></a>

### [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) → [`0049695c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md) FUN_0049695c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) · 呼出先 4件 [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00495874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/00495874.md) [`0049695c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md) · 呼出先 4件 [`0049695c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494748) · [`00494754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494754) · [`00494768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494768)
- 新版 [`00496978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md#insn-00496978) · [`00496984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md#insn-00496984) · [`00496998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/0049695c.md#insn-00496998)

~~~diff
- 00494748 ["INT_ADD", "register:40f0:8", ["const:494748:8", "const:4:8"]]
- 00494748 ["CALL", null, ["local:b0:8"]]
+ 00496978 ["INT_ADD", "register:40f0:8", ["const:496978:8", "const:4:8"]]
+ 00496978 ["CALL", null, ["local:b0:8"]]
- 00494748 bytes f9ffff97
+ 00496978 bytes f9ffff97
- 00494754 ["INT_ADD", "register:40f0:8", ["const:494754:8", "const:4:8"]]
- 00494754 ["CALL", null, ["local:b0:8"]]
+ 00496984 ["INT_ADD", "register:40f0:8", ["const:496984:8", "const:4:8"]]
+ 00496984 ["CALL", null, ["local:b0:8"]]
- 00494754 bytes f6ffff97
+ 00496984 bytes f6ffff97
- 00494768 ["INT_ADD", "register:40f0:8", ["const:494768:8", "const:4:8"]]
- 00494768 ["CALL", null, ["callee:00c58950:8"]]
+ 00496998 ["INT_ADD", "register:40f0:8", ["const:496998:8", "const:4:8"]]
+ 00496998 ["CALL", null, ["callee:00c58950:8"]]
- 00494768 bytes 2e021f94
+ 00496998 bytes ee071f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a57b3b6ce5dbb3f68ded0a06b4759ea2"></a>

### [`00494884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md) → [`00496ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496ab4.md) FUN_00496ab4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004947fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947fc.md) [`00494f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md) · 呼出先 4件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00496a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496a2c.md) [`0049716c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049716c.md) · 呼出先 4件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-00494934) · [`00494948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-00494948) · [`0049495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-0049495c)
- 新版 [`00496b64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496ab4.md#insn-00496b64) · [`00496b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496ab4.md#insn-00496b78) · [`00496b8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496ab4.md#insn-00496b8c)

~~~diff
- 00494934 ["INT_ADD", "register:40f0:8", ["const:494934:8", "const:4:8"]]
- 00494934 ["CALL", null, ["callee:00496bb0:8"]]
+ 00496b64 ["INT_ADD", "register:40f0:8", ["const:496b64:8", "const:4:8"]]
+ 00496b64 ["CALL", null, ["callee:00496bb0:8"]]
- 00494934 bytes 13000094
+ 00496b64 bytes 13000094
- 00494948 ["INT_ADD", "register:40f0:8", ["const:494948:8", "const:4:8"]]
- 00494948 ["CALL", null, ["callee:00c58950:8"]]
+ 00496b78 ["INT_ADD", "register:40f0:8", ["const:496b78:8", "const:4:8"]]
+ 00496b78 ["CALL", null, ["callee:00c58950:8"]]
- 00494948 bytes b6011f94
+ 00496b78 bytes 76071f94
- 0049495c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049495c ["INT_ADD", "register:40f0:8", ["const:49495c:8", "const:4:8"]]
- 0049495c ["CALLIND", null, ["register:0:8"]]
+ 00496b8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00496b8c ["INT_ADD", "register:40f0:8", ["const:496b8c:8", "const:4:8"]]
+ 00496b8c ["CALLIND", null, ["register:0:8"]]
- 0049495c bytes 00013fd6
+ 00496b8c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17317b0fb03403e97d8ae4d9f1ef97aa"></a>

### [`00494eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md) → [`0049711c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049711c.md) FUN_0049711c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0049364c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049587c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00495/0049587c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md#insn-00494f28)
- 新版 [`00497158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049711c.md#insn-00497158)

~~~diff
- 00494f28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494f28 ["INT_ADD", "register:40f0:8", ["const:494f28:8", "const:4:8"]]
- 00494f28 ["CALLIND", null, ["register:0:8"]]
+ 00497158 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00497158 ["INT_ADD", "register:40f0:8", ["const:497158:8", "const:4:8"]]
+ 00497158 ["CALLIND", null, ["register:0:8"]]
- 00494f28 bytes 00013fd6
+ 00497158 bytes 00013fd6
~~~


<a id="compare-2edda50e596773cf09b8d37006532d50"></a>

### [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) → [`0049721c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049721c.md) FUN_0049721c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) [`004fe798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md) [`0079740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md) [`007aaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 8件 [`00490734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00490/00490734.md) [`005009c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/005009c8.md) [`00799664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00799/00799664.md) [`007ad1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ad/007ad1f4.md) [`0086846c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00868/0086846c.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0046fb48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fb48.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-00495020) · [`00495040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-00495040) · [`0049507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-0049507c)
- 新版 [`00497250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049721c.md#insn-00497250) · [`00497270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049721c.md#insn-00497270) · [`004972ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049721c.md#insn-004972ac)

~~~diff
- 00495020 ["INT_ADD", "register:40f0:8", ["const:495020:8", "const:4:8"]]
- 00495020 ["CALL", null, ["callee:0046fb48:8"]]
+ 00497250 ["INT_ADD", "register:40f0:8", ["const:497250:8", "const:4:8"]]
+ 00497250 ["CALL", null, ["callee:0046fb48:8"]]
- 00495020 bytes 3e62ff97
+ 00497250 bytes 3e62ff97
- 00495040 ["INT_ADD", "register:40f0:8", ["const:495040:8", "const:4:8"]]
- 00495040 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00497270 ["INT_ADD", "register:40f0:8", ["const:497270:8", "const:4:8"]]
+ 00497270 ["CALL", null, ["callee:00c5cae0:8"]]
- 00495040 bytes 60101f94
+ 00497270 bytes 1c161f94
- 0049507c ["INT_ADD", "register:40f0:8", ["const:49507c:8", "const:4:8"]]
- 0049507c ["CALL", null, ["callee:0043e0c0:8"]]
+ 004972ac ["INT_ADD", "register:40f0:8", ["const:4972ac:8", "const:4:8"]]
+ 004972ac ["CALL", null, ["callee:0043e0c0:8"]]
- 0049507c bytes 859bfe97
+ 004972ac bytes 859bfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76490c32dbff14e45e7c715cfd6e5384"></a>

### [`0049511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md) → [`0049734c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049734c.md) FUN_0049734c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md#insn-00495148) · [`00495158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md#insn-00495158)
- 新版 [`00497378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049734c.md#insn-00497378) · [`00497388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049734c.md#insn-00497388)

~~~diff
- 00495148 ["INT_ADD", "register:40f0:8", ["const:495148:8", "const:4:8"]]
- 00495148 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00497378 ["INT_ADD", "register:40f0:8", ["const:497378:8", "const:4:8"]]
+ 00497378 ["CALL", null, ["callee:00c5cb00:8"]]
- 00495148 bytes 26101f94
+ 00497378 bytes e2151f94
- 00495158 ["INT_ADD", "register:40f0:8", ["const:495158:8", "const:4:8"]]
- 00495158 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00497388 ["INT_ADD", "register:40f0:8", ["const:497388:8", "const:4:8"]]
+ 00497388 ["CALL", null, ["callee:00c5cb00:8"]]
- 00495158 bytes 22101f94
+ 00497388 bytes de151f94
~~~


<a id="compare-2ae3df50faff90d2335ae1bd5dbe7a12"></a>

### [`00495ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md) → [`00498104`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498104.md) FUN_00498104

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md#insn-00495ef0) · [`00495f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md#insn-00495f10)
- 新版 [`00498120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498104.md#insn-00498120) · [`00498140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498104.md#insn-00498140)

~~~diff
- 00495ef0 ["INT_ADD", "register:40f0:8", ["const:495ef0:8", "const:4:8"]]
- 00495ef0 ["CALL", null, ["callee:00c58950:8"]]
+ 00498120 ["INT_ADD", "register:40f0:8", ["const:498120:8", "const:4:8"]]
+ 00498120 ["CALL", null, ["callee:00c58950:8"]]
- 00495ef0 bytes 4cfc1e94
+ 00498120 bytes 0c021f94
- 00495f10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00495f10 ["INT_ADD", "register:40f0:8", ["const:495f10:8", "const:4:8"]]
- 00495f10 ["CALLIND", null, ["register:0:8"]]
+ 00498140 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00498140 ["INT_ADD", "register:40f0:8", ["const:498140:8", "const:4:8"]]
+ 00498140 ["CALLIND", null, ["register:0:8"]]
- 00495f10 bytes 00013fd6
+ 00498140 bytes 00013fd6
~~~


<a id="compare-88c71d29a6e125fafc102f6a8a330a2b"></a>

### [`00495f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md) → [`00498154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498154.md) FUN_00498154

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004955ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955ec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049781c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/0049781c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fa0) · [`00495fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fb4) · [`00495fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fbc)
- 新版 [`004981d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498154.md#insn-004981d0) · [`004981e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498154.md#insn-004981e4) · [`004981ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498154.md#insn-004981ec)

~~~diff
- 00495fa0 ["INT_ADD", "register:40f0:8", ["const:495fa0:8", "const:4:8"]]
- 00495fa0 ["CALL", null, ["callee:00c58950:8"]]
+ 004981d0 ["INT_ADD", "register:40f0:8", ["const:4981d0:8", "const:4:8"]]
+ 004981d0 ["CALL", null, ["callee:00c58950:8"]]
- 00495fa0 bytes 20fc1e94
+ 004981d0 bytes e0011f94
- 00495fb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00495fb4 ["INT_ADD", "register:40f0:8", ["const:495fb4:8", "const:4:8"]]
- 00495fb4 ["CALLIND", null, ["register:0:8"]]
+ 004981e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004981e4 ["INT_ADD", "register:40f0:8", ["const:4981e4:8", "const:4:8"]]
+ 004981e4 ["CALLIND", null, ["register:0:8"]]
- 00495fb4 bytes 00013fd6
+ 004981e4 bytes 00013fd6
- 00495fbc ["INT_ADD", "register:40f0:8", ["const:495fbc:8", "const:4:8"]]
- 00495fbc ["CALL", null, ["callee:00c5cad0:8"]]
+ 004981ec ["INT_ADD", "register:40f0:8", ["const:4981ec:8", "const:4:8"]]
+ 004981ec ["CALL", null, ["callee:00c5cad0:8"]]
- 00495fbc bytes 7d0c1f94
+ 004981ec bytes 39121f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57e232d0380d427ac65863b4e068528d"></a>

### [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) → [`004982e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md) FUN_004982e4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00495744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00496574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md) [`004966fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md) [`00496888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00497974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00497/00497974.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004987a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004987a4.md) [`0049892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/0049892c.md) [`00498ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ab8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049614c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-0049614c) · [`00496190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-00496190) · [`004961a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-004961a0)
- 新版 [`0049837c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md#insn-0049837c) · [`004983c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md#insn-004983c0) · [`004983d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md#insn-004983d0)

~~~diff
- 0049614c ["INT_ADD", "register:40f0:8", ["const:49614c:8", "const:4:8"]]
- 0049614c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049837c ["INT_ADD", "register:40f0:8", ["const:49837c:8", "const:4:8"]]
+ 0049837c ["CALL", null, ["callee:00c5cb90:8"]]
- 0049614c bytes 490c1f94
+ 0049837c bytes 05121f94
- 00496190 ["INT_ADD", "register:40f0:8", ["const:496190:8", "const:4:8"]]
- 00496190 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004983c0 ["INT_ADD", "register:40f0:8", ["const:4983c0:8", "const:4:8"]]
+ 004983c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00496190 bytes 0c0c1f94
+ 004983c0 bytes c8111f94
- 004961a0 ["INT_ADD", "register:40f0:8", ["const:4961a0:8", "const:4:8"]]
- 004961a0 ["CALL", null, ["callee:004987a4:8"]]
+ 004983d0 ["INT_ADD", "register:40f0:8", ["const:4983d0:8", "const:4:8"]]
+ 004983d0 ["CALL", null, ["callee:004987a4:8"]]
- 004961a0 bytes f5000094
+ 004983d0 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ea4f2aaf07d76203ad373d5aafe6feb"></a>

### [`00496574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md) → [`004987a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004987a4.md) FUN_004987a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004982e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004965dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-004965dc) · [`00496614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-00496614) · [`004966c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-004966c4)
- 新版 [`0049880c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004987a4.md#insn-0049880c) · [`00498844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004987a4.md#insn-00498844) · [`004988f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004987a4.md#insn-004988f4)

~~~diff
- 004965dc ["INT_ADD", "register:40f0:8", ["const:4965dc:8", "const:4:8"]]
- 004965dc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049880c ["INT_ADD", "register:40f0:8", ["const:49880c:8", "const:4:8"]]
+ 0049880c ["CALL", null, ["callee:00c5cb90:8"]]
- 004965dc bytes 250b1f94
+ 0049880c bytes e1101f94
- 00496614 ["INT_ADD", "register:40f0:8", ["const:496614:8", "const:4:8"]]
- 00496614 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00498844 ["INT_ADD", "register:40f0:8", ["const:498844:8", "const:4:8"]]
+ 00498844 ["CALL", null, ["callee:00c5cae0:8"]]
- 00496614 bytes eb0a1f94
+ 00498844 bytes a7101f94
- 004966c4 ["INT_ADD", "register:40f0:8", ["const:4966c4:8", "const:4:8"]]
- 004966c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004988f4 ["INT_ADD", "register:40f0:8", ["const:4988f4:8", "const:4:8"]]
+ 004988f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 004966c4 bytes c70a1f94
+ 004988f4 bytes 83101f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8e82075a624129aa78323869458cc43"></a>

### [`004966fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md) → [`0049892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/0049892c.md) FUN_0049892c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004982e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-0049676c) · [`004967a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-004967a4) · [`00496854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-00496854)
- 新版 [`0049899c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/0049892c.md#insn-0049899c) · [`004989d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/0049892c.md#insn-004989d4) · [`00498a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/0049892c.md#insn-00498a84)

~~~diff
- 0049676c ["INT_ADD", "register:40f0:8", ["const:49676c:8", "const:4:8"]]
- 0049676c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049899c ["INT_ADD", "register:40f0:8", ["const:49899c:8", "const:4:8"]]
+ 0049899c ["CALL", null, ["callee:00c5cb90:8"]]
- 0049676c bytes c10a1f94
+ 0049899c bytes 7d101f94
- 004967a4 ["INT_ADD", "register:40f0:8", ["const:4967a4:8", "const:4:8"]]
- 004967a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004989d4 ["INT_ADD", "register:40f0:8", ["const:4989d4:8", "const:4:8"]]
+ 004989d4 ["CALL", null, ["callee:00c5cae0:8"]]
- 004967a4 bytes 870a1f94
+ 004989d4 bytes 43101f94
- 00496854 ["INT_ADD", "register:40f0:8", ["const:496854:8", "const:4:8"]]
- 00496854 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00498a84 ["INT_ADD", "register:40f0:8", ["const:498a84:8", "const:4:8"]]
+ 00498a84 ["CALL", null, ["callee:00c5cb00:8"]]
- 00496854 bytes 630a1f94
+ 00498a84 bytes 1f101f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff9019b3799da69e4402cbeedf1bdab9"></a>

### [`00496888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md) → [`00498ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ab8.md) FUN_00498ab8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004982e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/004982e4.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004968f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-004968f8) · [`00496930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-00496930) · [`004969e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-004969e0)
- 新版 [`00498b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ab8.md#insn-00498b28) · [`00498b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ab8.md#insn-00498b60) · [`00498c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00498/00498ab8.md#insn-00498c10)

~~~diff
- 004968f8 ["INT_ADD", "register:40f0:8", ["const:4968f8:8", "const:4:8"]]
- 004968f8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00498b28 ["INT_ADD", "register:40f0:8", ["const:498b28:8", "const:4:8"]]
+ 00498b28 ["CALL", null, ["callee:00c5cb90:8"]]
- 004968f8 bytes 5e0a1f94
+ 00498b28 bytes 1a101f94
- 00496930 ["INT_ADD", "register:40f0:8", ["const:496930:8", "const:4:8"]]
- 00496930 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00498b60 ["INT_ADD", "register:40f0:8", ["const:498b60:8", "const:4:8"]]
+ 00498b60 ["CALL", null, ["callee:00c5cae0:8"]]
- 00496930 bytes 240a1f94
+ 00498b60 bytes e00f1f94
- 004969e0 ["INT_ADD", "register:40f0:8", ["const:4969e0:8", "const:4:8"]]
- 004969e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00498c10 ["INT_ADD", "register:40f0:8", ["const:498c10:8", "const:4:8"]]
+ 00498c10 ["CALL", null, ["callee:00c5cb00:8"]]
- 004969e0 bytes 000a1f94
+ 00498c10 bytes bc0f1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5335be15d3859a13e83ac03e15358849"></a>

### [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) → [`00499414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499414.md) FUN_00499414

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md) [`0049796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00499a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499a98.md) [`00499b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499b9c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004971f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md#insn-004971f8)
- 新版 [`00499428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499414.md#insn-00499428)

~~~diff
- 004971f8 ["INT_ADD", "register:40f0:8", ["const:4971f8:8", "const:4:8"]]
- 004971f8 ["CALL", null, ["callee:00499a98:8"]]
+ 00499428 ["INT_ADD", "register:40f0:8", ["const:499428:8", "const:4:8"]]
+ 00499428 ["CALL", null, ["callee:00499a98:8"]]
- 004971f8 bytes 9c010094
+ 00499428 bytes 9c010094
~~~


<a id="compare-9ff6f54a4455156ee6e0aec6c002c15d"></a>

### [`00497228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497228.md) → [`00499458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499458.md) FUN_00499458

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049723c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497228.md#insn-0049723c)
- 新版 [`0049946c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499458.md#insn-0049946c)

~~~diff
- 0049723c ["INT_ADD", "register:40f0:8", ["const:49723c:8", "const:4:8"]]
- 0049723c ["CALL", null, ["callee:0044362c:8"]]
+ 0049946c ["INT_ADD", "register:40f0:8", ["const:49946c:8", "const:4:8"]]
+ 0049946c ["CALL", null, ["callee:0044362c:8"]]
- 0049723c bytes 70a8fe97
+ 0049946c bytes 70a8fe97
~~~


<a id="compare-2e45d988a6d44c35c1690aff97960e29"></a>

### [`00497274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497274.md) → [`004994a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004994a4.md) FUN_004994a4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497274.md#insn-00497288)
- 新版 [`004994b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004994a4.md#insn-004994b8)

~~~diff
- 00497288 ["INT_ADD", "register:40f0:8", ["const:497288:8", "const:4:8"]]
- 00497288 ["CALL", null, ["callee:0044362c:8"]]
+ 004994b8 ["INT_ADD", "register:40f0:8", ["const:4994b8:8", "const:4:8"]]
+ 004994b8 ["CALL", null, ["callee:0044362c:8"]]
- 00497288 bytes 5da8fe97
+ 004994b8 bytes 5da8fe97
~~~


<a id="compare-46907841e7f80bc89ea79c69bfd9f084"></a>

### [`004972c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004972c0.md) → [`004994f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004994f0.md) FUN_004994f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004972d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004972c0.md#insn-004972d4)
- 新版 [`00499504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/004994f0.md#insn-00499504)

~~~diff
- 004972d4 ["INT_ADD", "register:40f0:8", ["const:4972d4:8", "const:4:8"]]
- 004972d4 ["CALL", null, ["callee:0044362c:8"]]
+ 00499504 ["INT_ADD", "register:40f0:8", ["const:499504:8", "const:4:8"]]
+ 00499504 ["CALL", null, ["callee:0044362c:8"]]
- 004972d4 bytes 4aa8fe97
+ 00499504 bytes 4aa8fe97
~~~


<a id="compare-fa84e423be8d4f28dc5e507124c81c17"></a>

### [`0049730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md) → [`0049953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049953c.md) FUN_0049953c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md#insn-00497320) · [`0049733c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md#insn-0049733c)
- 新版 [`00499550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049953c.md#insn-00499550) · [`0049956c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/0049953c.md#insn-0049956c)

~~~diff
- 00497320 ["INT_ADD", "register:40f0:8", ["const:497320:8", "const:4:8"]]
- 00497320 ["CALL", null, ["callee:0044362c:8"]]
+ 00499550 ["INT_ADD", "register:40f0:8", ["const:499550:8", "const:4:8"]]
+ 00499550 ["CALL", null, ["callee:0044362c:8"]]
- 00497320 bytes 37a8fe97
+ 00499550 bytes 37a8fe97
- 0049733c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049733c ["INT_ADD", "register:40f0:8", ["const:49733c:8", "const:4:8"]]
- 0049733c ["CALLIND", null, ["register:0:8"]]
+ 0049956c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049956c ["INT_ADD", "register:40f0:8", ["const:49956c:8", "const:4:8"]]
+ 0049956c ["CALLIND", null, ["register:0:8"]]
- 0049733c bytes 00013fd6
+ 0049956c bytes 00013fd6
~~~


<a id="compare-c9f8e1e68deaa9136104385f0f781397"></a>

### [`00497354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497354.md) → [`00499584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499584.md) FUN_00499584

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0044362c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/0044362c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497354.md#insn-0049736c)
- 新版 [`0049959c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499584.md#insn-0049959c)

~~~diff
- 0049736c ["INT_ADD", "register:40f0:8", ["const:49736c:8", "const:4:8"]]
- 0049736c ["CALL", null, ["callee:0044362c:8"]]
+ 0049959c ["INT_ADD", "register:40f0:8", ["const:49959c:8", "const:4:8"]]
+ 0049959c ["CALL", null, ["callee:0044362c:8"]]
- 0049736c bytes 24a8fe97
+ 0049959c bytes 24a8fe97
~~~


<a id="compare-c4774b2a3caa4865c13b7bde8de5ad40"></a>

### [`00497868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md) → [`00499a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499a98.md) FUN_00499a98

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00499414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499414.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004978d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md#insn-004978d4) · [`00497930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md#insn-00497930)
- 新版 [`00499b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499a98.md#insn-00499b04) · [`00499b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499a98.md#insn-00499b60)

~~~diff
- 004978d4 ["INT_ADD", "register:40f0:8", ["const:4978d4:8", "const:4:8"]]
- 004978d4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00499b04 ["INT_ADD", "register:40f0:8", ["const:499b04:8", "const:4:8"]]
+ 00499b04 ["CALL", null, ["callee:00c5cca0:8"]]
- 004978d4 bytes ab061f94
+ 00499b04 bytes 670c1f94
- 00497930 ["INT_ADD", "register:40f0:8", ["const:497930:8", "const:4:8"]]
- 00497930 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00499b60 ["INT_ADD", "register:40f0:8", ["const:499b60:8", "const:4:8"]]
+ 00499b60 ["CALL", null, ["callee:00c5cca0:8"]]
- 00497930 bytes 94061f94
+ 00499b60 bytes 500c1f94
~~~


<a id="compare-491204a166a58f3b1ae13442bf03488d"></a>

### [`0049796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md) → [`00499b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499b9c.md) FUN_00499b9c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00499414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499414.md) · 呼出先 2件 [`00496bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00496/00496bb0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004979d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979d0) · [`004979e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979e8) · [`004979f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979f8)
- 新版 [`00499c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499b9c.md#insn-00499c00) · [`00499c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499b9c.md#insn-00499c18) · [`00499c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499b9c.md#insn-00499c28)

~~~diff
- 004979d0 ["INT_ADD", "register:40f0:8", ["const:4979d0:8", "const:4:8"]]
- 004979d0 ["CALL", null, ["callee:00496bb0:8"]]
+ 00499c00 ["INT_ADD", "register:40f0:8", ["const:499c00:8", "const:4:8"]]
+ 00499c00 ["CALL", null, ["callee:00496bb0:8"]]
- 004979d0 bytes ecf3ff97
+ 00499c00 bytes ecf3ff97
- 004979e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004979e8 ["INT_ADD", "register:40f0:8", ["const:4979e8:8", "const:4:8"]]
- 004979e8 ["CALLIND", null, ["register:0:8"]]
+ 00499c18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00499c18 ["INT_ADD", "register:40f0:8", ["const:499c18:8", "const:4:8"]]
+ 00499c18 ["CALLIND", null, ["register:0:8"]]
- 004979e8 bytes 00013fd6
+ 00499c18 bytes 00013fd6
- 004979f8 ["INT_ADD", "register:40f0:8", ["const:4979f8:8", "const:4:8"]]
- 004979f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00499c28 ["INT_ADD", "register:40f0:8", ["const:499c28:8", "const:4:8"]]
+ 00499c28 ["CALL", null, ["callee:00c5cb00:8"]]
- 004979f8 bytes fa051f94
+ 00499c28 bytes b60b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa3664bcb3c7e0c245e9c12cfcba1526"></a>

### [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) → [`00499dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md) FUN_00499dd4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 135件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00578c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md) [`0057e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md) [`0057eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md) [`0057f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 135件 [`00499c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499c44.md) [`0057aeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057a/0057aeb0.md) [`00580a7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580a7c.md) [`00580dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00580/00580dd4.md) [`00581bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00581/00581bcc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md#insn-00497c18) · [`00497c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md#insn-00497c3c)
- 新版 [`00499e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md#insn-00499e48) · [`00499e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499dd4.md#insn-00499e6c)

~~~diff
- 00497c18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497c18 ["INT_ADD", "register:40f0:8", ["const:497c18:8", "const:4:8"]]
- 00497c18 ["CALLIND", null, ["register:0:8"]]
+ 00499e48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00499e48 ["INT_ADD", "register:40f0:8", ["const:499e48:8", "const:4:8"]]
+ 00499e48 ["CALLIND", null, ["register:0:8"]]
- 00497c18 bytes 00013fd6
+ 00499e48 bytes 00013fd6
- 00497c3c ["INT_ADD", "register:40f0:8", ["const:497c3c:8", "const:4:8"]]
- 00497c3c ["CALL", null, ["callee:00c5cb30:8"]]
+ 00499e6c ["INT_ADD", "register:40f0:8", ["const:499e6c:8", "const:4:8"]]
+ 00499e6c ["CALL", null, ["callee:00c5cb30:8"]]
- 00497c3c bytes 75051f94
+ 00499e6c bytes 310b1f94
~~~


<a id="compare-3be6043dd5dd05a941f184d55a037eeb"></a>

### [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) → [`00499fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md) FUN_00499fe8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 46件 [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) [`00572d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 46件 [`00499e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499e70.md) [`0049d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d75c.md) [`00573da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573da0.md) [`00573f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573f0c.md) [`00574f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00574/00574f84.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md#insn-00497e2c) · [`00497e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md#insn-00497e50)
- 新版 [`0049a05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md#insn-0049a05c) · [`0049a080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00499/00499fe8.md#insn-0049a080)

~~~diff
- 00497e2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00497e2c ["INT_ADD", "register:40f0:8", ["const:497e2c:8", "const:4:8"]]
- 00497e2c ["CALLIND", null, ["register:0:8"]]
+ 0049a05c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a05c ["INT_ADD", "register:40f0:8", ["const:49a05c:8", "const:4:8"]]
+ 0049a05c ["CALLIND", null, ["register:0:8"]]
- 00497e2c bytes 00013fd6
+ 0049a05c bytes 00013fd6
- 00497e50 ["INT_ADD", "register:40f0:8", ["const:497e50:8", "const:4:8"]]
- 00497e50 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0049a080 ["INT_ADD", "register:40f0:8", ["const:49a080:8", "const:4:8"]]
+ 0049a080 ["CALL", null, ["callee:00c5cb30:8"]]
- 00497e50 bytes f0041f94
+ 0049a080 bytes ac0a1f94
~~~


<a id="compare-0e7b9d586213ceccb78239140c6fae92"></a>

### [`00497f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md) → [`0049a17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a17c.md) FUN_0049a17c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md#insn-00497f68) · [`00497f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md#insn-00497f88)
- 新版 [`0049a198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a17c.md#insn-0049a198) · [`0049a1b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a17c.md#insn-0049a1b8)

~~~diff
- 00497f68 ["INT_ADD", "register:40f0:8", ["const:497f68:8", "const:4:8"]]
- 00497f68 ["CALL", null, ["callee:00c58950:8"]]
+ 0049a198 ["INT_ADD", "register:40f0:8", ["const:49a198:8", "const:4:8"]]
+ 0049a198 ["CALL", null, ["callee:00c58950:8"]]
- 00497f68 bytes 2ef41e94
+ 0049a198 bytes eef91e94
- 00497f88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497f88 ["INT_ADD", "register:40f0:8", ["const:497f88:8", "const:4:8"]]
- 00497f88 ["CALLIND", null, ["register:0:8"]]
+ 0049a1b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a1b8 ["INT_ADD", "register:40f0:8", ["const:49a1b8:8", "const:4:8"]]
+ 0049a1b8 ["CALLIND", null, ["register:0:8"]]
- 00497f88 bytes 00013fd6
+ 0049a1b8 bytes 00013fd6
~~~


<a id="compare-173a94f6db0a111b58421460ffd4fea7"></a>

### [`00497f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md) → [`0049a1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a1cc.md) FUN_0049a1cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md#insn-00497fb8) · [`00497fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md#insn-00497fd8)
- 新版 [`0049a1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a1cc.md#insn-0049a1e8) · [`0049a208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a1cc.md#insn-0049a208)

~~~diff
- 00497fb8 ["INT_ADD", "register:40f0:8", ["const:497fb8:8", "const:4:8"]]
- 00497fb8 ["CALL", null, ["callee:00c58950:8"]]
+ 0049a1e8 ["INT_ADD", "register:40f0:8", ["const:49a1e8:8", "const:4:8"]]
+ 0049a1e8 ["CALL", null, ["callee:00c58950:8"]]
- 00497fb8 bytes 1af41e94
+ 0049a1e8 bytes daf91e94
- 00497fd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497fd8 ["INT_ADD", "register:40f0:8", ["const:497fd8:8", "const:4:8"]]
- 00497fd8 ["CALLIND", null, ["register:0:8"]]
+ 0049a208 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a208 ["INT_ADD", "register:40f0:8", ["const:49a208:8", "const:4:8"]]
+ 0049a208 ["CALLIND", null, ["register:0:8"]]
- 00497fd8 bytes 00013fd6
+ 0049a208 bytes 00013fd6
~~~


<a id="compare-c9c9d351942fec6005eae96899261430"></a>

### [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) → [`0049a674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md) FUN_0049a674

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00497fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md) [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) · 呼出先 4件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 3件 [`0049a21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md) [`0049a394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a394.md) [`0049a8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md) · 呼出先 4件 [`0049bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-00498460) · [`00498498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-00498498) · [`004984e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-004984e4)
- 新版 [`0049a690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md#insn-0049a690) · [`0049a6c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md#insn-0049a6c8) · [`0049a714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md#insn-0049a714)

~~~diff
- 00498460 ["INT_ADD", "register:40f0:8", ["const:498460:8", "const:4:8"]]
- 00498460 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049a690 ["INT_ADD", "register:40f0:8", ["const:49a690:8", "const:4:8"]]
+ 0049a690 ["CALL", null, ["callee:00c5cd30:8"]]
- 00498460 bytes ec031f94
+ 0049a690 bytes a8091f94
- 00498498 ["INT_ADD", "register:40f0:8", ["const:498498:8", "const:4:8"]]
- 00498498 ["CALL", null, ["callee:0049bd3c:8"]]
+ 0049a6c8 ["INT_ADD", "register:40f0:8", ["const:49a6c8:8", "const:4:8"]]
+ 0049a6c8 ["CALL", null, ["callee:0049bd3c:8"]]
- 00498498 bytes 9d050094
+ 0049a6c8 bytes 9d050094
- 004984e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004984e4 ["INT_ADD", "register:40f0:8", ["const:4984e4:8", "const:4:8"]]
- 004984e4 ["CALLIND", null, ["register:0:8"]]
+ 0049a714 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a714 ["INT_ADD", "register:40f0:8", ["const:49a714:8", "const:4:8"]]
+ 0049a714 ["CALLIND", null, ["register:0:8"]]
- 004984e4 bytes 00013fd6
+ 0049a714 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41b2d703a8d369c187340a89fedc0973"></a>

### [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) → [`0049ab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md) FUN_0049ab80

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) · 呼出先 4件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`0049a8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a8e8.md) · 呼出先 4件 [`0049c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049896c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-0049896c) · [`004989a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-004989a4) · [`004989f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-004989f4)
- 新版 [`0049ab9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md#insn-0049ab9c) · [`0049abd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md#insn-0049abd4) · [`0049ac24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md#insn-0049ac24)

~~~diff
- 0049896c ["INT_ADD", "register:40f0:8", ["const:49896c:8", "const:4:8"]]
- 0049896c ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049ab9c ["INT_ADD", "register:40f0:8", ["const:49ab9c:8", "const:4:8"]]
+ 0049ab9c ["CALL", null, ["callee:00c5cd30:8"]]
- 0049896c bytes a9021f94
+ 0049ab9c bytes 65081f94
- 004989a4 ["INT_ADD", "register:40f0:8", ["const:4989a4:8", "const:4:8"]]
- 004989a4 ["CALL", null, ["callee:0049c844:8"]]
+ 0049abd4 ["INT_ADD", "register:40f0:8", ["const:49abd4:8", "const:4:8"]]
+ 0049abd4 ["CALL", null, ["callee:0049c844:8"]]
- 004989a4 bytes 1c070094
+ 0049abd4 bytes 1c070094
- 004989f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004989f4 ["INT_ADD", "register:40f0:8", ["const:4989f4:8", "const:4:8"]]
- 004989f4 ["CALLIND", null, ["register:0:8"]]
+ 0049ac24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049ac24 ["INT_ADD", "register:40f0:8", ["const:49ac24:8", "const:4:8"]]
+ 0049ac24 ["CALLIND", null, ["register:0:8"]]
- 004989f4 bytes 00013fd6
+ 0049ac24 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50534dcac60c29ba795c81acd7397c18"></a>

### [`00498b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md) → [`0049ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ada4.md) FUN_0049ada4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 22件 [`006801ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00680/006801ac.md) [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`006b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b5/006b581c.md) [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 22件 [`006821e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00682/006821e4.md) [`00683240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00683/00683240.md) [`006b5fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b5/006b5fec.md) [`006b7854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006b7/006b7854.md) [`006be0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006be/006be0e8.md) · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498ba0) · [`00498bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498bac) · [`00498bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498bc4)
- 新版 [`0049add0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ada4.md#insn-0049add0) · [`0049addc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ada4.md#insn-0049addc) · [`0049adf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ada4.md#insn-0049adf4)

~~~diff
- 00498ba0 ["INT_ADD", "register:40f0:8", ["const:498ba0:8", "const:4:8"]]
- 00498ba0 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049add0 ["INT_ADD", "register:40f0:8", ["const:49add0:8", "const:4:8"]]
+ 0049add0 ["CALL", null, ["callee:00c5cd30:8"]]
- 00498ba0 bytes 1c021f94
+ 0049add0 bytes d8071f94
- 00498bac ["INT_ADD", "register:40f0:8", ["const:498bac:8", "const:4:8"]]
- 00498bac ["CALL", null, ["callee:00c5cd40:8"]]
+ 0049addc ["INT_ADD", "register:40f0:8", ["const:49addc:8", "const:4:8"]]
+ 0049addc ["CALL", null, ["callee:00c5cd40:8"]]
- 00498bac bytes 1d021f94
+ 0049addc bytes d9071f94
- 00498bc4 ["INT_ADD", "register:40f0:8", ["const:498bc4:8", "const:4:8"]]
- 00498bc4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049adf4 ["INT_ADD", "register:40f0:8", ["const:49adf4:8", "const:4:8"]]
+ 0049adf4 ["CALL", null, ["callee:00c5cd30:8"]]
- 00498bc4 bytes 13021f94
+ 0049adf4 bytes cf071f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c615d9a0c7015379d9f6d582f5789a7"></a>

### [`00498bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md) → [`0049ae1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae1c.md) FUN_0049ae1c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0086c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c6c0.md) [`0086c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c8d8.md) · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)
- 新版 呼出元 2件 [`0086eeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086e/0086eeb0.md) [`0086f0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f0c8.md) · 呼出先 2件 [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c0c) · [`00498c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c18) · [`00498c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c28)
- 新版 [`0049ae3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae1c.md#insn-0049ae3c) · [`0049ae48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae1c.md#insn-0049ae48) · [`0049ae58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ae1c.md#insn-0049ae58)

~~~diff
- 00498c0c ["INT_ADD", "register:40f0:8", ["const:498c0c:8", "const:4:8"]]
- 00498c0c ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049ae3c ["INT_ADD", "register:40f0:8", ["const:49ae3c:8", "const:4:8"]]
+ 0049ae3c ["CALL", null, ["callee:00c5cd30:8"]]
- 00498c0c bytes 01021f94
+ 0049ae3c bytes bd071f94
- 00498c18 ["INT_ADD", "register:40f0:8", ["const:498c18:8", "const:4:8"]]
- 00498c18 ["CALL", null, ["callee:00c5cd40:8"]]
+ 0049ae48 ["INT_ADD", "register:40f0:8", ["const:49ae48:8", "const:4:8"]]
+ 0049ae48 ["CALL", null, ["callee:00c5cd40:8"]]
- 00498c18 bytes 02021f94
+ 0049ae48 bytes be071f94
- 00498c28 ["INT_ADD", "register:40f0:8", ["const:498c28:8", "const:4:8"]]
- 00498c28 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0049ae58 ["INT_ADD", "register:40f0:8", ["const:49ae58:8", "const:4:8"]]
+ 0049ae58 ["CALL", null, ["callee:00c5cd30:8"]]
- 00498c28 bytes fa011f94
+ 0049ae58 bytes b6071f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09e3267973e83584fe5c3a750b11de99"></a>

### [`00498c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md) → [`0049aebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aebc.md) FUN_0049aebc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00498cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0049aef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aef0.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md#insn-00498ca0) · [`00498ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md#insn-00498ca8)
- 新版 [`0049aed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aebc.md#insn-0049aed0) · [`0049aed8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aebc.md#insn-0049aed8)

~~~diff
- 00498ca0 ["INT_ADD", "register:40f0:8", ["const:498ca0:8", "const:4:8"]]
- 00498ca0 ["CALL", null, ["callee:00c5cd20:8"]]
+ 0049aed0 ["INT_ADD", "register:40f0:8", ["const:49aed0:8", "const:4:8"]]
+ 0049aed0 ["CALL", null, ["callee:00c5cd20:8"]]
- 00498ca0 bytes d8011f94
+ 0049aed0 bytes 94071f94
- 00498ca8 ["INT_ADD", "register:40f0:8", ["const:498ca8:8", "const:4:8"]]
- 00498ca8 ["CALL", null, ["callee:00c5cab0:8"]]
+ 0049aed8 ["INT_ADD", "register:40f0:8", ["const:49aed8:8", "const:4:8"]]
+ 0049aed8 ["CALL", null, ["callee:00c5cab0:8"]]
- 00498ca8 bytes 3a011f94
+ 0049aed8 bytes f6061f94
~~~


<a id="compare-e380410a82839c02dbbace22ac5fa002"></a>

### [`00498cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md) → [`0049aef0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aef0.md) FUN_0049aef0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049aebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aebc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498d60) · [`00498dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498dac) · [`00498df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498df8)
- 新版 [`0049af90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aef0.md#insn-0049af90) · [`0049afdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aef0.md#insn-0049afdc) · [`0049b028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049aef0.md#insn-0049b028)

~~~diff
- 00498d60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498d60 ["INT_ADD", "register:40f0:8", ["const:498d60:8", "const:4:8"]]
- 00498d60 ["CALLIND", null, ["register:0:8"]]
+ 0049af90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049af90 ["INT_ADD", "register:40f0:8", ["const:49af90:8", "const:4:8"]]
+ 0049af90 ["CALLIND", null, ["register:0:8"]]
- 00498d60 bytes 00013fd6
+ 0049af90 bytes 00013fd6
- 00498dac ["INT_ADD", "register:40f0:8", ["const:498dac:8", "const:4:8"]]
- 00498dac ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049afdc ["INT_ADD", "register:40f0:8", ["const:49afdc:8", "const:4:8"]]
+ 0049afdc ["CALL", null, ["callee:00c5cb00:8"]]
- 00498dac bytes 0d011f94
+ 0049afdc bytes c9061f94
- 00498df8 ["INT_ADD", "register:40f0:8", ["const:498df8:8", "const:4:8"]]
- 00498df8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049b028 ["INT_ADD", "register:40f0:8", ["const:49b028:8", "const:4:8"]]
+ 0049b028 ["CALL", null, ["callee:00c5cb00:8"]]
- 00498df8 bytes fa001f94
+ 0049b028 bytes b6061f94
~~~


<a id="compare-a32124004cffa44aa8db145fb01d22db"></a>

### [`00498e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md) → [`0049b0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b0cc.md) FUN_0049b0cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00498ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0049b100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b100.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md#insn-00498eb0) · [`00498eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md#insn-00498eb8)
- 新版 [`0049b0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b0cc.md#insn-0049b0e0) · [`0049b0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b0cc.md#insn-0049b0e8)

~~~diff
- 00498eb0 ["INT_ADD", "register:40f0:8", ["const:498eb0:8", "const:4:8"]]
- 00498eb0 ["CALL", null, ["callee:00c5cd20:8"]]
+ 0049b0e0 ["INT_ADD", "register:40f0:8", ["const:49b0e0:8", "const:4:8"]]
+ 0049b0e0 ["CALL", null, ["callee:00c5cd20:8"]]
- 00498eb0 bytes 54011f94
+ 0049b0e0 bytes 10071f94
- 00498eb8 ["INT_ADD", "register:40f0:8", ["const:498eb8:8", "const:4:8"]]
- 00498eb8 ["CALL", null, ["callee:00c5cab0:8"]]
+ 0049b0e8 ["INT_ADD", "register:40f0:8", ["const:49b0e8:8", "const:4:8"]]
+ 0049b0e8 ["CALL", null, ["callee:00c5cab0:8"]]
- 00498eb8 bytes b6001f94
+ 0049b0e8 bytes 72061f94
~~~


<a id="compare-8b6178494ea4b138dfb00960884cd6d6"></a>

### [`00498ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md) → [`0049b100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b100.md) FUN_0049b100

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049b0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b0cc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00498f70) · [`00498fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00498fbc) · [`00499008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00499008)
- 新版 [`0049b1a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b100.md#insn-0049b1a0) · [`0049b1ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b100.md#insn-0049b1ec) · [`0049b238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b100.md#insn-0049b238)

~~~diff
- 00498f70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498f70 ["INT_ADD", "register:40f0:8", ["const:498f70:8", "const:4:8"]]
- 00498f70 ["CALLIND", null, ["register:0:8"]]
+ 0049b1a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049b1a0 ["INT_ADD", "register:40f0:8", ["const:49b1a0:8", "const:4:8"]]
+ 0049b1a0 ["CALLIND", null, ["register:0:8"]]
- 00498f70 bytes 00013fd6
+ 0049b1a0 bytes 00013fd6
- 00498fbc ["INT_ADD", "register:40f0:8", ["const:498fbc:8", "const:4:8"]]
- 00498fbc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049b1ec ["INT_ADD", "register:40f0:8", ["const:49b1ec:8", "const:4:8"]]
+ 0049b1ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00498fbc bytes 89001f94
+ 0049b1ec bytes 45061f94
- 00499008 ["INT_ADD", "register:40f0:8", ["const:499008:8", "const:4:8"]]
- 00499008 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049b238 ["INT_ADD", "register:40f0:8", ["const:49b238:8", "const:4:8"]]
+ 0049b238 ["CALL", null, ["callee:00c5cb00:8"]]
- 00499008 bytes 76001f94
+ 0049b238 bytes 32061f94
~~~


<a id="compare-10288c2256e7604478f37dd243dd3140"></a>

### [`00499584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md) → [`0049b7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b7b4.md) FUN_0049b7b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004995d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995d4) · [`004995e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995e8) · [`004995f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995f0)
- 新版 [`0049b804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b7b4.md#insn-0049b804) · [`0049b818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b7b4.md#insn-0049b818) · [`0049b820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b7b4.md#insn-0049b820)

~~~diff
- 004995d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004995d4 ["INT_ADD", "register:40f0:8", ["const:4995d4:8", "const:4:8"]]
- 004995d4 ["CALLIND", null, ["register:0:8"]]
+ 0049b804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049b804 ["INT_ADD", "register:40f0:8", ["const:49b804:8", "const:4:8"]]
+ 0049b804 ["CALLIND", null, ["register:0:8"]]
- 004995d4 bytes 00013fd6
+ 0049b804 bytes 00013fd6
- 004995e8 ["INT_ADD", "register:40f0:8", ["const:4995e8:8", "const:4:8"]]
- 004995e8 ["CALL", null, ["callee:00c5cda0:8"]]
+ 0049b818 ["INT_ADD", "register:40f0:8", ["const:49b818:8", "const:4:8"]]
+ 0049b818 ["CALL", null, ["callee:00c5cda0:8"]]
- 004995e8 bytes a6ff1e94
+ 0049b818 bytes 62051f94
- 004995f0 ["INT_ADD", "register:40f0:8", ["const:4995f0:8", "const:4:8"]]
- 004995f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049b820 ["INT_ADD", "register:40f0:8", ["const:49b820:8", "const:4:8"]]
+ 0049b820 ["CALL", null, ["callee:00c5cb00:8"]]
- 004995f0 bytes fcfe1e94
+ 0049b820 bytes b8041f94
~~~


<a id="compare-59ab63cf3fb36c1bd3550bed0309b02d"></a>

### [`00499604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499604.md) → [`0049b834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b834.md) FUN_0049b834

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499604.md#insn-00499620)
- 新版 [`0049b850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b834.md#insn-0049b850)

~~~diff
- 00499620 ["INT_ADD", "register:40f0:8", ["const:499620:8", "const:4:8"]]
- 00499620 ["CALL", null, ["callee:00c5cda0:8"]]
+ 0049b850 ["INT_ADD", "register:40f0:8", ["const:49b850:8", "const:4:8"]]
+ 0049b850 ["CALL", null, ["callee:00c5cda0:8"]]
- 00499620 bytes 98ff1e94
+ 0049b850 bytes 54051f94
~~~


<a id="compare-18aee10e77d0375d38829a39d805ee4b"></a>

### [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) → [`0049b870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md) FUN_0049b870

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) · 呼出先 4件 [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`0049b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md) · 呼出先 4件 [`0049ba10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004996b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996b4) · [`004996dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996dc) · [`004996ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996ec)
- 新版 [`0049b8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md#insn-0049b8e4) · [`0049b90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md#insn-0049b90c) · [`0049b91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md#insn-0049b91c)

~~~diff
- 004996b4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004996b4 ["INT_ADD", "register:40f0:8", ["const:4996b4:8", "const:4:8"]]
- 004996b4 ["CALLIND", null, ["register:0:8"]]
+ 0049b8e4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0049b8e4 ["INT_ADD", "register:40f0:8", ["const:49b8e4:8", "const:4:8"]]
+ 0049b8e4 ["CALLIND", null, ["register:0:8"]]
- 004996b4 bytes 20013fd6
+ 0049b8e4 bytes 20013fd6
- 004996dc ["COPY", "register:0:8", ["register:4040:8"]]
- 004996dc ["INT_ADD", "register:40f0:8", ["const:4996dc:8", "const:4:8"]]
- 004996dc ["CALLIND", null, ["register:0:8"]]
+ 0049b90c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049b90c ["INT_ADD", "register:40f0:8", ["const:49b90c:8", "const:4:8"]]
+ 0049b90c ["CALLIND", null, ["register:0:8"]]
- 004996dc bytes 00013fd6
+ 0049b90c bytes 00013fd6
- 004996ec ["INT_ADD", "register:40f0:8", ["const:4996ec:8", "const:4:8"]]
- 004996ec ["CALL", null, ["callee:0049ba10:8"]]
+ 0049b91c ["INT_ADD", "register:40f0:8", ["const:49b91c:8", "const:4:8"]]
+ 0049b91c ["CALL", null, ["callee:0049ba10:8"]]
- 004996ec bytes 3d000094
+ 0049b91c bytes 3d000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b373e4ae40887a1600e49f12be3f426a"></a>

### [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) → [`0049ba10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md) FUN_0049ba10

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) [`0049a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0049b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b29c.md) [`0049b870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049b870.md) [`0049c69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c69c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049984c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049984c) · [`0049985c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049985c) · [`0049987c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049987c)
- 新版 [`0049ba7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md#insn-0049ba7c) · [`0049ba8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md#insn-0049ba8c) · [`0049baac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md#insn-0049baac)

~~~diff
- 0049984c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049984c ["INT_ADD", "register:40f0:8", ["const:49984c:8", "const:4:8"]]
- 0049984c ["CALLIND", null, ["register:0:8"]]
+ 0049ba7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049ba7c ["INT_ADD", "register:40f0:8", ["const:49ba7c:8", "const:4:8"]]
+ 0049ba7c ["CALLIND", null, ["register:0:8"]]
- 0049984c bytes 00013fd6
+ 0049ba7c bytes 00013fd6
- 0049985c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049985c ["INT_ADD", "register:40f0:8", ["const:49985c:8", "const:4:8"]]
- 0049985c ["CALLIND", null, ["register:0:8"]]
+ 0049ba8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049ba8c ["INT_ADD", "register:40f0:8", ["const:49ba8c:8", "const:4:8"]]
+ 0049ba8c ["CALLIND", null, ["register:0:8"]]
- 0049985c bytes 00013fd6
+ 0049ba8c bytes 00013fd6
- 0049987c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049987c ["INT_ADD", "register:40f0:8", ["const:49987c:8", "const:4:8"]]
- 0049987c ["CALLIND", null, ["register:0:8"]]
+ 0049baac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049baac ["INT_ADD", "register:40f0:8", ["const:49baac:8", "const:4:8"]]
+ 0049baac ["CALLIND", null, ["register:0:8"]]
- 0049987c bytes 00013fd6
+ 0049baac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6193f22d975f724e66d52907f11cbd2"></a>

### [`004999b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md) → [`0049bbe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbe4.md) FUN_0049bbe4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004999f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-004999f8) · [`00499a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-00499a2c) · [`00499a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-00499a30)
- 新版 [`0049bc28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbe4.md#insn-0049bc28) · [`0049bc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbe4.md#insn-0049bc5c) · [`0049bc60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bbe4.md#insn-0049bc60)

~~~diff
- 004999f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004999f8 ["INT_ADD", "register:40f0:8", ["const:4999f8:8", "const:4:8"]]
- 004999f8 ["CALLIND", null, ["register:0:8"]]
+ 0049bc28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049bc28 ["INT_ADD", "register:40f0:8", ["const:49bc28:8", "const:4:8"]]
+ 0049bc28 ["CALLIND", null, ["register:0:8"]]
- 004999f8 bytes 00013fd6
+ 0049bc28 bytes 00013fd6
- 00499a2c ["INT_ADD", "register:40f0:8", ["const:499a2c:8", "const:4:8"]]
- 00499a2c ["CALL", null, ["callee:0045c314:8"]]
+ 0049bc5c ["INT_ADD", "register:40f0:8", ["const:49bc5c:8", "const:4:8"]]
+ 0049bc5c ["CALL", null, ["callee:0045c314:8"]]
- 00499a2c bytes ae01ff97
+ 0049bc5c bytes ae01ff97
- 00499a30 ["INT_ADD", "register:40f0:8", ["const:499a30:8", "const:4:8"]]
- 00499a30 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0049bc60 ["INT_ADD", "register:40f0:8", ["const:49bc60:8", "const:4:8"]]
+ 0049bc60 ["CALL", null, ["callee:00c5cb30:8"]]
- 00499a30 bytes f8fd1e94
+ 0049bc60 bytes b4031f94
~~~


<a id="compare-cd38d9c99cd98f87724139e792276d38"></a>

### [`00499ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab8.md) → [`0049bce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bce8.md) FUN_0049bce8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab8.md#insn-00499ae0)
- 新版 [`0049bd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bce8.md#insn-0049bd10)

~~~diff
- 00499ae0 ["INT_ADD", "register:40f0:8", ["const:499ae0:8", "const:4:8"]]
- 00499ae0 ["CALL", null, ["callee:0045c314:8"]]
+ 0049bd10 ["INT_ADD", "register:40f0:8", ["const:49bd10:8", "const:4:8"]]
+ 0049bd10 ["CALL", null, ["callee:0045c314:8"]]
- 00499ae0 bytes 8101ff97
+ 0049bd10 bytes 8101ff97
~~~


<a id="compare-291b3961b14d571983c9949bd1683748"></a>

### [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) → [`0049bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md) FUN_0049bd3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00499fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md) [`0049a154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md) [`0049a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0049a674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a674.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0049c1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c1fc.md) [`0049c384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c384.md) [`0049c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c510.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499ba4) · [`00499be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499be8) · [`00499bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499bf8)
- 新版 [`0049bdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md#insn-0049bdd4) · [`0049be18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md#insn-0049be18) · [`0049be28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md#insn-0049be28)

~~~diff
- 00499ba4 ["INT_ADD", "register:40f0:8", ["const:499ba4:8", "const:4:8"]]
- 00499ba4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049bdd4 ["INT_ADD", "register:40f0:8", ["const:49bdd4:8", "const:4:8"]]
+ 0049bdd4 ["CALL", null, ["callee:00c5cb90:8"]]
- 00499ba4 bytes b3fd1e94
+ 0049bdd4 bytes 6f031f94
- 00499be8 ["INT_ADD", "register:40f0:8", ["const:499be8:8", "const:4:8"]]
- 00499be8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049be18 ["INT_ADD", "register:40f0:8", ["const:49be18:8", "const:4:8"]]
+ 0049be18 ["CALL", null, ["callee:00c5cae0:8"]]
- 00499be8 bytes 76fd1e94
+ 0049be18 bytes 32031f94
- 00499bf8 ["INT_ADD", "register:40f0:8", ["const:499bf8:8", "const:4:8"]]
- 00499bf8 ["CALL", null, ["callee:0049c1fc:8"]]
+ 0049be28 ["INT_ADD", "register:40f0:8", ["const:49be28:8", "const:4:8"]]
+ 0049be28 ["CALL", null, ["callee:0049c1fc:8"]]
- 00499bf8 bytes f5000094
+ 0049be28 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ac17d5272d7751b210bd9f88f96263b"></a>

### [`00499fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md) → [`0049c1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c1fc.md) FUN_0049c1fc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a034) · [`0049a06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a06c) · [`0049a11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a11c)
- 新版 [`0049c264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c1fc.md#insn-0049c264) · [`0049c29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c1fc.md#insn-0049c29c) · [`0049c34c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c1fc.md#insn-0049c34c)

~~~diff
- 0049a034 ["INT_ADD", "register:40f0:8", ["const:49a034:8", "const:4:8"]]
- 0049a034 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049c264 ["INT_ADD", "register:40f0:8", ["const:49c264:8", "const:4:8"]]
+ 0049c264 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049a034 bytes 8ffc1e94
+ 0049c264 bytes 4b021f94
- 0049a06c ["INT_ADD", "register:40f0:8", ["const:49a06c:8", "const:4:8"]]
- 0049a06c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049c29c ["INT_ADD", "register:40f0:8", ["const:49c29c:8", "const:4:8"]]
+ 0049c29c ["CALL", null, ["callee:00c5cae0:8"]]
- 0049a06c bytes 55fc1e94
+ 0049c29c bytes 11021f94
- 0049a11c ["INT_ADD", "register:40f0:8", ["const:49a11c:8", "const:4:8"]]
- 0049a11c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049c34c ["INT_ADD", "register:40f0:8", ["const:49c34c:8", "const:4:8"]]
+ 0049c34c ["CALL", null, ["callee:00c5cb00:8"]]
- 0049a11c bytes 31fc1e94
+ 0049c34c bytes ed011f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5706793ade9ae59a45f10b9af5982078"></a>

### [`0049a154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md) → [`0049c384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c384.md) FUN_0049c384

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a1c4) · [`0049a1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a1fc) · [`0049a2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a2ac)
- 新版 [`0049c3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c384.md#insn-0049c3f4) · [`0049c42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c384.md#insn-0049c42c) · [`0049c4dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c384.md#insn-0049c4dc)

~~~diff
- 0049a1c4 ["INT_ADD", "register:40f0:8", ["const:49a1c4:8", "const:4:8"]]
- 0049a1c4 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049c3f4 ["INT_ADD", "register:40f0:8", ["const:49c3f4:8", "const:4:8"]]
+ 0049c3f4 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049a1c4 bytes 2bfc1e94
+ 0049c3f4 bytes e7011f94
- 0049a1fc ["INT_ADD", "register:40f0:8", ["const:49a1fc:8", "const:4:8"]]
- 0049a1fc ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049c42c ["INT_ADD", "register:40f0:8", ["const:49c42c:8", "const:4:8"]]
+ 0049c42c ["CALL", null, ["callee:00c5cae0:8"]]
- 0049a1fc bytes f1fb1e94
+ 0049c42c bytes ad011f94
- 0049a2ac ["INT_ADD", "register:40f0:8", ["const:49a2ac:8", "const:4:8"]]
- 0049a2ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049c4dc ["INT_ADD", "register:40f0:8", ["const:49c4dc:8", "const:4:8"]]
+ 0049c4dc ["CALL", null, ["callee:00c5cb00:8"]]
- 0049a2ac bytes cdfb1e94
+ 0049c4dc bytes 89011f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f7ae34bbfcdab0d5f15a954a52700de"></a>

### [`0049a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md) → [`0049c510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c510.md) FUN_0049c510

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049bd3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049bd3c.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a350) · [`0049a388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a388) · [`0049a438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a438)
- 新版 [`0049c580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c510.md#insn-0049c580) · [`0049c5b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c510.md#insn-0049c5b8) · [`0049c668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c510.md#insn-0049c668)

~~~diff
- 0049a350 ["INT_ADD", "register:40f0:8", ["const:49a350:8", "const:4:8"]]
- 0049a350 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049c580 ["INT_ADD", "register:40f0:8", ["const:49c580:8", "const:4:8"]]
+ 0049c580 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049a350 bytes c8fb1e94
+ 0049c580 bytes 84011f94
- 0049a388 ["INT_ADD", "register:40f0:8", ["const:49a388:8", "const:4:8"]]
- 0049a388 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049c5b8 ["INT_ADD", "register:40f0:8", ["const:49c5b8:8", "const:4:8"]]
+ 0049c5b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049a388 bytes 8efb1e94
+ 0049c5b8 bytes 4a011f94
- 0049a438 ["INT_ADD", "register:40f0:8", ["const:49a438:8", "const:4:8"]]
- 0049a438 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049c668 ["INT_ADD", "register:40f0:8", ["const:49c668:8", "const:4:8"]]
+ 0049c668 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049a438 bytes 6afb1e94
+ 0049c668 bytes 26011f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f004a1cfc26012a0bd0f8d9ba8a41b2"></a>

### [`0049a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md) → [`0049c69c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c69c.md) FUN_0049c69c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498540.md) · 呼出先 4件 [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)
- 新版 呼出元 1件 [`0049a770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a770.md) · 呼出先 4件 [`0049ba10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049b/0049ba10.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a4e8) · [`0049a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a510) · [`0049a520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a520)
- 新版 [`0049c718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c69c.md#insn-0049c718) · [`0049c740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c69c.md#insn-0049c740) · [`0049c750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c69c.md#insn-0049c750)

~~~diff
- 0049a4e8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0049a4e8 ["INT_ADD", "register:40f0:8", ["const:49a4e8:8", "const:4:8"]]
- 0049a4e8 ["CALLIND", null, ["register:0:8"]]
+ 0049c718 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0049c718 ["INT_ADD", "register:40f0:8", ["const:49c718:8", "const:4:8"]]
+ 0049c718 ["CALLIND", null, ["register:0:8"]]
- 0049a4e8 bytes 20013fd6
+ 0049c718 bytes 20013fd6
- 0049a510 ["COPY", "register:0:8", ["register:4040:8"]]
- 0049a510 ["INT_ADD", "register:40f0:8", ["const:49a510:8", "const:4:8"]]
- 0049a510 ["CALLIND", null, ["register:0:8"]]
+ 0049c740 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049c740 ["INT_ADD", "register:40f0:8", ["const:49c740:8", "const:4:8"]]
+ 0049c740 ["CALLIND", null, ["register:0:8"]]
- 0049a510 bytes 00013fd6
+ 0049c740 bytes 00013fd6
- 0049a520 ["INT_ADD", "register:40f0:8", ["const:49a520:8", "const:4:8"]]
- 0049a520 ["CALL", null, ["callee:0049ba10:8"]]
+ 0049c750 ["INT_ADD", "register:40f0:8", ["const:49c750:8", "const:4:8"]]
+ 0049c750 ["CALL", null, ["callee:0049ba10:8"]]
- 0049a520 bytes b0fcff97
+ 0049c750 bytes b0fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af9da5f201b05264f962e05abac83f8d"></a>

### [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) → [`0049c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md) FUN_0049c844

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0049aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md) [`0049ac5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md) [`0049ade8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0049ab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ab80.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0049cd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049cd04.md) [`0049ce8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049ce8c.md) [`0049d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d018.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a6ac) · [`0049a6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a6f0) · [`0049a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a700)
- 新版 [`0049c8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md#insn-0049c8dc) · [`0049c920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md#insn-0049c920) · [`0049c930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md#insn-0049c930)

~~~diff
- 0049a6ac ["INT_ADD", "register:40f0:8", ["const:49a6ac:8", "const:4:8"]]
- 0049a6ac ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049c8dc ["INT_ADD", "register:40f0:8", ["const:49c8dc:8", "const:4:8"]]
+ 0049c8dc ["CALL", null, ["callee:00c5cb90:8"]]
- 0049a6ac bytes f1fa1e94
+ 0049c8dc bytes ad001f94
- 0049a6f0 ["INT_ADD", "register:40f0:8", ["const:49a6f0:8", "const:4:8"]]
- 0049a6f0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049c920 ["INT_ADD", "register:40f0:8", ["const:49c920:8", "const:4:8"]]
+ 0049c920 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049a6f0 bytes b4fa1e94
+ 0049c920 bytes 70001f94
- 0049a700 ["INT_ADD", "register:40f0:8", ["const:49a700:8", "const:4:8"]]
- 0049a700 ["CALL", null, ["callee:0049cd04:8"]]
+ 0049c930 ["INT_ADD", "register:40f0:8", ["const:49c930:8", "const:4:8"]]
+ 0049c930 ["CALL", null, ["callee:0049cd04:8"]]
- 0049a700 bytes f5000094
+ 0049c930 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a24fad3de5865d01b33c6d366003f27f"></a>

### [`0049aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md) → [`0049cd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049cd04.md) FUN_0049cd04

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ab3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ab3c) · [`0049ab74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ab74) · [`0049ac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ac24)
- 新版 [`0049cd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049cd04.md#insn-0049cd6c) · [`0049cda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049cd04.md#insn-0049cda4) · [`0049ce54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049cd04.md#insn-0049ce54)

~~~diff
- 0049ab3c ["INT_ADD", "register:40f0:8", ["const:49ab3c:8", "const:4:8"]]
- 0049ab3c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049cd6c ["INT_ADD", "register:40f0:8", ["const:49cd6c:8", "const:4:8"]]
+ 0049cd6c ["CALL", null, ["callee:00c5cb90:8"]]
- 0049ab3c bytes cdf91e94
+ 0049cd6c bytes 89ff1e94
- 0049ab74 ["INT_ADD", "register:40f0:8", ["const:49ab74:8", "const:4:8"]]
- 0049ab74 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049cda4 ["INT_ADD", "register:40f0:8", ["const:49cda4:8", "const:4:8"]]
+ 0049cda4 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ab74 bytes 93f91e94
+ 0049cda4 bytes 4fff1e94
- 0049ac24 ["INT_ADD", "register:40f0:8", ["const:49ac24:8", "const:4:8"]]
- 0049ac24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049ce54 ["INT_ADD", "register:40f0:8", ["const:49ce54:8", "const:4:8"]]
+ 0049ce54 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049ac24 bytes 6ff91e94
+ 0049ce54 bytes 2bff1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2ad30551dcbe053dcc93ad7ce2540c6"></a>

### [`0049ac5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md) → [`0049ce8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049ce8c.md) FUN_0049ce8c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049accc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049accc) · [`0049ad04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049ad04) · [`0049adb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049adb4)
- 新版 [`0049cefc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049ce8c.md#insn-0049cefc) · [`0049cf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049ce8c.md#insn-0049cf34) · [`0049cfe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049ce8c.md#insn-0049cfe4)

~~~diff
- 0049accc ["INT_ADD", "register:40f0:8", ["const:49accc:8", "const:4:8"]]
- 0049accc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049cefc ["INT_ADD", "register:40f0:8", ["const:49cefc:8", "const:4:8"]]
+ 0049cefc ["CALL", null, ["callee:00c5cb90:8"]]
- 0049accc bytes 69f91e94
+ 0049cefc bytes 25ff1e94
- 0049ad04 ["INT_ADD", "register:40f0:8", ["const:49ad04:8", "const:4:8"]]
- 0049ad04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049cf34 ["INT_ADD", "register:40f0:8", ["const:49cf34:8", "const:4:8"]]
+ 0049cf34 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ad04 bytes 2ff91e94
+ 0049cf34 bytes ebfe1e94
- 0049adb4 ["INT_ADD", "register:40f0:8", ["const:49adb4:8", "const:4:8"]]
- 0049adb4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049cfe4 ["INT_ADD", "register:40f0:8", ["const:49cfe4:8", "const:4:8"]]
+ 0049cfe4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049adb4 bytes 0bf91e94
+ 0049cfe4 bytes c7fe1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a897cf8d95c79916c2ae84189ff0eee6"></a>

### [`0049ade8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md) → [`0049d018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d018.md) FUN_0049d018

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0049c844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049c/0049c844.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ae58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049ae58) · [`0049ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049ae90) · [`0049af40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049af40)
- 新版 [`0049d088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d018.md#insn-0049d088) · [`0049d0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d018.md#insn-0049d0c0) · [`0049d170`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d018.md#insn-0049d170)

~~~diff
- 0049ae58 ["INT_ADD", "register:40f0:8", ["const:49ae58:8", "const:4:8"]]
- 0049ae58 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0049d088 ["INT_ADD", "register:40f0:8", ["const:49d088:8", "const:4:8"]]
+ 0049d088 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049ae58 bytes 06f91e94
+ 0049d088 bytes c2fe1e94
- 0049ae90 ["INT_ADD", "register:40f0:8", ["const:49ae90:8", "const:4:8"]]
- 0049ae90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049d0c0 ["INT_ADD", "register:40f0:8", ["const:49d0c0:8", "const:4:8"]]
+ 0049d0c0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ae90 bytes ccf81e94
+ 0049d0c0 bytes 88fe1e94
- 0049af40 ["INT_ADD", "register:40f0:8", ["const:49af40:8", "const:4:8"]]
- 0049af40 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049d170 ["INT_ADD", "register:40f0:8", ["const:49d170:8", "const:4:8"]]
+ 0049d170 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049af40 bytes a8f81e94
+ 0049d170 bytes 64fe1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-039b6dac03f711a60162b14b1b05fb68"></a>

### [`0049b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md) → [`0049d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d294.md) FUN_0049d294

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049ac84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049ac84.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md#insn-0049b080)
- 新版 [`0049d2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d294.md#insn-0049d2b0)

~~~diff
- 0049b080 ["INT_ADD", "register:40f0:8", ["const:49b080:8", "const:4:8"]]
- 0049b080 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0049d2b0 ["INT_ADD", "register:40f0:8", ["const:49d2b0:8", "const:4:8"]]
+ 0049d2b0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0049b080 bytes 4cf81e94
+ 0049d2b0 bytes 08fe1e94
~~~


<a id="compare-d856d34e6f525f8c6dbbb2531f85b33c"></a>

### [`0049b094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md) → [`0049d2c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d2c4.md) FUN_0049d2c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59820.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0048ba48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048b/0048ba48.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0c0) · [`0049b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0dc) · [`0049b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0e8)
- 新版 [`0049d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d2c4.md#insn-0049d2f0) · [`0049d30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d2c4.md#insn-0049d30c) · [`0049d318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d2c4.md#insn-0049d318)

~~~diff
- 0049b0c0 ["INT_ADD", "register:40f0:8", ["const:49b0c0:8", "const:4:8"]]
- 0049b0c0 ["CALL", null, ["callee:00c5d140:8"]]
+ 0049d2f0 ["INT_ADD", "register:40f0:8", ["const:49d2f0:8", "const:4:8"]]
+ 0049d2f0 ["CALL", null, ["callee:00c5d140:8"]]
- 0049b0c0 bytes d8f91e94
+ 0049d2f0 bytes 94ff1e94
- 0049b0dc ["INT_ADD", "register:40f0:8", ["const:49b0dc:8", "const:4:8"]]
- 0049b0dc ["CALL", null, ["callee:0048ba48:8"]]
+ 0049d30c ["INT_ADD", "register:40f0:8", ["const:49d30c:8", "const:4:8"]]
+ 0049d30c ["CALL", null, ["callee:0048ba48:8"]]
- 0049b0dc bytes cfb9ff97
+ 0049d30c bytes cfb9ff97
- 0049b0e8 ["INT_ADD", "register:40f0:8", ["const:49b0e8:8", "const:4:8"]]
- 0049b0e8 ["CALL", null, ["callee:00c58950:8"]]
+ 0049d318 ["INT_ADD", "register:40f0:8", ["const:49d318:8", "const:4:8"]]
+ 0049d318 ["CALL", null, ["callee:00c58950:8"]]
- 0049b0e8 bytes cee71e94
+ 0049d318 bytes 8eed1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2194afd296b0ca9ec5c50c73682ea42b"></a>

### [`0049b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md) → [`0049d974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d974.md) FUN_0049d974

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md#insn-0049b780) · [`0049b79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md#insn-0049b79c)
- 新版 [`0049d9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d974.md#insn-0049d9b0) · [`0049d9cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049d974.md#insn-0049d9cc)

~~~diff
- 0049b780 ["INT_ADD", "register:40f0:8", ["const:49b780:8", "const:4:8"]]
- 0049b780 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0049d9b0 ["INT_ADD", "register:40f0:8", ["const:49d9b0:8", "const:4:8"]]
+ 0049d9b0 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049b780 bytes 90f61e94
+ 0049d9b0 bytes 4cfc1e94
- 0049b79c ["INT_ADD", "register:40f0:8", ["const:49b79c:8", "const:4:8"]]
- 0049b79c ["CALL", null, ["callee:00c5cce0:8"]]
+ 0049d9cc ["INT_ADD", "register:40f0:8", ["const:49d9cc:8", "const:4:8"]]
+ 0049d9cc ["CALL", null, ["callee:00c5cce0:8"]]
- 0049b79c bytes 09f71e94
+ 0049d9cc bytes c5fc1e94
~~~


<a id="compare-bf6bd6f224a69f890f7cf06b71fe1aed"></a>

### [`0049b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md) → [`0049db4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049db4c.md) FUN_0049db4c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 4件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a9dad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9dad8.md) · 呼出先 4件 [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) [`004a24f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a24f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b948) · [`0049b968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b968) · [`0049b99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b99c)
- 新版 [`0049db78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049db4c.md#insn-0049db78) · [`0049db98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049db4c.md#insn-0049db98) · [`0049dbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049db4c.md#insn-0049dbcc)

~~~diff
- 0049b948 ["INT_ADD", "register:40f0:8", ["const:49b948:8", "const:4:8"]]
- 0049b948 ["CALL", null, ["callee:004a24f0:8"]]
+ 0049db78 ["INT_ADD", "register:40f0:8", ["const:49db78:8", "const:4:8"]]
+ 0049db78 ["CALL", null, ["callee:004a24f0:8"]]
- 0049b948 bytes 5e120094
+ 0049db78 bytes 5e120094
- 0049b968 ["INT_ADD", "register:40f0:8", ["const:49b968:8", "const:4:8"]]
- 0049b968 ["CALL", null, ["callee:0049dc2c:8"]]
+ 0049db98 ["INT_ADD", "register:40f0:8", ["const:49db98:8", "const:4:8"]]
+ 0049db98 ["CALL", null, ["callee:0049dc2c:8"]]
- 0049b968 bytes 25000094
+ 0049db98 bytes 25000094
- 0049b99c ["INT_ADD", "register:40f0:8", ["const:49b99c:8", "const:4:8"]]
- 0049b99c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049dbcc ["INT_ADD", "register:40f0:8", ["const:49dbcc:8", "const:4:8"]]
+ 0049dbcc ["CALL", null, ["callee:00c5cb00:8"]]
- 0049b99c bytes 11f61e94
+ 0049dbcc bytes cdfb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a48003ccb3f9130cad8a7c1a46ae77d9"></a>

### [`0049bf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bf58.md) → [`0049e188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e188.md) FUN_0049e188

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049bf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bf58.md#insn-0049bf9c)
- 新版 [`0049e1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e188.md#insn-0049e1cc)

~~~diff
- 0049bf9c ["INT_ADD", "register:40f0:8", ["const:49bf9c:8", "const:4:8"]]
- 0049bf9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049e1cc ["INT_ADD", "register:40f0:8", ["const:49e1cc:8", "const:4:8"]]
+ 0049e1cc ["CALL", null, ["callee:00c5cb00:8"]]
- 0049bf9c bytes 91f41e94
+ 0049e1cc bytes 4dfa1e94
~~~


<a id="compare-01880d64e76af28c707a277cfa2d2cdb"></a>

### [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) → [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) FUN_0049e5c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 8件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 8件 [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) [`0049f814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md) [`0049f998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md) [`0049fa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md) [`0049fe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049c3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c3e8) · [`0049c3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c3fc) · [`0049c488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c488)
- 新版 [`0049e618`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md#insn-0049e618) · [`0049e62c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md#insn-0049e62c) · [`0049e6b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md#insn-0049e6b8)

~~~diff
- 0049c3e8 ["INT_ADD", "register:40f0:8", ["const:49c3e8:8", "const:4:8"]]
- 0049c3e8 ["CALL", null, ["callee:0049f738:8"]]
+ 0049e618 ["INT_ADD", "register:40f0:8", ["const:49e618:8", "const:4:8"]]
+ 0049e618 ["CALL", null, ["callee:0049f738:8"]]
- 0049c3e8 bytes 48040094
+ 0049e618 bytes 48040094
- 0049c3fc ["INT_ADD", "register:40f0:8", ["const:49c3fc:8", "const:4:8"]]
- 0049c3fc ["CALL", null, ["callee:0049f738:8"]]
+ 0049e62c ["INT_ADD", "register:40f0:8", ["const:49e62c:8", "const:4:8"]]
+ 0049e62c ["CALL", null, ["callee:0049f738:8"]]
- 0049c3fc bytes 43040094
+ 0049e62c bytes 43040094
- 0049c488 ["INT_ADD", "register:40f0:8", ["const:49c488:8", "const:4:8"]]
- 0049c488 ["CALL", null, ["callee:0049f738:8"]]
+ 0049e6b8 ["INT_ADD", "register:40f0:8", ["const:49e6b8:8", "const:4:8"]]
+ 0049e6b8 ["CALL", null, ["callee:0049f738:8"]]
- 0049c488 bytes 20040094
+ 0049e6b8 bytes 20040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb963e391e95ae5106923ae7ae1aad51"></a>

### [`0049d3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d3f8.md) → [`0049f628`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f628.md) FUN_0049f628

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d3f8.md#insn-0049d438)
- 新版 [`0049f668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f628.md#insn-0049f668)

~~~diff
- 0049d438 ["INT_ADD", "register:40f0:8", ["const:49d438:8", "const:4:8"]]
- 0049d438 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0049f668 ["INT_ADD", "register:40f0:8", ["const:49f668:8", "const:4:8"]]
+ 0049f668 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049d438 bytes 6aef1e94
+ 0049f668 bytes 26f51e94
~~~


<a id="compare-ca4d5a962ea2b404d147303b4dcebbb3"></a>

### [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) → [`0049f6a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f6a0.md) FUN_0049f6a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)
- 新版 呼出元 1件 [`00a9dad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9d/00a9dad8.md) · 呼出先 2件 [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md#insn-0049d500) · [`0049d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md#insn-0049d504)
- 新版 [`0049f730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f6a0.md#insn-0049f730) · [`0049f734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f6a0.md#insn-0049f734)

~~~diff
- 0049d500 ["INT_ADD", "register:40f0:8", ["const:49d500:8", "const:4:8"]]
- 0049d500 ["CALL", null, ["callee:004a19a4:8"]]
+ 0049f730 ["INT_ADD", "register:40f0:8", ["const:49f730:8", "const:4:8"]]
+ 0049f730 ["CALL", null, ["callee:004a19a4:8"]]
- 0049d500 bytes 9d080094
+ 0049f730 bytes 9d080094
- 0049d504 ["INT_ADD", "register:40f0:8", ["const:49d504:8", "const:4:8"]]
- 0049d504 ["CALL", null, ["callee:004a19b8:8"]]
+ 0049f734 ["INT_ADD", "register:40f0:8", ["const:49f734:8", "const:4:8"]]
+ 0049f734 ["CALL", null, ["callee:004a19b8:8"]]
- 0049d504 bytes a1080094
+ 0049f734 bytes a1080094
~~~


<a id="compare-8519ea481c3fc979efc0434a3bf5fa9f"></a>

### [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) → [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md) FUN_0049f738

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)
- 新版 呼出元 4件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) [`0049f998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md) [`0049fa64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fa64.md) [`0049fe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049fe58.md) · 呼出先 2件 [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5d0) · [`0049d5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5d8) · [`0049d5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5dc)
- 新版 [`0049f800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md#insn-0049f800) · [`0049f808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md#insn-0049f808) · [`0049f80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md#insn-0049f80c)

~~~diff
- 0049d5d0 ["INT_ADD", "register:40f0:8", ["const:49d5d0:8", "const:4:8"]]
- 0049d5d0 ["CALL", null, ["callee:004a19a4:8"]]
+ 0049f800 ["INT_ADD", "register:40f0:8", ["const:49f800:8", "const:4:8"]]
+ 0049f800 ["CALL", null, ["callee:004a19a4:8"]]
- 0049d5d0 bytes 69080094
+ 0049f800 bytes 69080094
- 0049d5d8 ["INT_ADD", "register:40f0:8", ["const:49d5d8:8", "const:4:8"]]
- 0049d5d8 ["CALL", null, ["callee:004a19b8:8"]]
+ 0049f808 ["INT_ADD", "register:40f0:8", ["const:49f808:8", "const:4:8"]]
+ 0049f808 ["CALL", null, ["callee:004a19b8:8"]]
- 0049d5d8 bytes 6c080094
+ 0049f808 bytes 6c080094
- 0049d5dc ["INT_ADD", "register:40f0:8", ["const:49d5dc:8", "const:4:8"]]
- 0049d5dc ["CALL", null, ["callee:004a19a4:8"]]
+ 0049f80c ["INT_ADD", "register:40f0:8", ["const:49f80c:8", "const:4:8"]]
+ 0049f80c ["CALL", null, ["callee:004a19a4:8"]]
- 0049d5dc bytes 66080094
+ 0049f80c bytes 66080094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-def1b838f9c7b5fb013019da7b84d06c"></a>

### [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) → [`0049f998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md) FUN_0049f998

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 1件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md)
- 新版 呼出元 1件 [`0049e5c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e5c4.md) · 呼出先 1件 [`0049f738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f738.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7b0) · [`0049d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7d0) · [`0049d7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7e4)
- 新版 [`0049f9e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md#insn-0049f9e0) · [`0049fa00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md#insn-0049fa00) · [`0049fa14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f998.md#insn-0049fa14)

~~~diff
- 0049d7b0 ["INT_ADD", "register:40f0:8", ["const:49d7b0:8", "const:4:8"]]
- 0049d7b0 ["CALL", null, ["callee:0049f738:8"]]
+ 0049f9e0 ["INT_ADD", "register:40f0:8", ["const:49f9e0:8", "const:4:8"]]
+ 0049f9e0 ["CALL", null, ["callee:0049f738:8"]]
- 0049d7b0 bytes 56ffff97
+ 0049f9e0 bytes 56ffff97
- 0049d7d0 ["INT_ADD", "register:40f0:8", ["const:49d7d0:8", "const:4:8"]]
- 0049d7d0 ["CALL", null, ["callee:0049f738:8"]]
+ 0049fa00 ["INT_ADD", "register:40f0:8", ["const:49fa00:8", "const:4:8"]]
+ 0049fa00 ["CALL", null, ["callee:0049f738:8"]]
- 0049d7d0 bytes 4effff97
+ 0049fa00 bytes 4effff97
- 0049d7e4 ["INT_ADD", "register:40f0:8", ["const:49d7e4:8", "const:4:8"]]
- 0049d7e4 ["CALL", null, ["callee:0049f738:8"]]
+ 0049fa14 ["INT_ADD", "register:40f0:8", ["const:49fa14:8", "const:4:8"]]
+ 0049fa14 ["CALL", null, ["callee:0049f738:8"]]
- 0049d7e4 bytes 49ffff97
+ 0049fa14 bytes 49ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b25e239e785bd268a73bde4c6b3ebe4e"></a>

### [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) → [`0049ffc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md) FUN_0049ffc0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 8件 [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) · 呼出先 8件 [`004a104c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a104c.md) [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`004a1e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e80.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049ddd8) · [`0049ddf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049ddf4) · [`0049de4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049de4c)
- 新版 [`004a0008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md#insn-004a0008) · [`004a0024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md#insn-004a0024) · [`004a007c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049ffc0.md#insn-004a007c)

~~~diff
- 0049ddd8 ["INT_ADD", "register:40f0:8", ["const:49ddd8:8", "const:4:8"]]
- 0049ddd8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a0008 ["INT_ADD", "register:40f0:8", ["const:4a0008:8", "const:4:8"]]
+ 004a0008 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ddd8 bytes faec1e94
+ 004a0008 bytes b6f21e94
- 0049ddf4 ["INT_ADD", "register:40f0:8", ["const:49ddf4:8", "const:4:8"]]
- 0049ddf4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a0024 ["INT_ADD", "register:40f0:8", ["const:4a0024:8", "const:4:8"]]
+ 004a0024 ["CALL", null, ["callee:00c5cce0:8"]]
- 0049ddf4 bytes 73ed1e94
+ 004a0024 bytes 2ff31e94
- 0049de4c ["INT_ADD", "register:40f0:8", ["const:49de4c:8", "const:4:8"]]
- 0049de4c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a007c ["INT_ADD", "register:40f0:8", ["const:4a007c:8", "const:4:8"]]
+ 004a007c ["CALL", null, ["callee:00c5cb90:8"]]
- 0049de4c bytes 09ed1e94
+ 004a007c bytes c5f21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-260fedebd3b67f5a90f534427fed065f"></a>

### [`0049dfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dfc8.md) → [`004a01f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a01f8.md) FUN_004a01f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dfc8.md#insn-0049e014)
- 新版 [`004a0244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a01f8.md#insn-004a0244)

~~~diff
- 0049e014 ["INT_ADD", "register:40f0:8", ["const:49e014:8", "const:4:8"]]
- 0049e014 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a0244 ["INT_ADD", "register:40f0:8", ["const:4a0244:8", "const:4:8"]]
+ 004a0244 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049e014 bytes 73ec1e94
+ 004a0244 bytes 2ff21e94
~~~


<a id="compare-2b72865c27387e1a3554d3ac01f6141c"></a>

### [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) → [`004a04e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md) FUN_004a04e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)
- 新版 呼出元 1件 [`0049f3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f3c0.md) · 呼出先 2件 [`004a19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19a4.md) [`004a19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e5d8) · [`0049e804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e804) · [`0049e80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e80c)
- 新版 [`004a0808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md#insn-004a0808) · [`004a0a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md#insn-004a0a34) · [`004a0a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a04e0.md#insn-004a0a3c)

~~~diff
- 0049e5d8 ["INT_ADD", "register:40f0:8", ["const:49e5d8:8", "const:4:8"]]
- 0049e5d8 ["CALL", null, ["callee:004a19b8:8"]]
+ 004a0808 ["INT_ADD", "register:40f0:8", ["const:4a0808:8", "const:4:8"]]
+ 004a0808 ["CALL", null, ["callee:004a19b8:8"]]
- 0049e5d8 bytes 6c040094
+ 004a0808 bytes 6c040094
- 0049e804 ["INT_ADD", "register:40f0:8", ["const:49e804:8", "const:4:8"]]
- 0049e804 ["CALL", null, ["callee:004a19b8:8"]]
+ 004a0a34 ["INT_ADD", "register:40f0:8", ["const:4a0a34:8", "const:4:8"]]
+ 004a0a34 ["CALL", null, ["callee:004a19b8:8"]]
- 0049e804 bytes e1030094
+ 004a0a34 bytes e1030094
- 0049e80c ["INT_ADD", "register:40f0:8", ["const:49e80c:8", "const:4:8"]]
- 0049e80c ["CALL", null, ["callee:004a19a4:8"]]
+ 004a0a3c ["INT_ADD", "register:40f0:8", ["const:4a0a3c:8", "const:4:8"]]
+ 004a0a3c ["CALL", null, ["callee:004a19a4:8"]]
- 0049e80c bytes da030094
+ 004a0a3c bytes da030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e19b748e0a8aa349bfc73d1c466e157"></a>

### [`0049e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md) → [`004a0a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0a64.md) FUN_004a0a64

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`0073cd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cd4c.md) [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) [`008c8ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c8/008c8ea8.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 4件 [`0049f814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md) [`0073ee64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073e/0073ee64.md) [`008c98f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008c9/008c98f0.md) [`008cb68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008cb/008cb68c.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e8d8) · [`0049e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e94c) · [`0049e988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e988)
- 新版 [`004a0b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0a64.md#insn-004a0b08) · [`004a0b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0a64.md#insn-004a0b7c) · [`004a0bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0a64.md#insn-004a0bb8)

~~~diff
- 0049e8d8 ["INT_ADD", "register:40f0:8", ["const:49e8d8:8", "const:4:8"]]
- 0049e8d8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a0b08 ["INT_ADD", "register:40f0:8", ["const:4a0b08:8", "const:4:8"]]
+ 004a0b08 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049e8d8 bytes 3aea1e94
+ 004a0b08 bytes f6ef1e94
- 0049e94c ["INT_ADD", "register:40f0:8", ["const:49e94c:8", "const:4:8"]]
- 0049e94c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a0b7c ["INT_ADD", "register:40f0:8", ["const:4a0b7c:8", "const:4:8"]]
+ 004a0b7c ["CALL", null, ["callee:00c5cb90:8"]]
- 0049e94c bytes 49ea1e94
+ 004a0b7c bytes 05f01e94
- 0049e988 ["INT_ADD", "register:40f0:8", ["const:49e988:8", "const:4:8"]]
- 0049e988 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a0bb8 ["INT_ADD", "register:40f0:8", ["const:4a0bb8:8", "const:4:8"]]
+ 004a0bb8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049e988 bytes 0eea1e94
+ 004a0bb8 bytes caef1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b525acfeb21f5633455b98a64ad2ebe"></a>

### [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) → [`004a0c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md) FUN_004a0c74

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0049fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0049f814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049f/0049f814.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`004a1e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e94.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049eafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eafc) · [`0049eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eb3c) · [`0049eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eb50)
- 新版 [`004a0d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md#insn-004a0d2c) · [`004a0d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md#insn-004a0d6c) · [`004a0d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md#insn-004a0d80)

~~~diff
- 0049eafc ["INT_ADD", "register:40f0:8", ["const:49eafc:8", "const:4:8"]]
- 0049eafc ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a0d2c ["INT_ADD", "register:40f0:8", ["const:4a0d2c:8", "const:4:8"]]
+ 004a0d2c ["CALL", null, ["callee:00c5cae0:8"]]
- 0049eafc bytes b1e91e94
+ 004a0d2c bytes 6def1e94
- 0049eb3c ["INT_ADD", "register:40f0:8", ["const:49eb3c:8", "const:4:8"]]
- 0049eb3c ["CALL", null, ["callee:004a1e94:8"]]
+ 004a0d6c ["INT_ADD", "register:40f0:8", ["const:4a0d6c:8", "const:4:8"]]
+ 004a0d6c ["CALL", null, ["callee:004a1e94:8"]]
- 0049eb3c bytes 4a040094
+ 004a0d6c bytes 4a040094
- 0049eb50 ["INT_ADD", "register:40f0:8", ["const:49eb50:8", "const:4:8"]]
- 0049eb50 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004a0d80 ["INT_ADD", "register:40f0:8", ["const:4a0d80:8", "const:4:8"]]
+ 004a0d80 ["CALL", null, ["callee:00c5cc50:8"]]
- 0049eb50 bytes f8e91e94
+ 004a0d80 bytes b4ef1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36e8285cef4c3be7d045d58ef722fd2c"></a>

### [`0049ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md) → [`004a1140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1140.md) FUN_004a1140

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 2件 [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md#insn-0049ef4c) · [`0049f010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md#insn-0049f010)
- 新版 [`004a117c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1140.md#insn-004a117c) · [`004a1240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1140.md#insn-004a1240)

~~~diff
- 0049ef4c ["INT_ADD", "register:40f0:8", ["const:49ef4c:8", "const:4:8"]]
- 0049ef4c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a117c ["INT_ADD", "register:40f0:8", ["const:4a117c:8", "const:4:8"]]
+ 004a117c ["CALL", null, ["callee:00c5cae0:8"]]
- 0049ef4c bytes 9de81e94
+ 004a117c bytes 59ee1e94
- 0049f010 ["INT_ADD", "register:40f0:8", ["const:49f010:8", "const:4:8"]]
- 0049f010 ["CALL", null, ["callee:0047fc58:8"]]
+ 004a1240 ["INT_ADD", "register:40f0:8", ["const:4a1240:8", "const:4:8"]]
+ 004a1240 ["CALL", null, ["callee:0047fc58:8"]]
- 0049f010 bytes 867aff97
+ 004a1240 bytes 867aff97
~~~


<a id="compare-5402e9cd67673e526a8cb2230f3b15d4"></a>

### [`0049f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md) → [`004a1244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md) FUN_004a1244

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 7件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`0049f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f4ec.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049dc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049dc2c.md) · 呼出先 7件 [`0047fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md) [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`004a171c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a171c.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f17c) · [`0049f1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f1d4) · [`0049f1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f1ec)
- 新版 [`004a13ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md#insn-004a13ac) · [`004a1404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md#insn-004a1404) · [`004a141c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md#insn-004a141c)

~~~diff
- 0049f17c ["INT_ADD", "register:40f0:8", ["const:49f17c:8", "const:4:8"]]
- 0049f17c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a13ac ["INT_ADD", "register:40f0:8", ["const:4a13ac:8", "const:4:8"]]
+ 004a13ac ["CALL", null, ["callee:00c5cb90:8"]]
- 0049f17c bytes 3de81e94
+ 004a13ac bytes f9ed1e94
- 0049f1d4 ["INT_ADD", "register:40f0:8", ["const:49f1d4:8", "const:4:8"]]
- 0049f1d4 ["CALL", null, ["callee:004a171c:8"]]
+ 004a1404 ["INT_ADD", "register:40f0:8", ["const:4a1404:8", "const:4:8"]]
+ 004a1404 ["CALL", null, ["callee:004a171c:8"]]
- 0049f1d4 bytes c6000094
+ 004a1404 bytes c6000094
- 0049f1ec ["INT_ADD", "register:40f0:8", ["const:49f1ec:8", "const:4:8"]]
- 0049f1ec ["CALL", null, ["callee:0047fb54:8"]]
+ 004a141c ["INT_ADD", "register:40f0:8", ["const:4a141c:8", "const:4:8"]]
+ 004a141c ["CALL", null, ["callee:0047fb54:8"]]
- 0049f1ec bytes ce79ff97
+ 004a141c bytes ce79ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5181ad929b220737d9d66a6452429d02"></a>

### [`0049f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f6e0.md) → [`004a1910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1910.md) FUN_004a1910

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049e1fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e1fc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f6e0.md#insn-0049f73c)
- 新版 [`004a196c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1910.md#insn-004a196c)

~~~diff
- 0049f73c ["INT_ADD", "register:40f0:8", ["const:49f73c:8", "const:4:8"]]
- 0049f73c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a196c ["INT_ADD", "register:40f0:8", ["const:4a196c:8", "const:4:8"]]
+ 004a196c ["CALL", null, ["callee:00c5cb00:8"]]
- 0049f73c bytes a9e61e94
+ 004a196c bytes 65ec1e94
~~~


<a id="compare-1371f9d2ad9609408e95760dbc24ffd0"></a>

### [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) → [`004a19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md) FUN_004a19e0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f830) · [`0049f864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f864) · [`0049f974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f974)
- 新版 [`004a1a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md#insn-004a1a60) · [`004a1a94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md#insn-004a1a94) · [`004a1ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19e0.md#insn-004a1ba4)

~~~diff
- 0049f830 ["INT_ADD", "register:40f0:8", ["const:49f830:8", "const:4:8"]]
- 0049f830 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a1a60 ["INT_ADD", "register:40f0:8", ["const:4a1a60:8", "const:4:8"]]
+ 004a1a60 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049f830 bytes 64e61e94
+ 004a1a60 bytes 20ec1e94
- 0049f864 ["INT_ADD", "register:40f0:8", ["const:49f864:8", "const:4:8"]]
- 0049f864 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a1a94 ["INT_ADD", "register:40f0:8", ["const:4a1a94:8", "const:4:8"]]
+ 004a1a94 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049f864 bytes 83e61e94
+ 004a1a94 bytes 3fec1e94
- 0049f974 ["INT_ADD", "register:40f0:8", ["const:49f974:8", "const:4:8"]]
- 0049f974 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a1ba4 ["INT_ADD", "register:40f0:8", ["const:4a1ba4:8", "const:4:8"]]
+ 004a1ba4 ["CALL", null, ["callee:00c5cb90:8"]]
- 0049f974 bytes 3fe61e94
+ 004a1ba4 bytes fbeb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78dd2e4fce51cb0b3ae50492838c961e"></a>

### [`0049fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md) → [`004a1ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1ccc.md) FUN_004a1ccc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0049fc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0049e918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049e/0049e918.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004a1e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e58.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049fb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fb28) · [`0049fbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fbe0) · [`0049fbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fbfc)
- 新版 [`004a1d58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1ccc.md#insn-004a1d58) · [`004a1e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1ccc.md#insn-004a1e10) · [`004a1e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1ccc.md#insn-004a1e2c)

~~~diff
- 0049fb28 ["INT_ADD", "register:40f0:8", ["const:49fb28:8", "const:4:8"]]
- 0049fb28 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a1d58 ["INT_ADD", "register:40f0:8", ["const:4a1d58:8", "const:4:8"]]
+ 004a1d58 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049fb28 bytes a6e51e94
+ 004a1d58 bytes 62eb1e94
- 0049fbe0 ["INT_ADD", "register:40f0:8", ["const:49fbe0:8", "const:4:8"]]
- 0049fbe0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a1e10 ["INT_ADD", "register:40f0:8", ["const:4a1e10:8", "const:4:8"]]
+ 004a1e10 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049fbe0 bytes 80e51e94
+ 004a1e10 bytes 3ceb1e94
- 0049fbfc ["INT_ADD", "register:40f0:8", ["const:49fbfc:8", "const:4:8"]]
- 0049fbfc ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a1e2c ["INT_ADD", "register:40f0:8", ["const:4a1e2c:8", "const:4:8"]]
+ 004a1e2c ["CALL", null, ["callee:00c5cb00:8"]]
- 0049fbfc bytes 79e51e94
+ 004a1e2c bytes 35eb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd65cf39c0209f93954c99d267001418"></a>

### [`0049fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md) → [`004a1e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e94.md) FUN_004a1e94

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004a0c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a0/004a0c74.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049fccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fccc) · [`0049fd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fd04) · [`0049fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fdb4)
- 新版 [`004a1efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e94.md#insn-004a1efc) · [`004a1f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e94.md#insn-004a1f34) · [`004a1fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1e94.md#insn-004a1fe4)

~~~diff
- 0049fccc ["INT_ADD", "register:40f0:8", ["const:49fccc:8", "const:4:8"]]
- 0049fccc ["CALL", null, ["callee:00c5cb90:8"]]
+ 004a1efc ["INT_ADD", "register:40f0:8", ["const:4a1efc:8", "const:4:8"]]
+ 004a1efc ["CALL", null, ["callee:00c5cb90:8"]]
- 0049fccc bytes 69e51e94
+ 004a1efc bytes 25eb1e94
- 0049fd04 ["INT_ADD", "register:40f0:8", ["const:49fd04:8", "const:4:8"]]
- 0049fd04 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a1f34 ["INT_ADD", "register:40f0:8", ["const:4a1f34:8", "const:4:8"]]
+ 004a1f34 ["CALL", null, ["callee:00c5cae0:8"]]
- 0049fd04 bytes 2fe51e94
+ 004a1f34 bytes ebea1e94
- 0049fdb4 ["INT_ADD", "register:40f0:8", ["const:49fdb4:8", "const:4:8"]]
- 0049fdb4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a1fe4 ["INT_ADD", "register:40f0:8", ["const:4a1fe4:8", "const:4:8"]]
+ 004a1fe4 ["CALL", null, ["callee:00c5cb00:8"]]
- 0049fdb4 bytes 0be51e94
+ 004a1fe4 bytes c7ea1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6cfec8949657207fba070ffa5ec16ea"></a>

### [`004a06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md) → [`004a2908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2908.md) FUN_004a2908

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004a0858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004a24f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a24f0.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004a2a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2a88.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a0760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0760) · [`004a0814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0814) · [`004a0830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0830)
- 新版 [`004a2990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2908.md#insn-004a2990) · [`004a2a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2908.md#insn-004a2a44) · [`004a2a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a2/004a2908.md#insn-004a2a60)

~~~diff
- 004a0760 ["INT_ADD", "register:40f0:8", ["const:4a0760:8", "const:4:8"]]
- 004a0760 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a2990 ["INT_ADD", "register:40f0:8", ["const:4a2990:8", "const:4:8"]]
+ 004a2990 ["CALL", null, ["callee:00c5cae0:8"]]
- 004a0760 bytes 98e21e94
+ 004a2990 bytes 54e81e94
- 004a0814 ["INT_ADD", "register:40f0:8", ["const:4a0814:8", "const:4:8"]]
- 004a0814 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a2a44 ["INT_ADD", "register:40f0:8", ["const:4a2a44:8", "const:4:8"]]
+ 004a2a44 ["CALL", null, ["callee:00c5cb00:8"]]
- 004a0814 bytes 73e21e94
+ 004a2a44 bytes 2fe81e94
- 004a0830 ["INT_ADD", "register:40f0:8", ["const:4a0830:8", "const:4:8"]]
- 004a0830 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004a2a60 ["INT_ADD", "register:40f0:8", ["const:4a2a60:8", "const:4:8"]]
+ 004a2a60 ["CALL", null, ["callee:00c5cb00:8"]]
- 004a0830 bytes 6ce21e94
+ 004a2a60 bytes 28e81e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad23358ff31dc71806ebd38af16e3012"></a>

### [`004a1e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md) → [`004a4054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4054.md) _ZN5Botan7AES_1285clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543028.md) [`00543118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543118.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a1e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e48) · [`004a1e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e58) · [`004a1e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e70)
- 新版 [`004a4078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4054.md#insn-004a4078) · [`004a4088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4054.md#insn-004a4088) · [`004a40a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4054.md#insn-004a40a0)

~~~diff
- 004a1e48 ["INT_ADD", "register:40f0:8", ["const:4a1e48:8", "const:4:8"]]
- 004a1e48 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a4078 ["INT_ADD", "register:40f0:8", ["const:4a4078:8", "const:4:8"]]
+ 004a4078 ["CALL", null, ["callee:00c5cce0:8"]]
- 004a1e48 bytes 5edd1e94
+ 004a4078 bytes 1ae31e94
- 004a1e58 ["INT_ADD", "register:40f0:8", ["const:4a1e58:8", "const:4:8"]]
- 004a1e58 ["CALL", null, ["callee:00543028:8"]]
+ 004a4088 ["INT_ADD", "register:40f0:8", ["const:4a4088:8", "const:4:8"]]
+ 004a4088 ["CALL", null, ["callee:00543028:8"]]
- 004a1e58 bytes e87b0294
+ 004a4088 bytes e87b0294
- 004a1e70 ["INT_ADD", "register:40f0:8", ["const:4a1e70:8", "const:4:8"]]
- 004a1e70 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a40a0 ["INT_ADD", "register:40f0:8", ["const:4a40a0:8", "const:4:8"]]
+ 004a40a0 ["CALL", null, ["callee:00c5cce0:8"]]
- 004a1e70 bytes 54dd1e94
+ 004a40a0 bytes 10e31e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-650dfc06b46bf957882e3b2cf4606def"></a>

### [`004a2140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md) → [`004a4370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4370.md) _ZN5Botan7AES_1925clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543028.md) [`00543118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543118.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a2164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a2164) · [`004a2174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a2174) · [`004a218c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a218c)
- 新版 [`004a4394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4370.md#insn-004a4394) · [`004a43a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4370.md#insn-004a43a4) · [`004a43bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a4370.md#insn-004a43bc)

~~~diff
- 004a2164 ["INT_ADD", "register:40f0:8", ["const:4a2164:8", "const:4:8"]]
- 004a2164 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a4394 ["INT_ADD", "register:40f0:8", ["const:4a4394:8", "const:4:8"]]
+ 004a4394 ["CALL", null, ["callee:00c5cce0:8"]]
- 004a2164 bytes 97dc1e94
+ 004a4394 bytes 53e21e94
- 004a2174 ["INT_ADD", "register:40f0:8", ["const:4a2174:8", "const:4:8"]]
- 004a2174 ["CALL", null, ["callee:00543028:8"]]
+ 004a43a4 ["INT_ADD", "register:40f0:8", ["const:4a43a4:8", "const:4:8"]]
+ 004a43a4 ["CALL", null, ["callee:00543028:8"]]
- 004a2174 bytes 217b0294
+ 004a43a4 bytes 217b0294
- 004a218c ["INT_ADD", "register:40f0:8", ["const:4a218c:8", "const:4:8"]]
- 004a218c ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a43bc ["INT_ADD", "register:40f0:8", ["const:4a43bc:8", "const:4:8"]]
+ 004a43bc ["CALL", null, ["callee:00c5cce0:8"]]
- 004a218c bytes 8ddc1e94
+ 004a43bc bytes 49e21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ffba7f8fbb80425518bcea5466be4a5"></a>

### [`004a245c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md) → [`004a468c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a468c.md) _ZN5Botan7AES_2565clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543028.md) [`00543118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543118.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a2480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a2480) · [`004a2490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a2490) · [`004a24a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a24a8)
- 新版 [`004a46b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a468c.md#insn-004a46b0) · [`004a46c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a468c.md#insn-004a46c0) · [`004a46d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a4/004a468c.md#insn-004a46d8)

~~~diff
- 004a2480 ["INT_ADD", "register:40f0:8", ["const:4a2480:8", "const:4:8"]]
- 004a2480 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a46b0 ["INT_ADD", "register:40f0:8", ["const:4a46b0:8", "const:4:8"]]
+ 004a46b0 ["CALL", null, ["callee:00c5cce0:8"]]
- 004a2480 bytes d0db1e94
+ 004a46b0 bytes 8ce11e94
- 004a2490 ["INT_ADD", "register:40f0:8", ["const:4a2490:8", "const:4:8"]]
- 004a2490 ["CALL", null, ["callee:00543028:8"]]
+ 004a46c0 ["INT_ADD", "register:40f0:8", ["const:4a46c0:8", "const:4:8"]]
+ 004a46c0 ["CALL", null, ["callee:00543028:8"]]
- 004a2490 bytes 5a7a0294
+ 004a46c0 bytes 5a7a0294
- 004a24a8 ["INT_ADD", "register:40f0:8", ["const:4a24a8:8", "const:4:8"]]
- 004a24a8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004a46d8 ["INT_ADD", "register:40f0:8", ["const:4a46d8:8", "const:4:8"]]
+ 004a46d8 ["CALL", null, ["callee:00c5cce0:8"]]
- 004a24a8 bytes c6db1e94
+ 004a46d8 bytes 82e11e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a3390bda2c4cf3641ba699102b79565"></a>

### [`004a5508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5508.md) → [`004a7738`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7738.md) _ZN5BotaneqERKNS_19AlgorithmIdentifierES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c5d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2f0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5508.md#insn-004a55d8)
- 新版 [`004a7808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7738.md#insn-004a7808)

~~~diff
- 004a55d8 ["INT_ADD", "register:40f0:8", ["const:4a55d8:8", "const:4:8"]]
- 004a55d8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004a7808 ["INT_ADD", "register:40f0:8", ["const:4a7808:8", "const:4:8"]]
+ 004a7808 ["CALL", null, ["callee:00c5cca0:8"]]
- 004a55d8 bytes 6acf1e94
+ 004a7808 bytes 26d51e94
~~~


<a id="compare-a04a50d255d3c7d0697362b5d505aac1"></a>

### [`004a565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a565c.md) → [`004a788c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a788c.md) _ZN5BotanneERKNS_19AlgorithmIdentifierES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a565c.md#insn-004a5664)
- 新版 [`004a7894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a788c.md#insn-004a7894)

~~~diff
- 004a5664 ["INT_ADD", "register:40f0:8", ["const:4a5664:8", "const:4:8"]]
- 004a5664 ["CALL", null, ["callee:00c5d2f0:8"]]
+ 004a7894 ["INT_ADD", "register:40f0:8", ["const:4a7894:8", "const:4:8"]]
+ 004a7894 ["CALL", null, ["callee:00c5d2f0:8"]]
- 004a5664 bytes dbd01e94
+ 004a7894 bytes 97d61e94
~~~


<a id="compare-7e84ba67bd6a0fb610f9b06a693eb4f5"></a>

### [`004a5678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md) → [`004a78a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a78a8.md) _ZNK5Botan19AlgorithmIdentifier11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d310.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a56a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56a0) · [`004a56b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56b4) · [`004a56d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56d0)
- 新版 [`004a78d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a78a8.md#insn-004a78d0) · [`004a78e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a78a8.md#insn-004a78e4) · [`004a7900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a78a8.md#insn-004a7900)

~~~diff
- 004a56a0 ["INT_ADD", "register:40f0:8", ["const:4a56a0:8", "const:4:8"]]
- 004a56a0 ["CALL", null, ["callee:00c5d300:8"]]
+ 004a78d0 ["INT_ADD", "register:40f0:8", ["const:4a78d0:8", "const:4:8"]]
+ 004a78d0 ["CALL", null, ["callee:00c5d300:8"]]
- 004a56a0 bytes d0d01e94
+ 004a78d0 bytes 8cd61e94
- 004a56b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a56b4 ["INT_ADD", "register:40f0:8", ["const:4a56b4:8", "const:4:8"]]
- 004a56b4 ["CALLIND", null, ["register:0:8"]]
+ 004a78e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a78e4 ["INT_ADD", "register:40f0:8", ["const:4a78e4:8", "const:4:8"]]
+ 004a78e4 ["CALLIND", null, ["register:0:8"]]
- 004a56b4 bytes 00013fd6
+ 004a78e4 bytes 00013fd6
- 004a56d0 ["INT_ADD", "register:40f0:8", ["const:4a56d0:8", "const:4:8"]]
- 004a56d0 ["CALL", null, ["callee:00c5d310:8"]]
+ 004a7900 ["INT_ADD", "register:40f0:8", ["const:4a7900:8", "const:4:8"]]
+ 004a7900 ["CALL", null, ["callee:00c5d310:8"]]
- 004a56d0 bytes c8d01e94
+ 004a7900 bytes 84d61e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab29788b0c781f9c8d3256be689c7f2b"></a>

### [`004a58d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a58d8.md) → [`004a7b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7b08.md) _ZN5Botan11DER_Encoder6encodeERKNS_11ASN1_ObjectE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a58d8.md#insn-004a58f8)
- 新版 [`004a7b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7b08.md#insn-004a7b28)

~~~diff
- 004a58f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a58f8 ["INT_ADD", "register:40f0:8", ["const:4a58f8:8", "const:4:8"]]
- 004a58f8 ["CALLIND", null, ["register:0:8"]]
+ 004a7b28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a7b28 ["INT_ADD", "register:40f0:8", ["const:4a7b28:8", "const:4:8"]]
+ 004a7b28 ["CALLIND", null, ["register:0:8"]]
- 004a58f8 bytes 00013fd6
+ 004a7b28 bytes 00013fd6
~~~


<a id="compare-12af60087d53de929d5d93ab48e16c9b"></a>

### [`004a5cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cbc.md) → [`004a7eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7eec.md) _ZN5Botan11BER_Decoder6decodeERNS_11ASN1_ObjectENS_8ASN1_TagES3_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cbc.md#insn-004a5cdc)
- 新版 [`004a7f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7eec.md#insn-004a7f0c)

~~~diff
- 004a5cdc ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5cdc ["INT_ADD", "register:40f0:8", ["const:4a5cdc:8", "const:4:8"]]
- 004a5cdc ["CALLIND", null, ["register:0:8"]]
+ 004a7f0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a7f0c ["INT_ADD", "register:40f0:8", ["const:4a7f0c:8", "const:4:8"]]
+ 004a7f0c ["CALLIND", null, ["register:0:8"]]
- 004a5cdc bytes 00013fd6
+ 004a7f0c bytes 00013fd6
~~~


<a id="compare-c5326240a7be690de66173b3d7fbb850"></a>

### [`004a5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md) → [`004a7f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md) FUN_004a7f20

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a6310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6310.md) [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md) [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) [`0051f564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 5件 [`004a7d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7d1c.md) [`004a8540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8540.md) [`00509530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00509/00509530.md) [`0050c1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0050c/0050c1b4.md) [`00521794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00521/00521794.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5d40) · [`004a5d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5d74) · [`004a5db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5db8)
- 新版 [`004a7f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md#insn-004a7f70) · [`004a7fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md#insn-004a7fa4) · [`004a7fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a7/004a7f20.md#insn-004a7fe8)

~~~diff
- 004a5d40 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5d40 ["INT_ADD", "register:40f0:8", ["const:4a5d40:8", "const:4:8"]]
- 004a5d40 ["CALLIND", null, ["register:0:8"]]
+ 004a7f70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a7f70 ["INT_ADD", "register:40f0:8", ["const:4a7f70:8", "const:4:8"]]
+ 004a7f70 ["CALLIND", null, ["register:0:8"]]
- 004a5d40 bytes 00013fd6
+ 004a7f70 bytes 00013fd6
- 004a5d74 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5d74 ["INT_ADD", "register:40f0:8", ["const:4a5d74:8", "const:4:8"]]
- 004a5d74 ["CALLIND", null, ["register:0:8"]]
+ 004a7fa4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a7fa4 ["INT_ADD", "register:40f0:8", ["const:4a7fa4:8", "const:4:8"]]
+ 004a7fa4 ["CALLIND", null, ["register:0:8"]]
- 004a5d74 bytes 00013fd6
+ 004a7fa4 bytes 00013fd6
- 004a5db8 ["INT_ADD", "register:40f0:8", ["const:4a5db8:8", "const:4:8"]]
- 004a5db8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004a7fe8 ["INT_ADD", "register:40f0:8", ["const:4a7fe8:8", "const:4:8"]]
+ 004a7fe8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004a5db8 bytes 02cd1e94
+ 004a7fe8 bytes bed21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc0a7356ea3ee03041484241d3f7bf8f"></a>

### [`004a622c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md) → [`004a845c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a845c.md) _ZNK5Botan9Attribute11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d310.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6254) · [`004a6268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6268) · [`004a6278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6278)
- 新版 [`004a8484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a845c.md#insn-004a8484) · [`004a8498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a845c.md#insn-004a8498) · [`004a84a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a845c.md#insn-004a84a8)

~~~diff
- 004a6254 ["INT_ADD", "register:40f0:8", ["const:4a6254:8", "const:4:8"]]
- 004a6254 ["CALL", null, ["callee:00c5d300:8"]]
+ 004a8484 ["INT_ADD", "register:40f0:8", ["const:4a8484:8", "const:4:8"]]
+ 004a8484 ["CALL", null, ["callee:00c5d300:8"]]
- 004a6254 bytes e3cd1e94
+ 004a8484 bytes 9fd31e94
- 004a6268 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a6268 ["INT_ADD", "register:40f0:8", ["const:4a6268:8", "const:4:8"]]
- 004a6268 ["CALLIND", null, ["register:0:8"]]
+ 004a8498 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a8498 ["INT_ADD", "register:40f0:8", ["const:4a8498:8", "const:4:8"]]
+ 004a8498 ["CALLIND", null, ["register:0:8"]]
- 004a6268 bytes 00013fd6
+ 004a8498 bytes 00013fd6
- 004a6278 ["INT_ADD", "register:40f0:8", ["const:4a6278:8", "const:4:8"]]
- 004a6278 ["CALL", null, ["callee:00c5d300:8"]]
+ 004a84a8 ["INT_ADD", "register:40f0:8", ["const:4a84a8:8", "const:4:8"]]
+ 004a84a8 ["CALL", null, ["callee:00c5d300:8"]]
- 004a6278 bytes dacd1e94
+ 004a84a8 bytes 96d31e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdf3c0b9226e581a7195e956d96900ce"></a>

### [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) → [`004a8dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md) FUN_004a8dec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`004af7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7f4.md) [`004bc728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md) [`004bf29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md) [`004d824c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md) [`004e9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md) · 呼出先 1件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)
- 新版 呼出元 12件 [`004b1a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1a24.md) [`004be958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be958.md) [`004c14cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c14cc.md) [`004da47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004da/004da47c.md) [`004eb3a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004eb3a0.md) · 呼出先 1件 [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a6be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md#insn-004a6be4)
- 新版 [`004a8e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a8/004a8dec.md#insn-004a8e14)

~~~diff
- 004a6be4 ["INT_ADD", "register:40f0:8", ["const:4a6be4:8", "const:4:8"]]
- 004a6be4 ["CALL", null, ["callee:00c5cbd0:8"]]
+ 004a8e14 ["INT_ADD", "register:40f0:8", ["const:4a8e14:8", "const:4:8"]]
+ 004a8e14 ["CALL", null, ["callee:00c5cbd0:8"]]
- 004a6be4 bytes b3c91e94
+ 004a8e14 bytes 6fcf1e94
~~~


<a id="compare-f3973409e1df5f90c100e7e8fe891cfb"></a>

### [`004a7f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md) → [`004aa1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004aa/004aa1a8.md) _ZN5Botan3OIDpLEj

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b40.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5d460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d460.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0053810c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/0053810c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a7ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a7ff4) · [`004a8020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a8020) · [`004a8034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a8034)
- 新版 [`004aa224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004aa/004aa1a8.md#insn-004aa224) · [`004aa250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004aa/004aa1a8.md#insn-004aa250) · [`004aa264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004aa/004aa1a8.md#insn-004aa264)

~~~diff
- 004a7ff4 ["INT_ADD", "register:40f0:8", ["const:4a7ff4:8", "const:4:8"]]
- 004a7ff4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004aa224 ["INT_ADD", "register:40f0:8", ["const:4aa224:8", "const:4:8"]]
+ 004aa224 ["CALL", null, ["callee:00c5cae0:8"]]
- 004a7ff4 bytes 73c41e94
+ 004aa224 bytes 2fca1e94
- 004a8020 ["INT_ADD", "register:40f0:8", ["const:4a8020:8", "const:4:8"]]
- 004a8020 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004aa250 ["INT_ADD", "register:40f0:8", ["const:4aa250:8", "const:4:8"]]
+ 004aa250 ["CALL", null, ["callee:00c5cc50:8"]]
- 004a8020 bytes c4c41e94
+ 004aa250 bytes 80ca1e94
- 004a8034 ["INT_ADD", "register:40f0:8", ["const:4a8034:8", "const:4:8"]]
- 004a8034 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004aa264 ["INT_ADD", "register:40f0:8", ["const:4aa264:8", "const:4:8"]]
+ 004aa264 ["CALL", null, ["callee:00c5cb00:8"]]
- 004a8034 bytes 6bc41e94
+ 004aa264 bytes 27ca1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03c4e6053d8591cb5b2c37660b12e4e8"></a>

### [`004ac398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md) → [`004ae5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae5c8.md) _ZN5Botan6BigInt6encodeERKS0_NS0_4BaseE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c00.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c70.md) [`00c59c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c80.md)
- 新版 呼出元 1件 [`00c5d520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d520.md) · 呼出先 5件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5d590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d590.md) [`00c5d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ac3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3b8) · [`004ac3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3d4) · [`004ac3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3f0)
- 新版 [`004ae5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae5c8.md#insn-004ae5e8) · [`004ae604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae5c8.md#insn-004ae604) · [`004ae620`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae5c8.md#insn-004ae620)

~~~diff
- 004ac3b8 ["INT_ADD", "register:40f0:8", ["const:4ac3b8:8", "const:4:8"]]
- 004ac3b8 ["CALL", null, ["callee:00c5d590:8"]]
+ 004ae5e8 ["INT_ADD", "register:40f0:8", ["const:4ae5e8:8", "const:4:8"]]
+ 004ae5e8 ["CALL", null, ["callee:00c5d590:8"]]
- 004ac3b8 bytes 2eb61e94
+ 004ae5e8 bytes eabb1e94
- 004ac3d4 ["INT_ADD", "register:40f0:8", ["const:4ac3d4:8", "const:4:8"]]
- 004ac3d4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ae604 ["INT_ADD", "register:40f0:8", ["const:4ae604:8", "const:4:8"]]
+ 004ae604 ["CALL", null, ["callee:00c5cae0:8"]]
- 004ac3d4 bytes 7bb31e94
+ 004ae604 bytes 37b91e94
- 004ac3f0 ["INT_ADD", "register:40f0:8", ["const:4ac3f0:8", "const:4:8"]]
- 004ac3f0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004ae620 ["INT_ADD", "register:40f0:8", ["const:4ae620:8", "const:4:8"]]
+ 004ae620 ["CALL", null, ["callee:00c5cce0:8"]]
- 004ac3f0 bytes f4b31e94
+ 004ae620 bytes b0b91e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9501e62b62e1ca5b0e16658a2b740f19"></a>

### [`004ac510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac510.md) → [`004ae740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae740.md) FUN_004ae740

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ac52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac510.md#insn-004ac52c)
- 新版 [`004ae75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ae/004ae740.md#insn-004ae75c)

~~~diff
- 004ac52c ["INT_ADD", "register:40f0:8", ["const:4ac52c:8", "const:4:8"]]
- 004ac52c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ae75c ["INT_ADD", "register:40f0:8", ["const:4ae75c:8", "const:4:8"]]
+ 004ae75c ["CALL", null, ["callee:00c5cb00:8"]]
- 004ac52c bytes 2db31e94
+ 004ae75c bytes e9b81e94
~~~


<a id="compare-2bbc51f1c8e33bf052a18f42b8cefa6c"></a>

### [`004acf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md) → [`004af1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004af1c4.md) FUN_004af1c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005203c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`005225f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00522/005225f0.md) [`006e8268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006e8/006e8268.md) · 呼出先 3件 [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004acfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004acfac) · [`004acfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004acfe8) · [`004ad00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004ad00c)
- 新版 [`004af1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004af1c4.md#insn-004af1dc) · [`004af218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004af1c4.md#insn-004af218) · [`004af23c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004af1c4.md#insn-004af23c)

~~~diff
- 004acfac ["INT_ADD", "register:40f0:8", ["const:4acfac:8", "const:4:8"]]
- 004acfac ["CALL", null, ["callee:00c5cc30:8"]]
+ 004af1dc ["INT_ADD", "register:40f0:8", ["const:4af1dc:8", "const:4:8"]]
+ 004af1dc ["CALL", null, ["callee:00c5cc30:8"]]
- 004acfac bytes d9b01e94
+ 004af1dc bytes 95b61e94
- 004acfe8 ["INT_ADD", "register:40f0:8", ["const:4acfe8:8", "const:4:8"]]
- 004acfe8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004af218 ["INT_ADD", "register:40f0:8", ["const:4af218:8", "const:4:8"]]
+ 004af218 ["CALL", null, ["callee:00c5cca0:8"]]
- 004acfe8 bytes e6b01e94
+ 004af218 bytes a2b61e94
- 004ad00c ["INT_ADD", "register:40f0:8", ["const:4ad00c:8", "const:4:8"]]
- 004ad00c ["CALL", null, ["callee:00444ebc:8"]]
+ 004af23c ["INT_ADD", "register:40f0:8", ["const:4af23c:8", "const:4:8"]]
+ 004af23c ["CALL", null, ["callee:00444ebc:8"]]
- 004ad00c bytes 2057fe97
+ 004af23c bytes 2057fe97
~~~


<a id="compare-38db55021376649fb180812950bab998"></a>

### [`004af4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md) → [`004b1700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1700.md) _ZNK5Botan9X509_Time16to_std_timepointEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md#insn-004af500) · [`004af524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md#insn-004af524)
- 新版 [`004b1730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1700.md#insn-004b1730) · [`004b1754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1700.md#insn-004b1754)

~~~diff
- 004af500 ["INT_ADD", "register:40f0:8", ["const:4af500:8", "const:4:8"]]
- 004af500 ["CALL", null, ["callee:00c5d650:8"]]
+ 004b1730 ["INT_ADD", "register:40f0:8", ["const:4b1730:8", "const:4:8"]]
+ 004b1730 ["CALL", null, ["callee:00c5d650:8"]]
- 004af500 bytes 0caa1e94
+ 004b1730 bytes c8af1e94
- 004af524 ["INT_ADD", "register:40f0:8", ["const:4af524:8", "const:4:8"]]
- 004af524 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004b1754 ["INT_ADD", "register:40f0:8", ["const:4b1754:8", "const:4:8"]]
+ 004b1754 ["CALL", null, ["callee:00c5cb30:8"]]
- 004af524 bytes 3ba71e94
+ 004b1754 bytes f7ac1e94
~~~


<a id="compare-a4018d3193b98c2f760faf4e483738e1"></a>

### [`004af750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af750.md) → [`004b1980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1980.md) _ZN5BotaneqERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af750.md#insn-004af758)
- 新版 [`004b1988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1980.md#insn-004b1988)

~~~diff
- 004af758 ["INT_ADD", "register:40f0:8", ["const:4af758:8", "const:4:8"]]
- 004af758 ["CALL", null, ["callee:00c5d630:8"]]
+ 004b1988 ["INT_ADD", "register:40f0:8", ["const:4b1988:8", "const:4:8"]]
+ 004b1988 ["CALL", null, ["callee:00c5d630:8"]]
- 004af758 bytes 6ea91e94
+ 004b1988 bytes 2aaf1e94
~~~


<a id="compare-ade14a01a3def31d79d127b06e88682d"></a>

### [`004af76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af76c.md) → [`004b199c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b199c.md) _ZN5BotanneERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af76c.md#insn-004af774)
- 新版 [`004b19a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b199c.md#insn-004b19a4)

~~~diff
- 004af774 ["INT_ADD", "register:40f0:8", ["const:4af774:8", "const:4:8"]]
- 004af774 ["CALL", null, ["callee:00c5d630:8"]]
+ 004b19a4 ["INT_ADD", "register:40f0:8", ["const:4b19a4:8", "const:4:8"]]
+ 004b19a4 ["CALL", null, ["callee:00c5d630:8"]]
- 004af774 bytes 67a91e94
+ 004b19a4 bytes 23af1e94
~~~


<a id="compare-2b9b1732733e9edc9f791bbb4c9fc9e5"></a>

### [`004af788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af788.md) → [`004b19b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19b8.md) _ZN5BotanleERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af788.md#insn-004af790)
- 新版 [`004b19c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19b8.md#insn-004b19c0)

~~~diff
- 004af790 ["INT_ADD", "register:40f0:8", ["const:4af790:8", "const:4:8"]]
- 004af790 ["CALL", null, ["callee:00c5d630:8"]]
+ 004b19c0 ["INT_ADD", "register:40f0:8", ["const:4b19c0:8", "const:4:8"]]
+ 004b19c0 ["CALL", null, ["callee:00c5d630:8"]]
- 004af790 bytes 60a91e94
+ 004b19c0 bytes 1caf1e94
~~~


<a id="compare-015e514f26a402fc667a5f3fb24ee471"></a>

### [`004af7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7a4.md) → [`004b19d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19d4.md) _ZN5BotangeERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7a4.md#insn-004af7ac)
- 新版 [`004b19dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19d4.md#insn-004b19dc)

~~~diff
- 004af7ac ["INT_ADD", "register:40f0:8", ["const:4af7ac:8", "const:4:8"]]
- 004af7ac ["CALL", null, ["callee:00c5d630:8"]]
+ 004b19dc ["INT_ADD", "register:40f0:8", ["const:4b19dc:8", "const:4:8"]]
+ 004b19dc ["CALL", null, ["callee:00c5d630:8"]]
- 004af7ac bytes 59a91e94
+ 004b19dc bytes 15af1e94
~~~


<a id="compare-4a651cbc76741e6be6c51f81be609403"></a>

### [`004af7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7c0.md) → [`004b19f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19f0.md) _ZN5BotanltERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7c0.md#insn-004af7c8)
- 新版 [`004b19f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b19f0.md#insn-004b19f8)

~~~diff
- 004af7c8 ["INT_ADD", "register:40f0:8", ["const:4af7c8:8", "const:4:8"]]
- 004af7c8 ["CALL", null, ["callee:00c5d630:8"]]
+ 004b19f8 ["INT_ADD", "register:40f0:8", ["const:4b19f8:8", "const:4:8"]]
+ 004b19f8 ["CALL", null, ["callee:00c5d630:8"]]
- 004af7c8 bytes 52a91e94
+ 004b19f8 bytes 0eaf1e94
~~~


<a id="compare-44c6877178c95dd20b9b1c3e102f7116"></a>

### [`004af7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7d8.md) → [`004b1a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1a08.md) _ZN5BotangtERKNS_9X509_TimeES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7d8.md#insn-004af7e0)
- 新版 [`004b1a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1a08.md#insn-004b1a10)

~~~diff
- 004af7e0 ["INT_ADD", "register:40f0:8", ["const:4af7e0:8", "const:4:8"]]
- 004af7e0 ["CALL", null, ["callee:00c5d630:8"]]
+ 004b1a10 ["INT_ADD", "register:40f0:8", ["const:4b1a10:8", "const:4:8"]]
+ 004b1a10 ["CALL", null, ["callee:00c5d630:8"]]
- 004af7e0 bytes 4ca91e94
+ 004b1a10 bytes 08af1e94
~~~


<a id="compare-86ad5c3f54ec848189f9d9a7acd83969"></a>

### [`004afbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afbc0.md) → [`004b1df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1df0.md) _ZNK5Botan11BER_Decoder10more_itemsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004afbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afbc0.md#insn-004afbdc)
- 新版 [`004b1e0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1df0.md#insn-004b1e0c)

~~~diff
- 004afbdc ["COPY", "register:0:8", ["register:4040:8"]]
- 004afbdc ["INT_ADD", "register:40f0:8", ["const:4afbdc:8", "const:4:8"]]
- 004afbdc ["CALLIND", null, ["register:0:8"]]
+ 004b1e0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004b1e0c ["INT_ADD", "register:40f0:8", ["const:4b1e0c:8", "const:4:8"]]
+ 004b1e0c ["CALLIND", null, ["register:0:8"]]
- 004afbdc bytes 00013fd6
+ 004b1e0c bytes 00013fd6
~~~


