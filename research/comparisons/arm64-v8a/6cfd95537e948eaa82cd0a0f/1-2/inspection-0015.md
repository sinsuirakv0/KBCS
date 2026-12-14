# v16.0.4 → v16.1.0 · 要調査の変更候補 (15)

[一覧の目次](README.md)

<a id="compare-7a85cf3a43edaa0ab1e8d75511eca35d"></a>

### [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) → [`00599bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md) FUN_00599bfc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`00450d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00450/00450d20.md) [`00452248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452248.md) [`0047a138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a138.md) [`00574f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574f14.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59320.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)
- 新版 呼出元 18件 [`00441ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00441/00441ebc.md) [`00452f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00452/00452f50.md) [`00454478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00454/00454478.md) [`0047c368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c368.md) [`00577144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00577/00577144.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc40.md) [`00c5ef70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005979f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-005979f0) · [`00597a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-00597a10) · [`00597a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md#insn-00597a54)
- 新版 [`00599c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md#insn-00599c20) · [`00599c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md#insn-00599c40) · [`00599c84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599bfc.md#insn-00599c84)

~~~diff
- 005979f0 ["INT_ADD", "register:40f0:8", ["const:5979f0:8", "const:4:8"]]
- 005979f0 ["CALL", null, ["callee:00c5cc40:8"]]
+ 00599c20 ["INT_ADD", "register:40f0:8", ["const:599c20:8", "const:4:8"]]
+ 00599c20 ["CALL", null, ["callee:00c5cc40:8"]]
- 005979f0 bytes 4c061b94
+ 00599c20 bytes 080c1b94
- 00597a10 ["INT_ADD", "register:40f0:8", ["const:597a10:8", "const:4:8"]]
- 00597a10 ["CALL", null, ["callee:00c5ef70:8"]]
+ 00599c40 ["INT_ADD", "register:40f0:8", ["const:599c40:8", "const:4:8"]]
+ 00599c40 ["CALL", null, ["callee:00c5ef70:8"]]
- 00597a10 bytes 100f1b94
+ 00599c40 bytes cc141b94
- 00597a54 ["INT_ADD", "register:40f0:8", ["const:597a54:8", "const:4:8"]]
- 00597a54 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00599c84 ["INT_ADD", "register:40f0:8", ["const:599c84:8", "const:4:8"]]
+ 00599c84 ["CALL", null, ["callee:00c5cb30:8"]]
- 00597a54 bytes ef051b94
+ 00599c84 bytes ab0b1b94
~~~


<a id="compare-a7de768b514e03293979fe596c4b32f4"></a>

### [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) → [`00599c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md) FUN_00599c88

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 17件 [`00571650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571650.md) [`00579894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00579/00579894.md) [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ce0.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)
- 新版 呼出元 17件 [`00573880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00573/00573880.md) [`0057bac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0057b/0057bac4.md) [`0062e508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062e/0062e508.md) [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`0075fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075f/0075fc58.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d600.md) [`00c5ef70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597a98) · [`00597aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597aa0) · [`00597ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md#insn-00597ae4)
- 新版 [`00599cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md#insn-00599cc8) · [`00599cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md#insn-00599cd0) · [`00599d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599c88.md#insn-00599d14)

~~~diff
- 00597a98 ["INT_ADD", "register:40f0:8", ["const:597a98:8", "const:4:8"]]
- 00597a98 ["CALL", null, ["callee:00c5d600:8"]]
+ 00599cc8 ["INT_ADD", "register:40f0:8", ["const:599cc8:8", "const:4:8"]]
+ 00599cc8 ["CALL", null, ["callee:00c5d600:8"]]
- 00597a98 bytes 92081b94
+ 00599cc8 bytes 4e0e1b94
- 00597aa0 ["INT_ADD", "register:40f0:8", ["const:597aa0:8", "const:4:8"]]
- 00597aa0 ["CALL", null, ["callee:00c5ef70:8"]]
+ 00599cd0 ["INT_ADD", "register:40f0:8", ["const:599cd0:8", "const:4:8"]]
+ 00599cd0 ["CALL", null, ["callee:00c5ef70:8"]]
- 00597aa0 bytes ec0e1b94
+ 00599cd0 bytes a8141b94
- 00597ae4 ["INT_ADD", "register:40f0:8", ["const:597ae4:8", "const:4:8"]]
- 00597ae4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00599d14 ["INT_ADD", "register:40f0:8", ["const:599d14:8", "const:4:8"]]
+ 00599d14 ["CALL", null, ["callee:00c5cb30:8"]]
- 00597ae4 bytes cb051b94
+ 00599d14 bytes 870b1b94
~~~


<a id="compare-4cdbd33c121604d73fc4b8d25276ba85"></a>

### [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) → [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) FUN_00599d18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 20件 [`00480c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480c6c.md) [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`00637820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637820.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) · 呼出先 1件 [`00c5b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b660.md)
- 新版 呼出元 20件 [`00482e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482e9c.md) [`0062e508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062e/0062e508.md) [`00639868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00639/00639868.md) [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`0075fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0075f/0075fc58.md) · 呼出先 1件 [`00c5ef80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00597b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md#insn-00597b18)
- 新版 [`00599d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md#insn-00599d48)

~~~diff
- 00597b18 ["INT_ADD", "register:40f0:8", ["const:597b18:8", "const:4:8"]]
- 00597b18 ["CALL", null, ["callee:00c5ef80:8"]]
+ 00599d48 ["INT_ADD", "register:40f0:8", ["const:599d48:8", "const:4:8"]]
+ 00599d48 ["CALL", null, ["callee:00c5ef80:8"]]
- 00597b18 bytes d20e1b94
+ 00599d48 bytes 8e141b94
~~~


<a id="compare-f52ebe4725d5fc6c31213702e29e6c5a"></a>

### [`00598178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md) → [`0059a3a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3a8.md) FUN_0059a3a8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`0075e99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075e99c.md) [`008d8048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d8/008d8048.md) [`008e5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008e5/008e5b60.md) [`00b30d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30d20.md) · 呼出先 2件 [`00c5b660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b660.md) [`00c5b670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b670.md)
- 新版 呼出元 5件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`00760a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00760/00760a84.md) [`008da82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008da/008da82c.md) [`008e833c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008e8/008e833c.md) [`00b3465c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b34/00b3465c.md) · 呼出先 2件 [`00c5ef80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef80.md) [`00c5ef90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00598188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md#insn-00598188) · [`00598194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598178.md#insn-00598194)
- 新版 [`0059a3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3a8.md#insn-0059a3b8) · [`0059a3c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3a8.md#insn-0059a3c4)

~~~diff
- 00598188 ["INT_ADD", "register:40f0:8", ["const:598188:8", "const:4:8"]]
- 00598188 ["CALL", null, ["callee:00c5ef80:8"]]
+ 0059a3b8 ["INT_ADD", "register:40f0:8", ["const:59a3b8:8", "const:4:8"]]
+ 0059a3b8 ["CALL", null, ["callee:00c5ef80:8"]]
- 00598188 bytes 360d1b94
+ 0059a3b8 bytes f2121b94
- 00598194 ["INT_ADD", "register:40f0:8", ["const:598194:8", "const:4:8"]]
- 00598194 ["CALL", null, ["callee:00c5ef90:8"]]
+ 0059a3c4 ["INT_ADD", "register:40f0:8", ["const:59a3c4:8", "const:4:8"]]
+ 0059a3c4 ["CALL", null, ["callee:00c5ef90:8"]]
- 00598194 bytes 370d1b94
+ 0059a3c4 bytes f3121b94
~~~


<a id="compare-60dda01858398f051411349142d0928e"></a>

### [`005981b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md) → [`0059a3e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md) FUN_0059a3e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 16件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`007a1514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1514.md) [`007a1684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a1/007a1684.md) [`007ac1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac1cc.md) [`007ad088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ad088.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59320.md) [`00c5b650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b650.md)
- 新版 呼出元 16件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`007a376c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a376c.md) [`007a38dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a3/007a38dc.md) [`007ae5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ae/007ae5f0.md) [`007af6c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007af/007af6c0.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc40.md) [`00c5ef70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ef70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005981dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-005981dc) · [`005981fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-005981fc) · [`00598228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/005981b8.md#insn-00598228)
- 新版 [`0059a40c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md#insn-0059a40c) · [`0059a42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md#insn-0059a42c) · [`0059a458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a3e8.md#insn-0059a458)

~~~diff
- 005981dc ["INT_ADD", "register:40f0:8", ["const:5981dc:8", "const:4:8"]]
- 005981dc ["CALL", null, ["callee:00c5cc40:8"]]
+ 0059a40c ["INT_ADD", "register:40f0:8", ["const:59a40c:8", "const:4:8"]]
+ 0059a40c ["CALL", null, ["callee:00c5cc40:8"]]
- 005981dc bytes 51041b94
+ 0059a40c bytes 0d0a1b94
- 005981fc ["INT_ADD", "register:40f0:8", ["const:5981fc:8", "const:4:8"]]
- 005981fc ["CALL", null, ["callee:00c5ef70:8"]]
+ 0059a42c ["INT_ADD", "register:40f0:8", ["const:59a42c:8", "const:4:8"]]
+ 0059a42c ["CALL", null, ["callee:00c5ef70:8"]]
- 005981fc bytes 150d1b94
+ 0059a42c bytes d1121b94
- 00598228 ["INT_ADD", "register:40f0:8", ["const:598228:8", "const:4:8"]]
- 00598228 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0059a458 ["INT_ADD", "register:40f0:8", ["const:59a458:8", "const:4:8"]]
+ 0059a458 ["CALL", null, ["callee:00c5cb30:8"]]
- 00598228 bytes fa031b94
+ 0059a458 bytes b6091b94
~~~


<a id="compare-e9e3875253bb139637471e54c95db297"></a>

### [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) → [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) FUN_0059b294

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 17件 [`005b2224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2224.md) [`005b2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b2b5c.md) [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 2件 [`0059a6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 17件 [`005b4450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4450.md) [`005b4d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b4d88.md) [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) [`005b61a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b61a0.md) [`005b664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md) · 呼出先 2件 [`0059c8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c8d0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005990a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990a0) · [`005990cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990cc) · [`005990dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md#insn-005990dc)
- 新版 [`0059b2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md#insn-0059b2d0) · [`0059b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md#insn-0059b2fc) · [`0059b30c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md#insn-0059b30c)

~~~diff
- 005990a0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005990a0 ["INT_ADD", "register:40f0:8", ["const:5990a0:8", "const:4:8"]]
- 005990a0 ["CALLIND", null, ["register:0:8"]]
+ 0059b2d0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059b2d0 ["INT_ADD", "register:40f0:8", ["const:59b2d0:8", "const:4:8"]]
+ 0059b2d0 ["CALLIND", null, ["register:0:8"]]
- 005990a0 bytes 20013fd6
+ 0059b2d0 bytes 20013fd6
- 005990cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005990cc ["INT_ADD", "register:40f0:8", ["const:5990cc:8", "const:4:8"]]
- 005990cc ["CALLIND", null, ["register:0:8"]]
+ 0059b2fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b2fc ["INT_ADD", "register:40f0:8", ["const:59b2fc:8", "const:4:8"]]
+ 0059b2fc ["CALLIND", null, ["register:0:8"]]
- 005990cc bytes 00013fd6
+ 0059b2fc bytes 00013fd6
- 005990dc ["INT_ADD", "register:40f0:8", ["const:5990dc:8", "const:4:8"]]
- 005990dc ["CALL", null, ["callee:0059c8d0:8"]]
+ 0059b30c ["INT_ADD", "register:40f0:8", ["const:59b30c:8", "const:4:8"]]
+ 0059b30c ["CALL", null, ["callee:0059c8d0:8"]]
- 005990dc bytes 71050094
+ 0059b30c bytes 71050094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a199e3415b6b13796a40f6b6ec4def5"></a>

### [`0059953c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md) → [`0059b76c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b76c.md) FUN_0059b76c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md#insn-00599558) · [`00599578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059953c.md#insn-00599578)
- 新版 [`0059b788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b76c.md#insn-0059b788) · [`0059b7a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b76c.md#insn-0059b7a8)

~~~diff
- 00599558 ["INT_ADD", "register:40f0:8", ["const:599558:8", "const:4:8"]]
- 00599558 ["CALL", null, ["callee:00c58950:8"]]
+ 0059b788 ["INT_ADD", "register:40f0:8", ["const:59b788:8", "const:4:8"]]
+ 0059b788 ["CALL", null, ["callee:00c58950:8"]]
- 00599558 bytes b2ee1a94
+ 0059b788 bytes 72f41a94
- 00599578 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599578 ["INT_ADD", "register:40f0:8", ["const:599578:8", "const:4:8"]]
- 00599578 ["CALLIND", null, ["register:0:8"]]
+ 0059b7a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059b7a8 ["INT_ADD", "register:40f0:8", ["const:59b7a8:8", "const:4:8"]]
+ 0059b7a8 ["CALLIND", null, ["register:0:8"]]
- 00599578 bytes 00013fd6
+ 0059b7a8 bytes 00013fd6
~~~


<a id="compare-07b0a542157159c536932c111c243c1c"></a>

### [`0059958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059958c.md) → [`0059b7bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7bc.md) FUN_0059b7bc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0059b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005995a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/0059958c.md#insn-005995a8)
- 新版 [`0059b7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7bc.md#insn-0059b7d8)

~~~diff
- 005995a8 ["INT_ADD", "register:40f0:8", ["const:5995a8:8", "const:4:8"]]
- 005995a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059b7d8 ["INT_ADD", "register:40f0:8", ["const:59b7d8:8", "const:4:8"]]
+ 0059b7d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005995a8 bytes 0eff1a94
+ 0059b7d8 bytes ca041b94
~~~


<a id="compare-0666b15bacc9cbfc79882c9edff3c998"></a>

### [`005999c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md) → [`0059bbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bbf0.md) FUN_0059bbf0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005999dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-005999dc) · [`005999f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-005999f0) · [`00599a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005999c0.md#insn-00599a10)
- 新版 [`0059bc0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bbf0.md#insn-0059bc0c) · [`0059bc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bbf0.md#insn-0059bc20) · [`0059bc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bbf0.md#insn-0059bc40)

~~~diff
- 005999dc ["INT_ADD", "register:40f0:8", ["const:5999dc:8", "const:4:8"]]
- 005999dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059bc0c ["INT_ADD", "register:40f0:8", ["const:59bc0c:8", "const:4:8"]]
+ 0059bc0c ["CALL", null, ["callee:00c5cb00:8"]]
- 005999dc bytes 01fe1a94
+ 0059bc0c bytes bd031b94
- 005999f0 ["INT_ADD", "register:40f0:8", ["const:5999f0:8", "const:4:8"]]
- 005999f0 ["CALL", null, ["callee:00c58950:8"]]
+ 0059bc20 ["INT_ADD", "register:40f0:8", ["const:59bc20:8", "const:4:8"]]
+ 0059bc20 ["CALL", null, ["callee:00c58950:8"]]
- 005999f0 bytes 8ced1a94
+ 0059bc20 bytes 4cf31a94
- 00599a10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599a10 ["INT_ADD", "register:40f0:8", ["const:599a10:8", "const:4:8"]]
- 00599a10 ["CALLIND", null, ["register:0:8"]]
+ 0059bc40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059bc40 ["INT_ADD", "register:40f0:8", ["const:59bc40:8", "const:4:8"]]
+ 0059bc40 ["CALLIND", null, ["register:0:8"]]
- 00599a10 bytes 00013fd6
+ 0059bc40 bytes 00013fd6
~~~


<a id="compare-e3b11e5a22e237b4aa1198987af3a1dd"></a>

### [`00599d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md) → [`0059bfc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bfc4.md) FUN_0059bfc4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00599db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md#insn-00599db0) · [`00599dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599d94.md#insn-00599dd0)
- 新版 [`0059bfe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bfc4.md#insn-0059bfe0) · [`0059c000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bfc4.md#insn-0059c000)

~~~diff
- 00599db0 ["INT_ADD", "register:40f0:8", ["const:599db0:8", "const:4:8"]]
- 00599db0 ["CALL", null, ["callee:00c58950:8"]]
+ 0059bfe0 ["INT_ADD", "register:40f0:8", ["const:59bfe0:8", "const:4:8"]]
+ 0059bfe0 ["CALL", null, ["callee:00c58950:8"]]
- 00599db0 bytes 9cec1a94
+ 0059bfe0 bytes 5cf21a94
- 00599dd0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00599dd0 ["INT_ADD", "register:40f0:8", ["const:599dd0:8", "const:4:8"]]
- 00599dd0 ["CALLIND", null, ["register:0:8"]]
+ 0059c000 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c000 ["INT_ADD", "register:40f0:8", ["const:59c000:8", "const:4:8"]]
+ 0059c000 ["CALLIND", null, ["register:0:8"]]
- 00599dd0 bytes 00013fd6
+ 0059c000 bytes 00013fd6
~~~


<a id="compare-6bd897a62534a22252fe85bdc5cac7b0"></a>

### [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) → [`0059c210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md) FUN_0059c210

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) · 呼出先 4件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`0059cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md) [`0059d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md) · 呼出先 4件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a018) · [`0059a038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a038) · [`0059a050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md#insn-0059a050)
- 新版 [`0059c248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md#insn-0059c248) · [`0059c268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md#insn-0059c268) · [`0059c280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md#insn-0059c280)

~~~diff
- 0059a018 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059a018 ["INT_ADD", "register:40f0:8", ["const:59a018:8", "const:4:8"]]
- 0059a018 ["CALLIND", null, ["register:0:8"]]
+ 0059c248 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059c248 ["INT_ADD", "register:40f0:8", ["const:59c248:8", "const:4:8"]]
+ 0059c248 ["CALLIND", null, ["register:0:8"]]
- 0059a018 bytes 20013fd6
+ 0059c248 bytes 20013fd6
- 0059a038 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059a038 ["INT_ADD", "register:40f0:8", ["const:59a038:8", "const:4:8"]]
- 0059a038 ["CALLIND", null, ["register:0:8"]]
+ 0059c268 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059c268 ["INT_ADD", "register:40f0:8", ["const:59c268:8", "const:4:8"]]
+ 0059c268 ["CALLIND", null, ["register:0:8"]]
- 0059a038 bytes 20013fd6
+ 0059c268 bytes 20013fd6
- 0059a050 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a050 ["INT_ADD", "register:40f0:8", ["const:59a050:8", "const:4:8"]]
- 0059a050 ["CALLIND", null, ["register:0:8"]]
+ 0059c280 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c280 ["INT_ADD", "register:40f0:8", ["const:59c280:8", "const:4:8"]]
+ 0059c280 ["CALLIND", null, ["register:0:8"]]
- 0059a050 bytes 00013fd6
+ 0059c280 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fcd61bafd71b98a7b98cb225e0bf6aad"></a>

### [`0059a124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md) → [`0059c354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c354.md) FUN_0059c354

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md#insn-0059a140) · [`0059a160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a124.md#insn-0059a160)
- 新版 [`0059c370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c354.md#insn-0059c370) · [`0059c390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c354.md#insn-0059c390)

~~~diff
- 0059a140 ["INT_ADD", "register:40f0:8", ["const:59a140:8", "const:4:8"]]
- 0059a140 ["CALL", null, ["callee:00c58950:8"]]
+ 0059c370 ["INT_ADD", "register:40f0:8", ["const:59c370:8", "const:4:8"]]
+ 0059c370 ["CALL", null, ["callee:00c58950:8"]]
- 0059a140 bytes b8eb1a94
+ 0059c370 bytes 78f11a94
- 0059a160 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a160 ["INT_ADD", "register:40f0:8", ["const:59a160:8", "const:4:8"]]
- 0059a160 ["CALLIND", null, ["register:0:8"]]
+ 0059c390 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c390 ["INT_ADD", "register:40f0:8", ["const:59c390:8", "const:4:8"]]
+ 0059c390 ["CALLIND", null, ["register:0:8"]]
- 0059a160 bytes 00013fd6
+ 0059c390 bytes 00013fd6
~~~


<a id="compare-0ba328021b099af51b9080df63487fc5"></a>

### [`0059a174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md) → [`0059c3a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3a4.md) FUN_0059c3a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005adbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adbe0.md) [`005aece4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aece4.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`005afe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afe10.md) [`005b0f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0f14.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md#insn-0059a190) · [`0059a1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a174.md#insn-0059a1b0)
- 新版 [`0059c3c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3a4.md#insn-0059c3c0) · [`0059c3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3a4.md#insn-0059c3e0)

~~~diff
- 0059a190 ["INT_ADD", "register:40f0:8", ["const:59a190:8", "const:4:8"]]
- 0059a190 ["CALL", null, ["callee:00c58950:8"]]
+ 0059c3c0 ["INT_ADD", "register:40f0:8", ["const:59c3c0:8", "const:4:8"]]
+ 0059c3c0 ["CALL", null, ["callee:00c58950:8"]]
- 0059a190 bytes a4eb1a94
+ 0059c3c0 bytes 64f11a94
- 0059a1b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a1b0 ["INT_ADD", "register:40f0:8", ["const:59a1b0:8", "const:4:8"]]
- 0059a1b0 ["CALLIND", null, ["register:0:8"]]
+ 0059c3e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c3e0 ["INT_ADD", "register:40f0:8", ["const:59c3e0:8", "const:4:8"]]
+ 0059c3e0 ["CALLIND", null, ["register:0:8"]]
- 0059a1b0 bytes 00013fd6
+ 0059c3e0 bytes 00013fd6
~~~


<a id="compare-2986c52baa04b4bed10f52f367b70395"></a>

### [`0059a2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2a8.md) → [`0059c4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4d8.md) FUN_0059c4d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0059a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a1c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0059c3f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c3f4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a2a8.md#insn-0059a2b8)
- 新版 [`0059c4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c4d8.md#insn-0059c4e8)

~~~diff
- 0059a2b8 ["INT_ADD", "register:40f0:8", ["const:59a2b8:8", "const:4:8"]]
- 0059a2b8 ["CALL", null, ["callee:0059c3f4:8"]]
+ 0059c4e8 ["INT_ADD", "register:40f0:8", ["const:59c4e8:8", "const:4:8"]]
+ 0059c4e8 ["CALL", null, ["callee:0059c3f4:8"]]
- 0059a2b8 bytes c3ffff97
+ 0059c4e8 bytes c3ffff97
~~~


<a id="compare-58c768c8545dc041f847df8d508d438d"></a>

### [`0059a4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4a0.md) → [`0059c6d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c6d0.md) FUN_0059c6d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4a0.md#insn-0059a4dc)
- 新版 [`0059c70c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c6d0.md#insn-0059c70c)

~~~diff
- 0059a4dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a4dc ["INT_ADD", "register:40f0:8", ["const:59a4dc:8", "const:4:8"]]
- 0059a4dc ["CALLIND", null, ["register:0:8"]]
+ 0059c70c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c70c ["INT_ADD", "register:40f0:8", ["const:59c70c:8", "const:4:8"]]
+ 0059c70c ["CALLIND", null, ["register:0:8"]]
- 0059a4dc bytes 00013fd6
+ 0059c70c bytes 00013fd6
~~~


<a id="compare-988f600571a02c92bde5c811001a8b15"></a>

### [`0059a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4f0.md) → [`0059c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c720.md) FUN_0059c720

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a4f0.md#insn-0059a50c)
- 新版 [`0059c73c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c720.md#insn-0059c73c)

~~~diff
- 0059a50c ["INT_ADD", "register:40f0:8", ["const:59a50c:8", "const:4:8"]]
- 0059a50c ["CALL", null, ["callee:0045c314:8"]]
+ 0059c73c ["INT_ADD", "register:40f0:8", ["const:59c73c:8", "const:4:8"]]
+ 0059c73c ["CALL", null, ["callee:0045c314:8"]]
- 0059a50c bytes f6fefa97
+ 0059c73c bytes f6fefa97
~~~


<a id="compare-d0ff8cbf3a5d0f9d42b866af22846488"></a>

### [`0059a538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md) → [`0059c768`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c768.md) FUN_0059c768

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00598eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00598/00598eac.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0059b0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b0dc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5a4) · [`0059a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5b4) · [`0059a5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a538.md#insn-0059a5d4)
- 新版 [`0059c7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c768.md#insn-0059c7d4) · [`0059c7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c768.md#insn-0059c7e4) · [`0059c804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c768.md#insn-0059c804)

~~~diff
- 0059a5a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a5a4 ["INT_ADD", "register:40f0:8", ["const:59a5a4:8", "const:4:8"]]
- 0059a5a4 ["CALLIND", null, ["register:0:8"]]
+ 0059c7d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c7d4 ["INT_ADD", "register:40f0:8", ["const:59c7d4:8", "const:4:8"]]
+ 0059c7d4 ["CALLIND", null, ["register:0:8"]]
- 0059a5a4 bytes 00013fd6
+ 0059c7d4 bytes 00013fd6
- 0059a5b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a5b4 ["INT_ADD", "register:40f0:8", ["const:59a5b4:8", "const:4:8"]]
- 0059a5b4 ["CALLIND", null, ["register:0:8"]]
+ 0059c7e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c7e4 ["INT_ADD", "register:40f0:8", ["const:59c7e4:8", "const:4:8"]]
+ 0059c7e4 ["CALLIND", null, ["register:0:8"]]
- 0059a5b4 bytes 00013fd6
+ 0059c7e4 bytes 00013fd6
- 0059a5d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a5d4 ["INT_ADD", "register:40f0:8", ["const:59a5d4:8", "const:4:8"]]
- 0059a5d4 ["CALLIND", null, ["register:0:8"]]
+ 0059c804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c804 ["INT_ADD", "register:40f0:8", ["const:59c804:8", "const:4:8"]]
+ 0059c804 ["CALLIND", null, ["register:0:8"]]
- 0059a5d4 bytes 00013fd6
+ 0059c804 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2e5b8326f087c32fd99fe059746d64c3"></a>

### [`0059a6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md) → [`0059c8d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c8d0.md) FUN_0059c8d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599064.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0059b294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b294.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a70c) · [`0059a71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a71c) · [`0059a73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a6a0.md#insn-0059a73c)
- 新版 [`0059c93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c8d0.md#insn-0059c93c) · [`0059c94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c8d0.md#insn-0059c94c) · [`0059c96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c8d0.md#insn-0059c96c)

~~~diff
- 0059a70c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a70c ["INT_ADD", "register:40f0:8", ["const:59a70c:8", "const:4:8"]]
- 0059a70c ["CALLIND", null, ["register:0:8"]]
+ 0059c93c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c93c ["INT_ADD", "register:40f0:8", ["const:59c93c:8", "const:4:8"]]
+ 0059c93c ["CALLIND", null, ["register:0:8"]]
- 0059a70c bytes 00013fd6
+ 0059c93c bytes 00013fd6
- 0059a71c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a71c ["INT_ADD", "register:40f0:8", ["const:59a71c:8", "const:4:8"]]
- 0059a71c ["CALLIND", null, ["register:0:8"]]
+ 0059c94c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c94c ["INT_ADD", "register:40f0:8", ["const:59c94c:8", "const:4:8"]]
+ 0059c94c ["CALLIND", null, ["register:0:8"]]
- 0059a71c bytes 00013fd6
+ 0059c94c bytes 00013fd6
- 0059a73c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059a73c ["INT_ADD", "register:40f0:8", ["const:59a73c:8", "const:4:8"]]
- 0059a73c ["CALLIND", null, ["register:0:8"]]
+ 0059c96c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059c96c ["INT_ADD", "register:40f0:8", ["const:59c96c:8", "const:4:8"]]
+ 0059c96c ["CALLIND", null, ["register:0:8"]]
- 0059a73c bytes 00013fd6
+ 0059c96c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f0b97426afa5aa1d419a3340f44ac59"></a>

### [`0059a9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a9fc.md) → [`0059cc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cc2c.md) FUN_0059cc2c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059a9fc.md#insn-0059aa18)
- 新版 [`0059cc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cc2c.md#insn-0059cc48)

~~~diff
- 0059aa18 ["INT_ADD", "register:40f0:8", ["const:59aa18:8", "const:4:8"]]
- 0059aa18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059cc48 ["INT_ADD", "register:40f0:8", ["const:59cc48:8", "const:4:8"]]
+ 0059cc48 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059aa18 bytes f2f91a94
+ 0059cc48 bytes aeff1a94
~~~


<a id="compare-2dd46564fc0514dd81f78b9c09174036"></a>

### [`0059aa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md) → [`0059cc6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cc6c.md) FUN_0059cc6c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00599130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599130.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0059b360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b360.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aa58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md#insn-0059aa58) · [`0059aa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa3c.md#insn-0059aa64)
- 新版 [`0059cc88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cc6c.md#insn-0059cc88) · [`0059cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cc6c.md#insn-0059cc94)

~~~diff
- 0059aa58 ["INT_ADD", "register:40f0:8", ["const:59aa58:8", "const:4:8"]]
- 0059aa58 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059cc88 ["INT_ADD", "register:40f0:8", ["const:59cc88:8", "const:4:8"]]
+ 0059cc88 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059aa58 bytes e2f91a94
+ 0059cc88 bytes 9eff1a94
- 0059aa64 ["INT_ADD", "register:40f0:8", ["const:59aa64:8", "const:4:8"]]
- 0059aa64 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0059cc94 ["INT_ADD", "register:40f0:8", ["const:59cc94:8", "const:4:8"]]
+ 0059cc94 ["CALL", null, ["callee:00c5cad0:8"]]
- 0059aa64 bytes d3f91a94
+ 0059cc94 bytes 8fff1a94
~~~


<a id="compare-e8a203e095ea7e9f9f0d9938f7018f2b"></a>

### [`0059aa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md) → [`0059cca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md) FUN_0059cca8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 12件 [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) [`00599de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md) [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)
- 新版 呼出元 0件  · 呼出先 12件 [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`0059bc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md) [`0059c014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md) [`0059c210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059aab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aab8) · [`0059aae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aae0) · [`0059aaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059a/0059aa78.md#insn-0059aaf8)
- 新版 [`0059cce8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md#insn-0059cce8) · [`0059cd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md#insn-0059cd10) · [`0059cd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059cca8.md#insn-0059cd28)

~~~diff
- 0059aab8 ["INT_ADD", "register:40f0:8", ["const:59aab8:8", "const:4:8"]]
- 0059aab8 ["CALL", null, ["callee:00c5d140:8"]]
+ 0059cce8 ["INT_ADD", "register:40f0:8", ["const:59cce8:8", "const:4:8"]]
+ 0059cce8 ["CALL", null, ["callee:00c5d140:8"]]
- 0059aab8 bytes 5afb1a94
+ 0059cce8 bytes 16011b94
- 0059aae0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059aae0 ["INT_ADD", "register:40f0:8", ["const:59aae0:8", "const:4:8"]]
- 0059aae0 ["CALLIND", null, ["register:0:8"]]
+ 0059cd10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059cd10 ["INT_ADD", "register:40f0:8", ["const:59cd10:8", "const:4:8"]]
+ 0059cd10 ["CALLIND", null, ["register:0:8"]]
- 0059aae0 bytes 00013fd6
+ 0059cd10 bytes 00013fd6
- 0059aaf8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0059aaf8 ["INT_ADD", "register:40f0:8", ["const:59aaf8:8", "const:4:8"]]
- 0059aaf8 ["CALLIND", null, ["register:0:8"]]
+ 0059cd28 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059cd28 ["INT_ADD", "register:40f0:8", ["const:59cd28:8", "const:4:8"]]
+ 0059cd28 ["CALLIND", null, ["register:0:8"]]
- 0059aaf8 bytes 20013fd6
+ 0059cd28 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b37f98083e34a2425177c2dcbc1cbe25"></a>

### [`0059b0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md) → [`0059d2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d2f4.md) FUN_0059d2f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b0e0) · [`0059b0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b0f4) · [`0059b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b0c4.md#insn-0059b114)
- 新版 [`0059d310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d2f4.md#insn-0059d310) · [`0059d324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d2f4.md#insn-0059d324) · [`0059d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d2f4.md#insn-0059d344)

~~~diff
- 0059b0e0 ["INT_ADD", "register:40f0:8", ["const:59b0e0:8", "const:4:8"]]
- 0059b0e0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059d310 ["INT_ADD", "register:40f0:8", ["const:59d310:8", "const:4:8"]]
+ 0059d310 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059b0e0 bytes 40f81a94
+ 0059d310 bytes fcfd1a94
- 0059b0f4 ["INT_ADD", "register:40f0:8", ["const:59b0f4:8", "const:4:8"]]
- 0059b0f4 ["CALL", null, ["callee:00c58950:8"]]
+ 0059d324 ["INT_ADD", "register:40f0:8", ["const:59d324:8", "const:4:8"]]
+ 0059d324 ["CALL", null, ["callee:00c58950:8"]]
- 0059b0f4 bytes cbe71a94
+ 0059d324 bytes 8bed1a94
- 0059b114 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b114 ["INT_ADD", "register:40f0:8", ["const:59b114:8", "const:4:8"]]
- 0059b114 ["CALLIND", null, ["register:0:8"]]
+ 0059d344 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059d344 ["INT_ADD", "register:40f0:8", ["const:59d344:8", "const:4:8"]]
+ 0059d344 ["CALLIND", null, ["register:0:8"]]
- 0059b114 bytes 00013fd6
+ 0059d344 bytes 00013fd6
~~~


<a id="compare-a84988c540e2aaf2c37c2353a38b75f6"></a>

### [`0059b128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md) → [`0059d358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d358.md) FUN_0059d358

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005995cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/005995cc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0059b7fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059b7fc.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b144) · [`0059b158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b158) · [`0059b16c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b128.md#insn-0059b16c)
- 新版 [`0059d374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d358.md#insn-0059d374) · [`0059d388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d358.md#insn-0059d388) · [`0059d39c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d358.md#insn-0059d39c)

~~~diff
- 0059b144 ["INT_ADD", "register:40f0:8", ["const:59b144:8", "const:4:8"]]
- 0059b144 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059d374 ["INT_ADD", "register:40f0:8", ["const:59d374:8", "const:4:8"]]
+ 0059d374 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059b144 bytes 27f81a94
+ 0059d374 bytes e3fd1a94
- 0059b158 ["INT_ADD", "register:40f0:8", ["const:59b158:8", "const:4:8"]]
- 0059b158 ["CALL", null, ["callee:00c58950:8"]]
+ 0059d388 ["INT_ADD", "register:40f0:8", ["const:59d388:8", "const:4:8"]]
+ 0059d388 ["CALL", null, ["callee:00c58950:8"]]
- 0059b158 bytes b2e71a94
+ 0059d388 bytes 72ed1a94
- 0059b16c ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b16c ["INT_ADD", "register:40f0:8", ["const:59b16c:8", "const:4:8"]]
- 0059b16c ["CALLIND", null, ["register:0:8"]]
+ 0059d39c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059d39c ["INT_ADD", "register:40f0:8", ["const:59d39c:8", "const:4:8"]]
+ 0059d39c ["CALLIND", null, ["register:0:8"]]
- 0059b16c bytes 00013fd6
+ 0059d39c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-31ed9cb8c4d42ebfd484e15d785ca2ee"></a>

### [`0059b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md) → [`0059d3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md) FUN_0059d3b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 11件 [`0059729c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059729c.md) [`00599a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599a24.md) [`00599de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599de4.md) [`00599fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599fe0.md) [`00796264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00796/00796264.md)
- 新版 呼出元 0件  · 呼出先 11件 [`005994cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/005994cc.md) [`0059bc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bc54.md) [`0059c014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c014.md) [`0059c210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059c/0059c210.md) [`007984bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00798/007984bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b1cc) · [`0059b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b1e8) · [`0059b20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b188.md#insn-0059b20c)
- 新版 [`0059d3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md#insn-0059d3fc) · [`0059d418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md#insn-0059d418) · [`0059d43c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d3b8.md#insn-0059d43c)

~~~diff
- 0059b1cc ["COPY", "register:0:8", ["register:4048:8"]]
- 0059b1cc ["INT_ADD", "register:40f0:8", ["const:59b1cc:8", "const:4:8"]]
- 0059b1cc ["CALLIND", null, ["register:0:8"]]
+ 0059d3fc ["COPY", "register:0:8", ["register:4048:8"]]
+ 0059d3fc ["INT_ADD", "register:40f0:8", ["const:59d3fc:8", "const:4:8"]]
+ 0059d3fc ["CALLIND", null, ["register:0:8"]]
- 0059b1cc bytes 20013fd6
+ 0059d3fc bytes 20013fd6
- 0059b1e8 ["COPY", "register:0:8", ["register:4050:8"]]
- 0059b1e8 ["INT_ADD", "register:40f0:8", ["const:59b1e8:8", "const:4:8"]]
- 0059b1e8 ["CALLIND", null, ["register:0:8"]]
+ 0059d418 ["COPY", "register:0:8", ["register:4050:8"]]
+ 0059d418 ["INT_ADD", "register:40f0:8", ["const:59d418:8", "const:4:8"]]
+ 0059d418 ["CALLIND", null, ["register:0:8"]]
- 0059b1e8 bytes 40013fd6
+ 0059d418 bytes 40013fd6
- 0059b20c ["INT_ADD", "register:40f0:8", ["const:59b20c:8", "const:4:8"]]
- 0059b20c ["CALL", null, ["callee:00c58920:8"]]
+ 0059d43c ["INT_ADD", "register:40f0:8", ["const:59d43c:8", "const:4:8"]]
+ 0059d43c ["CALL", null, ["callee:00c58920:8"]]
- 0059b20c bytes 79e71a94
+ 0059d43c bytes 39ed1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ccb7c82b3faaa001e54efcdf6a3efc8"></a>

### [`0059b6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md) → [`0059d8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8e0.md) FUN_0059d8e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md#insn-0059b6cc) · [`0059b6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b6b0.md#insn-0059b6ec)
- 新版 [`0059d8fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8e0.md#insn-0059d8fc) · [`0059d91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d8e0.md#insn-0059d91c)

~~~diff
- 0059b6cc ["INT_ADD", "register:40f0:8", ["const:59b6cc:8", "const:4:8"]]
- 0059b6cc ["CALL", null, ["callee:00c58950:8"]]
+ 0059d8fc ["INT_ADD", "register:40f0:8", ["const:59d8fc:8", "const:4:8"]]
+ 0059d8fc ["CALL", null, ["callee:00c58950:8"]]
- 0059b6cc bytes 55e61a94
+ 0059d8fc bytes 15ec1a94
- 0059b6ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b6ec ["INT_ADD", "register:40f0:8", ["const:59b6ec:8", "const:4:8"]]
- 0059b6ec ["CALLIND", null, ["register:0:8"]]
+ 0059d91c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059d91c ["INT_ADD", "register:40f0:8", ["const:59d91c:8", "const:4:8"]]
+ 0059d91c ["CALLIND", null, ["register:0:8"]]
- 0059b6ec bytes 00013fd6
+ 0059d91c bytes 00013fd6
~~~


<a id="compare-b77c6f050e5dc1233be8aa1eb09b8753"></a>

### [`0059b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md) → [`0059d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d930.md) FUN_0059d930

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00599b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00599/00599b74.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0059bda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059b/0059bda4.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059b720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b720) · [`0059b734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b734) · [`0059b73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059b/0059b700.md#insn-0059b73c)
- 新版 [`0059d950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d930.md#insn-0059d950) · [`0059d964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d930.md#insn-0059d964) · [`0059d96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059d/0059d930.md#insn-0059d96c)

~~~diff
- 0059b720 ["INT_ADD", "register:40f0:8", ["const:59b720:8", "const:4:8"]]
- 0059b720 ["CALL", null, ["callee:00c58950:8"]]
+ 0059d950 ["INT_ADD", "register:40f0:8", ["const:59d950:8", "const:4:8"]]
+ 0059d950 ["CALL", null, ["callee:00c58950:8"]]
- 0059b720 bytes 40e61a94
+ 0059d950 bytes 00ec1a94
- 0059b734 ["COPY", "register:0:8", ["register:4040:8"]]
- 0059b734 ["INT_ADD", "register:40f0:8", ["const:59b734:8", "const:4:8"]]
- 0059b734 ["CALLIND", null, ["register:0:8"]]
+ 0059d964 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0059d964 ["INT_ADD", "register:40f0:8", ["const:59d964:8", "const:4:8"]]
+ 0059d964 ["CALLIND", null, ["register:0:8"]]
- 0059b734 bytes 00013fd6
+ 0059d964 bytes 00013fd6
- 0059b73c ["INT_ADD", "register:40f0:8", ["const:59b73c:8", "const:4:8"]]
- 0059b73c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0059d96c ["INT_ADD", "register:40f0:8", ["const:59d96c:8", "const:4:8"]]
+ 0059d96c ["CALL", null, ["callee:00c5cad0:8"]]
- 0059b73c bytes 9df61a94
+ 0059d96c bytes 59fc1a94
~~~


<a id="compare-8fadb5c93660e2ff18b17365aeb08e10"></a>

### [`0059d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md) → [`0059f994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f994.md) FUN_0059f994

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059d790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d790) · [`0059d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d7c0) · [`0059d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059d/0059d764.md#insn-0059d7d0)
- 新版 [`0059f9c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f994.md#insn-0059f9c0) · [`0059f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f994.md#insn-0059f9f0) · [`0059fa00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059f/0059f994.md#insn-0059fa00)

~~~diff
- 0059d790 ["INT_ADD", "register:40f0:8", ["const:59d790:8", "const:4:8"]]
- 0059d790 ["CALL", null, ["callee:0059e4e4:8"]]
+ 0059f9c0 ["INT_ADD", "register:40f0:8", ["const:59f9c0:8", "const:4:8"]]
+ 0059f9c0 ["CALL", null, ["callee:0059e4e4:8"]]
- 0059d790 bytes c9faff97
+ 0059f9c0 bytes c9faff97
- 0059d7c0 ["INT_ADD", "register:40f0:8", ["const:59d7c0:8", "const:4:8"]]
- 0059d7c0 ["CALL", null, ["callee:00453d3c:8"]]
+ 0059f9f0 ["INT_ADD", "register:40f0:8", ["const:59f9f0:8", "const:4:8"]]
+ 0059f9f0 ["CALL", null, ["callee:00453d3c:8"]]
- 0059d7c0 bytes d3d0fa97
+ 0059f9f0 bytes d3d0fa97
- 0059d7d0 ["INT_ADD", "register:40f0:8", ["const:59d7d0:8", "const:4:8"]]
- 0059d7d0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0059fa00 ["INT_ADD", "register:40f0:8", ["const:59fa00:8", "const:4:8"]]
+ 0059fa00 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059d7d0 bytes 84ee1a94
+ 0059fa00 bytes 40f41a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd599899325098ab9fb3f6ee4724d3b0"></a>

### [`0059ef6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md) → [`005a119c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a119c.md) FUN_005a119c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059ef98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059ef98) · [`0059efcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059efcc) · [`0059efdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059e/0059ef6c.md#insn-0059efdc)
- 新版 [`005a11c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a119c.md#insn-005a11c8) · [`005a11fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a119c.md#insn-005a11fc) · [`005a120c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a119c.md#insn-005a120c)

~~~diff
- 0059ef98 ["INT_ADD", "register:40f0:8", ["const:59ef98:8", "const:4:8"]]
- 0059ef98 ["CALL", null, ["callee:0059e4e4:8"]]
+ 005a11c8 ["INT_ADD", "register:40f0:8", ["const:5a11c8:8", "const:4:8"]]
+ 005a11c8 ["CALL", null, ["callee:0059e4e4:8"]]
- 0059ef98 bytes c7f4ff97
+ 005a11c8 bytes c7f4ff97
- 0059efcc ["INT_ADD", "register:40f0:8", ["const:59efcc:8", "const:4:8"]]
- 0059efcc ["CALL", null, ["callee:00453d3c:8"]]
+ 005a11fc ["INT_ADD", "register:40f0:8", ["const:5a11fc:8", "const:4:8"]]
+ 005a11fc ["CALL", null, ["callee:00453d3c:8"]]
- 0059efcc bytes d0cafa97
+ 005a11fc bytes d0cafa97
- 0059efdc ["INT_ADD", "register:40f0:8", ["const:59efdc:8", "const:4:8"]]
- 0059efdc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a120c ["INT_ADD", "register:40f0:8", ["const:5a120c:8", "const:4:8"]]
+ 005a120c ["CALL", null, ["callee:00c5cb00:8"]]
- 0059efdc bytes 81e81a94
+ 005a120c bytes 3dee1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f8407e88cefef1d9d92c667607c02f9"></a>

### [`0059f910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md) → [`005a1b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1b40.md) FUN_005a1b40

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0059f93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f93c) · [`0059f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f970) · [`0059f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059f/0059f910.md#insn-0059f980)
- 新版 [`005a1b6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1b40.md#insn-005a1b6c) · [`005a1ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1b40.md#insn-005a1ba0) · [`005a1bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a1/005a1b40.md#insn-005a1bb0)

~~~diff
- 0059f93c ["INT_ADD", "register:40f0:8", ["const:59f93c:8", "const:4:8"]]
- 0059f93c ["CALL", null, ["callee:0059e4e4:8"]]
+ 005a1b6c ["INT_ADD", "register:40f0:8", ["const:5a1b6c:8", "const:4:8"]]
+ 005a1b6c ["CALL", null, ["callee:0059e4e4:8"]]
- 0059f93c bytes 5ef2ff97
+ 005a1b6c bytes 5ef2ff97
- 0059f970 ["INT_ADD", "register:40f0:8", ["const:59f970:8", "const:4:8"]]
- 0059f970 ["CALL", null, ["callee:00453d3c:8"]]
+ 005a1ba0 ["INT_ADD", "register:40f0:8", ["const:5a1ba0:8", "const:4:8"]]
+ 005a1ba0 ["CALL", null, ["callee:00453d3c:8"]]
- 0059f970 bytes 67c8fa97
+ 005a1ba0 bytes 67c8fa97
- 0059f980 ["INT_ADD", "register:40f0:8", ["const:59f980:8", "const:4:8"]]
- 0059f980 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a1bb0 ["INT_ADD", "register:40f0:8", ["const:5a1bb0:8", "const:4:8"]]
+ 005a1bb0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0059f980 bytes 18e61a94
+ 005a1bb0 bytes d4eb1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-127562dadfdd806c805217bbb2f90da8"></a>

### [`005a16c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a16c0.md) → [`005a38f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a38f0.md) FUN_005a38f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a16c0.md#insn-005a170c)
- 新版 [`005a393c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a38f0.md#insn-005a393c)

~~~diff
- 005a170c ["INT_ADD", "register:40f0:8", ["const:5a170c:8", "const:4:8"]]
- 005a170c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a393c ["INT_ADD", "register:40f0:8", ["const:5a393c:8", "const:4:8"]]
+ 005a393c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a170c bytes b5de1a94
+ 005a393c bytes 71e41a94
~~~


<a id="compare-d09fa38a7e119d8fd566371bb4c29fa4"></a>

### [`005a1b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b44.md) → [`005a3d74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d74.md) FUN_005a3d74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a1a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1a98.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a3cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3cc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1b44.md#insn-005a1b54)
- 新版 [`005a3d84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3d74.md#insn-005a3d84)

~~~diff
- 005a1b54 ["INT_ADD", "register:40f0:8", ["const:5a1b54:8", "const:4:8"]]
- 005a1b54 ["CALL", null, ["callee:005a3cc8:8"]]
+ 005a3d84 ["INT_ADD", "register:40f0:8", ["const:5a3d84:8", "const:4:8"]]
+ 005a3d84 ["CALL", null, ["callee:005a3cc8:8"]]
- 005a1b54 bytes d1ffff97
+ 005a3d84 bytes d1ffff97
~~~


<a id="compare-d980f94e5780a7701fe763ca979673b7"></a>

### [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) → [`005a3ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md) FUN_005a3ec0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a2150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a2150.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a1df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md) [`005a1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`005a4380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4380.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005a4020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4020.md) [`005a40ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1cec) · [`005a1d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1d60) · [`005a1db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md#insn-005a1db0)
- 新版 [`005a3f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md#insn-005a3f1c) · [`005a3f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md#insn-005a3f90) · [`005a3fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md#insn-005a3fe0)

~~~diff
- 005a1cec ["INT_ADD", "register:40f0:8", ["const:5a1cec:8", "const:4:8"]]
- 005a1cec ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a3f1c ["INT_ADD", "register:40f0:8", ["const:5a3f1c:8", "const:4:8"]]
+ 005a3f1c ["CALL", null, ["callee:00c5cae0:8"]]
- 005a1cec bytes 35dd1a94
+ 005a3f1c bytes f1e21a94
- 005a1d60 ["INT_ADD", "register:40f0:8", ["const:5a1d60:8", "const:4:8"]]
- 005a1d60 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a3f90 ["INT_ADD", "register:40f0:8", ["const:5a3f90:8", "const:4:8"]]
+ 005a3f90 ["CALL", null, ["callee:0043e0c0:8"]]
- 005a1d60 bytes 4c68fa97
+ 005a3f90 bytes 4c68fa97
- 005a1db0 ["INT_ADD", "register:40f0:8", ["const:5a1db0:8", "const:4:8"]]
- 005a1db0 ["CALL", null, ["callee:005a40ac:8"]]
+ 005a3fe0 ["INT_ADD", "register:40f0:8", ["const:5a3fe0:8", "const:4:8"]]
+ 005a3fe0 ["CALL", null, ["callee:005a40ac:8"]]
- 005a1db0 bytes 33000094
+ 005a3fe0 bytes 33000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c98f06ea5593cbd0053b8c5972cb8eda"></a>

### [`005a1df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md) → [`005a4020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4020.md) FUN_005a4020

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a1c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1c90.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a3ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3ec0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1df0.md#insn-005a1e58)
- 新版 [`005a4088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4020.md#insn-005a4088)

~~~diff
- 005a1e58 ["INT_ADD", "register:40f0:8", ["const:5a1e58:8", "const:4:8"]]
- 005a1e58 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a4088 ["INT_ADD", "register:40f0:8", ["const:5a4088:8", "const:4:8"]]
+ 005a4088 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1e58 bytes e2dc1a94
+ 005a4088 bytes 9ee21a94
~~~


<a id="compare-0b2dc148e81b8df23de745e1a4281ddb"></a>

### [`005a1e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e90.md) → [`005a40c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40c0.md) FUN_005a40c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e90.md#insn-005a1edc)
- 新版 [`005a410c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40c0.md#insn-005a410c)

~~~diff
- 005a1edc ["INT_ADD", "register:40f0:8", ["const:5a1edc:8", "const:4:8"]]
- 005a1edc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a410c ["INT_ADD", "register:40f0:8", ["const:5a410c:8", "const:4:8"]]
+ 005a410c ["CALL", null, ["callee:00c5cb00:8"]]
- 005a1edc bytes c1dc1a94
+ 005a410c bytes 7de21a94
~~~


<a id="compare-f5bbd16c62c818fb92796fae3868ed93"></a>

### [`005a1ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md) → [`005a4120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md) FUN_005a4120

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a1204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1204.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a1e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1e7c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a3434`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a3/005a3434.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005a40ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a40ac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a1f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a1f94) · [`005a1fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a1fdc) · [`005a2040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a1/005a1ef0.md#insn-005a2040)
- 新版 [`005a41c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md#insn-005a41c4) · [`005a420c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md#insn-005a420c) · [`005a4270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4120.md#insn-005a4270)

~~~diff
- 005a1f94 ["INT_ADD", "register:40f0:8", ["const:5a1f94:8", "const:4:8"]]
- 005a1f94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a41c4 ["INT_ADD", "register:40f0:8", ["const:5a41c4:8", "const:4:8"]]
+ 005a41c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a1f94 bytes 8bdc1a94
+ 005a41c4 bytes 47e21a94
- 005a1fdc ["INT_ADD", "register:40f0:8", ["const:5a1fdc:8", "const:4:8"]]
- 005a1fdc ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a420c ["INT_ADD", "register:40f0:8", ["const:5a420c:8", "const:4:8"]]
+ 005a420c ["CALL", null, ["callee:0043e0c0:8"]]
- 005a1fdc bytes ad67fa97
+ 005a420c bytes ad67fa97
- 005a2040 ["INT_ADD", "register:40f0:8", ["const:5a2040:8", "const:4:8"]]
- 005a2040 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a4270 ["INT_ADD", "register:40f0:8", ["const:5a4270:8", "const:4:8"]]
+ 005a4270 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a2040 bytes 68dc1a94
+ 005a4270 bytes 24e21a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1f03bb1e65c4c9bf5eb7c116a46ae6d"></a>

### [`005a20e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a20e8.md) → [`005a4318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4318.md) FUN_005a4318

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a2138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a2/005a20e8.md#insn-005a2138)
- 新版 [`005a4368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a4/005a4318.md#insn-005a4368)

~~~diff
- 005a2138 ["INT_ADD", "register:40f0:8", ["const:5a2138:8", "const:4:8"]]
- 005a2138 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a4368 ["INT_ADD", "register:40f0:8", ["const:5a4368:8", "const:4:8"]]
+ 005a4368 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a2138 bytes 2adc1a94
+ 005a4368 bytes e6e11a94
~~~


<a id="compare-0e19d4a887b47853244b373fbb0ad7b5"></a>

### [`005a41dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md) → [`005a640c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a640c.md) FUN_005a640c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a41f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a41f8) · [`005a4224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a4224) · [`005a4234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a41dc.md#insn-005a4234)
- 新版 [`005a6428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a640c.md#insn-005a6428) · [`005a6454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a640c.md#insn-005a6454) · [`005a6464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a640c.md#insn-005a6464)

~~~diff
- 005a41f8 ["INT_ADD", "register:40f0:8", ["const:5a41f8:8", "const:4:8"]]
- 005a41f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6428 ["INT_ADD", "register:40f0:8", ["const:5a6428:8", "const:4:8"]]
+ 005a6428 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a41f8 bytes fad31a94
+ 005a6428 bytes b6d91a94
- 005a4224 ["INT_ADD", "register:40f0:8", ["const:5a4224:8", "const:4:8"]]
- 005a4224 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6454 ["INT_ADD", "register:40f0:8", ["const:5a6454:8", "const:4:8"]]
+ 005a6454 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4224 bytes efd31a94
+ 005a6454 bytes abd91a94
- 005a4234 ["INT_ADD", "register:40f0:8", ["const:5a4234:8", "const:4:8"]]
- 005a4234 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6464 ["INT_ADD", "register:40f0:8", ["const:5a6464:8", "const:4:8"]]
+ 005a6464 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4234 bytes ebd31a94
+ 005a6464 bytes a7d91a94
~~~


<a id="compare-88f862d08457c17758bbf02f61f62e4a"></a>

### [`005a4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md) → [`005a6480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6480.md) FUN_005a6480

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md#insn-005a4268)
- 新版 [`005a6498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6480.md#insn-005a6498)

~~~diff
- 005a4268 ["INT_ADD", "register:40f0:8", ["const:5a4268:8", "const:4:8"]]
- 005a4268 ["CALL", null, ["callee:005a6aa8:8"]]
+ 005a6498 ["INT_ADD", "register:40f0:8", ["const:5a6498:8", "const:4:8"]]
+ 005a6498 ["CALL", null, ["callee:005a6aa8:8"]]
- 005a4268 bytes 84010094
+ 005a6498 bytes 84010094
~~~


<a id="compare-f245679641bcc9783b00c2bd369f05d7"></a>

### [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) → [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) FUN_005a6684

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a4c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4c8c.md) [`0079aa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md) [`0079c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079c/0079c8d8.md) · 呼出先 6件 [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`005a6ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6ebc.md) [`0079cccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079cccc.md) [`0079eb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079e/0079eb30.md) · 呼出先 6件 [`005a67c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a67c8.md) [`005a680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a44b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a44b0) · [`005a44f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a44f4) · [`005a4558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md#insn-005a4558)
- 新版 [`005a66e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md#insn-005a66e0) · [`005a6724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md#insn-005a6724) · [`005a6788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md#insn-005a6788)

~~~diff
- 005a44b0 ["INT_ADD", "register:40f0:8", ["const:5a44b0:8", "const:4:8"]]
- 005a44b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a66e0 ["INT_ADD", "register:40f0:8", ["const:5a66e0:8", "const:4:8"]]
+ 005a66e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a44b0 bytes 44d31a94
+ 005a66e0 bytes 00d91a94
- 005a44f4 ["INT_ADD", "register:40f0:8", ["const:5a44f4:8", "const:4:8"]]
- 005a44f4 ["CALL", null, ["callee:005a6840:8"]]
+ 005a6724 ["INT_ADD", "register:40f0:8", ["const:5a6724:8", "const:4:8"]]
+ 005a6724 ["CALL", null, ["callee:005a6840:8"]]
- 005a44f4 bytes 47000094
+ 005a6724 bytes 47000094
- 005a4558 ["INT_ADD", "register:40f0:8", ["const:5a4558:8", "const:4:8"]]
- 005a4558 ["CALL", null, ["callee:005a680c:8"]]
+ 005a6788 ["INT_ADD", "register:40f0:8", ["const:5a6788:8", "const:4:8"]]
+ 005a6788 ["CALL", null, ["callee:005a680c:8"]]
- 005a4558 bytes 21000094
+ 005a6788 bytes 21000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46b57cd4bd020ab81dc3af641275f982"></a>

### [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) → [`005a67c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a67c8.md) FUN_005a67c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) · 呼出先 2件 [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) · 呼出先 2件 [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a45c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md#insn-005a45c4)
- 新版 [`005a67f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a67c8.md#insn-005a67f4)

~~~diff
- 005a45c4 ["INT_ADD", "register:40f0:8", ["const:5a45c4:8", "const:4:8"]]
- 005a45c4 ["CALL", null, ["callee:005a6aa8:8"]]
+ 005a67f4 ["INT_ADD", "register:40f0:8", ["const:5a67f4:8", "const:4:8"]]
+ 005a67f4 ["CALL", null, ["callee:005a6aa8:8"]]
- 005a45c4 bytes ad000094
+ 005a67f4 bytes ad000094
~~~


<a id="compare-93318390b360c57698893e14845f08c9"></a>

### [`005a45f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md) → [`005a6820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6820.md) FUN_005a6820

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0079d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079d/0079d160.md) · 呼出先 1件 [`005a47dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md)
- 新版 呼出元 1件 [`0079f3b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079f/0079f3b8.md) · 呼出先 1件 [`005a6a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6a0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md#insn-005a4600)
- 新版 [`005a6830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6820.md#insn-005a6830)

~~~diff
- 005a4600 ["INT_ADD", "register:40f0:8", ["const:5a4600:8", "const:4:8"]]
- 005a4600 ["CALL", null, ["callee:005a6a0c:8"]]
+ 005a6830 ["INT_ADD", "register:40f0:8", ["const:5a6830:8", "const:4:8"]]
+ 005a6830 ["CALL", null, ["callee:005a6a0c:8"]]
- 005a4600 bytes 77000094
+ 005a6830 bytes 77000094
~~~


<a id="compare-20d650680083b1ee33f9ac75a6354cfd"></a>

### [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) → [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) FUN_005a6840

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`005a4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4454.md) [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) [`0079aa74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079aa74.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a47c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47c8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 7件 [`005a58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md) [`005a6684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6684.md) [`005a6b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md) [`0079c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079c358.md) [`0079cccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079cccc.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005a69f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a69f8.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a464c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a464c) · [`005a4680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a4680) · [`005a46b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md#insn-005a46b4)
- 新版 [`005a687c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md#insn-005a687c) · [`005a68b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md#insn-005a68b0) · [`005a68e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md#insn-005a68e4)

~~~diff
- 005a464c ["INT_ADD", "register:40f0:8", ["const:5a464c:8", "const:4:8"]]
- 005a464c ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a687c ["INT_ADD", "register:40f0:8", ["const:5a687c:8", "const:4:8"]]
+ 005a687c ["CALL", null, ["callee:0043e0c0:8"]]
- 005a464c bytes 115efa97
+ 005a687c bytes 115efa97
- 005a4680 ["INT_ADD", "register:40f0:8", ["const:5a4680:8", "const:4:8"]]
- 005a4680 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a68b0 ["INT_ADD", "register:40f0:8", ["const:5a68b0:8", "const:4:8"]]
+ 005a68b0 ["CALL", null, ["callee:0043e0c0:8"]]
- 005a4680 bytes 045efa97
+ 005a68b0 bytes 045efa97
- 005a46b4 ["INT_ADD", "register:40f0:8", ["const:5a46b4:8", "const:4:8"]]
- 005a46b4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a68e4 ["INT_ADD", "register:40f0:8", ["const:5a68e4:8", "const:4:8"]]
+ 005a68e4 ["CALL", null, ["callee:0043e0c0:8"]]
- 005a46b4 bytes f75dfa97
+ 005a68e4 bytes f75dfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a463c768023594f5bc7af7dd77f74a5"></a>

### [`005a47dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md) → [`005a6a0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6a0c.md) FUN_005a6a0c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a45f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45f0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a6820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6820.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4820) · [`005a4844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4844) · [`005a4854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a47dc.md#insn-005a4854)
- 新版 [`005a6a50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6a0c.md#insn-005a6a50) · [`005a6a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6a0c.md#insn-005a6a74) · [`005a6a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6a0c.md#insn-005a6a84)

~~~diff
- 005a4820 ["INT_ADD", "register:40f0:8", ["const:5a4820:8", "const:4:8"]]
- 005a4820 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6a50 ["INT_ADD", "register:40f0:8", ["const:5a6a50:8", "const:4:8"]]
+ 005a6a50 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4820 bytes 70d21a94
+ 005a6a50 bytes 2cd81a94
- 005a4844 ["INT_ADD", "register:40f0:8", ["const:5a4844:8", "const:4:8"]]
- 005a4844 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6a74 ["INT_ADD", "register:40f0:8", ["const:5a6a74:8", "const:4:8"]]
+ 005a6a74 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4844 bytes 67d21a94
+ 005a6a74 bytes 23d81a94
- 005a4854 ["INT_ADD", "register:40f0:8", ["const:5a4854:8", "const:4:8"]]
- 005a4854 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6a84 ["INT_ADD", "register:40f0:8", ["const:5a6a84:8", "const:4:8"]]
+ 005a6a84 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4854 bytes 63d21a94
+ 005a6a84 bytes 1fd81a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0485117dddc1db51facd5114e43bba1a"></a>

### [`005a4878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md) → [`005a6aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md) FUN_005a6aa8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`005a4250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4250.md) [`005a43a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43a0.md) [`005a43fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a43fc.md) [`005a4598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4598.md) [`005a4dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4dac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 8件 [`005a6480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6480.md) [`005a65d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a65d0.md) [`005a662c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a662c.md) [`005a67c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a67c8.md) [`005a6fdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6fdc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a48c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48c8) · [`005a48d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48d8) · [`005a48e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4878.md#insn-005a48e8)
- 新版 [`005a6af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md#insn-005a6af8) · [`005a6b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md#insn-005a6b08) · [`005a6b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6aa8.md#insn-005a6b18)

~~~diff
- 005a48c8 ["INT_ADD", "register:40f0:8", ["const:5a48c8:8", "const:4:8"]]
- 005a48c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6af8 ["INT_ADD", "register:40f0:8", ["const:5a6af8:8", "const:4:8"]]
+ 005a6af8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a48c8 bytes 46d21a94
+ 005a6af8 bytes 02d81a94
- 005a48d8 ["INT_ADD", "register:40f0:8", ["const:5a48d8:8", "const:4:8"]]
- 005a48d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6b08 ["INT_ADD", "register:40f0:8", ["const:5a6b08:8", "const:4:8"]]
+ 005a6b08 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a48d8 bytes 42d21a94
+ 005a6b08 bytes fed71a94
- 005a48e8 ["INT_ADD", "register:40f0:8", ["const:5a48e8:8", "const:4:8"]]
- 005a48e8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6b18 ["INT_ADD", "register:40f0:8", ["const:5a6b18:8", "const:4:8"]]
+ 005a6b18 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a48e8 bytes 3ed21a94
+ 005a6b18 bytes fad71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1edf6abe2c0d129516d5e3d9d5c11eef"></a>

### [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) → [`005a6b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md) FUN_005a6b34

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a3/005a3690.md) [`0079a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0079a/0079a100.md) [`007a05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007a0/007a05a8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a45dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a45dc.md) [`005a4610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4610.md) [`005a4ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`005a58c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a5/005a58c0.md) [`0079c358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0079c/0079c358.md) [`007a2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007a2/007a2800.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005a680c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a680c.md) [`005a6840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6840.md) [`005a6cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cf4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a49a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49a4) · [`005a49cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49cc) · [`005a49f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md#insn-005a49f0)
- 新版 [`005a6bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md#insn-005a6bd4) · [`005a6bfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md#insn-005a6bfc) · [`005a6c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md#insn-005a6c20)

~~~diff
- 005a49a4 ["INT_ADD", "register:40f0:8", ["const:5a49a4:8", "const:4:8"]]
- 005a49a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a6bd4 ["INT_ADD", "register:40f0:8", ["const:5a6bd4:8", "const:4:8"]]
+ 005a6bd4 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a49a4 bytes 07d21a94
+ 005a6bd4 bytes c3d71a94
- 005a49cc ["INT_ADD", "register:40f0:8", ["const:5a49cc:8", "const:4:8"]]
- 005a49cc ["CALL", null, ["callee:005a6840:8"]]
+ 005a6bfc ["INT_ADD", "register:40f0:8", ["const:5a6bfc:8", "const:4:8"]]
+ 005a6bfc ["CALL", null, ["callee:005a6840:8"]]
- 005a49cc bytes 11ffff97
+ 005a6bfc bytes 11ffff97
- 005a49f0 ["INT_ADD", "register:40f0:8", ["const:5a49f0:8", "const:4:8"]]
- 005a49f0 ["CALL", null, ["callee:005a6cf4:8"]]
+ 005a6c20 ["INT_ADD", "register:40f0:8", ["const:5a6c20:8", "const:4:8"]]
+ 005a6c20 ["CALL", null, ["callee:005a6cf4:8"]]
- 005a49f0 bytes 35000094
+ 005a6c20 bytes 35000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8858e449158430f17aa024930cbea41d"></a>

### [`005a4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md) → [`005a6cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cbc.md) FUN_005a6cbc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005a4be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005a6e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6e18.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md#insn-005a4aa0)
- 新版 [`005a6cd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cbc.md#insn-005a6cd0)

~~~diff
- 005a4aa0 ["INT_ADD", "register:40f0:8", ["const:5a4aa0:8", "const:4:8"]]
- 005a4aa0 ["CALL", null, ["callee:005a6e18:8"]]
+ 005a6cd0 ["INT_ADD", "register:40f0:8", ["const:5a6cd0:8", "const:4:8"]]
+ 005a6cd0 ["CALL", null, ["callee:005a6e18:8"]]
- 005a4aa0 bytes 52000094
+ 005a6cd0 bytes 52000094
~~~


<a id="compare-0be54118b54c898de7e89eef703e3438"></a>

### [`005a4ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md) → [`005a6cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cf4.md) FUN_005a6cf4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a4904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4904.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a6b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6b34.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4b90) · [`005a4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4bb4) · [`005a4bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4ac4.md#insn-005a4bc4)
- 新版 [`005a6dc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cf4.md#insn-005a6dc0) · [`005a6de4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cf4.md#insn-005a6de4) · [`005a6df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cf4.md#insn-005a6df4)

~~~diff
- 005a4b90 ["INT_ADD", "register:40f0:8", ["const:5a4b90:8", "const:4:8"]]
- 005a4b90 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6dc0 ["INT_ADD", "register:40f0:8", ["const:5a6dc0:8", "const:4:8"]]
+ 005a6dc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4b90 bytes 94d11a94
+ 005a6dc0 bytes 50d71a94
- 005a4bb4 ["INT_ADD", "register:40f0:8", ["const:5a4bb4:8", "const:4:8"]]
- 005a4bb4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6de4 ["INT_ADD", "register:40f0:8", ["const:5a6de4:8", "const:4:8"]]
+ 005a6de4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4bb4 bytes 8bd11a94
+ 005a6de4 bytes 47d71a94
- 005a4bc4 ["INT_ADD", "register:40f0:8", ["const:5a4bc4:8", "const:4:8"]]
- 005a4bc4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6df4 ["INT_ADD", "register:40f0:8", ["const:5a6df4:8", "const:4:8"]]
+ 005a6df4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4bc4 bytes 87d11a94
+ 005a6df4 bytes 43d71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5c50f114dae43b2aa8850c61bf02600a"></a>

### [`005a4be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md) → [`005a6e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6e18.md) FUN_005a6e18

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a4a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4a8c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a6cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6cbc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a4c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c30) · [`005a4c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c54) · [`005a4c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a4/005a4be8.md#insn-005a4c64)
- 新版 [`005a6e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6e18.md#insn-005a6e60) · [`005a6e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6e18.md#insn-005a6e84) · [`005a6e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a6/005a6e18.md#insn-005a6e94)

~~~diff
- 005a4c30 ["INT_ADD", "register:40f0:8", ["const:5a4c30:8", "const:4:8"]]
- 005a4c30 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6e60 ["INT_ADD", "register:40f0:8", ["const:5a6e60:8", "const:4:8"]]
+ 005a6e60 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4c30 bytes 6cd11a94
+ 005a6e60 bytes 28d71a94
- 005a4c54 ["INT_ADD", "register:40f0:8", ["const:5a4c54:8", "const:4:8"]]
- 005a4c54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6e84 ["INT_ADD", "register:40f0:8", ["const:5a6e84:8", "const:4:8"]]
+ 005a6e84 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4c54 bytes 63d11a94
+ 005a6e84 bytes 1fd71a94
- 005a4c64 ["INT_ADD", "register:40f0:8", ["const:5a4c64:8", "const:4:8"]]
- 005a4c64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a6e94 ["INT_ADD", "register:40f0:8", ["const:5a6e94:8", "const:4:8"]]
+ 005a6e94 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a4c64 bytes 5fd11a94
+ 005a6e94 bytes 1bd71a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e89987e451f6dc92ae15922659ab4915"></a>

### [`005a78bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a78bc.md) → [`005a9aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9aec.md) FUN_005a9aec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a78bc.md#insn-005a7904)
- 新版 [`005a9b34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9aec.md#insn-005a9b34)

~~~diff
- 005a7904 ["INT_ADD", "register:40f0:8", ["const:5a7904:8", "const:4:8"]]
- 005a7904 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a9b34 ["INT_ADD", "register:40f0:8", ["const:5a9b34:8", "const:4:8"]]
+ 005a9b34 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7904 bytes 37c61a94
+ 005a9b34 bytes f3cb1a94
~~~


<a id="compare-9cc93ee7f35d29dc23552142b147be78"></a>

### [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) → [`005a9e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md) FUN_005a9e3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005a80b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a80b4.md) [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005a7d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md) [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`005aa2e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa2e4.md) [`009aa84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009aa/009aa84c.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005a9f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9f98.md) [`005aa020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7c58) · [`005a7cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7cd8) · [`005a7d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md#insn-005a7d28)
- 新版 [`005a9e88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md#insn-005a9e88) · [`005a9f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md#insn-005a9f08) · [`005a9f58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md#insn-005a9f58)

~~~diff
- 005a7c58 ["INT_ADD", "register:40f0:8", ["const:5a7c58:8", "const:4:8"]]
- 005a7c58 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005a9e88 ["INT_ADD", "register:40f0:8", ["const:5a9e88:8", "const:4:8"]]
+ 005a9e88 ["CALL", null, ["callee:00c5cae0:8"]]
- 005a7c58 bytes 5ac51a94
+ 005a9e88 bytes 16cb1a94
- 005a7cd8 ["INT_ADD", "register:40f0:8", ["const:5a7cd8:8", "const:4:8"]]
- 005a7cd8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005a9f08 ["INT_ADD", "register:40f0:8", ["const:5a9f08:8", "const:4:8"]]
+ 005a9f08 ["CALL", null, ["callee:0043e0c0:8"]]
- 005a7cd8 bytes 6e50fa97
+ 005a9f08 bytes 6e50fa97
- 005a7d28 ["INT_ADD", "register:40f0:8", ["const:5a7d28:8", "const:4:8"]]
- 005a7d28 ["CALL", null, ["callee:005aa020:8"]]
+ 005a9f58 ["INT_ADD", "register:40f0:8", ["const:5a9f58:8", "const:4:8"]]
+ 005a9f58 ["CALL", null, ["callee:005aa020:8"]]
- 005a7d28 bytes 32000094
+ 005a9f58 bytes 32000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edba2dd3eb6ebcc3a3174496bf0c009f"></a>

### [`005a7d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md) → [`005a9f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9f98.md) FUN_005a9f98

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a7c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7c0c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a9e3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9e3c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7d68.md#insn-005a7dcc)
- 新版 [`005a9ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a9f98.md#insn-005a9ffc)

~~~diff
- 005a7dcc ["INT_ADD", "register:40f0:8", ["const:5a7dcc:8", "const:4:8"]]
- 005a7dcc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005a9ffc ["INT_ADD", "register:40f0:8", ["const:5a9ffc:8", "const:4:8"]]
+ 005a9ffc ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7dcc bytes 05c51a94
+ 005a9ffc bytes c1ca1a94
~~~


<a id="compare-f8135b2ef0074daa5bb25896ddbb0de7"></a>

### [`005a7e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e04.md) → [`005aa034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa034.md) FUN_005aa034

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e04.md#insn-005a7e44)
- 新版 [`005aa074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa034.md#insn-005aa074)

~~~diff
- 005a7e44 ["INT_ADD", "register:40f0:8", ["const:5a7e44:8", "const:4:8"]]
- 005a7e44 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aa074 ["INT_ADD", "register:40f0:8", ["const:5aa074:8", "const:4:8"]]
+ 005aa074 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7e44 bytes e7c41a94
+ 005aa074 bytes a3ca1a94
~~~


<a id="compare-5af17c67f066ad5752f5252d579cedd9"></a>

### [`005a7e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md) → [`005aa088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md) FUN_005aa088

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005a730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a730c.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005a7df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7df0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005a953c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005a9/005a953c.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005aa020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa020.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7edc) · [`005a7f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7f2c) · [`005a7fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a7/005a7e58.md#insn-005a7fa4)
- 新版 [`005aa10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md#insn-005aa10c) · [`005aa15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md#insn-005aa15c) · [`005aa1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa088.md#insn-005aa1d4)

~~~diff
- 005a7edc ["INT_ADD", "register:40f0:8", ["const:5a7edc:8", "const:4:8"]]
- 005a7edc ["CALL", null, ["callee:00c5cae0:8"]]
+ 005aa10c ["INT_ADD", "register:40f0:8", ["const:5aa10c:8", "const:4:8"]]
+ 005aa10c ["CALL", null, ["callee:00c5cae0:8"]]
- 005a7edc bytes b9c41a94
+ 005aa10c bytes 75ca1a94
- 005a7f2c ["INT_ADD", "register:40f0:8", ["const:5a7f2c:8", "const:4:8"]]
- 005a7f2c ["CALL", null, ["callee:0043e0c0:8"]]
+ 005aa15c ["INT_ADD", "register:40f0:8", ["const:5aa15c:8", "const:4:8"]]
+ 005aa15c ["CALL", null, ["callee:0043e0c0:8"]]
- 005a7f2c bytes d94ffa97
+ 005aa15c bytes d94ffa97
- 005a7fa4 ["INT_ADD", "register:40f0:8", ["const:5a7fa4:8", "const:4:8"]]
- 005a7fa4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aa1d4 ["INT_ADD", "register:40f0:8", ["const:5aa1d4:8", "const:4:8"]]
+ 005aa1d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005a7fa4 bytes 8fc41a94
+ 005aa1d4 bytes 4bca1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2cc83bb10b8c844409ce2c8b8b91b283"></a>

### [`005a804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a804c.md) → [`005aa27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa27c.md) FUN_005aa27c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a809c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a804c.md#insn-005a809c)
- 新版 [`005aa2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aa27c.md#insn-005aa2cc)

~~~diff
- 005a809c ["INT_ADD", "register:40f0:8", ["const:5a809c:8", "const:4:8"]]
- 005a809c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005aa2cc ["INT_ADD", "register:40f0:8", ["const:5aa2cc:8", "const:4:8"]]
+ 005aa2cc ["CALL", null, ["callee:00c5cb00:8"]]
- 005a809c bytes 51c41a94
+ 005aa2cc bytes 0dca1a94
~~~


<a id="compare-683aaf8fbaf6a7e5fc6a27fef7723a77"></a>

### [`005a8a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md) → [`005aacb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aacb4.md) FUN_005aacb4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59500.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5ce20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5ce20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a8ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8ab0) · [`005a8ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8ae0) · [`005a8af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a8/005a8a84.md#insn-005a8af0)
- 新版 [`005aace0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aacb4.md#insn-005aace0) · [`005aad10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aacb4.md#insn-005aad10) · [`005aad20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005aa/005aacb4.md#insn-005aad20)

~~~diff
- 005a8ab0 ["INT_ADD", "register:40f0:8", ["const:5a8ab0:8", "const:4:8"]]
- 005a8ab0 ["CALL", null, ["callee:0059e4e4:8"]]
+ 005aace0 ["INT_ADD", "register:40f0:8", ["const:5aace0:8", "const:4:8"]]
+ 005aace0 ["CALL", null, ["callee:0059e4e4:8"]]
- 005a8ab0 bytes 01ceff97
+ 005aace0 bytes 01ceff97
- 005a8ae0 ["INT_ADD", "register:40f0:8", ["const:5a8ae0:8", "const:4:8"]]
- 005a8ae0 ["CALL", null, ["callee:00c5ce20:8"]]
+ 005aad10 ["INT_ADD", "register:40f0:8", ["const:5aad10:8", "const:4:8"]]
+ 005aad10 ["CALL", null, ["callee:00c5ce20:8"]]
- 005a8ae0 bytes 88c21a94
+ 005aad10 bytes 44c81a94
- 005a8af0 ["INT_ADD", "register:40f0:8", ["const:5a8af0:8", "const:4:8"]]
- 005a8af0 ["CALL", null, ["callee:00453d3c:8"]]
+ 005aad20 ["INT_ADD", "register:40f0:8", ["const:5aad20:8", "const:4:8"]]
+ 005aad20 ["CALL", null, ["callee:00453d3c:8"]]
- 005a8af0 bytes 07a4fa97
+ 005aad20 bytes 07a4fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cf2d730bd2d00b7816f60d48e1307d7"></a>

### [`005a9af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md) → [`005abd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd24.md) FUN_005abd24

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005a9b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md#insn-005a9b2c)
- 新版 [`005abd5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd24.md#insn-005abd5c)

~~~diff
- 005a9b2c ["INT_ADD", "register:40f0:8", ["const:5a9b2c:8", "const:4:8"]]
- 005a9b2c ["CALL", null, ["callee:005ac7b4:8"]]
+ 005abd5c ["INT_ADD", "register:40f0:8", ["const:5abd5c:8", "const:4:8"]]
+ 005abd5c ["CALL", null, ["callee:005ac7b4:8"]]
- 005a9b2c bytes 96020094
+ 005abd5c bytes 96020094
~~~


<a id="compare-a3d824d2ef32ee2504ee0c4d0d858265"></a>

### [`005aa100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa100.md) → [`005ac330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac330.md) FUN_005ac330

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005aa01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa01c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005ac24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac24c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa100.md#insn-005aa110)
- 新版 [`005ac340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac330.md#insn-005ac340)

~~~diff
- 005aa110 ["INT_ADD", "register:40f0:8", ["const:5aa110:8", "const:4:8"]]
- 005aa110 ["CALL", null, ["callee:005ac24c:8"]]
+ 005ac340 ["INT_ADD", "register:40f0:8", ["const:5ac340:8", "const:4:8"]]
+ 005ac340 ["CALL", null, ["callee:005ac24c:8"]]
- 005aa110 bytes c3ffff97
+ 005ac340 bytes c3ffff97
~~~


<a id="compare-bf3efce93c03115fcbea2a7968956dc8"></a>

### [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) → [`005ac354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md) FUN_005ac354

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005a909c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a909c.md) [`00749de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749de8.md) [`009b7fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7fc0.md) · 呼出先 6件 [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) [`005aa2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2e4.md) [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`005ab2cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab2cc.md) [`0074befc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074befc.md) [`009bb108`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009bb/009bb108.md) · 呼出先 6件 [`005ac494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac494.md) [`005ac514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac514.md) [`005ac584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa17c) · [`005aa1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa1c0) · [`005aa224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md#insn-005aa224)
- 新版 [`005ac3ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md#insn-005ac3ac) · [`005ac3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md#insn-005ac3f0) · [`005ac454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md#insn-005ac454)

~~~diff
- 005aa17c ["INT_ADD", "register:40f0:8", ["const:5aa17c:8", "const:4:8"]]
- 005aa17c ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ac3ac ["INT_ADD", "register:40f0:8", ["const:5ac3ac:8", "const:4:8"]]
+ 005ac3ac ["CALL", null, ["callee:00c5cae0:8"]]
- 005aa17c bytes 11bc1a94
+ 005ac3ac bytes cdc11a94
- 005aa1c0 ["INT_ADD", "register:40f0:8", ["const:5aa1c0:8", "const:4:8"]]
- 005aa1c0 ["CALL", null, ["callee:005ac584:8"]]
+ 005ac3f0 ["INT_ADD", "register:40f0:8", ["const:5ac3f0:8", "const:4:8"]]
+ 005ac3f0 ["CALL", null, ["callee:005ac584:8"]]
- 005aa1c0 bytes 65000094
+ 005ac3f0 bytes 65000094
- 005aa224 ["INT_ADD", "register:40f0:8", ["const:5aa224:8", "const:4:8"]]
- 005aa224 ["CALL", null, ["callee:005ac514:8"]]
+ 005ac454 ["INT_ADD", "register:40f0:8", ["const:5ac454:8", "const:4:8"]]
+ 005ac454 ["CALL", null, ["callee:005ac514:8"]]
- 005aa224 bytes 30000094
+ 005ac454 bytes 30000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ad6d781cb69a65355e35c84578a6b7f"></a>

### [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) → [`005ac494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac494.md) FUN_005ac494

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) · 呼出先 2件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005ac354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md) · 呼出先 2件 [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa2b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md#insn-005aa2b8)
- 新版 [`005ac4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac494.md#insn-005ac4e8)

~~~diff
- 005aa2b8 ["INT_ADD", "register:40f0:8", ["const:5aa2b8:8", "const:4:8"]]
- 005aa2b8 ["CALL", null, ["callee:005ac7b4:8"]]
+ 005ac4e8 ["INT_ADD", "register:40f0:8", ["const:5ac4e8:8", "const:4:8"]]
+ 005ac4e8 ["CALL", null, ["callee:005ac7b4:8"]]
- 005aa2b8 bytes b3000094
+ 005ac4e8 bytes b3000094
~~~


<a id="compare-3c2c692c6bec2b23324895a2822eb6e7"></a>

### [`005aa2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md) → [`005ac528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac528.md) FUN_005ac528

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md#insn-005aa338)
- 新版 [`005ac568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac528.md#insn-005ac568)

~~~diff
- 005aa338 ["INT_ADD", "register:40f0:8", ["const:5aa338:8", "const:4:8"]]
- 005aa338 ["CALL", null, ["callee:005ac7b4:8"]]
+ 005ac568 ["INT_ADD", "register:40f0:8", ["const:5ac568:8", "const:4:8"]]
+ 005ac568 ["CALL", null, ["callee:005ac7b4:8"]]
- 005aa338 bytes 93000094
+ 005ac568 bytes 93000094
~~~


<a id="compare-df5457ac9db55543720993212678eb5d"></a>

### [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) → [`005ac584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md) FUN_005ac584

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005aa124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa124.md) [`00749de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00749/00749de8.md) [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) [`009b449c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b449c.md) [`009b70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b70ec.md) · 呼出先 7件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005aa47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md) [`005aa570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa570.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 5件 [`005ac354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac354.md) [`0074befc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0074b/0074befc.md) [`009aead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ae/009aead0.md) [`009b75e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009b7/009b75e4.md) [`009ba234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009ba/009ba234.md) · 呼出先 7件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`005ac6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac6ac.md) [`005ac7a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7a0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa3a8) · [`005aa3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa3ec) · [`005aa404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md#insn-005aa404)
- 新版 [`005ac5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md#insn-005ac5d8) · [`005ac61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md#insn-005ac61c) · [`005ac634`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md#insn-005ac634)

~~~diff
- 005aa3a8 ["INT_ADD", "register:40f0:8", ["const:5aa3a8:8", "const:4:8"]]
- 005aa3a8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005ac5d8 ["INT_ADD", "register:40f0:8", ["const:5ac5d8:8", "const:4:8"]]
+ 005ac5d8 ["CALL", null, ["callee:0043e0c0:8"]]
- 005aa3a8 bytes ba46fa97
+ 005ac5d8 bytes ba46fa97
- 005aa3ec ["INT_ADD", "register:40f0:8", ["const:5aa3ec:8", "const:4:8"]]
- 005aa3ec ["CALL", null, ["callee:00c5cae0:8"]]
+ 005ac61c ["INT_ADD", "register:40f0:8", ["const:5ac61c:8", "const:4:8"]]
+ 005ac61c ["CALL", null, ["callee:00c5cae0:8"]]
- 005aa3ec bytes 75bb1a94
+ 005ac61c bytes 31c11a94
- 005aa404 ["INT_ADD", "register:40f0:8", ["const:5aa404:8", "const:4:8"]]
- 005aa404 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005ac634 ["INT_ADD", "register:40f0:8", ["const:5ac634:8", "const:4:8"]]
+ 005ac634 ["CALL", null, ["callee:00c5cc50:8"]]
- 005aa404 bytes cbbb1a94
+ 005ac634 bytes 87c11a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a742e12d64c77ea49b100e70941b80c0"></a>

### [`005aa47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md) → [`005ac6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac6ac.md) FUN_005ac6ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005aa354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa354.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 1件 [`005ac584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac584.md) · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa4b4) · [`005aa4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa4e8) · [`005aa514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa47c.md#insn-005aa514)
- 新版 [`005ac6e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac6ac.md#insn-005ac6e4) · [`005ac718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac6ac.md#insn-005ac718) · [`005ac744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac6ac.md#insn-005ac744)

~~~diff
- 005aa4b4 ["INT_ADD", "register:40f0:8", ["const:5aa4b4:8", "const:4:8"]]
- 005aa4b4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005ac6e4 ["INT_ADD", "register:40f0:8", ["const:5ac6e4:8", "const:4:8"]]
+ 005ac6e4 ["CALL", null, ["callee:0043e0c0:8"]]
- 005aa4b4 bytes 7746fa97
+ 005ac6e4 bytes 7746fa97
- 005aa4e8 ["INT_ADD", "register:40f0:8", ["const:5aa4e8:8", "const:4:8"]]
- 005aa4e8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005ac718 ["INT_ADD", "register:40f0:8", ["const:5ac718:8", "const:4:8"]]
+ 005ac718 ["CALL", null, ["callee:0043e0c0:8"]]
- 005aa4e8 bytes 6a46fa97
+ 005ac718 bytes 6a46fa97
- 005aa514 ["INT_ADD", "register:40f0:8", ["const:5aa514:8", "const:4:8"]]
- 005aa514 ["CALL", null, ["callee:0043e0c0:8"]]
+ 005ac744 ["INT_ADD", "register:40f0:8", ["const:5ac744:8", "const:4:8"]]
+ 005ac744 ["CALL", null, ["callee:0043e0c0:8"]]
- 005aa514 bytes 5f46fa97
+ 005ac744 bytes 5f46fa97
~~~


<a id="compare-b6af5eb5371c383afb174ab0de580ea1"></a>

### [`005aa584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md) → [`005ac7b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md) FUN_005ac7b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005a9228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9228.md) [`005a9af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005a9/005a9af4.md) [`005aa01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa01c.md) [`005aa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa264.md) [`005aa2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa2f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 9件 [`005ab458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005ab458.md) [`005abd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ab/005abd24.md) [`005ac24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac24c.md) [`005ac494`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac494.md) [`005ac528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac528.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aa5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5b8) · [`005aa5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5d4) · [`005aa5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005aa/005aa584.md#insn-005aa5e4)
- 新版 [`005ac7e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md#insn-005ac7e8) · [`005ac804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md#insn-005ac804) · [`005ac814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ac/005ac7b4.md#insn-005ac814)

~~~diff
- 005aa5b8 ["INT_ADD", "register:40f0:8", ["const:5aa5b8:8", "const:4:8"]]
- 005aa5b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ac7e8 ["INT_ADD", "register:40f0:8", ["const:5ac7e8:8", "const:4:8"]]
+ 005ac7e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005aa5b8 bytes 0abb1a94
+ 005ac7e8 bytes c6c01a94
- 005aa5d4 ["INT_ADD", "register:40f0:8", ["const:5aa5d4:8", "const:4:8"]]
- 005aa5d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ac804 ["INT_ADD", "register:40f0:8", ["const:5ac804:8", "const:4:8"]]
+ 005ac804 ["CALL", null, ["callee:00c5cb00:8"]]
- 005aa5d4 bytes 03bb1a94
+ 005ac804 bytes bfc01a94
- 005aa5e4 ["INT_ADD", "register:40f0:8", ["const:5aa5e4:8", "const:4:8"]]
- 005aa5e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005ac814 ["INT_ADD", "register:40f0:8", ["const:5ac814:8", "const:4:8"]]
+ 005ac814 ["CALL", null, ["callee:00c5cb00:8"]]
- 005aa5e4 bytes ffba1a94
+ 005ac814 bytes bbc01a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3a11e04aea4611839ad868bf72179e8"></a>

### [`005ac69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md) → [`005ae8cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae8cc.md) FUN_005ae8cc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00451b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00451/00451b0c.md) [`0059c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0059c/0059c2b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00453d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00453/00453d3c.md) [`0059e4e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059e/0059e4e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cba0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ac6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac6c8) · [`005ac6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac6f4) · [`005ac704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ac69c.md#insn-005ac704)
- 新版 [`005ae8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae8cc.md#insn-005ae8f8) · [`005ae924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae8cc.md#insn-005ae924) · [`005ae934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ae/005ae8cc.md#insn-005ae934)

~~~diff
- 005ac6c8 ["INT_ADD", "register:40f0:8", ["const:5ac6c8:8", "const:4:8"]]
- 005ac6c8 ["CALL", null, ["callee:0059e4e4:8"]]
+ 005ae8f8 ["INT_ADD", "register:40f0:8", ["const:5ae8f8:8", "const:4:8"]]
+ 005ae8f8 ["CALL", null, ["callee:0059e4e4:8"]]
- 005ac6c8 bytes fbbeff97
+ 005ae8f8 bytes fbbeff97
- 005ac6f4 ["INT_ADD", "register:40f0:8", ["const:5ac6f4:8", "const:4:8"]]
- 005ac6f4 ["CALL", null, ["callee:00c5cba0:8"]]
+ 005ae924 ["INT_ADD", "register:40f0:8", ["const:5ae924:8", "const:4:8"]]
+ 005ae924 ["CALL", null, ["callee:00c5cba0:8"]]
- 005ac6f4 bytes e3b21a94
+ 005ae924 bytes 9fb81a94
- 005ac704 ["INT_ADD", "register:40f0:8", ["const:5ac704:8", "const:4:8"]]
- 005ac704 ["CALL", null, ["callee:00453d3c:8"]]
+ 005ae934 ["INT_ADD", "register:40f0:8", ["const:5ae934:8", "const:4:8"]]
+ 005ae934 ["CALL", null, ["callee:00453d3c:8"]]
- 005ac704 bytes 0295fa97
+ 005ae934 bytes 0295fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-edee0b9096d795bf0b21c4f10551e098"></a>

### [`005ad230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md) → [`005af460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af460.md) FUN_005af460

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md#insn-005ad24c) · [`005ad26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad230.md#insn-005ad26c)
- 新版 [`005af47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af460.md#insn-005af47c) · [`005af49c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af460.md#insn-005af49c)

~~~diff
- 005ad24c ["INT_ADD", "register:40f0:8", ["const:5ad24c:8", "const:4:8"]]
- 005ad24c ["CALL", null, ["callee:00c58950:8"]]
+ 005af47c ["INT_ADD", "register:40f0:8", ["const:5af47c:8", "const:4:8"]]
+ 005af47c ["CALL", null, ["callee:00c58950:8"]]
- 005ad24c bytes 759f1a94
+ 005af47c bytes 35a51a94
- 005ad26c ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad26c ["INT_ADD", "register:40f0:8", ["const:5ad26c:8", "const:4:8"]]
- 005ad26c ["CALLIND", null, ["register:0:8"]]
+ 005af49c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005af49c ["INT_ADD", "register:40f0:8", ["const:5af49c:8", "const:4:8"]]
+ 005af49c ["CALLIND", null, ["register:0:8"]]
- 005ad26c bytes 00013fd6
+ 005af49c bytes 00013fd6
~~~


<a id="compare-05df8d5a18ee45510cf90c070f4d76f1"></a>

### [`005ad280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md) → [`005af4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4b0.md) FUN_005af4b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005af074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad280.md#insn-005ad29c)
- 新版 [`005af4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4b0.md#insn-005af4cc)

~~~diff
- 005ad29c ["INT_ADD", "register:40f0:8", ["const:5ad29c:8", "const:4:8"]]
- 005ad29c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005af4cc ["INT_ADD", "register:40f0:8", ["const:5af4cc:8", "const:4:8"]]
+ 005af4cc ["CALL", null, ["callee:00c5cb00:8"]]
- 005ad29c bytes d1af1a94
+ 005af4cc bytes 8db51a94
~~~


<a id="compare-20289c9cbd13b4d597ed5f16b0d83a07"></a>

### [`005ad688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md) → [`005af8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af8b8.md) FUN_005af8b8

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6a4) · [`005ad6b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6b8) · [`005ad6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad688.md#insn-005ad6d8)
- 新版 [`005af8d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af8b8.md#insn-005af8d4) · [`005af8e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af8b8.md#insn-005af8e8) · [`005af908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af8b8.md#insn-005af908)

~~~diff
- 005ad6a4 ["INT_ADD", "register:40f0:8", ["const:5ad6a4:8", "const:4:8"]]
- 005ad6a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005af8d4 ["INT_ADD", "register:40f0:8", ["const:5af8d4:8", "const:4:8"]]
+ 005af8d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ad6a4 bytes cfae1a94
+ 005af8d4 bytes 8bb41a94
- 005ad6b8 ["INT_ADD", "register:40f0:8", ["const:5ad6b8:8", "const:4:8"]]
- 005ad6b8 ["CALL", null, ["callee:00c58950:8"]]
+ 005af8e8 ["INT_ADD", "register:40f0:8", ["const:5af8e8:8", "const:4:8"]]
+ 005af8e8 ["CALL", null, ["callee:00c58950:8"]]
- 005ad6b8 bytes 5a9e1a94
+ 005af8e8 bytes 1aa41a94
- 005ad6d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad6d8 ["INT_ADD", "register:40f0:8", ["const:5ad6d8:8", "const:4:8"]]
- 005ad6d8 ["CALLIND", null, ["register:0:8"]]
+ 005af908 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005af908 ["INT_ADD", "register:40f0:8", ["const:5af908:8", "const:4:8"]]
+ 005af908 ["CALLIND", null, ["register:0:8"]]
- 005ad6d8 bytes 00013fd6
+ 005af908 bytes 00013fd6
~~~


<a id="compare-c0e1af743419ba4afdbe18cc12e7de43"></a>

### [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) → [`005af91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md) FUN_005af91c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 2件 [`005afb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) · 呼出先 2件 [`005b1db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1db0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad728) · [`005ad754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad754) · [`005ad764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md#insn-005ad764)
- 新版 [`005af958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md#insn-005af958) · [`005af984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md#insn-005af984) · [`005af994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md#insn-005af994)

~~~diff
- 005ad728 ["COPY", "register:0:8", ["register:4048:8"]]
- 005ad728 ["INT_ADD", "register:40f0:8", ["const:5ad728:8", "const:4:8"]]
- 005ad728 ["CALLIND", null, ["register:0:8"]]
+ 005af958 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005af958 ["INT_ADD", "register:40f0:8", ["const:5af958:8", "const:4:8"]]
+ 005af958 ["CALLIND", null, ["register:0:8"]]
- 005ad728 bytes 20013fd6
+ 005af958 bytes 20013fd6
- 005ad754 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad754 ["INT_ADD", "register:40f0:8", ["const:5ad754:8", "const:4:8"]]
- 005ad754 ["CALLIND", null, ["register:0:8"]]
+ 005af984 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005af984 ["INT_ADD", "register:40f0:8", ["const:5af984:8", "const:4:8"]]
+ 005af984 ["CALLIND", null, ["register:0:8"]]
- 005ad754 bytes 00013fd6
+ 005af984 bytes 00013fd6
- 005ad764 ["INT_ADD", "register:40f0:8", ["const:5ad764:8", "const:4:8"]]
- 005ad764 ["CALL", null, ["callee:005b1db0:8"]]
+ 005af994 ["INT_ADD", "register:40f0:8", ["const:5af994:8", "const:4:8"]]
+ 005af994 ["CALL", null, ["callee:005b1db0:8"]]
- 005ad764 bytes 07090094
+ 005af994 bytes 07090094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65a6b61173d9ff0759ea6e3e188ad092"></a>

### [`005ad7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md) → [`005af9e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md) FUN_005af9e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 2件 [`0058f7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058f7a4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) · 呼出先 2件 [`005919d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00591/005919d4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ad7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad7f4) · [`005ad820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad820) · [`005ad830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad7b8.md#insn-005ad830)
- 新版 [`005afa24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md#insn-005afa24) · [`005afa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md#insn-005afa50) · [`005afa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af9e8.md#insn-005afa60)

~~~diff
- 005ad7f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 005ad7f4 ["INT_ADD", "register:40f0:8", ["const:5ad7f4:8", "const:4:8"]]
- 005ad7f4 ["CALLIND", null, ["register:0:8"]]
+ 005afa24 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005afa24 ["INT_ADD", "register:40f0:8", ["const:5afa24:8", "const:4:8"]]
+ 005afa24 ["CALLIND", null, ["register:0:8"]]
- 005ad7f4 bytes 20013fd6
+ 005afa24 bytes 20013fd6
- 005ad820 ["COPY", "register:0:8", ["register:4040:8"]]
- 005ad820 ["INT_ADD", "register:40f0:8", ["const:5ad820:8", "const:4:8"]]
- 005ad820 ["CALLIND", null, ["register:0:8"]]
+ 005afa50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005afa50 ["INT_ADD", "register:40f0:8", ["const:5afa50:8", "const:4:8"]]
+ 005afa50 ["CALLIND", null, ["register:0:8"]]
- 005ad820 bytes 00013fd6
+ 005afa50 bytes 00013fd6
- 005ad830 ["INT_ADD", "register:40f0:8", ["const:5ad830:8", "const:4:8"]]
- 005ad830 ["CALL", null, ["callee:005919d4:8"]]
+ 005afa60 ["INT_ADD", "register:40f0:8", ["const:5afa60:8", "const:4:8"]]
+ 005afa60 ["CALL", null, ["callee:005919d4:8"]]
- 005ad830 bytes dd87ff97
+ 005afa60 bytes dd87ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dc4faa605f7831911e9a97b545e091d"></a>

### [`005adb64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adb64.md) → [`005afd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd94.md) FUN_005afd94

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005adb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adb64.md#insn-005adb80)
- 新版 [`005afdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afd94.md#insn-005afdb0)

~~~diff
- 005adb80 ["INT_ADD", "register:40f0:8", ["const:5adb80:8", "const:4:8"]]
- 005adb80 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005afdb0 ["INT_ADD", "register:40f0:8", ["const:5afdb0:8", "const:4:8"]]
+ 005afdb0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005adb80 bytes 98ad1a94
+ 005afdb0 bytes 54b31a94
~~~


<a id="compare-35b77b92e602f96e30e1ebf72e37e8e1"></a>

### [`005adba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md) → [`005afdd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afdd4.md) FUN_005afdd4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ace44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ac/005ace44.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005af074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af074.md) · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005adbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md#insn-005adbc0) · [`005adbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005adba4.md#insn-005adbcc)
- 新版 [`005afdf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afdd4.md#insn-005afdf0) · [`005afdfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005afdd4.md#insn-005afdfc)

~~~diff
- 005adbc0 ["INT_ADD", "register:40f0:8", ["const:5adbc0:8", "const:4:8"]]
- 005adbc0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005afdf0 ["INT_ADD", "register:40f0:8", ["const:5afdf0:8", "const:4:8"]]
+ 005afdf0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005adbc0 bytes 88ad1a94
+ 005afdf0 bytes 44b31a94
- 005adbcc ["INT_ADD", "register:40f0:8", ["const:5adbcc:8", "const:4:8"]]
- 005adbcc ["CALL", null, ["callee:00c5cad0:8"]]
+ 005afdfc ["INT_ADD", "register:40f0:8", ["const:5afdfc:8", "const:4:8"]]
+ 005afdfc ["CALL", null, ["callee:00c5cad0:8"]]
- 005adbcc bytes 79ad1a94
+ 005afdfc bytes 35b31a94
~~~


<a id="compare-c2c233fc2be031918b3a763cb2a019b3"></a>

### [`005aec20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md) → [`005b0e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0e50.md) FUN_005b0e50

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aec3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec3c) · [`005aec50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec50) · [`005aec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec20.md#insn-005aec70)
- 新版 [`005b0e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0e50.md#insn-005b0e6c) · [`005b0e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0e50.md#insn-005b0e80) · [`005b0ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0e50.md#insn-005b0ea0)

~~~diff
- 005aec3c ["INT_ADD", "register:40f0:8", ["const:5aec3c:8", "const:4:8"]]
- 005aec3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b0e6c ["INT_ADD", "register:40f0:8", ["const:5b0e6c:8", "const:4:8"]]
+ 005b0e6c ["CALL", null, ["callee:00c5cb00:8"]]
- 005aec3c bytes 69a91a94
+ 005b0e6c bytes 25af1a94
- 005aec50 ["INT_ADD", "register:40f0:8", ["const:5aec50:8", "const:4:8"]]
- 005aec50 ["CALL", null, ["callee:00c58950:8"]]
+ 005b0e80 ["INT_ADD", "register:40f0:8", ["const:5b0e80:8", "const:4:8"]]
+ 005b0e80 ["CALL", null, ["callee:00c58950:8"]]
- 005aec50 bytes f4981a94
+ 005b0e80 bytes b49e1a94
- 005aec70 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aec70 ["INT_ADD", "register:40f0:8", ["const:5aec70:8", "const:4:8"]]
- 005aec70 ["CALLIND", null, ["register:0:8"]]
+ 005b0ea0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b0ea0 ["INT_ADD", "register:40f0:8", ["const:5b0ea0:8", "const:4:8"]]
+ 005b0ea0 ["CALLIND", null, ["register:0:8"]]
- 005aec70 bytes 00013fd6
+ 005b0ea0 bytes 00013fd6
~~~


<a id="compare-86b082524cf6dc52e7c65cee2475bcc5"></a>

### [`005aec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md) → [`005b0eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0eb4.md) FUN_005b0eb4

採用 · 移動量 `+0x2230` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005ad2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad2c0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005af4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af4f0.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005aeca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aeca0) · [`005aecb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aecb4) · [`005aecc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ae/005aec84.md#insn-005aecc8)
- 新版 [`005b0ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0eb4.md#insn-005b0ed0) · [`005b0ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0eb4.md#insn-005b0ee4) · [`005b0ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b0/005b0eb4.md#insn-005b0ef8)

~~~diff
- 005aeca0 ["INT_ADD", "register:40f0:8", ["const:5aeca0:8", "const:4:8"]]
- 005aeca0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b0ed0 ["INT_ADD", "register:40f0:8", ["const:5b0ed0:8", "const:4:8"]]
+ 005b0ed0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005aeca0 bytes 50a91a94
+ 005b0ed0 bytes 0caf1a94
- 005aecb4 ["INT_ADD", "register:40f0:8", ["const:5aecb4:8", "const:4:8"]]
- 005aecb4 ["CALL", null, ["callee:00c58950:8"]]
+ 005b0ee4 ["INT_ADD", "register:40f0:8", ["const:5b0ee4:8", "const:4:8"]]
+ 005b0ee4 ["CALL", null, ["callee:00c58950:8"]]
- 005aecb4 bytes db981a94
+ 005b0ee4 bytes 9b9e1a94
- 005aecc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005aecc8 ["INT_ADD", "register:40f0:8", ["const:5aecc8:8", "const:4:8"]]
- 005aecc8 ["CALLIND", null, ["register:0:8"]]
+ 005b0ef8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b0ef8 ["INT_ADD", "register:40f0:8", ["const:5b0ef8:8", "const:4:8"]]
+ 005b0ef8 ["CALLIND", null, ["register:0:8"]]
- 005aecc8 bytes 00013fd6
+ 005b0ef8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0c55c192da9234e43fa3caf4199bf97"></a>

### [`005afb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md) → [`005b1db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1db0.md) FUN_005b1db0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005ad6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ad/005ad6ec.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005af91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005af/005af91c.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005afbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afbec) · [`005afbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afbfc) · [`005afc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005af/005afb80.md#insn-005afc1c)
- 新版 [`005b1e1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1db0.md#insn-005b1e1c) · [`005b1e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1db0.md#insn-005b1e2c) · [`005b1e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b1/005b1db0.md#insn-005b1e4c)

~~~diff
- 005afbec ["COPY", "register:0:8", ["register:4040:8"]]
- 005afbec ["INT_ADD", "register:40f0:8", ["const:5afbec:8", "const:4:8"]]
- 005afbec ["CALLIND", null, ["register:0:8"]]
+ 005b1e1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b1e1c ["INT_ADD", "register:40f0:8", ["const:5b1e1c:8", "const:4:8"]]
+ 005b1e1c ["CALLIND", null, ["register:0:8"]]
- 005afbec bytes 00013fd6
+ 005b1e1c bytes 00013fd6
- 005afbfc ["COPY", "register:0:8", ["register:4040:8"]]
- 005afbfc ["INT_ADD", "register:40f0:8", ["const:5afbfc:8", "const:4:8"]]
- 005afbfc ["CALLIND", null, ["register:0:8"]]
+ 005b1e2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b1e2c ["INT_ADD", "register:40f0:8", ["const:5b1e2c:8", "const:4:8"]]
+ 005b1e2c ["CALLIND", null, ["register:0:8"]]
- 005afbfc bytes 00013fd6
+ 005b1e2c bytes 00013fd6
- 005afc1c ["COPY", "register:0:8", ["register:4040:8"]]
- 005afc1c ["INT_ADD", "register:40f0:8", ["const:5afc1c:8", "const:4:8"]]
- 005afc1c ["CALLIND", null, ["register:0:8"]]
+ 005b1e4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b1e4c ["INT_ADD", "register:40f0:8", ["const:5b1e4c:8", "const:4:8"]]
+ 005b1e4c ["CALLIND", null, ["register:0:8"]]
- 005afc1c bytes 00013fd6
+ 005b1e4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30fb20e3e3ead55aba7f257d43f7a93f"></a>

### [`005b26a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md) → [`005b48cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b48cc.md) FUN_005b48cc

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b26bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md#insn-005b26bc) · [`005b26dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b2/005b26a0.md#insn-005b26dc)
- 新版 [`005b48e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b48cc.md#insn-005b48e8) · [`005b4908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b4/005b48cc.md#insn-005b4908)

~~~diff
- 005b26bc ["INT_ADD", "register:40f0:8", ["const:5b26bc:8", "const:4:8"]]
- 005b26bc ["CALL", null, ["callee:00c58950:8"]]
+ 005b48e8 ["INT_ADD", "register:40f0:8", ["const:5b48e8:8", "const:4:8"]]
+ 005b48e8 ["CALL", null, ["callee:00c58950:8"]]
- 005b26bc bytes 598a1a94
+ 005b48e8 bytes 1a901a94
- 005b26dc ["COPY", "register:0:8", ["register:4040:8"]]
- 005b26dc ["INT_ADD", "register:40f0:8", ["const:5b26dc:8", "const:4:8"]]
- 005b26dc ["CALLIND", null, ["register:0:8"]]
+ 005b4908 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b4908 ["INT_ADD", "register:40f0:8", ["const:5b4908:8", "const:4:8"]]
+ 005b4908 ["CALLIND", null, ["register:0:8"]]
- 005b26dc bytes 00013fd6
+ 005b4908 bytes 00013fd6
~~~


<a id="compare-87b356de07131fba8b31444a0b1fbc96"></a>

### [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) → [`005b784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md) FUN_005b784c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005b17a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b17a8.md) [`005b1840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1840.md) [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) · 呼出先 2件 [`005b5620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`005b39d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b39d4.md) [`005b3a6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3a6c.md) [`005b784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md) · 呼出先 2件 [`005b784c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b563c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b563c) · [`005b5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b5648) · [`005b567c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5620.md#insn-005b567c)
- 新版 [`005b7868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md#insn-005b7868) · [`005b7874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md#insn-005b7874) · [`005b78a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b784c.md#insn-005b78a8)

~~~diff
- 005b563c ["INT_ADD", "register:40f0:8", ["const:5b563c:8", "const:4:8"]]
- 005b563c ["CALL", null, ["local:b0:8"]]
+ 005b7868 ["INT_ADD", "register:40f0:8", ["const:5b7868:8", "const:4:8"]]
+ 005b7868 ["CALL", null, ["local:b0:8"]]
- 005b563c bytes f9ffff97
+ 005b7868 bytes f9ffff97
- 005b5648 ["INT_ADD", "register:40f0:8", ["const:5b5648:8", "const:4:8"]]
- 005b5648 ["CALL", null, ["local:b0:8"]]
+ 005b7874 ["INT_ADD", "register:40f0:8", ["const:5b7874:8", "const:4:8"]]
+ 005b7874 ["CALL", null, ["local:b0:8"]]
- 005b5648 bytes f6ffff97
+ 005b7874 bytes f6ffff97
- 005b567c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b567c ["INT_ADD", "register:40f0:8", ["const:5b567c:8", "const:4:8"]]
- 005b567c ["CALLIND", null, ["register:0:8"]]
+ 005b78a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b78a8 ["INT_ADD", "register:40f0:8", ["const:5b78a8:8", "const:4:8"]]
+ 005b78a8 ["CALLIND", null, ["register:0:8"]]
- 005b567c bytes 00013fd6
+ 005b78a8 bytes 00013fd6
~~~


<a id="compare-88fb223010d0b94a5fbccd4ff3870b26"></a>

### [`005b5964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md) → [`005b7b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b90.md) FUN_005b7b90

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005b1cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1cd0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b3efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b3/005b3efc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b5984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5964.md#insn-005b5984)
- 新版 [`005b7bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b7/005b7b90.md#insn-005b7bb0)

~~~diff
- 005b5984 ["INT_ADD", "register:40f0:8", ["const:5b5984:8", "const:4:8"]]
- 005b5984 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005b7bb0 ["INT_ADD", "register:40f0:8", ["const:5b7bb0:8", "const:4:8"]]
+ 005b7bb0 ["CALL", null, ["callee:00c5cb00:8"]]
- 005b5984 bytes 178e1a94
+ 005b7bb0 bytes d4931a94
~~~


<a id="compare-a2bbca836d174d624ed4547c96832b17"></a>

### [`005b5de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md) → [`005b8010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8010.md) FUN_005b8010

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b5e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md#insn-005b5e00) · [`005b5e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5de4.md#insn-005b5e20)
- 新版 [`005b802c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8010.md#insn-005b802c) · [`005b804c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8010.md#insn-005b804c)

~~~diff
- 005b5e00 ["INT_ADD", "register:40f0:8", ["const:5b5e00:8", "const:4:8"]]
- 005b5e00 ["CALL", null, ["callee:00c58950:8"]]
+ 005b802c ["INT_ADD", "register:40f0:8", ["const:5b802c:8", "const:4:8"]]
+ 005b802c ["CALL", null, ["callee:00c58950:8"]]
- 005b5e00 bytes 887c1a94
+ 005b802c bytes 49821a94
- 005b5e20 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b5e20 ["INT_ADD", "register:40f0:8", ["const:5b5e20:8", "const:4:8"]]
- 005b5e20 ["CALLIND", null, ["register:0:8"]]
+ 005b804c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b804c ["INT_ADD", "register:40f0:8", ["const:5b804c:8", "const:4:8"]]
+ 005b804c ["CALLIND", null, ["register:0:8"]]
- 005b5e20 bytes 00013fd6
+ 005b804c bytes 00013fd6
~~~


<a id="compare-c24bf69cbe0d064b89609ec6f761a08a"></a>

### [`005b60e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md) → [`005b830c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b830c.md) FUN_005b830c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6150) · [`005b6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6184) · [`005b6188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b60e0.md#insn-005b6188)
- 新版 [`005b837c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b830c.md#insn-005b837c) · [`005b83b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b830c.md#insn-005b83b0) · [`005b83b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b830c.md#insn-005b83b4)

~~~diff
- 005b6150 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6150 ["INT_ADD", "register:40f0:8", ["const:5b6150:8", "const:4:8"]]
- 005b6150 ["CALLIND", null, ["register:0:8"]]
+ 005b837c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b837c ["INT_ADD", "register:40f0:8", ["const:5b837c:8", "const:4:8"]]
+ 005b837c ["CALLIND", null, ["register:0:8"]]
- 005b6150 bytes 00013fd6
+ 005b837c bytes 00013fd6
- 005b6184 ["INT_ADD", "register:40f0:8", ["const:5b6184:8", "const:4:8"]]
- 005b6184 ["CALL", null, ["callee:0045c314:8"]]
+ 005b83b0 ["INT_ADD", "register:40f0:8", ["const:5b83b0:8", "const:4:8"]]
+ 005b83b0 ["CALL", null, ["callee:0045c314:8"]]
- 005b6184 bytes d88ffa97
+ 005b83b0 bytes d98ffa97
- 005b6188 ["INT_ADD", "register:40f0:8", ["const:5b6188:8", "const:4:8"]]
- 005b6188 ["CALL", null, ["callee:00c5cb30:8"]]
+ 005b83b4 ["INT_ADD", "register:40f0:8", ["const:5b83b4:8", "const:4:8"]]
+ 005b83b4 ["CALL", null, ["callee:00c5cb30:8"]]
- 005b6188 bytes 228c1a94
+ 005b83b4 bytes df911a94
~~~


<a id="compare-8166d496414d7d8d2693b7c851928659"></a>

### [`005b69fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md) → [`005b8c28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c28.md) FUN_005b8c28

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b6a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md#insn-005b6a18) · [`005b6a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b6/005b69fc.md#insn-005b6a38)
- 新版 [`005b8c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c28.md#insn-005b8c44) · [`005b8c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b8/005b8c28.md#insn-005b8c64)

~~~diff
- 005b6a18 ["INT_ADD", "register:40f0:8", ["const:5b6a18:8", "const:4:8"]]
- 005b6a18 ["CALL", null, ["callee:00c58950:8"]]
+ 005b8c44 ["INT_ADD", "register:40f0:8", ["const:5b8c44:8", "const:4:8"]]
+ 005b8c44 ["CALL", null, ["callee:00c58950:8"]]
- 005b6a18 bytes 82791a94
+ 005b8c44 bytes 437f1a94
- 005b6a38 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b6a38 ["INT_ADD", "register:40f0:8", ["const:5b6a38:8", "const:4:8"]]
- 005b6a38 ["CALLIND", null, ["register:0:8"]]
+ 005b8c64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b8c64 ["INT_ADD", "register:40f0:8", ["const:5b8c64:8", "const:4:8"]]
+ 005b8c64 ["CALLIND", null, ["register:0:8"]]
- 005b6a38 bytes 00013fd6
+ 005b8c64 bytes 00013fd6
~~~


<a id="compare-68ddfa309843b37b1a61c595a1662f72"></a>

### [`005b715c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md) → [`005b9388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9388.md) FUN_005b9388

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md#insn-005b7178) · [`005b7198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b715c.md#insn-005b7198)
- 新版 [`005b93a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9388.md#insn-005b93a4) · [`005b93c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9388.md#insn-005b93c4)

~~~diff
- 005b7178 ["INT_ADD", "register:40f0:8", ["const:5b7178:8", "const:4:8"]]
- 005b7178 ["CALL", null, ["callee:00c58950:8"]]
+ 005b93a4 ["INT_ADD", "register:40f0:8", ["const:5b93a4:8", "const:4:8"]]
+ 005b93a4 ["CALL", null, ["callee:00c58950:8"]]
- 005b7178 bytes aa771a94
+ 005b93a4 bytes 6b7d1a94
- 005b7198 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7198 ["INT_ADD", "register:40f0:8", ["const:5b7198:8", "const:4:8"]]
- 005b7198 ["CALLIND", null, ["register:0:8"]]
+ 005b93c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b93c4 ["INT_ADD", "register:40f0:8", ["const:5b93c4:8", "const:4:8"]]
+ 005b93c4 ["CALLIND", null, ["register:0:8"]]
- 005b7198 bytes 00013fd6
+ 005b93c4 bytes 00013fd6
~~~


<a id="compare-69b86a982717880884f36facd5dc56d9"></a>

### [`005b7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md) → [`005b9b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9b4c.md) FUN_005b9b4c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b3f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b3f74.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b61a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b61a0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b795c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7920.md#insn-005b795c)
- 新版 [`005b9b88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9b4c.md#insn-005b9b88)

~~~diff
- 005b795c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b795c ["INT_ADD", "register:40f0:8", ["const:5b795c:8", "const:4:8"]]
- 005b795c ["CALLIND", null, ["register:0:8"]]
+ 005b9b88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9b88 ["INT_ADD", "register:40f0:8", ["const:5b9b88:8", "const:4:8"]]
+ 005b9b88 ["CALLIND", null, ["register:0:8"]]
- 005b795c bytes 00013fd6
+ 005b9b88 bytes 00013fd6
~~~


<a id="compare-c449480508510e43d5a73dd55668a240"></a>

### [`005b7ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md) → [`005b9d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d10.md) FUN_005b9d10

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b7b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md#insn-005b7b00) · [`005b7b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b7/005b7ae4.md#insn-005b7b20)
- 新版 [`005b9d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d10.md#insn-005b9d2c) · [`005b9d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b9/005b9d10.md#insn-005b9d4c)

~~~diff
- 005b7b00 ["INT_ADD", "register:40f0:8", ["const:5b7b00:8", "const:4:8"]]
- 005b7b00 ["CALL", null, ["callee:00c58950:8"]]
+ 005b9d2c ["INT_ADD", "register:40f0:8", ["const:5b9d2c:8", "const:4:8"]]
+ 005b9d2c ["CALL", null, ["callee:00c58950:8"]]
- 005b7b00 bytes 48751a94
+ 005b9d2c bytes 097b1a94
- 005b7b20 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b7b20 ["INT_ADD", "register:40f0:8", ["const:5b7b20:8", "const:4:8"]]
- 005b7b20 ["CALLIND", null, ["register:0:8"]]
+ 005b9d4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b9d4c ["INT_ADD", "register:40f0:8", ["const:5b9d4c:8", "const:4:8"]]
+ 005b9d4c ["CALLIND", null, ["register:0:8"]]
- 005b7b20 bytes 00013fd6
+ 005b9d4c bytes 00013fd6
~~~


<a id="compare-a697dbb738be00310401505187e0c66f"></a>

### [`005b80a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md) → [`005ba2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba2d4.md) FUN_005ba2d4

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b80c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md#insn-005b80c4) · [`005b80e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b80a8.md#insn-005b80e4)
- 新版 [`005ba2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba2d4.md#insn-005ba2f0) · [`005ba310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba2d4.md#insn-005ba310)

~~~diff
- 005b80c4 ["INT_ADD", "register:40f0:8", ["const:5b80c4:8", "const:4:8"]]
- 005b80c4 ["CALL", null, ["callee:00c58950:8"]]
+ 005ba2f0 ["INT_ADD", "register:40f0:8", ["const:5ba2f0:8", "const:4:8"]]
+ 005ba2f0 ["CALL", null, ["callee:00c58950:8"]]
- 005b80c4 bytes d7731a94
+ 005ba2f0 bytes 98791a94
- 005b80e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b80e4 ["INT_ADD", "register:40f0:8", ["const:5b80e4:8", "const:4:8"]]
- 005b80e4 ["CALLIND", null, ["register:0:8"]]
+ 005ba310 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ba310 ["INT_ADD", "register:40f0:8", ["const:5ba310:8", "const:4:8"]]
+ 005ba310 ["CALLIND", null, ["register:0:8"]]
- 005b80e4 bytes 00013fd6
+ 005ba310 bytes 00013fd6
~~~


<a id="compare-0bba467220987a7fce81388ef2928e4e"></a>

### [`005b8444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md) → [`005ba670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba670.md) FUN_005ba670

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b39f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b39f8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b5c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b5/005b5c24.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8444.md#insn-005b8480)
- 新版 [`005ba6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005ba670.md#insn-005ba6ac)

~~~diff
- 005b8480 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8480 ["INT_ADD", "register:40f0:8", ["const:5b8480:8", "const:4:8"]]
- 005b8480 ["CALLIND", null, ["register:0:8"]]
+ 005ba6ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 005ba6ac ["INT_ADD", "register:40f0:8", ["const:5ba6ac:8", "const:4:8"]]
+ 005ba6ac ["CALLIND", null, ["register:0:8"]]
- 005b8480 bytes 00013fd6
+ 005ba6ac bytes 00013fd6
~~~


<a id="compare-c15381fecef114d340bb5743d2c3d46c"></a>

### [`005b8c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c0c.md) → [`005bae38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bae38.md) FUN_005bae38

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4420.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b664c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b664c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8c0c.md#insn-005b8c48)
- 新版 [`005bae74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ba/005bae38.md#insn-005bae74)

~~~diff
- 005b8c48 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8c48 ["INT_ADD", "register:40f0:8", ["const:5b8c48:8", "const:4:8"]]
- 005b8c48 ["CALLIND", null, ["register:0:8"]]
+ 005bae74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bae74 ["INT_ADD", "register:40f0:8", ["const:5bae74:8", "const:4:8"]]
+ 005bae74 ["CALLIND", null, ["register:0:8"]]
- 005b8c48 bytes 00013fd6
+ 005bae74 bytes 00013fd6
~~~


<a id="compare-218018d6527e25c5f0f586f84d45b9c2"></a>

### [`005b8e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md) → [`005bb040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb040.md) FUN_005bb040

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b8e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md#insn-005b8e30) · [`005b8e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b8/005b8e14.md#insn-005b8e50)
- 新版 [`005bb05c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb040.md#insn-005bb05c) · [`005bb07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb040.md#insn-005bb07c)

~~~diff
- 005b8e30 ["INT_ADD", "register:40f0:8", ["const:5b8e30:8", "const:4:8"]]
- 005b8e30 ["CALL", null, ["callee:00c58950:8"]]
+ 005bb05c ["INT_ADD", "register:40f0:8", ["const:5bb05c:8", "const:4:8"]]
+ 005bb05c ["CALL", null, ["callee:00c58950:8"]]
- 005b8e30 bytes 7c701a94
+ 005bb05c bytes 3d761a94
- 005b8e50 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b8e50 ["INT_ADD", "register:40f0:8", ["const:5b8e50:8", "const:4:8"]]
- 005b8e50 ["CALLIND", null, ["register:0:8"]]
+ 005bb07c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb07c ["INT_ADD", "register:40f0:8", ["const:5bb07c:8", "const:4:8"]]
+ 005bb07c ["CALLIND", null, ["register:0:8"]]
- 005b8e50 bytes 00013fd6
+ 005bb07c bytes 00013fd6
~~~


<a id="compare-e9eaa381bbf08fcef8829ef25076034e"></a>

### [`005b9200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9200.md) → [`005bb42c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb42c.md) FUN_005bb42c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b4990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b4/005b4990.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005b6bbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005b6/005b6bbc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b923c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9200.md#insn-005b923c)
- 新版 [`005bb468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb42c.md#insn-005bb468)

~~~diff
- 005b923c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b923c ["INT_ADD", "register:40f0:8", ["const:5b923c:8", "const:4:8"]]
- 005b923c ["CALLIND", null, ["register:0:8"]]
+ 005bb468 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb468 ["INT_ADD", "register:40f0:8", ["const:5bb468:8", "const:4:8"]]
+ 005bb468 ["CALLIND", null, ["register:0:8"]]
- 005b923c bytes 00013fd6
+ 005bb468 bytes 00013fd6
~~~


<a id="compare-f6612fdf755b9d2149d8e36cba01cf19"></a>

### [`005b9250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md) → [`005bb47c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb47c.md) FUN_005bb47c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b9288) · [`005b92ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b92ac) · [`005b92bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9250.md#insn-005b92bc)
- 新版 [`005bb4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb47c.md#insn-005bb4b4) · [`005bb4d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb47c.md#insn-005bb4d8) · [`005bb4e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb47c.md#insn-005bb4e8)

~~~diff
- 005b9288 ["INT_ADD", "register:40f0:8", ["const:5b9288:8", "const:4:8"]]
- 005b9288 ["CALL", null, ["callee:00c58920:8"]]
+ 005bb4b4 ["INT_ADD", "register:40f0:8", ["const:5bb4b4:8", "const:4:8"]]
+ 005bb4b4 ["CALL", null, ["callee:00c58920:8"]]
- 005b9288 bytes 5a6f1a94
+ 005bb4b4 bytes 1b751a94
- 005b92ac ["COPY", "register:0:8", ["register:4040:8"]]
- 005b92ac ["INT_ADD", "register:40f0:8", ["const:5b92ac:8", "const:4:8"]]
- 005b92ac ["CALLIND", null, ["register:0:8"]]
+ 005bb4d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb4d8 ["INT_ADD", "register:40f0:8", ["const:5bb4d8:8", "const:4:8"]]
+ 005bb4d8 ["CALLIND", null, ["register:0:8"]]
- 005b92ac bytes 00013fd6
+ 005bb4d8 bytes 00013fd6
- 005b92bc ["INT_ADD", "register:40f0:8", ["const:5b92bc:8", "const:4:8"]]
- 005b92bc ["CALL", null, ["callee:00c58950:8"]]
+ 005bb4e8 ["INT_ADD", "register:40f0:8", ["const:5bb4e8:8", "const:4:8"]]
+ 005bb4e8 ["CALL", null, ["callee:00c58950:8"]]
- 005b92bc bytes 596f1a94
+ 005bb4e8 bytes 1a751a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2e5c9884ac7214ec204911214eeb4ad"></a>

### [`005b9364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md) → [`005bb590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb590.md) FUN_005bb590

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md#insn-005b9380) · [`005b93a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9364.md#insn-005b93a0)
- 新版 [`005bb5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb590.md#insn-005bb5ac) · [`005bb5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb590.md#insn-005bb5cc)

~~~diff
- 005b9380 ["INT_ADD", "register:40f0:8", ["const:5b9380:8", "const:4:8"]]
- 005b9380 ["CALL", null, ["callee:00c58950:8"]]
+ 005bb5ac ["INT_ADD", "register:40f0:8", ["const:5bb5ac:8", "const:4:8"]]
+ 005bb5ac ["CALL", null, ["callee:00c58950:8"]]
- 005b9380 bytes 286f1a94
+ 005bb5ac bytes e9741a94
- 005b93a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005b93a0 ["INT_ADD", "register:40f0:8", ["const:5b93a0:8", "const:4:8"]]
- 005b93a0 ["CALLIND", null, ["register:0:8"]]
+ 005bb5cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb5cc ["INT_ADD", "register:40f0:8", ["const:5bb5cc:8", "const:4:8"]]
+ 005bb5cc ["CALLIND", null, ["register:0:8"]]
- 005b93a0 bytes 00013fd6
+ 005bb5cc bytes 00013fd6
~~~


<a id="compare-a1d7a0b950ebc821f11355cb3847fc14"></a>

### [`005b9750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9750.md) → [`005bb97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb97c.md) FUN_005bb97c

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045c314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0045c/0045c314.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b976c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9750.md#insn-005b976c)
- 新版 [`005bb998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bb/005bb97c.md#insn-005bb998)

~~~diff
- 005b976c ["INT_ADD", "register:40f0:8", ["const:5b976c:8", "const:4:8"]]
- 005b976c ["CALL", null, ["callee:0045c314:8"]]
+ 005bb998 ["INT_ADD", "register:40f0:8", ["const:5bb998:8", "const:4:8"]]
+ 005bb998 ["CALL", null, ["callee:0045c314:8"]]
- 005b976c bytes 5e82fa97
+ 005bb998 bytes 5f82fa97
~~~


<a id="compare-96bbc86af6c7c04892949daf88094608"></a>

### [`005b9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md) → [`005bc038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md) FUN_005bc038

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 3件 [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md#insn-005b9e2c) · [`005b9e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md#insn-005b9e38)
- 新版 [`005bc058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md#insn-005bc058) · [`005bc064`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc038.md#insn-005bc064)

~~~diff
- 005b9e2c ["INT_ADD", "register:40f0:8", ["const:5b9e2c:8", "const:4:8"]]
- 005b9e2c ["CALL", null, ["callee:004832e8:8"]]
+ 005bc058 ["INT_ADD", "register:40f0:8", ["const:5bc058:8", "const:4:8"]]
+ 005bc058 ["CALL", null, ["callee:004832e8:8"]]
- 005b9e2c bytes a31cfb97
+ 005bc058 bytes a41cfb97
- 005b9e38 ["INT_ADD", "register:40f0:8", ["const:5b9e38:8", "const:4:8"]]
- 005b9e38 ["CALL", null, ["callee:004833c8:8"]]
+ 005bc064 ["INT_ADD", "register:40f0:8", ["const:5bc064:8", "const:4:8"]]
+ 005bc064 ["CALL", null, ["callee:004833c8:8"]]
- 005b9e38 bytes d81cfb97
+ 005bc064 bytes d91cfb97
~~~


<a id="compare-4f2625173cd2b8fa9d43a2fac8115068"></a>

### [`005b9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md) → [`005bc07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md) FUN_005bc07c

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 3件 [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md) [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e68) · [`005b9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e78) · [`005b9e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e84)
- 新版 [`005bc094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md#insn-005bc094) · [`005bc0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md#insn-005bc0a4) · [`005bc0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md#insn-005bc0b0)

~~~diff
- 005b9e68 ["INT_ADD", "register:40f0:8", ["const:5b9e68:8", "const:4:8"]]
- 005b9e68 ["CALL", null, ["callee:00482898:8"]]
+ 005bc094 ["INT_ADD", "register:40f0:8", ["const:5bc094:8", "const:4:8"]]
+ 005bc094 ["CALL", null, ["callee:00482898:8"]]
- 005b9e68 bytes 001afb97
+ 005bc094 bytes 011afb97
- 005b9e78 ["INT_ADD", "register:40f0:8", ["const:5b9e78:8", "const:4:8"]]
- 005b9e78 ["CALL", null, ["callee:00482990:8"]]
+ 005bc0a4 ["INT_ADD", "register:40f0:8", ["const:5bc0a4:8", "const:4:8"]]
+ 005bc0a4 ["CALL", null, ["callee:00482990:8"]]
- 005b9e78 bytes 3a1afb97
+ 005bc0a4 bytes 3b1afb97
- 005b9e84 ["INT_ADD", "register:40f0:8", ["const:5b9e84:8", "const:4:8"]]
- 005b9e84 ["CALL", null, ["callee:00482ce4:8"]]
+ 005bc0b0 ["INT_ADD", "register:40f0:8", ["const:5bc0b0:8", "const:4:8"]]
+ 005bc0b0 ["CALL", null, ["callee:00482ce4:8"]]
- 005b9e84 bytes 0c1bfb97
+ 005bc0b0 bytes 0d1bfb97
~~~


<a id="compare-83b3a24075c43276781cd0fe13566631"></a>

### [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) → [`005bc510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md) FUN_005bc510

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 16件 [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) [`005c6700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6700.md) [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 16件 [`005bc180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc180.md) [`005bc510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md) [`005c892c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c892c.md) [`0081e028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0081e/0081e028.md) [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 2件 [`005bc510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ba300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba300) · [`005ba30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba30c) · [`005ba31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba31c)
- 新版 [`005bc52c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md#insn-005bc52c) · [`005bc538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md#insn-005bc538) · [`005bc548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc510.md#insn-005bc548)

~~~diff
- 005ba300 ["INT_ADD", "register:40f0:8", ["const:5ba300:8", "const:4:8"]]
- 005ba300 ["CALL", null, ["local:b0:8"]]
+ 005bc52c ["INT_ADD", "register:40f0:8", ["const:5bc52c:8", "const:4:8"]]
+ 005bc52c ["CALL", null, ["local:b0:8"]]
- 005ba300 bytes f9ffff97
+ 005bc52c bytes f9ffff97
- 005ba30c ["INT_ADD", "register:40f0:8", ["const:5ba30c:8", "const:4:8"]]
- 005ba30c ["CALL", null, ["local:b0:8"]]
+ 005bc538 ["INT_ADD", "register:40f0:8", ["const:5bc538:8", "const:4:8"]]
+ 005bc538 ["CALL", null, ["local:b0:8"]]
- 005ba30c bytes f6ffff97
+ 005bc538 bytes f6ffff97
- 005ba31c ["INT_ADD", "register:40f0:8", ["const:5ba31c:8", "const:4:8"]]
- 005ba31c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005bc548 ["INT_ADD", "register:40f0:8", ["const:5bc548:8", "const:4:8"]]
+ 005bc548 ["CALL", null, ["callee:00c5cb00:8"]]
- 005ba31c bytes b17b1a94
+ 005bc548 bytes 6e811a94
~~~


<a id="compare-e0afe959fcbe15dd99416f9eaf0d8ddf"></a>

### [`005bab08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md) → [`005bcd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcd34.md) FUN_005bcd34

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bab28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab28) · [`005bab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab40) · [`005bab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab60)
- 新版 [`005bcd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcd34.md#insn-005bcd54) · [`005bcd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcd34.md#insn-005bcd6c) · [`005bcd8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcd34.md#insn-005bcd8c)

~~~diff
- 005bab28 ["INT_ADD", "register:40f0:8", ["const:5bab28:8", "const:4:8"]]
- 005bab28 ["CALL", null, ["callee:00c58950:8"]]
+ 005bcd54 ["INT_ADD", "register:40f0:8", ["const:5bcd54:8", "const:4:8"]]
+ 005bcd54 ["CALL", null, ["callee:00c58950:8"]]
- 005bab28 bytes 3e691a94
+ 005bcd54 bytes ff6e1a94
- 005bab40 ["INT_ADD", "register:40f0:8", ["const:5bab40:8", "const:4:8"]]
- 005bab40 ["CALL", null, ["callee:00c58950:8"]]
+ 005bcd6c ["INT_ADD", "register:40f0:8", ["const:5bcd6c:8", "const:4:8"]]
+ 005bcd6c ["CALL", null, ["callee:00c58950:8"]]
- 005bab40 bytes 38691a94
+ 005bcd6c bytes f96e1a94
- 005bab60 ["COPY", "register:0:8", ["register:4040:8"]]
- 005bab60 ["INT_ADD", "register:40f0:8", ["const:5bab60:8", "const:4:8"]]
- 005bab60 ["CALLIND", null, ["register:0:8"]]
+ 005bcd8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bcd8c ["INT_ADD", "register:40f0:8", ["const:5bcd8c:8", "const:4:8"]]
+ 005bcd8c ["CALLIND", null, ["register:0:8"]]
- 005bab60 bytes 00013fd6
+ 005bcd8c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-657e2fda154e7f6a481d748071a6b047"></a>

### [`005bb1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1cc.md) → [`005bd3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd3f8.md) FUN_005bd3f8

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005bad58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bad58.md) · 呼出先 2件 [`00c59860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59860.md) [`00c59870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59870.md)
- 新版 呼出元 1件 [`005bcf84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcf84.md) · 呼出先 2件 [`00c5d180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d180.md) [`00c5d190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1cc.md#insn-005bb1dc)
- 新版 [`005bd408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd3f8.md#insn-005bd408)

~~~diff
- 005bb1dc ["INT_ADD", "register:40f0:8", ["const:5bb1dc:8", "const:4:8"]]
- 005bb1dc ["CALL", null, ["callee:00c5d180:8"]]
+ 005bd408 ["INT_ADD", "register:40f0:8", ["const:5bd408:8", "const:4:8"]]
+ 005bd408 ["CALL", null, ["callee:00c5d180:8"]]
- 005bb1dc bytes a1791a94
+ 005bd408 bytes 5e7f1a94
~~~


<a id="compare-bd93a876648e17d59d4b9bbe88a970de"></a>

### [`005bb748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md) → [`005bd974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd974.md) FUN_005bd974

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 5件 [`005bb784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb784.md) [`005bbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bbaf8.md) [`005bc314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc314.md) [`005bc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc638.md) [`005bc918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc918.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 5件 [`005bd9b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd9b0.md) [`005bdd24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bdd24.md) [`005be540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005be540.md) [`005be864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005be864.md) [`005beb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005be/005beb44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb758) · [`005bb760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb760) · [`005bb768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb768)
- 新版 [`005bd984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd974.md#insn-005bd984) · [`005bd98c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd974.md#insn-005bd98c) · [`005bd994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bd/005bd974.md#insn-005bd994)

~~~diff
- 005bb758 ["INT_ADD", "register:40f0:8", ["const:5bb758:8", "const:4:8"]]
- 005bb758 ["CALL", null, ["callee:005bd9b0:8"]]
+ 005bd984 ["INT_ADD", "register:40f0:8", ["const:5bd984:8", "const:4:8"]]
+ 005bd984 ["CALL", null, ["callee:005bd9b0:8"]]
- 005bb758 bytes 0b000094
+ 005bd984 bytes 0b000094
- 005bb760 ["INT_ADD", "register:40f0:8", ["const:5bb760:8", "const:4:8"]]
- 005bb760 ["CALL", null, ["callee:005bdd24:8"]]
+ 005bd98c ["INT_ADD", "register:40f0:8", ["const:5bd98c:8", "const:4:8"]]
+ 005bd98c ["CALL", null, ["callee:005bdd24:8"]]
- 005bb760 bytes e6000094
+ 005bd98c bytes e6000094
- 005bb768 ["INT_ADD", "register:40f0:8", ["const:5bb768:8", "const:4:8"]]
- 005bb768 ["CALL", null, ["callee:005be540:8"]]
+ 005bd994 ["INT_ADD", "register:40f0:8", ["const:5bd994:8", "const:4:8"]]
+ 005bd994 ["CALL", null, ["callee:005be540:8"]]
- 005bb768 bytes eb020094
+ 005bd994 bytes eb020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-653a450304e5bcf98c58e78edab3e254"></a>

### [`005c0f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f64.md) → [`005c3190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3190.md) FUN_005c3190

採用 · 移動量 `+0x222c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c0f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f64.md#insn-005c0f7c)
- 新版 [`005c31a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3190.md#insn-005c31a8)

~~~diff
- 005c0f7c ["INT_ADD", "register:40f0:8", ["const:5c0f7c:8", "const:4:8"]]
- 005c0f7c ["CALL", null, ["callee:005c64a8:8"]]
+ 005c31a8 ["INT_ADD", "register:40f0:8", ["const:5c31a8:8", "const:4:8"]]
+ 005c31a8 ["CALL", null, ["callee:005c64a8:8"]]
- 005c0f7c bytes c00c0094
+ 005c31a8 bytes c00c0094
~~~


<a id="compare-396ef6481a75adff1457bbdec1b56eea"></a>

### [`005c0f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md) → [`005c31c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md) FUN_005c31c4

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 9件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c0fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c0fcc) · [`005c0fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c0fe0) · [`005c1018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c1018)
- 新版 [`005c31f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md#insn-005c31f8) · [`005c320c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md#insn-005c320c) · [`005c3244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md#insn-005c3244)

~~~diff
- 005c0fcc ["INT_ADD", "register:40f0:8", ["const:5c0fcc:8", "const:4:8"]]
- 005c0fcc ["CALL", null, ["callee:005c64a8:8"]]
+ 005c31f8 ["INT_ADD", "register:40f0:8", ["const:5c31f8:8", "const:4:8"]]
+ 005c31f8 ["CALL", null, ["callee:005c64a8:8"]]
- 005c0fcc bytes ac0c0094
+ 005c31f8 bytes ac0c0094
- 005c0fe0 ["INT_ADD", "register:40f0:8", ["const:5c0fe0:8", "const:4:8"]]
- 005c0fe0 ["CALL", null, ["callee:004826b8:8"]]
+ 005c320c ["INT_ADD", "register:40f0:8", ["const:5c320c:8", "const:4:8"]]
+ 005c320c ["CALL", null, ["callee:004826b8:8"]]
- 005c0fe0 bytes 2afdfa97
+ 005c320c bytes 2bfdfa97
- 005c1018 ["INT_ADD", "register:40f0:8", ["const:5c1018:8", "const:4:8"]]
- 005c1018 ["CALL", null, ["callee:004826b8:8"]]
+ 005c3244 ["INT_ADD", "register:40f0:8", ["const:5c3244:8", "const:4:8"]]
+ 005c3244 ["CALL", null, ["callee:004826b8:8"]]
- 005c1018 bytes 1cfdfa97
+ 005c3244 bytes 1dfdfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7a84ea885a2ac300348993ebbd41c2e"></a>

### [`005c11c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md) → [`005c33f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md) FUN_005c33f0

採用 · 移動量 `+0x222c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 2件 [`004830d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004830d8.md) [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c11ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c11ec) · [`005c1224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c1224) · [`005c1238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c1238)
- 新版 [`005c3418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md#insn-005c3418) · [`005c3450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md#insn-005c3450) · [`005c3464`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c33f0.md#insn-005c3464)

~~~diff
- 005c11ec ["INT_ADD", "register:40f0:8", ["const:5c11ec:8", "const:4:8"]]
- 005c11ec ["CALL", null, ["callee:004830d8:8"]]
+ 005c3418 ["INT_ADD", "register:40f0:8", ["const:5c3418:8", "const:4:8"]]
+ 005c3418 ["CALL", null, ["callee:004830d8:8"]]
- 005c11ec bytes 2ffffa97
+ 005c3418 bytes 30fffa97
- 005c1224 ["INT_ADD", "register:40f0:8", ["const:5c1224:8", "const:4:8"]]
- 005c1224 ["CALL", null, ["callee:004830d8:8"]]
+ 005c3450 ["INT_ADD", "register:40f0:8", ["const:5c3450:8", "const:4:8"]]
+ 005c3450 ["CALL", null, ["callee:004830d8:8"]]
- 005c1224 bytes 21fffa97
+ 005c3450 bytes 22fffa97
- 005c1238 ["INT_ADD", "register:40f0:8", ["const:5c1238:8", "const:4:8"]]
- 005c1238 ["CALL", null, ["callee:004830d8:8"]]
+ 005c3464 ["INT_ADD", "register:40f0:8", ["const:5c3464:8", "const:4:8"]]
+ 005c3464 ["CALL", null, ["callee:004830d8:8"]]
- 005c1238 bytes 1cfffa97
+ 005c3464 bytes 1dfffa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

