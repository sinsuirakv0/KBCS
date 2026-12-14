# v16.0.4 → v16.1.0 · 要調査の変更候補 (3)

[一覧の目次](README.md)

<a id="compare-13336fabc1e218ec590b17ae62a6df69"></a>

### [`00470bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md) → [`00472df4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472df4.md) FUN_00472df4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0046f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f424.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470cf0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00471654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471654.md) · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f20.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c3c) · [`00470c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c60) · [`00470c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bc4.md#insn-00470c8c)
- 新版 [`00472e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472df4.md#insn-00472e6c) · [`00472e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472df4.md#insn-00472e90) · [`00472ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472df4.md#insn-00472ebc)

~~~diff
- 00470c3c ["INT_ADD", "register:40f0:8", ["const:470c3c:8", "const:4:8"]]
- 00470c3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00472e6c ["INT_ADD", "register:40f0:8", ["const:472e6c:8", "const:4:8"]]
+ 00472e6c ["CALL", null, ["callee:00c5cae0:8"]]
- 00470c3c bytes 61a11f94
+ 00472e6c bytes 1da71f94
- 00470c60 ["INT_ADD", "register:40f0:8", ["const:470c60:8", "const:4:8"]]
- 00470c60 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00472e90 ["INT_ADD", "register:40f0:8", ["const:472e90:8", "const:4:8"]]
+ 00472e90 ["CALL", null, ["callee:00c5cce0:8"]]
- 00470c60 bytes d8a11f94
+ 00472e90 bytes 94a71f94
- 00470c8c ["INT_ADD", "register:40f0:8", ["const:470c8c:8", "const:4:8"]]
- 00470c8c ["CALL", null, ["callee:00c5cce0:8"]]
+ 00472ebc ["INT_ADD", "register:40f0:8", ["const:472ebc:8", "const:4:8"]]
+ 00472ebc ["CALL", null, ["callee:00c5cce0:8"]]
- 00470c8c bytes cda11f94
+ 00472ebc bytes 89a71f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84deb02478a123ed2001b70bfd8c9362"></a>

### [`00470d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md) → [`00472f34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md) FUN_00472f34

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`0046facc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046facc.md) [`00641aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00641/00641aec.md) [`00684bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00684/00684bfc.md) [`0068b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068b/0068b248.md) [`0068ca28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0068c/0068ca28.md) · 呼出先 5件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 19件 [`00471cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471cfc.md) [`00643b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00643/00643b40.md) [`00686c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00686/00686c34.md) [`0068d280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068d/0068d280.md) [`0068ea60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0068e/0068ea60.md) · 呼出先 5件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00470d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470d48) · [`00470d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470d90) · [`00470db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470d04.md#insn-00470db8)
- 新版 [`00472f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md#insn-00472f78) · [`00472fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md#insn-00472fc0) · [`00472fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472f34.md#insn-00472fe8)

~~~diff
- 00470d48 ["INT_ADD", "register:40f0:8", ["const:470d48:8", "const:4:8"]]
- 00470d48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00472f78 ["INT_ADD", "register:40f0:8", ["const:472f78:8", "const:4:8"]]
+ 00472f78 ["CALL", null, ["callee:00c5cb00:8"]]
- 00470d48 bytes 26a11f94
+ 00472f78 bytes e2a61f94
- 00470d90 ["INT_ADD", "register:40f0:8", ["const:470d90:8", "const:4:8"]]
- 00470d90 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00472fc0 ["INT_ADD", "register:40f0:8", ["const:472fc0:8", "const:4:8"]]
+ 00472fc0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00470d90 bytes 0ca11f94
+ 00472fc0 bytes c8a61f94
- 00470db8 ["INT_ADD", "register:40f0:8", ["const:470db8:8", "const:4:8"]]
- 00470db8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00472fe8 ["INT_ADD", "register:40f0:8", ["const:472fe8:8", "const:4:8"]]
+ 00472fe8 ["CALL", null, ["callee:00c5cc50:8"]]
- 00470db8 bytes 5ea11f94
+ 00472fe8 bytes 1aa71f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db4071913bf9ec61ccc0951cbbe34281"></a>

### [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) → [`00473490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md) FUN_00473490

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004711c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004711c4.md) · 呼出先 3件 [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md)
- 新版 呼出元 1件 [`004733f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004733f4.md) · 呼出先 3件 [`004741d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md) [`0047425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-00471274) · [`00471280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-00471280) · [`0047128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md#insn-0047128c)
- 新版 [`004734a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md#insn-004734a4) · [`004734b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md#insn-004734b0) · [`004734bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md#insn-004734bc)

~~~diff
- 00471274 ["INT_ADD", "register:40f0:8", ["const:471274:8", "const:4:8"]]
- 00471274 ["CALL", null, ["callee:00c5cab0:8"]]
+ 004734a4 ["INT_ADD", "register:40f0:8", ["const:4734a4:8", "const:4:8"]]
+ 004734a4 ["CALL", null, ["callee:00c5cab0:8"]]
- 00471274 bytes c79f1f94
+ 004734a4 bytes 83a51f94
- 00471280 ["INT_ADD", "register:40f0:8", ["const:471280:8", "const:4:8"]]
- 00471280 ["CALL", null, ["callee:004741d0:8"]]
+ 004734b0 ["INT_ADD", "register:40f0:8", ["const:4734b0:8", "const:4:8"]]
+ 004734b0 ["CALL", null, ["callee:004741d0:8"]]
- 00471280 bytes 48030094
+ 004734b0 bytes 48030094
- 0047128c ["INT_ADD", "register:40f0:8", ["const:47128c:8", "const:4:8"]]
- 0047128c ["CALL", null, ["callee:004741d0:8"]]
+ 004734bc ["INT_ADD", "register:40f0:8", ["const:4734bc:8", "const:4:8"]]
+ 004734bc ["CALL", null, ["callee:004741d0:8"]]
- 0047128c bytes 45030094
+ 004734bc bytes 45030094
~~~


<a id="compare-1e2d8ce6273d180728bdc79fa8d17347"></a>

### [`00471a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md) → [`00473c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473c74.md) FUN_00473c74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md#insn-00471a60) · [`00471a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a44.md#insn-00471a80)
- 新版 [`00473c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473c74.md#insn-00473c90) · [`00473cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473c74.md#insn-00473cb0)

~~~diff
- 00471a60 ["INT_ADD", "register:40f0:8", ["const:471a60:8", "const:4:8"]]
- 00471a60 ["CALL", null, ["callee:00c58950:8"]]
+ 00473c90 ["INT_ADD", "register:40f0:8", ["const:473c90:8", "const:4:8"]]
+ 00473c90 ["CALL", null, ["callee:00c58950:8"]]
- 00471a60 bytes 708d1f94
+ 00473c90 bytes 30931f94
- 00471a80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00471a80 ["INT_ADD", "register:40f0:8", ["const:471a80:8", "const:4:8"]]
- 00471a80 ["CALLIND", null, ["register:0:8"]]
+ 00473cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00473cb0 ["INT_ADD", "register:40f0:8", ["const:473cb0:8", "const:4:8"]]
+ 00473cb0 ["CALLIND", null, ["register:0:8"]]
- 00471a80 bytes 00013fd6
+ 00473cb0 bytes 00013fd6
~~~


<a id="compare-b7709bc692265d115ed9206c55067246"></a>

### [`00471f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md) → [`004741a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741a4.md) FUN_004741a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00927918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00927/00927918.md) · 呼出先 1件 [`004728dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md)
- 新版 呼出元 1件 [`0092a090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0092a/0092a090.md) · 呼出先 1件 [`00474b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474b0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md#insn-00471f84)
- 新版 [`004741b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741a4.md#insn-004741b4)

~~~diff
- 00471f84 ["INT_ADD", "register:40f0:8", ["const:471f84:8", "const:4:8"]]
- 00471f84 ["CALL", null, ["callee:00474b0c:8"]]
+ 004741b4 ["INT_ADD", "register:40f0:8", ["const:4741b4:8", "const:4:8"]]
+ 004741b4 ["CALL", null, ["callee:00474b0c:8"]]
- 00471f84 bytes 56020094
+ 004741b4 bytes 56020094
~~~


<a id="compare-421810811efaea1770e4defa28fe4970"></a>

### [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) → [`004741d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md) FUN_004741d0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) · 呼出先 4件 [`00471fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00473490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md) [`004741d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md) · 呼出先 4件 [`004741d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00471fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fbc) · [`00471fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fc8) · [`00471fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471fa0.md#insn-00471fdc)
- 新版 [`004741ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md#insn-004741ec) · [`004741f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md#insn-004741f8) · [`0047420c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741d0.md#insn-0047420c)

~~~diff
- 00471fbc ["INT_ADD", "register:40f0:8", ["const:471fbc:8", "const:4:8"]]
- 00471fbc ["CALL", null, ["local:b0:8"]]
+ 004741ec ["INT_ADD", "register:40f0:8", ["const:4741ec:8", "const:4:8"]]
+ 004741ec ["CALL", null, ["local:b0:8"]]
- 00471fbc bytes f9ffff97
+ 004741ec bytes f9ffff97
- 00471fc8 ["INT_ADD", "register:40f0:8", ["const:471fc8:8", "const:4:8"]]
- 00471fc8 ["CALL", null, ["local:b0:8"]]
+ 004741f8 ["INT_ADD", "register:40f0:8", ["const:4741f8:8", "const:4:8"]]
+ 004741f8 ["CALL", null, ["local:b0:8"]]
- 00471fc8 bytes f6ffff97
+ 004741f8 bytes f6ffff97
- 00471fdc ["INT_ADD", "register:40f0:8", ["const:471fdc:8", "const:4:8"]]
- 00471fdc ["CALL", null, ["callee:00c58950:8"]]
+ 0047420c ["INT_ADD", "register:40f0:8", ["const:47420c:8", "const:4:8"]]
+ 0047420c ["CALL", null, ["callee:00c58950:8"]]
- 00471fdc bytes 118c1f94
+ 0047420c bytes d1911f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d29ccaf33218f090f8675d6cae443195"></a>

### [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) → [`0047425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md) FUN_0047425c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471260.md) [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) · 呼出先 2件 [`0047202c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00473490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473490.md) [`0047425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md) · 呼出先 2件 [`0047425c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472048) · [`00472054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472054) · [`00472064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047202c.md#insn-00472064)
- 新版 [`00474278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md#insn-00474278) · [`00474284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md#insn-00474284) · [`00474294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/0047425c.md#insn-00474294)

~~~diff
- 00472048 ["INT_ADD", "register:40f0:8", ["const:472048:8", "const:4:8"]]
- 00472048 ["CALL", null, ["local:b0:8"]]
+ 00474278 ["INT_ADD", "register:40f0:8", ["const:474278:8", "const:4:8"]]
+ 00474278 ["CALL", null, ["local:b0:8"]]
- 00472048 bytes f9ffff97
+ 00474278 bytes f9ffff97
- 00472054 ["INT_ADD", "register:40f0:8", ["const:472054:8", "const:4:8"]]
- 00472054 ["CALL", null, ["local:b0:8"]]
+ 00474284 ["INT_ADD", "register:40f0:8", ["const:474284:8", "const:4:8"]]
+ 00474284 ["CALL", null, ["local:b0:8"]]
- 00472054 bytes f6ffff97
+ 00474284 bytes f6ffff97
- 00472064 ["INT_ADD", "register:40f0:8", ["const:472064:8", "const:4:8"]]
- 00472064 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00474294 ["INT_ADD", "register:40f0:8", ["const:474294:8", "const:4:8"]]
+ 00474294 ["CALL", null, ["callee:00c5cb00:8"]]
- 00472064 bytes 5f9c1f94
+ 00474294 bytes 1ba21f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ecef631132c37e188e2042402686af0"></a>

### [`0047208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md) → [`004742bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004742bc.md) FUN_004742bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`004743f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004743f4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004720c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-004720c0) · [`004720e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-004720e0) · [`0047211c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md#insn-0047211c)
- 新版 [`004742f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004742bc.md#insn-004742f0) · [`00474310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004742bc.md#insn-00474310) · [`0047434c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004742bc.md#insn-0047434c)

~~~diff
- 004720c0 ["INT_ADD", "register:40f0:8", ["const:4720c0:8", "const:4:8"]]
- 004720c0 ["CALL", null, ["callee:004743f4:8"]]
+ 004742f0 ["INT_ADD", "register:40f0:8", ["const:4742f0:8", "const:4:8"]]
+ 004742f0 ["CALL", null, ["callee:004743f4:8"]]
- 004720c0 bytes 41000094
+ 004742f0 bytes 41000094
- 004720e0 ["INT_ADD", "register:40f0:8", ["const:4720e0:8", "const:4:8"]]
- 004720e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00474310 ["INT_ADD", "register:40f0:8", ["const:474310:8", "const:4:8"]]
+ 00474310 ["CALL", null, ["callee:00c5cae0:8"]]
- 004720e0 bytes 389c1f94
+ 00474310 bytes f4a11f94
- 0047211c ["INT_ADD", "register:40f0:8", ["const:47211c:8", "const:4:8"]]
- 0047211c ["CALL", null, ["callee:0043e0c0:8"]]
+ 0047434c ["INT_ADD", "register:40f0:8", ["const:47434c:8", "const:4:8"]]
+ 0047434c ["CALL", null, ["callee:0043e0c0:8"]]
- 0047211c bytes 5d27ff97
+ 0047434c bytes 5d27ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02d07b048a4134e0509fb764f90602b2"></a>

### [`004721c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md) → [`004743f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004743f4.md) FUN_004743f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0047208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/0047208c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`004742bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004742bc.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md#insn-00472248) · [`00472274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004721c4.md#insn-00472274)
- 新版 [`00474478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004743f4.md#insn-00474478) · [`004744a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004743f4.md#insn-004744a4)

~~~diff
- 00472248 ["INT_ADD", "register:40f0:8", ["const:472248:8", "const:4:8"]]
- 00472248 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474478 ["INT_ADD", "register:40f0:8", ["const:474478:8", "const:4:8"]]
+ 00474478 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472248 bytes 4e9c1f94
+ 00474478 bytes 0aa21f94
- 00472274 ["INT_ADD", "register:40f0:8", ["const:472274:8", "const:4:8"]]
- 00472274 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004744a4 ["INT_ADD", "register:40f0:8", ["const:4744a4:8", "const:4:8"]]
+ 004744a4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472274 bytes 439c1f94
+ 004744a4 bytes ffa11f94
~~~


<a id="compare-80499d5fff458b97ed15dae315faf8db"></a>

### [`004722c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md) → [`004744f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004744f8.md) FUN_004744f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004722f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md#insn-004722f4) · [`00472304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004722c8.md#insn-00472304)
- 新版 [`00474524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004744f8.md#insn-00474524) · [`00474534`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004744f8.md#insn-00474534)

~~~diff
- 004722f4 ["INT_ADD", "register:40f0:8", ["const:4722f4:8", "const:4:8"]]
- 004722f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00474524 ["INT_ADD", "register:40f0:8", ["const:474524:8", "const:4:8"]]
+ 00474524 ["CALL", null, ["callee:00c5cb00:8"]]
- 004722f4 bytes bb9b1f94
+ 00474524 bytes 77a11f94
- 00472304 ["INT_ADD", "register:40f0:8", ["const:472304:8", "const:4:8"]]
- 00472304 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00474534 ["INT_ADD", "register:40f0:8", ["const:474534:8", "const:4:8"]]
+ 00474534 ["CALL", null, ["callee:00c5cb00:8"]]
- 00472304 bytes b79b1f94
+ 00474534 bytes 73a11f94
~~~


<a id="compare-cade05cde06a8986403bbe193d43b712"></a>

### [`00472324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md) → [`00474554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474554.md) FUN_00474554

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`00473ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473ed0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md#insn-00472390) · [`004723ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472324.md#insn-004723ec)
- 新版 [`004745c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474554.md#insn-004745c0) · [`0047461c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474554.md#insn-0047461c)

~~~diff
- 00472390 ["INT_ADD", "register:40f0:8", ["const:472390:8", "const:4:8"]]
- 00472390 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004745c0 ["INT_ADD", "register:40f0:8", ["const:4745c0:8", "const:4:8"]]
+ 004745c0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472390 bytes fc9b1f94
+ 004745c0 bytes b8a11f94
- 004723ec ["INT_ADD", "register:40f0:8", ["const:4723ec:8", "const:4:8"]]
- 004723ec ["CALL", null, ["callee:00c5cca0:8"]]
+ 0047461c ["INT_ADD", "register:40f0:8", ["const:47461c:8", "const:4:8"]]
+ 0047461c ["CALL", null, ["callee:00c5cca0:8"]]
- 004723ec bytes e59b1f94
+ 0047461c bytes a1a11f94
~~~


<a id="compare-25604fc6815c156fc825ec0ca1984236"></a>

### [`00472428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md) → [`00474658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474658.md) FUN_00474658

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00472554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`004734d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/004734d4.md) [`00473ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473ed0.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00474784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474784.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047245c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-0047245c) · [`0047247c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-0047247c) · [`004724b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md#insn-004724b8)
- 新版 [`0047468c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474658.md#insn-0047468c) · [`004746ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474658.md#insn-004746ac) · [`004746e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474658.md#insn-004746e8)

~~~diff
- 0047245c ["INT_ADD", "register:40f0:8", ["const:47245c:8", "const:4:8"]]
- 0047245c ["CALL", null, ["callee:00474784:8"]]
+ 0047468c ["INT_ADD", "register:40f0:8", ["const:47468c:8", "const:4:8"]]
+ 0047468c ["CALL", null, ["callee:00474784:8"]]
- 0047245c bytes 3e000094
+ 0047468c bytes 3e000094
- 0047247c ["INT_ADD", "register:40f0:8", ["const:47247c:8", "const:4:8"]]
- 0047247c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004746ac ["INT_ADD", "register:40f0:8", ["const:4746ac:8", "const:4:8"]]
+ 004746ac ["CALL", null, ["callee:00c5cae0:8"]]
- 0047247c bytes 519b1f94
+ 004746ac bytes 0da11f94
- 004724b8 ["INT_ADD", "register:40f0:8", ["const:4724b8:8", "const:4:8"]]
- 004724b8 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004746e8 ["INT_ADD", "register:40f0:8", ["const:4746e8:8", "const:4:8"]]
+ 004746e8 ["CALL", null, ["callee:0043e0c0:8"]]
- 004724b8 bytes 7626ff97
+ 004746e8 bytes 7626ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b2db3c3233da4e6f4a476ca133fc3bce"></a>

### [`00472554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md) → [`00474784`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474784.md) FUN_00474784

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00472428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472428.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00474658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474658.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004725d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md#insn-004725d8) · [`00472604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472554.md#insn-00472604)
- 新版 [`00474808`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474784.md#insn-00474808) · [`00474834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474784.md#insn-00474834)

~~~diff
- 004725d8 ["INT_ADD", "register:40f0:8", ["const:4725d8:8", "const:4:8"]]
- 004725d8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474808 ["INT_ADD", "register:40f0:8", ["const:474808:8", "const:4:8"]]
+ 00474808 ["CALL", null, ["callee:00c5cca0:8"]]
- 004725d8 bytes 6a9b1f94
+ 00474808 bytes 26a11f94
- 00472604 ["INT_ADD", "register:40f0:8", ["const:472604:8", "const:4:8"]]
- 00472604 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474834 ["INT_ADD", "register:40f0:8", ["const:474834:8", "const:4:8"]]
+ 00474834 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472604 bytes 5f9b1f94
+ 00474834 bytes 1ba11f94
~~~


<a id="compare-3568f137378396cb69a85e4288767dc8"></a>

### [`00472658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md) → [`00474888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474888.md) FUN_00474888

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-00472688) · [`0047269c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-0047269c) · [`004726a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472658.md#insn-004726a4)
- 新版 [`004748b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474888.md#insn-004748b8) · [`004748cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474888.md#insn-004748cc) · [`004748d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474888.md#insn-004748d4)

~~~diff
- 00472688 ["INT_ADD", "register:40f0:8", ["const:472688:8", "const:4:8"]]
- 00472688 ["CALL", null, ["callee:00c58950:8"]]
+ 004748b8 ["INT_ADD", "register:40f0:8", ["const:4748b8:8", "const:4:8"]]
+ 004748b8 ["CALL", null, ["callee:00c58950:8"]]
- 00472688 bytes 668a1f94
+ 004748b8 bytes 26901f94
- 0047269c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047269c ["INT_ADD", "register:40f0:8", ["const:47269c:8", "const:4:8"]]
- 0047269c ["CALLIND", null, ["register:0:8"]]
+ 004748cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004748cc ["INT_ADD", "register:40f0:8", ["const:4748cc:8", "const:4:8"]]
+ 004748cc ["CALLIND", null, ["register:0:8"]]
- 0047269c bytes 00013fd6
+ 004748cc bytes 00013fd6
- 004726a4 ["INT_ADD", "register:40f0:8", ["const:4726a4:8", "const:4:8"]]
- 004726a4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 004748d4 ["INT_ADD", "register:40f0:8", ["const:4748d4:8", "const:4:8"]]
+ 004748d4 ["CALL", null, ["callee:00c5cad0:8"]]
- 004726a4 bytes c39a1f94
+ 004748d4 bytes 7fa01f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86fd27a7f341335c775c19208007c0fd"></a>

### [`004726d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md) → [`00474904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474904.md) FUN_00474904

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00471a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a94.md) [`00471ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471ca0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00473cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473cc4.md) [`00473ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473ed0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md#insn-00472740) · [`0047279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004726d4.md#insn-0047279c)
- 新版 [`00474970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474904.md#insn-00474970) · [`004749cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474904.md#insn-004749cc)

~~~diff
- 00472740 ["INT_ADD", "register:40f0:8", ["const:472740:8", "const:4:8"]]
- 00472740 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474970 ["INT_ADD", "register:40f0:8", ["const:474970:8", "const:4:8"]]
+ 00474970 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472740 bytes 109b1f94
+ 00474970 bytes cca01f94
- 0047279c ["INT_ADD", "register:40f0:8", ["const:47279c:8", "const:4:8"]]
- 0047279c ["CALL", null, ["callee:00c5cca0:8"]]
+ 004749cc ["INT_ADD", "register:40f0:8", ["const:4749cc:8", "const:4:8"]]
+ 004749cc ["CALL", null, ["callee:00c5cca0:8"]]
- 0047279c bytes f99a1f94
+ 004749cc bytes b5a01f94
~~~


<a id="compare-c18bb1dc4d3811bd44ed2bfb963af3e8"></a>

### [`004727d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md) → [`00474a08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474a08.md) FUN_00474a08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00471a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471a94.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00473cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00473/00473cc4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md#insn-00472844) · [`004728a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004727d8.md#insn-004728a0)
- 新版 [`00474a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474a08.md#insn-00474a74) · [`00474ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474a08.md#insn-00474ad0)

~~~diff
- 00472844 ["INT_ADD", "register:40f0:8", ["const:472844:8", "const:4:8"]]
- 00472844 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474a74 ["INT_ADD", "register:40f0:8", ["const:474a74:8", "const:4:8"]]
+ 00474a74 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472844 bytes cf9a1f94
+ 00474a74 bytes 8ba01f94
- 004728a0 ["INT_ADD", "register:40f0:8", ["const:4728a0:8", "const:4:8"]]
- 004728a0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474ad0 ["INT_ADD", "register:40f0:8", ["const:474ad0:8", "const:4:8"]]
+ 00474ad0 ["CALL", null, ["callee:00c5cca0:8"]]
- 004728a0 bytes b89a1f94
+ 00474ad0 bytes 74a01f94
~~~


<a id="compare-1baf40d31e43e9316c141bd966b1ee32"></a>

### [`004728dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md) → [`00474b0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474b0c.md) FUN_00474b0c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00471f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/00471f74.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`004741a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/004741a4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md#insn-00472948) · [`004729a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/004728dc.md#insn-004729a4)
- 新版 [`00474b78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474b0c.md#insn-00474b78) · [`00474bd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474b0c.md#insn-00474bd4)

~~~diff
- 00472948 ["INT_ADD", "register:40f0:8", ["const:472948:8", "const:4:8"]]
- 00472948 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474b78 ["INT_ADD", "register:40f0:8", ["const:474b78:8", "const:4:8"]]
+ 00474b78 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472948 bytes 8e9a1f94
+ 00474b78 bytes 4aa01f94
- 004729a4 ["INT_ADD", "register:40f0:8", ["const:4729a4:8", "const:4:8"]]
- 004729a4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00474bd4 ["INT_ADD", "register:40f0:8", ["const:474bd4:8", "const:4:8"]]
+ 00474bd4 ["CALL", null, ["callee:00c5cca0:8"]]
- 004729a4 bytes 779a1f94
+ 00474bd4 bytes 33a01f94
~~~


<a id="compare-af21cb0628596553b47ee83c69e60c38"></a>

### [`00472d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md) → [`00474fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474fac.md) FUN_00474fac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472dcc) · [`00472de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472de0) · [`00472de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472d7c.md#insn-00472de8)
- 新版 [`00474ffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474fac.md#insn-00474ffc) · [`00475010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474fac.md#insn-00475010) · [`00475018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00474/00474fac.md#insn-00475018)

~~~diff
- 00472dcc ["INT_ADD", "register:40f0:8", ["const:472dcc:8", "const:4:8"]]
- 00472dcc ["CALL", null, ["callee:00c58950:8"]]
+ 00474ffc ["INT_ADD", "register:40f0:8", ["const:474ffc:8", "const:4:8"]]
+ 00474ffc ["CALL", null, ["callee:00c58950:8"]]
- 00472dcc bytes 95881f94
+ 00474ffc bytes 558e1f94
- 00472de0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00472de0 ["INT_ADD", "register:40f0:8", ["const:472de0:8", "const:4:8"]]
- 00472de0 ["CALLIND", null, ["register:0:8"]]
+ 00475010 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475010 ["INT_ADD", "register:40f0:8", ["const:475010:8", "const:4:8"]]
+ 00475010 ["CALLIND", null, ["register:0:8"]]
- 00472de0 bytes 00013fd6
+ 00475010 bytes 00013fd6
- 00472de8 ["INT_ADD", "register:40f0:8", ["const:472de8:8", "const:4:8"]]
- 00472de8 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00475018 ["INT_ADD", "register:40f0:8", ["const:475018:8", "const:4:8"]]
+ 00475018 ["CALL", null, ["callee:00c5cad0:8"]]
- 00472de8 bytes f2981f94
+ 00475018 bytes ae9e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7b6777a90adba4e906343f9fd3270d3e"></a>

### [`00472e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md) → [`00475098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475098.md) FUN_00475098

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0088fc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088fc74.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472eb0) · [`00472ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472ec4) · [`00472ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472e68.md#insn-00472ecc)
- 新版 [`004750e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475098.md#insn-004750e0) · [`004750f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475098.md#insn-004750f4) · [`004750fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475098.md#insn-004750fc)

~~~diff
- 00472eb0 ["INT_ADD", "register:40f0:8", ["const:472eb0:8", "const:4:8"]]
- 00472eb0 ["CALL", null, ["callee:00c58950:8"]]
+ 004750e0 ["INT_ADD", "register:40f0:8", ["const:4750e0:8", "const:4:8"]]
+ 004750e0 ["CALL", null, ["callee:00c58950:8"]]
- 00472eb0 bytes 5c881f94
+ 004750e0 bytes 1c8e1f94
- 00472ec4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00472ec4 ["INT_ADD", "register:40f0:8", ["const:472ec4:8", "const:4:8"]]
- 00472ec4 ["CALLIND", null, ["register:0:8"]]
+ 004750f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004750f4 ["INT_ADD", "register:40f0:8", ["const:4750f4:8", "const:4:8"]]
+ 004750f4 ["CALLIND", null, ["register:0:8"]]
- 00472ec4 bytes 00013fd6
+ 004750f4 bytes 00013fd6
- 00472ecc ["INT_ADD", "register:40f0:8", ["const:472ecc:8", "const:4:8"]]
- 00472ecc ["CALL", null, ["callee:00c5cad0:8"]]
+ 004750fc ["INT_ADD", "register:40f0:8", ["const:4750fc:8", "const:4:8"]]
+ 004750fc ["CALL", null, ["callee:00c5cad0:8"]]
- 00472ecc bytes b9981f94
+ 004750fc bytes 759e1f94
~~~


<a id="compare-0225dde87151bb20d263aae420201255"></a>

### [`00472f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f2c.md) → [`0047515c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047515c.md) FUN_0047515c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0088d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088d48c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)
- 新版 呼出元 3件 [`0088fc74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0088f/0088fc74.md) [`00897904`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00897/00897904.md) [`008a1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a1/008a1010.md) · 呼出先 1件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f2c.md#insn-00472f50)
- 新版 [`00475180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047515c.md#insn-00475180)

~~~diff
- 00472f50 ["INT_ADD", "register:40f0:8", ["const:472f50:8", "const:4:8"]]
- 00472f50 ["CALL", null, ["callee:00c58920:8"]]
+ 00475180 ["INT_ADD", "register:40f0:8", ["const:475180:8", "const:4:8"]]
+ 00475180 ["CALL", null, ["callee:00c58920:8"]]
- 00472f50 bytes 28881f94
+ 00475180 bytes e88d1f94
~~~


<a id="compare-31ccfab29e81857e0d573a7b7ef923df"></a>

### [`00472f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md) → [`0047518c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047518c.md) FUN_0047518c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 4件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 4件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00472fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fb0) · [`00472fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fbc) · [`00472fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00472/00472f5c.md#insn-00472fe0)
- 新版 [`004751e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047518c.md#insn-004751e0) · [`004751ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047518c.md#insn-004751ec) · [`00475210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/0047518c.md#insn-00475210)

~~~diff
- 00472fb0 ["INT_ADD", "register:40f0:8", ["const:472fb0:8", "const:4:8"]]
- 00472fb0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004751e0 ["INT_ADD", "register:40f0:8", ["const:4751e0:8", "const:4:8"]]
+ 004751e0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00472fb0 bytes f4981f94
+ 004751e0 bytes b09e1f94
- 00472fbc ["INT_ADD", "register:40f0:8", ["const:472fbc:8", "const:4:8"]]
- 00472fbc ["CALL", null, ["callee:00c5cb00:8"]]
+ 004751ec ["INT_ADD", "register:40f0:8", ["const:4751ec:8", "const:4:8"]]
+ 004751ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00472fbc bytes 89981f94
+ 004751ec bytes 459e1f94
- 00472fe0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00472fe0 ["INT_ADD", "register:40f0:8", ["const:472fe0:8", "const:4:8"]]
- 00472fe0 ["CALLIND", null, ["register:0:8"]]
+ 00475210 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00475210 ["INT_ADD", "register:40f0:8", ["const:475210:8", "const:4:8"]]
+ 00475210 ["CALLIND", null, ["register:0:8"]]
- 00472fe0 bytes 20013fd6
+ 00475210 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-304bba2c7bbce58a9616374f4e76ba4d"></a>

### [`004732a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md) → [`004754d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/004754d8.md) FUN_004754d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004732c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md#insn-004732c4) · [`004732e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732a8.md#insn-004732e4)
- 新版 [`004754f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/004754d8.md#insn-004754f4) · [`00475514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/004754d8.md#insn-00475514)

~~~diff
- 004732c4 ["INT_ADD", "register:40f0:8", ["const:4732c4:8", "const:4:8"]]
- 004732c4 ["CALL", null, ["callee:00c58950:8"]]
+ 004754f4 ["INT_ADD", "register:40f0:8", ["const:4754f4:8", "const:4:8"]]
+ 004754f4 ["CALL", null, ["callee:00c58950:8"]]
- 004732c4 bytes 57871f94
+ 004754f4 bytes 178d1f94
- 004732e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004732e4 ["INT_ADD", "register:40f0:8", ["const:4732e4:8", "const:4:8"]]
- 004732e4 ["CALLIND", null, ["register:0:8"]]
+ 00475514 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475514 ["INT_ADD", "register:40f0:8", ["const:475514:8", "const:4:8"]]
+ 00475514 ["CALLIND", null, ["register:0:8"]]
- 004732e4 bytes 00013fd6
+ 00475514 bytes 00013fd6
~~~


<a id="compare-0410eaf78c102f963e6e31d60bf7559b"></a>

### [`004732f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md) → [`00475528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475528.md) FUN_00475528

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md#insn-00473314) · [`00473334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004732f8.md#insn-00473334)
- 新版 [`00475544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475528.md#insn-00475544) · [`00475564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475528.md#insn-00475564)

~~~diff
- 00473314 ["INT_ADD", "register:40f0:8", ["const:473314:8", "const:4:8"]]
- 00473314 ["CALL", null, ["callee:00c58950:8"]]
+ 00475544 ["INT_ADD", "register:40f0:8", ["const:475544:8", "const:4:8"]]
+ 00475544 ["CALL", null, ["callee:00c58950:8"]]
- 00473314 bytes 43871f94
+ 00475544 bytes 038d1f94
- 00473334 ["COPY", "register:0:8", ["register:4040:8"]]
- 00473334 ["INT_ADD", "register:40f0:8", ["const:473334:8", "const:4:8"]]
- 00473334 ["CALLIND", null, ["register:0:8"]]
+ 00475564 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00475564 ["INT_ADD", "register:40f0:8", ["const:475564:8", "const:4:8"]]
+ 00475564 ["CALLIND", null, ["register:0:8"]]
- 00473334 bytes 00013fd6
+ 00475564 bytes 00013fd6
~~~


<a id="compare-8a8589c7c0b54cc09400943573184e0f"></a>

### [`00473348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md) → [`00475578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475578.md) FUN_00475578

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md#insn-00473364) · [`00473384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473348.md#insn-00473384)
- 新版 [`00475594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475578.md#insn-00475594) · [`004755b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475578.md#insn-004755b4)

~~~diff
- 00473364 ["INT_ADD", "register:40f0:8", ["const:473364:8", "const:4:8"]]
- 00473364 ["CALL", null, ["callee:00c58950:8"]]
+ 00475594 ["INT_ADD", "register:40f0:8", ["const:475594:8", "const:4:8"]]
+ 00475594 ["CALL", null, ["callee:00c58950:8"]]
- 00473364 bytes 2f871f94
+ 00475594 bytes ef8c1f94
- 00473384 ["COPY", "register:0:8", ["register:4040:8"]]
- 00473384 ["INT_ADD", "register:40f0:8", ["const:473384:8", "const:4:8"]]
- 00473384 ["CALLIND", null, ["register:0:8"]]
+ 004755b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004755b4 ["INT_ADD", "register:40f0:8", ["const:4755b4:8", "const:4:8"]]
+ 004755b4 ["CALLIND", null, ["register:0:8"]]
- 00473384 bytes 00013fd6
+ 004755b4 bytes 00013fd6
~~~


<a id="compare-1badd9344ba4b006c7c4730489135108"></a>

### [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) → [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) FUN_00475ae0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 33件 [`00473704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473704.md) [`004817d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004817d0.md) [`00484580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484580.md) [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00479994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 33件 [`00475934`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475934.md) [`00483a00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483a00.md) [`004867b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00486/004867b0.md) [`004be6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md) [`004c60dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md) · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`0047bbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bbc4.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00473914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-00473914) · [`00473974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-00473974) · [`004739c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md#insn-004739c0)
- 新版 [`00475b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md#insn-00475b44) · [`00475ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md#insn-00475ba4) · [`00475bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md#insn-00475bf0)

~~~diff
- 00473914 ["INT_ADD", "register:40f0:8", ["const:473914:8", "const:4:8"]]
- 00473914 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00475b44 ["INT_ADD", "register:40f0:8", ["const:475b44:8", "const:4:8"]]
+ 00475b44 ["CALL", null, ["callee:00c5cae0:8"]]
- 00473914 bytes 2b961f94
+ 00475b44 bytes e79b1f94
- 00473974 ["INT_ADD", "register:40f0:8", ["const:473974:8", "const:4:8"]]
- 00473974 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00475ba4 ["INT_ADD", "register:40f0:8", ["const:475ba4:8", "const:4:8"]]
+ 00475ba4 ["CALL", null, ["callee:0043e0c0:8"]]
- 00473974 bytes 4721ff97
+ 00475ba4 bytes 4721ff97
- 004739c0 ["INT_ADD", "register:40f0:8", ["const:4739c0:8", "const:4:8"]]
- 004739c0 ["CALL", null, ["callee:004434fc:8"]]
+ 00475bf0 ["INT_ADD", "register:40f0:8", ["const:475bf0:8", "const:4:8"]]
+ 00475bf0 ["CALL", null, ["callee:004434fc:8"]]
- 004739c0 bytes 4336ff97
+ 00475bf0 bytes 4336ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8741901ec4cf47b86d2e71c509d6c52d"></a>

### [`004741dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md) → [`0047640c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047640c.md) FUN_0047640c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004741f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md#insn-004741f8) · [`00474218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004741dc.md#insn-00474218)
- 新版 [`00476428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047640c.md#insn-00476428) · [`00476448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047640c.md#insn-00476448)

~~~diff
- 004741f8 ["INT_ADD", "register:40f0:8", ["const:4741f8:8", "const:4:8"]]
- 004741f8 ["CALL", null, ["callee:00c58950:8"]]
+ 00476428 ["INT_ADD", "register:40f0:8", ["const:476428:8", "const:4:8"]]
+ 00476428 ["CALL", null, ["callee:00c58950:8"]]
- 004741f8 bytes 8a831f94
+ 00476428 bytes 4a891f94
- 00474218 ["COPY", "register:0:8", ["register:4040:8"]]
- 00474218 ["INT_ADD", "register:40f0:8", ["const:474218:8", "const:4:8"]]
- 00474218 ["CALLIND", null, ["register:0:8"]]
+ 00476448 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00476448 ["INT_ADD", "register:40f0:8", ["const:476448:8", "const:4:8"]]
+ 00476448 ["CALLIND", null, ["register:0:8"]]
- 00474218 bytes 00013fd6
+ 00476448 bytes 00013fd6
~~~


<a id="compare-284ef881de7af5baa091a5c7f4faf2eb"></a>

### [`0047422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md) → [`0047645c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047645c.md) FUN_0047645c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-00474248) · [`0047425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-0047425c) · [`0047427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/0047422c.md#insn-0047427c)
- 新版 [`00476478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047645c.md#insn-00476478) · [`0047648c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047645c.md#insn-0047648c) · [`004764ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/0047645c.md#insn-004764ac)

~~~diff
- 00474248 ["INT_ADD", "register:40f0:8", ["const:474248:8", "const:4:8"]]
- 00474248 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00476478 ["INT_ADD", "register:40f0:8", ["const:476478:8", "const:4:8"]]
+ 00476478 ["CALL", null, ["callee:00c5cb00:8"]]
- 00474248 bytes e6931f94
+ 00476478 bytes a2991f94
- 0047425c ["INT_ADD", "register:40f0:8", ["const:47425c:8", "const:4:8"]]
- 0047425c ["CALL", null, ["callee:00c58950:8"]]
+ 0047648c ["INT_ADD", "register:40f0:8", ["const:47648c:8", "const:4:8"]]
+ 0047648c ["CALL", null, ["callee:00c58950:8"]]
- 0047425c bytes 71831f94
+ 0047648c bytes 31891f94
- 0047427c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047427c ["INT_ADD", "register:40f0:8", ["const:47427c:8", "const:4:8"]]
- 0047427c ["CALLIND", null, ["register:0:8"]]
+ 004764ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004764ac ["INT_ADD", "register:40f0:8", ["const:4764ac:8", "const:4:8"]]
+ 004764ac ["CALLIND", null, ["register:0:8"]]
- 0047427c bytes 00013fd6
+ 004764ac bytes 00013fd6
~~~


<a id="compare-a8be1705c0561d8c01533df12df8fbd1"></a>

### [`00474290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md) → [`004764c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004764c0.md) FUN_004764c0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004742ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md#insn-004742ac) · [`004742cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474290.md#insn-004742cc)
- 新版 [`004764dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004764c0.md#insn-004764dc) · [`004764fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004764c0.md#insn-004764fc)

~~~diff
- 004742ac ["INT_ADD", "register:40f0:8", ["const:4742ac:8", "const:4:8"]]
- 004742ac ["CALL", null, ["callee:00c58950:8"]]
+ 004764dc ["INT_ADD", "register:40f0:8", ["const:4764dc:8", "const:4:8"]]
+ 004764dc ["CALL", null, ["callee:00c58950:8"]]
- 004742ac bytes 5d831f94
+ 004764dc bytes 1d891f94
- 004742cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004742cc ["INT_ADD", "register:40f0:8", ["const:4742cc:8", "const:4:8"]]
- 004742cc ["CALLIND", null, ["register:0:8"]]
+ 004764fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004764fc ["INT_ADD", "register:40f0:8", ["const:4764fc:8", "const:4:8"]]
+ 004764fc ["CALLIND", null, ["register:0:8"]]
- 004742cc bytes 00013fd6
+ 004764fc bytes 00013fd6
~~~


<a id="compare-4bb522590818547db56833ea02a64ffc"></a>

### [`004742e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md) → [`00476510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476510.md) FUN_00476510

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00a92c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92c14.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004742fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md#insn-004742fc) · [`0047431c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004742e0.md#insn-0047431c)
- 新版 [`0047652c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476510.md#insn-0047652c) · [`0047654c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476510.md#insn-0047654c)

~~~diff
- 004742fc ["INT_ADD", "register:40f0:8", ["const:4742fc:8", "const:4:8"]]
- 004742fc ["CALL", null, ["callee:00c58950:8"]]
+ 0047652c ["INT_ADD", "register:40f0:8", ["const:47652c:8", "const:4:8"]]
+ 0047652c ["CALL", null, ["callee:00c58950:8"]]
- 004742fc bytes 49831f94
+ 0047652c bytes 09891f94
- 0047431c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047431c ["INT_ADD", "register:40f0:8", ["const:47431c:8", "const:4:8"]]
- 0047431c ["CALLIND", null, ["register:0:8"]]
+ 0047654c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047654c ["INT_ADD", "register:40f0:8", ["const:47654c:8", "const:4:8"]]
+ 0047654c ["CALLIND", null, ["register:0:8"]]
- 0047431c bytes 00013fd6
+ 0047654c bytes 00013fd6
~~~


<a id="compare-4e12e783587d6f739205479503fa18fc"></a>

### [`00474330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md) → [`00476560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476560.md) FUN_00476560

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00a8f89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f89c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00a92c14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92c14.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md#insn-0047434c) · [`0047436c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474330.md#insn-0047436c)
- 新版 [`0047657c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476560.md#insn-0047657c) · [`0047659c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/00476560.md#insn-0047659c)

~~~diff
- 0047434c ["INT_ADD", "register:40f0:8", ["const:47434c:8", "const:4:8"]]
- 0047434c ["CALL", null, ["callee:00c58950:8"]]
+ 0047657c ["INT_ADD", "register:40f0:8", ["const:47657c:8", "const:4:8"]]
+ 0047657c ["CALL", null, ["callee:00c58950:8"]]
- 0047434c bytes 35831f94
+ 0047657c bytes f5881f94
- 0047436c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047436c ["INT_ADD", "register:40f0:8", ["const:47436c:8", "const:4:8"]]
- 0047436c ["CALLIND", null, ["register:0:8"]]
+ 0047659c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047659c ["INT_ADD", "register:40f0:8", ["const:47659c:8", "const:4:8"]]
+ 0047659c ["CALLIND", null, ["register:0:8"]]
- 0047436c bytes 00013fd6
+ 0047659c bytes 00013fd6
~~~


<a id="compare-a543b07a4b8f524d811628626520087e"></a>

### [`00474380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md) → [`004765b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004765b0.md) FUN_004765b0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 6件 [`0047ab80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab80.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md)
- 新版 呼出元 1件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) · 呼出先 6件 [`0047cdb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cdb0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004743b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743b8) · [`004743c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743c4) · [`004743d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474380.md#insn-004743d0)
- 新版 [`004765e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004765b0.md#insn-004765e8) · [`004765f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004765b0.md#insn-004765f4) · [`00476600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004765b0.md#insn-00476600)

~~~diff
- 004743b8 ["INT_ADD", "register:40f0:8", ["const:4743b8:8", "const:4:8"]]
- 004743b8 ["CALL", null, ["callee:00c5cd30:8"]]
+ 004765e8 ["INT_ADD", "register:40f0:8", ["const:4765e8:8", "const:4:8"]]
+ 004765e8 ["CALL", null, ["callee:00c5cd30:8"]]
- 004743b8 bytes 16941f94
+ 004765e8 bytes d2991f94
- 004743c4 ["INT_ADD", "register:40f0:8", ["const:4743c4:8", "const:4:8"]]
- 004743c4 ["CALL", null, ["callee:0047cdb0:8"]]
+ 004765f4 ["INT_ADD", "register:40f0:8", ["const:4765f4:8", "const:4:8"]]
+ 004765f4 ["CALL", null, ["callee:0047cdb0:8"]]
- 004743c4 bytes ef190094
+ 004765f4 bytes ef190094
- 004743d0 ["INT_ADD", "register:40f0:8", ["const:4743d0:8", "const:4:8"]]
- 004743d0 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00476600 ["INT_ADD", "register:40f0:8", ["const:476600:8", "const:4:8"]]
+ 00476600 ["CALL", null, ["callee:00c5cd40:8"]]
- 004743d0 bytes 14941f94
+ 00476600 bytes d0991f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ef49f2be60ff87a2f9568400352aa05"></a>

### [`004744b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md) → [`004766e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004766e8.md) FUN_004766e8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004744d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md#insn-004744d4) · [`004744f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/004744b8.md#insn-004744f4)
- 新版 [`00476704`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004766e8.md#insn-00476704) · [`00476724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00476/004766e8.md#insn-00476724)

~~~diff
- 004744d4 ["INT_ADD", "register:40f0:8", ["const:4744d4:8", "const:4:8"]]
- 004744d4 ["CALL", null, ["callee:00c58950:8"]]
+ 00476704 ["INT_ADD", "register:40f0:8", ["const:476704:8", "const:4:8"]]
+ 00476704 ["CALL", null, ["callee:00c58950:8"]]
- 004744d4 bytes d3821f94
+ 00476704 bytes 93881f94
- 004744f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004744f4 ["INT_ADD", "register:40f0:8", ["const:4744f4:8", "const:4:8"]]
- 004744f4 ["CALLIND", null, ["register:0:8"]]
+ 00476724 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00476724 ["INT_ADD", "register:40f0:8", ["const:476724:8", "const:4:8"]]
+ 00476724 ["CALLIND", null, ["register:0:8"]]
- 004744f4 bytes 00013fd6
+ 00476724 bytes 00013fd6
~~~


<a id="compare-7cafceb736c922a783c73a6584cea529"></a>

### [`00474e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md) → [`00477098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477098.md) FUN_00477098

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00474e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004770cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004770cc.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md#insn-00474e7c) · [`00474e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md#insn-00474e84)
- 新版 [`004770ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477098.md#insn-004770ac) · [`004770b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477098.md#insn-004770b4)

~~~diff
- 00474e7c ["INT_ADD", "register:40f0:8", ["const:474e7c:8", "const:4:8"]]
- 00474e7c ["CALL", null, ["callee:00c5cd20:8"]]
+ 004770ac ["INT_ADD", "register:40f0:8", ["const:4770ac:8", "const:4:8"]]
+ 004770ac ["CALL", null, ["callee:00c5cd20:8"]]
- 00474e7c bytes 61911f94
+ 004770ac bytes 1d971f94
- 00474e84 ["INT_ADD", "register:40f0:8", ["const:474e84:8", "const:4:8"]]
- 00474e84 ["CALL", null, ["callee:00c5cab0:8"]]
+ 004770b4 ["INT_ADD", "register:40f0:8", ["const:4770b4:8", "const:4:8"]]
+ 004770b4 ["CALL", null, ["callee:00c5cab0:8"]]
- 00474e84 bytes c3901f94
+ 004770b4 bytes 7f961f94
~~~


<a id="compare-756d895bbc0fb275feac128597cd634e"></a>

### [`00474e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md) → [`004770cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004770cc.md) FUN_004770cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00474e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e68.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00477098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477098.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00474f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f18) · [`00474f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f2c) · [`00474f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00474/00474e9c.md#insn-00474f34)
- 新版 [`00477148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004770cc.md#insn-00477148) · [`0047715c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004770cc.md#insn-0047715c) · [`00477164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004770cc.md#insn-00477164)

~~~diff
- 00474f18 ["INT_ADD", "register:40f0:8", ["const:474f18:8", "const:4:8"]]
- 00474f18 ["CALL", null, ["callee:00c58950:8"]]
+ 00477148 ["INT_ADD", "register:40f0:8", ["const:477148:8", "const:4:8"]]
+ 00477148 ["CALL", null, ["callee:00c58950:8"]]
- 00474f18 bytes 42801f94
+ 00477148 bytes 02861f94
- 00474f2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00474f2c ["INT_ADD", "register:40f0:8", ["const:474f2c:8", "const:4:8"]]
- 00474f2c ["CALLIND", null, ["register:0:8"]]
+ 0047715c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047715c ["INT_ADD", "register:40f0:8", ["const:47715c:8", "const:4:8"]]
+ 0047715c ["CALLIND", null, ["register:0:8"]]
- 00474f2c bytes 00013fd6
+ 0047715c bytes 00013fd6
- 00474f34 ["INT_ADD", "register:40f0:8", ["const:474f34:8", "const:4:8"]]
- 00474f34 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00477164 ["INT_ADD", "register:40f0:8", ["const:477164:8", "const:4:8"]]
+ 00477164 ["CALL", null, ["callee:00c5cad0:8"]]
- 00474f34 bytes 9f901f94
+ 00477164 bytes 5b961f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd37de0789118b8ef3ff1ef610babab1"></a>

### [`0047506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md) → [`0047729c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/0047729c.md) FUN_0047729c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004750a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004772d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004772d0.md) [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md#insn-00475080) · [`00475088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md#insn-00475088)
- 新版 [`004772b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/0047729c.md#insn-004772b0) · [`004772b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/0047729c.md#insn-004772b8)

~~~diff
- 00475080 ["INT_ADD", "register:40f0:8", ["const:475080:8", "const:4:8"]]
- 00475080 ["CALL", null, ["callee:00c5cd20:8"]]
+ 004772b0 ["INT_ADD", "register:40f0:8", ["const:4772b0:8", "const:4:8"]]
+ 004772b0 ["CALL", null, ["callee:00c5cd20:8"]]
- 00475080 bytes e0901f94
+ 004772b0 bytes 9c961f94
- 00475088 ["INT_ADD", "register:40f0:8", ["const:475088:8", "const:4:8"]]
- 00475088 ["CALL", null, ["callee:00c5cab0:8"]]
+ 004772b8 ["INT_ADD", "register:40f0:8", ["const:4772b8:8", "const:4:8"]]
+ 004772b8 ["CALL", null, ["callee:00c5cab0:8"]]
- 00475088 bytes 42901f94
+ 004772b8 bytes fe951f94
~~~


<a id="compare-47f8c8cedf8cf61277e1ad17e6e2986a"></a>

### [`004750a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md) → [`004772d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004772d0.md) FUN_004772d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047506c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/0047506c.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0047729c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/0047729c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475124) · [`00475138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475138) · [`00475140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004750a0.md#insn-00475140)
- 新版 [`00477354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004772d0.md#insn-00477354) · [`00477368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004772d0.md#insn-00477368) · [`00477370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/004772d0.md#insn-00477370)

~~~diff
- 00475124 ["INT_ADD", "register:40f0:8", ["const:475124:8", "const:4:8"]]
- 00475124 ["CALL", null, ["callee:00c58950:8"]]
+ 00477354 ["INT_ADD", "register:40f0:8", ["const:477354:8", "const:4:8"]]
+ 00477354 ["CALL", null, ["callee:00c58950:8"]]
- 00475124 bytes bf7f1f94
+ 00477354 bytes 7f851f94
- 00475138 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475138 ["INT_ADD", "register:40f0:8", ["const:475138:8", "const:4:8"]]
- 00475138 ["CALLIND", null, ["register:0:8"]]
+ 00477368 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00477368 ["INT_ADD", "register:40f0:8", ["const:477368:8", "const:4:8"]]
+ 00477368 ["CALLIND", null, ["register:0:8"]]
- 00475138 bytes 00013fd6
+ 00477368 bytes 00013fd6
- 00475140 ["INT_ADD", "register:40f0:8", ["const:475140:8", "const:4:8"]]
- 00475140 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00477370 ["INT_ADD", "register:40f0:8", ["const:477370:8", "const:4:8"]]
+ 00477370 ["CALL", null, ["callee:00c5cad0:8"]]
- 00475140 bytes 1c901f94
+ 00477370 bytes d8951f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-57bb349f399fbb1ec6ea0fb59fc0a533"></a>

### [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) → [`00477468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md) FUN_00477468

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00473398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473398.md) [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004756f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md) [`00475880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md) [`00475a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 2件 [`004755c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/004755c8.md) [`00477e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00477928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477928.md) [`00477ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477ab0.md) [`00477c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477c3c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004752d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-004752d0) · [`00475314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-00475314) · [`00475324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md#insn-00475324)
- 新版 [`00477500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md#insn-00477500) · [`00477544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md#insn-00477544) · [`00477554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md#insn-00477554)

~~~diff
- 004752d0 ["INT_ADD", "register:40f0:8", ["const:4752d0:8", "const:4:8"]]
- 004752d0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00477500 ["INT_ADD", "register:40f0:8", ["const:477500:8", "const:4:8"]]
+ 00477500 ["CALL", null, ["callee:00c5cb90:8"]]
- 004752d0 bytes e88f1f94
+ 00477500 bytes a4951f94
- 00475314 ["INT_ADD", "register:40f0:8", ["const:475314:8", "const:4:8"]]
- 00475314 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00477544 ["INT_ADD", "register:40f0:8", ["const:477544:8", "const:4:8"]]
+ 00477544 ["CALL", null, ["callee:00c5cae0:8"]]
- 00475314 bytes ab8f1f94
+ 00477544 bytes 67951f94
- 00475324 ["INT_ADD", "register:40f0:8", ["const:475324:8", "const:4:8"]]
- 00475324 ["CALL", null, ["callee:00477928:8"]]
+ 00477554 ["INT_ADD", "register:40f0:8", ["const:477554:8", "const:4:8"]]
+ 00477554 ["CALL", null, ["callee:00477928:8"]]
- 00475324 bytes f5000094
+ 00477554 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ece628e16a7371252d2f8f598c05fbd5"></a>

### [`004756f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md) → [`00477928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477928.md) FUN_00477928

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00477468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475760) · [`00475798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475798) · [`00475848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/004756f8.md#insn-00475848)
- 新版 [`00477990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477928.md#insn-00477990) · [`004779c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477928.md#insn-004779c8) · [`00477a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477928.md#insn-00477a78)

~~~diff
- 00475760 ["INT_ADD", "register:40f0:8", ["const:475760:8", "const:4:8"]]
- 00475760 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00477990 ["INT_ADD", "register:40f0:8", ["const:477990:8", "const:4:8"]]
+ 00477990 ["CALL", null, ["callee:00c5cb90:8"]]
- 00475760 bytes c48e1f94
+ 00477990 bytes 80941f94
- 00475798 ["INT_ADD", "register:40f0:8", ["const:475798:8", "const:4:8"]]
- 00475798 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004779c8 ["INT_ADD", "register:40f0:8", ["const:4779c8:8", "const:4:8"]]
+ 004779c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00475798 bytes 8a8e1f94
+ 004779c8 bytes 46941f94
- 00475848 ["INT_ADD", "register:40f0:8", ["const:475848:8", "const:4:8"]]
- 00475848 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00477a78 ["INT_ADD", "register:40f0:8", ["const:477a78:8", "const:4:8"]]
+ 00477a78 ["CALL", null, ["callee:00c5cb00:8"]]
- 00475848 bytes 668e1f94
+ 00477a78 bytes 22941f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aaca56ab26fe2660e3cfab76e093053a"></a>

### [`00475880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md) → [`00477ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477ab0.md) FUN_00477ab0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00477468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004758f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-004758f0) · [`00475928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-00475928) · [`004759d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475880.md#insn-004759d8)
- 新版 [`00477b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477ab0.md#insn-00477b20) · [`00477b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477ab0.md#insn-00477b58) · [`00477c08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477ab0.md#insn-00477c08)

~~~diff
- 004758f0 ["INT_ADD", "register:40f0:8", ["const:4758f0:8", "const:4:8"]]
- 004758f0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00477b20 ["INT_ADD", "register:40f0:8", ["const:477b20:8", "const:4:8"]]
+ 00477b20 ["CALL", null, ["callee:00c5cb90:8"]]
- 004758f0 bytes 608e1f94
+ 00477b20 bytes 1c941f94
- 00475928 ["INT_ADD", "register:40f0:8", ["const:475928:8", "const:4:8"]]
- 00475928 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00477b58 ["INT_ADD", "register:40f0:8", ["const:477b58:8", "const:4:8"]]
+ 00477b58 ["CALL", null, ["callee:00c5cae0:8"]]
- 00475928 bytes 268e1f94
+ 00477b58 bytes e2931f94
- 004759d8 ["INT_ADD", "register:40f0:8", ["const:4759d8:8", "const:4:8"]]
- 004759d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00477c08 ["INT_ADD", "register:40f0:8", ["const:477c08:8", "const:4:8"]]
+ 00477c08 ["CALL", null, ["callee:00c5cb00:8"]]
- 004759d8 bytes 028e1f94
+ 00477c08 bytes be931f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9eebf8929c5e2f7831f9e06bb22b797"></a>

### [`00475a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md) → [`00477c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477c3c.md) FUN_00477c3c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00477468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475a7c) · [`00475ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475ab4) · [`00475b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475a0c.md#insn-00475b64)
- 新版 [`00477cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477c3c.md#insn-00477cac) · [`00477ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477c3c.md#insn-00477ce4) · [`00477d94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477c3c.md#insn-00477d94)

~~~diff
- 00475a7c ["INT_ADD", "register:40f0:8", ["const:475a7c:8", "const:4:8"]]
- 00475a7c ["CALL", null, ["callee:00c5cb90:8"]]
+ 00477cac ["INT_ADD", "register:40f0:8", ["const:477cac:8", "const:4:8"]]
+ 00477cac ["CALL", null, ["callee:00c5cb90:8"]]
- 00475a7c bytes fd8d1f94
+ 00477cac bytes b9931f94
- 00475ab4 ["INT_ADD", "register:40f0:8", ["const:475ab4:8", "const:4:8"]]
- 00475ab4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00477ce4 ["INT_ADD", "register:40f0:8", ["const:477ce4:8", "const:4:8"]]
+ 00477ce4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00475ab4 bytes c38d1f94
+ 00477ce4 bytes 7f931f94
- 00475b64 ["INT_ADD", "register:40f0:8", ["const:475b64:8", "const:4:8"]]
- 00475b64 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00477d94 ["INT_ADD", "register:40f0:8", ["const:477d94:8", "const:4:8"]]
+ 00477d94 ["CALL", null, ["callee:00c5cb00:8"]]
- 00475b64 bytes 9f8d1f94
+ 00477d94 bytes 5b931f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79bd5965f541068a478da343dbcba0ad"></a>

### [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) → [`00477e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md) FUN_00477e20

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 9件 [`00475238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475238.md) [`00475e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 9件 [`00477468`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477468.md) [`004780c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004780c8.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c30) · [`00475c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c50) · [`00475c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md#insn-00475c64)
- 新版 [`00477e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md#insn-00477e60) · [`00477e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md#insn-00477e80) · [`00477e94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md#insn-00477e94)

~~~diff
- 00475c30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475c30 ["INT_ADD", "register:40f0:8", ["const:475c30:8", "const:4:8"]]
- 00475c30 ["CALLIND", null, ["register:0:8"]]
+ 00477e60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00477e60 ["INT_ADD", "register:40f0:8", ["const:477e60:8", "const:4:8"]]
+ 00477e60 ["CALLIND", null, ["register:0:8"]]
- 00475c30 bytes 00013fd6
+ 00477e60 bytes 00013fd6
- 00475c50 ["COPY", "register:0:8", ["register:4048:8"]]
- 00475c50 ["INT_ADD", "register:40f0:8", ["const:475c50:8", "const:4:8"]]
- 00475c50 ["CALLIND", null, ["register:0:8"]]
+ 00477e80 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00477e80 ["INT_ADD", "register:40f0:8", ["const:477e80:8", "const:4:8"]]
+ 00477e80 ["CALLIND", null, ["register:0:8"]]
- 00475c50 bytes 20013fd6
+ 00477e80 bytes 20013fd6
- 00475c64 ["COPY", "register:0:8", ["register:4048:8"]]
- 00475c64 ["INT_ADD", "register:40f0:8", ["const:475c64:8", "const:4:8"]]
- 00475c64 ["CALLIND", null, ["register:0:8"]]
+ 00477e94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00477e94 ["INT_ADD", "register:40f0:8", ["const:477e94:8", "const:4:8"]]
+ 00477e94 ["CALLIND", null, ["register:0:8"]]
- 00475c64 bytes 20013fd6
+ 00477e94 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc5b2eb460378245ef385194e1ef13e4"></a>

### [`00475e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md) → [`004780c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004780c8.md) FUN_004780c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00475bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475bf0.md) · 呼出先 8件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00477e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00477/00477e20.md) · 呼出先 8件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00475ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475ee4) · [`00475ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475ef0) · [`00475f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00475/00475e98.md#insn-00475f04)
- 新版 [`00478114`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004780c8.md#insn-00478114) · [`00478120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004780c8.md#insn-00478120) · [`00478134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004780c8.md#insn-00478134)

~~~diff
- 00475ee4 ["INT_ADD", "register:40f0:8", ["const:475ee4:8", "const:4:8"]]
- 00475ee4 ["CALL", null, ["callee:00c58920:8"]]
+ 00478114 ["INT_ADD", "register:40f0:8", ["const:478114:8", "const:4:8"]]
+ 00478114 ["CALL", null, ["callee:00c58920:8"]]
- 00475ee4 bytes 437c1f94
+ 00478114 bytes 03821f94
- 00475ef0 ["INT_ADD", "register:40f0:8", ["const:475ef0:8", "const:4:8"]]
- 00475ef0 ["CALL", null, ["callee:00c58950:8"]]
+ 00478120 ["INT_ADD", "register:40f0:8", ["const:478120:8", "const:4:8"]]
+ 00478120 ["CALL", null, ["callee:00c58950:8"]]
- 00475ef0 bytes 4c7c1f94
+ 00478120 bytes 0c821f94
- 00475f04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00475f04 ["INT_ADD", "register:40f0:8", ["const:475f04:8", "const:4:8"]]
- 00475f04 ["CALLIND", null, ["register:0:8"]]
+ 00478134 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00478134 ["INT_ADD", "register:40f0:8", ["const:478134:8", "const:4:8"]]
+ 00478134 ["CALLIND", null, ["register:0:8"]]
- 00475f04 bytes 00013fd6
+ 00478134 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0e9a03f86299cef042bce92aaa6d601"></a>

### [`004764c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md) → [`004786f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004786f4.md) FUN_004786f4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 6件 [`0071e490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071e/0071e490.md) [`0071f7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071f/0071f7b8.md) [`0084311c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00843/0084311c.md) [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004764ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md#insn-004764ec) · [`004764f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004764c4.md#insn-004764f4)
- 新版 [`0047871c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004786f4.md#insn-0047871c) · [`00478724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/004786f4.md#insn-00478724)

~~~diff
- 004764ec ["INT_ADD", "register:40f0:8", ["const:4764ec:8", "const:4:8"]]
- 004764ec ["CALL", null, ["callee:00c5cda0:8"]]
+ 0047871c ["INT_ADD", "register:40f0:8", ["const:47871c:8", "const:4:8"]]
+ 0047871c ["CALL", null, ["callee:00c5cda0:8"]]
- 004764ec bytes e58b1f94
+ 0047871c bytes a1911f94
- 004764f4 ["INT_ADD", "register:40f0:8", ["const:4764f4:8", "const:4:8"]]
- 004764f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00478724 ["INT_ADD", "register:40f0:8", ["const:478724:8", "const:4:8"]]
+ 00478724 ["CALL", null, ["callee:00c5cb00:8"]]
- 004764f4 bytes 3b8b1f94
+ 00478724 bytes f7901f94
~~~


<a id="compare-d9c595e2dc4ffc50fc575dd46ed4f1de"></a>

### [`004768a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md) → [`00478ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478ad8.md) FUN_00478ad8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0083d94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0083d/0083d94c.md) [`00b22cb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b22/00b22cb8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004768c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md#insn-004768c4) · [`004768e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/004768a8.md#insn-004768e4)
- 新版 [`00478af4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478ad8.md#insn-00478af4) · [`00478b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478ad8.md#insn-00478b14)

~~~diff
- 004768c4 ["INT_ADD", "register:40f0:8", ["const:4768c4:8", "const:4:8"]]
- 004768c4 ["CALL", null, ["callee:00c58950:8"]]
+ 00478af4 ["INT_ADD", "register:40f0:8", ["const:478af4:8", "const:4:8"]]
+ 00478af4 ["CALL", null, ["callee:00c58950:8"]]
- 004768c4 bytes d7791f94
+ 00478af4 bytes 977f1f94
- 004768e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004768e4 ["INT_ADD", "register:40f0:8", ["const:4768e4:8", "const:4:8"]]
- 004768e4 ["CALLIND", null, ["register:0:8"]]
+ 00478b14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00478b14 ["INT_ADD", "register:40f0:8", ["const:478b14:8", "const:4:8"]]
+ 00478b14 ["CALLIND", null, ["register:0:8"]]
- 004768e4 bytes 00013fd6
+ 00478b14 bytes 00013fd6
~~~


<a id="compare-7b10abfa3360ce800508c9c3d127f2e6"></a>

### [`004784b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md) → [`0047a6e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a6e8.md) FUN_0047a6e8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)
- 新版 呼出元 2件 [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`00479f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/00479f6c.md) · 呼出先 8件 [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cf40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004784f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-004784f4) · [`00478500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-00478500) · [`00478514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004784b8.md#insn-00478514)
- 新版 [`0047a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a6e8.md#insn-0047a724) · [`0047a730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a6e8.md#insn-0047a730) · [`0047a744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a6e8.md#insn-0047a744)

~~~diff
- 004784f4 ["INT_ADD", "register:40f0:8", ["const:4784f4:8", "const:4:8"]]
- 004784f4 ["CALL", null, ["callee:00c5cd30:8"]]
+ 0047a724 ["INT_ADD", "register:40f0:8", ["const:47a724:8", "const:4:8"]]
+ 0047a724 ["CALL", null, ["callee:00c5cd30:8"]]
- 004784f4 bytes c7831f94
+ 0047a724 bytes 83891f94
- 00478500 ["INT_ADD", "register:40f0:8", ["const:478500:8", "const:4:8"]]
- 00478500 ["CALL", null, ["callee:00c5d0f0:8"]]
+ 0047a730 ["INT_ADD", "register:40f0:8", ["const:47a730:8", "const:4:8"]]
+ 0047a730 ["CALL", null, ["callee:00c5d0f0:8"]]
- 00478500 bytes b4841f94
+ 0047a730 bytes 708a1f94
- 00478514 ["INT_ADD", "register:40f0:8", ["const:478514:8", "const:4:8"]]
- 00478514 ["CALL", null, ["callee:00c5cf40:8"]]
+ 0047a744 ["INT_ADD", "register:40f0:8", ["const:47a744:8", "const:4:8"]]
+ 0047a744 ["CALL", null, ["callee:00c5cf40:8"]]
- 00478514 bytes 43841f94
+ 0047a744 bytes ff891f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-003e37c95ac2be4f4ea9b696946fefba"></a>

### [`004785e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md) → [`0047a814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a814.md) FUN_0047a814

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00478600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md#insn-00478600) · [`00478620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/004785e4.md#insn-00478620)
- 新版 [`0047a830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a814.md#insn-0047a830) · [`0047a850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a814.md#insn-0047a850)

~~~diff
- 00478600 ["INT_ADD", "register:40f0:8", ["const:478600:8", "const:4:8"]]
- 00478600 ["CALL", null, ["callee:00c58950:8"]]
+ 0047a830 ["INT_ADD", "register:40f0:8", ["const:47a830:8", "const:4:8"]]
+ 0047a830 ["CALL", null, ["callee:00c58950:8"]]
- 00478600 bytes 88721f94
+ 0047a830 bytes 48781f94
- 00478620 ["COPY", "register:0:8", ["register:4040:8"]]
- 00478620 ["INT_ADD", "register:40f0:8", ["const:478620:8", "const:4:8"]]
- 00478620 ["CALLIND", null, ["register:0:8"]]
+ 0047a850 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a850 ["INT_ADD", "register:40f0:8", ["const:47a850:8", "const:4:8"]]
+ 0047a850 ["CALLIND", null, ["register:0:8"]]
- 00478620 bytes 00013fd6
+ 0047a850 bytes 00013fd6
~~~


<a id="compare-a587b8e48549d258be55ba909a3f14ee"></a>

### [`00478634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md) → [`0047a864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a864.md) FUN_0047a864

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00478650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md#insn-00478650) · [`00478670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478634.md#insn-00478670)
- 新版 [`0047a880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a864.md#insn-0047a880) · [`0047a8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047a/0047a864.md#insn-0047a8a0)

~~~diff
- 00478650 ["INT_ADD", "register:40f0:8", ["const:478650:8", "const:4:8"]]
- 00478650 ["CALL", null, ["callee:00c58950:8"]]
+ 0047a880 ["INT_ADD", "register:40f0:8", ["const:47a880:8", "const:4:8"]]
+ 0047a880 ["CALL", null, ["callee:00c58950:8"]]
- 00478650 bytes 74721f94
+ 0047a880 bytes 34781f94
- 00478670 ["COPY", "register:0:8", ["register:4040:8"]]
- 00478670 ["INT_ADD", "register:40f0:8", ["const:478670:8", "const:4:8"]]
- 00478670 ["CALLIND", null, ["register:0:8"]]
+ 0047a8a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047a8a0 ["INT_ADD", "register:40f0:8", ["const:47a8a0:8", "const:4:8"]]
+ 0047a8a0 ["CALLIND", null, ["register:0:8"]]
- 00478670 bytes 00013fd6
+ 0047a8a0 bytes 00013fd6
~~~


<a id="compare-cef3256d10cf161cc031d452db4f0631"></a>

### [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) → [`0047b1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md) FUN_0047b1b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00476ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476ec0.md) [`00478f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f00.md) [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`0048d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md) · 呼出先 2件 [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`004790f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/004790f0.md) [`0047b130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b130.md) [`0047b1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md) [`0048f458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048f/0048f458.md) · 呼出先 2件 [`0047b1b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00478fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md#insn-00478fa4) · [`00478fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md#insn-00478fb0)
- 新版 [`0047b1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md#insn-0047b1d4) · [`0047b1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b1b4.md#insn-0047b1e0)

~~~diff
- 00478fa4 ["INT_ADD", "register:40f0:8", ["const:478fa4:8", "const:4:8"]]
- 00478fa4 ["CALL", null, ["local:b0:8"]]
+ 0047b1d4 ["INT_ADD", "register:40f0:8", ["const:47b1d4:8", "const:4:8"]]
+ 0047b1d4 ["CALL", null, ["local:b0:8"]]
- 00478fa4 bytes f8ffff97
+ 0047b1d4 bytes f8ffff97
- 00478fb0 ["INT_ADD", "register:40f0:8", ["const:478fb0:8", "const:4:8"]]
- 00478fb0 ["CALL", null, ["local:b0:8"]]
+ 0047b1e0 ["INT_ADD", "register:40f0:8", ["const:47b1e0:8", "const:4:8"]]
+ 0047b1e0 ["CALL", null, ["local:b0:8"]]
- 00478fb0 bytes f5ffff97
+ 0047b1e0 bytes f5ffff97
~~~


<a id="compare-2d7df2679ddc98f4dd662b7da026e502"></a>

### [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) → [`0047b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md) FUN_0047b264

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00476110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476110.md) [`00476a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00476/00476a38.md) [`00477d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00477/00477d3c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004794f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md) [`0047967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md) [`00479808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 3件 [`00478340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478340.md) [`00478c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00478/00478c68.md) [`00479f6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00479/00479f6c.md) · 呼出先 8件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0047b724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b724.md) [`0047b8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b8ac.md) [`0047ba38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047ba38.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004790cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-004790cc) · [`00479110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-00479110) · [`00479120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md#insn-00479120)
- 新版 [`0047b2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md#insn-0047b2fc) · [`0047b340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md#insn-0047b340) · [`0047b350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md#insn-0047b350)

~~~diff
- 004790cc ["INT_ADD", "register:40f0:8", ["const:4790cc:8", "const:4:8"]]
- 004790cc ["CALL", null, ["callee:00c5cb90:8"]]
+ 0047b2fc ["INT_ADD", "register:40f0:8", ["const:47b2fc:8", "const:4:8"]]
+ 0047b2fc ["CALL", null, ["callee:00c5cb90:8"]]
- 004790cc bytes 69801f94
+ 0047b2fc bytes 25861f94
- 00479110 ["INT_ADD", "register:40f0:8", ["const:479110:8", "const:4:8"]]
- 00479110 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047b340 ["INT_ADD", "register:40f0:8", ["const:47b340:8", "const:4:8"]]
+ 0047b340 ["CALL", null, ["callee:00c5cae0:8"]]
- 00479110 bytes 2c801f94
+ 0047b340 bytes e8851f94
- 00479120 ["INT_ADD", "register:40f0:8", ["const:479120:8", "const:4:8"]]
- 00479120 ["CALL", null, ["callee:0047b724:8"]]
+ 0047b350 ["INT_ADD", "register:40f0:8", ["const:47b350:8", "const:4:8"]]
+ 0047b350 ["CALL", null, ["callee:0047b724:8"]]
- 00479120 bytes f5000094
+ 0047b350 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4885ee02cabf3d545cf1e098ffe15d90"></a>

### [`004794f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md) → [`0047b724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b724.md) FUN_0047b724

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0047b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047955c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-0047955c) · [`00479594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-00479594) · [`00479644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/004794f4.md#insn-00479644)
- 新版 [`0047b78c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b724.md#insn-0047b78c) · [`0047b7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b724.md#insn-0047b7c4) · [`0047b874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b724.md#insn-0047b874)

~~~diff
- 0047955c ["INT_ADD", "register:40f0:8", ["const:47955c:8", "const:4:8"]]
- 0047955c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0047b78c ["INT_ADD", "register:40f0:8", ["const:47b78c:8", "const:4:8"]]
+ 0047b78c ["CALL", null, ["callee:00c5cb90:8"]]
- 0047955c bytes 457f1f94
+ 0047b78c bytes 01851f94
- 00479594 ["INT_ADD", "register:40f0:8", ["const:479594:8", "const:4:8"]]
- 00479594 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047b7c4 ["INT_ADD", "register:40f0:8", ["const:47b7c4:8", "const:4:8"]]
+ 0047b7c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00479594 bytes 0b7f1f94
+ 0047b7c4 bytes c7841f94
- 00479644 ["INT_ADD", "register:40f0:8", ["const:479644:8", "const:4:8"]]
- 00479644 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047b874 ["INT_ADD", "register:40f0:8", ["const:47b874:8", "const:4:8"]]
+ 0047b874 ["CALL", null, ["callee:00c5cb00:8"]]
- 00479644 bytes e77e1f94
+ 0047b874 bytes a3841f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4eb67af11ef40c30213787087fe1564"></a>

### [`0047967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md) → [`0047b8ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b8ac.md) FUN_0047b8ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0047b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004796ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-004796ec) · [`00479724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-00479724) · [`004797d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/0047967c.md#insn-004797d4)
- 新版 [`0047b91c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b8ac.md#insn-0047b91c) · [`0047b954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b8ac.md#insn-0047b954) · [`0047ba04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b8ac.md#insn-0047ba04)

~~~diff
- 004796ec ["INT_ADD", "register:40f0:8", ["const:4796ec:8", "const:4:8"]]
- 004796ec ["CALL", null, ["callee:00c5cb90:8"]]
+ 0047b91c ["INT_ADD", "register:40f0:8", ["const:47b91c:8", "const:4:8"]]
+ 0047b91c ["CALL", null, ["callee:00c5cb90:8"]]
- 004796ec bytes e17e1f94
+ 0047b91c bytes 9d841f94
- 00479724 ["INT_ADD", "register:40f0:8", ["const:479724:8", "const:4:8"]]
- 00479724 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047b954 ["INT_ADD", "register:40f0:8", ["const:47b954:8", "const:4:8"]]
+ 0047b954 ["CALL", null, ["callee:00c5cae0:8"]]
- 00479724 bytes a77e1f94
+ 0047b954 bytes 63841f94
- 004797d4 ["INT_ADD", "register:40f0:8", ["const:4797d4:8", "const:4:8"]]
- 004797d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047ba04 ["INT_ADD", "register:40f0:8", ["const:47ba04:8", "const:4:8"]]
+ 0047ba04 ["CALL", null, ["callee:00c5cb00:8"]]
- 004797d4 bytes 837e1f94
+ 0047ba04 bytes 3f841f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d6ba2fc962a40a36f63b95935d824e8"></a>

### [`00479808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md) → [`0047ba38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047ba38.md) FUN_0047ba38

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00479034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479034.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`0047b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047b264.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-00479878) · [`004798b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-004798b0) · [`00479960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479808.md#insn-00479960)
- 新版 [`0047baa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047ba38.md#insn-0047baa8) · [`0047bae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047ba38.md#insn-0047bae0) · [`0047bb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047ba38.md#insn-0047bb90)

~~~diff
- 00479878 ["INT_ADD", "register:40f0:8", ["const:479878:8", "const:4:8"]]
- 00479878 ["CALL", null, ["callee:00c5cb90:8"]]
+ 0047baa8 ["INT_ADD", "register:40f0:8", ["const:47baa8:8", "const:4:8"]]
+ 0047baa8 ["CALL", null, ["callee:00c5cb90:8"]]
- 00479878 bytes 7e7e1f94
+ 0047baa8 bytes 3a841f94
- 004798b0 ["INT_ADD", "register:40f0:8", ["const:4798b0:8", "const:4:8"]]
- 004798b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047bae0 ["INT_ADD", "register:40f0:8", ["const:47bae0:8", "const:4:8"]]
+ 0047bae0 ["CALL", null, ["callee:00c5cae0:8"]]
- 004798b0 bytes 447e1f94
+ 0047bae0 bytes 00841f94
- 00479960 ["INT_ADD", "register:40f0:8", ["const:479960:8", "const:4:8"]]
- 00479960 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047bb90 ["INT_ADD", "register:40f0:8", ["const:47bb90:8", "const:4:8"]]
+ 0047bb90 ["CALL", null, ["callee:00c5cb00:8"]]
- 00479960 bytes 207e1f94
+ 0047bb90 bytes dc831f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d09715b9764f8fd597e33f9763320759"></a>

### [`00479994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md) → [`0047bbc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bbc4.md) FUN_0047bbc4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004799fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479994.md#insn-004799fc)
- 新版 [`0047bc2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bbc4.md#insn-0047bc2c)

~~~diff
- 004799fc ["INT_ADD", "register:40f0:8", ["const:4799fc:8", "const:4:8"]]
- 004799fc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047bc2c ["INT_ADD", "register:40f0:8", ["const:47bc2c:8", "const:4:8"]]
+ 0047bc2c ["CALL", null, ["callee:00c5cb00:8"]]
- 004799fc bytes f97d1f94
+ 0047bc2c bytes b5831f94
~~~


<a id="compare-6828442df571e70168b498675001a6ee"></a>

### [`00479a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479a20.md) → [`0047bc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bc50.md) FUN_0047bc50

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053f388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f388.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005415b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005415b8.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479a20.md#insn-00479a6c)
- 新版 [`0047bc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047b/0047bc50.md#insn-0047bc9c)

~~~diff
- 00479a6c ["INT_ADD", "register:40f0:8", ["const:479a6c:8", "const:4:8"]]
- 00479a6c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047bc9c ["INT_ADD", "register:40f0:8", ["const:47bc9c:8", "const:4:8"]]
+ 0047bc9c ["CALL", null, ["callee:00c5cb00:8"]]
- 00479a6c bytes dd7d1f94
+ 0047bc9c bytes 99831f94
~~~


<a id="compare-d914ed84305e56e3829343b79699840b"></a>

### [`00479df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md) → [`0047c024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c024.md) FUN_0047c024

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e10) · [`00479e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e24) · [`00479e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479df4.md#insn-00479e44)
- 新版 [`0047c040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c024.md#insn-0047c040) · [`0047c054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c024.md#insn-0047c054) · [`0047c074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c024.md#insn-0047c074)

~~~diff
- 00479e10 ["INT_ADD", "register:40f0:8", ["const:479e10:8", "const:4:8"]]
- 00479e10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047c040 ["INT_ADD", "register:40f0:8", ["const:47c040:8", "const:4:8"]]
+ 0047c040 ["CALL", null, ["callee:00c5cb00:8"]]
- 00479e10 bytes f47c1f94
+ 0047c040 bytes b0821f94
- 00479e24 ["INT_ADD", "register:40f0:8", ["const:479e24:8", "const:4:8"]]
- 00479e24 ["CALL", null, ["callee:00c58950:8"]]
+ 0047c054 ["INT_ADD", "register:40f0:8", ["const:47c054:8", "const:4:8"]]
+ 0047c054 ["CALL", null, ["callee:00c58950:8"]]
- 00479e24 bytes 7f6c1f94
+ 0047c054 bytes 3f721f94
- 00479e44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00479e44 ["INT_ADD", "register:40f0:8", ["const:479e44:8", "const:4:8"]]
- 00479e44 ["CALLIND", null, ["register:0:8"]]
+ 0047c074 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047c074 ["INT_ADD", "register:40f0:8", ["const:47c074:8", "const:4:8"]]
+ 0047c074 ["CALLIND", null, ["register:0:8"]]
- 00479e44 bytes 00013fd6
+ 0047c074 bytes 00013fd6
~~~


<a id="compare-46f201de3c0e34798e46fd1d3c2177d5"></a>

### [`00479e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md) → [`0047c088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c088.md) FUN_0047c088

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00479e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e74) · [`00479e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e88) · [`00479e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00479/00479e58.md#insn-00479e9c)
- 新版 [`0047c0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c088.md#insn-0047c0a4) · [`0047c0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c088.md#insn-0047c0b8) · [`0047c0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c088.md#insn-0047c0cc)

~~~diff
- 00479e74 ["INT_ADD", "register:40f0:8", ["const:479e74:8", "const:4:8"]]
- 00479e74 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047c0a4 ["INT_ADD", "register:40f0:8", ["const:47c0a4:8", "const:4:8"]]
+ 0047c0a4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00479e74 bytes db7c1f94
+ 0047c0a4 bytes 97821f94
- 00479e88 ["INT_ADD", "register:40f0:8", ["const:479e88:8", "const:4:8"]]
- 00479e88 ["CALL", null, ["callee:00c58950:8"]]
+ 0047c0b8 ["INT_ADD", "register:40f0:8", ["const:47c0b8:8", "const:4:8"]]
+ 0047c0b8 ["CALL", null, ["callee:00c58950:8"]]
- 00479e88 bytes 666c1f94
+ 0047c0b8 bytes 26721f94
- 00479e9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00479e9c ["INT_ADD", "register:40f0:8", ["const:479e9c:8", "const:4:8"]]
- 00479e9c ["CALLIND", null, ["register:0:8"]]
+ 0047c0cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047c0cc ["INT_ADD", "register:40f0:8", ["const:47c0cc:8", "const:4:8"]]
+ 0047c0cc ["CALLIND", null, ["register:0:8"]]
- 00479e9c bytes 00013fd6
+ 0047c0cc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30d43a2782f0492d019326977cf70167"></a>

### [`0047a088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md) → [`0047c2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c2b8.md) FUN_0047c2b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md#insn-0047a0a4) · [`0047a0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a088.md#insn-0047a0c4)
- 新版 [`0047c2d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c2b8.md#insn-0047c2d4) · [`0047c2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c2b8.md#insn-0047c2f4)

~~~diff
- 0047a0a4 ["INT_ADD", "register:40f0:8", ["const:47a0a4:8", "const:4:8"]]
- 0047a0a4 ["CALL", null, ["callee:00c58950:8"]]
+ 0047c2d4 ["INT_ADD", "register:40f0:8", ["const:47c2d4:8", "const:4:8"]]
+ 0047c2d4 ["CALL", null, ["callee:00c58950:8"]]
- 0047a0a4 bytes df6b1f94
+ 0047c2d4 bytes 9f711f94
- 0047a0c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a0c4 ["INT_ADD", "register:40f0:8", ["const:47a0c4:8", "const:4:8"]]
- 0047a0c4 ["CALLIND", null, ["register:0:8"]]
+ 0047c2f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047c2f4 ["INT_ADD", "register:40f0:8", ["const:47c2f4:8", "const:4:8"]]
+ 0047c2f4 ["CALLIND", null, ["register:0:8"]]
- 0047a0c4 bytes 00013fd6
+ 0047c2f4 bytes 00013fd6
~~~


<a id="compare-fd4989e70263beb370901902995545b3"></a>

### [`0047a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md) → [`0047c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c4ec.md) FUN_0047c4ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md#insn-0047a2d8) · [`0047a2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a2bc.md#insn-0047a2f8)
- 新版 [`0047c508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c4ec.md#insn-0047c508) · [`0047c528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c4ec.md#insn-0047c528)

~~~diff
- 0047a2d8 ["INT_ADD", "register:40f0:8", ["const:47a2d8:8", "const:4:8"]]
- 0047a2d8 ["CALL", null, ["callee:00c58950:8"]]
+ 0047c508 ["INT_ADD", "register:40f0:8", ["const:47c508:8", "const:4:8"]]
+ 0047c508 ["CALL", null, ["callee:00c58950:8"]]
- 0047a2d8 bytes 526b1f94
+ 0047c508 bytes 12711f94
- 0047a2f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a2f8 ["INT_ADD", "register:40f0:8", ["const:47a2f8:8", "const:4:8"]]
- 0047a2f8 ["CALLIND", null, ["register:0:8"]]
+ 0047c528 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047c528 ["INT_ADD", "register:40f0:8", ["const:47c528:8", "const:4:8"]]
+ 0047c528 ["CALLIND", null, ["register:0:8"]]
- 0047a2f8 bytes 00013fd6
+ 0047c528 bytes 00013fd6
~~~


<a id="compare-c1fcdb635c386db1a1b6cc80e3e50286"></a>

### [`0047a30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md) → [`0047c53c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c53c.md) FUN_0047c53c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00473aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/00473aec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00475d1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475d1c.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a32c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a32c) · [`0047a340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a340) · [`0047a348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a30c.md#insn-0047a348)
- 新版 [`0047c55c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c53c.md#insn-0047c55c) · [`0047c570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c53c.md#insn-0047c570) · [`0047c578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c53c.md#insn-0047c578)

~~~diff
- 0047a32c ["INT_ADD", "register:40f0:8", ["const:47a32c:8", "const:4:8"]]
- 0047a32c ["CALL", null, ["callee:00c58950:8"]]
+ 0047c55c ["INT_ADD", "register:40f0:8", ["const:47c55c:8", "const:4:8"]]
+ 0047c55c ["CALL", null, ["callee:00c58950:8"]]
- 0047a32c bytes 3d6b1f94
+ 0047c55c bytes fd701f94
- 0047a340 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a340 ["INT_ADD", "register:40f0:8", ["const:47a340:8", "const:4:8"]]
- 0047a340 ["CALLIND", null, ["register:0:8"]]
+ 0047c570 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047c570 ["INT_ADD", "register:40f0:8", ["const:47c570:8", "const:4:8"]]
+ 0047c570 ["CALLIND", null, ["register:0:8"]]
- 0047a340 bytes 00013fd6
+ 0047c570 bytes 00013fd6
- 0047a348 ["INT_ADD", "register:40f0:8", ["const:47a348:8", "const:4:8"]]
- 0047a348 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0047c578 ["INT_ADD", "register:40f0:8", ["const:47c578:8", "const:4:8"]]
+ 0047c578 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047a348 bytes 9a7b1f94
+ 0047c578 bytes 56811f94
~~~


<a id="compare-261511eaab7e0a7913ef8db878e56a29"></a>

### [`0047a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md) → [`0047cb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb08.md) FUN_0047cb08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md#insn-0047a8f4) · [`0047a914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a8d8.md#insn-0047a914)
- 新版 [`0047cb24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb08.md#insn-0047cb24) · [`0047cb44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb08.md#insn-0047cb44)

~~~diff
- 0047a8f4 ["INT_ADD", "register:40f0:8", ["const:47a8f4:8", "const:4:8"]]
- 0047a8f4 ["CALL", null, ["callee:00c58950:8"]]
+ 0047cb24 ["INT_ADD", "register:40f0:8", ["const:47cb24:8", "const:4:8"]]
+ 0047cb24 ["CALL", null, ["callee:00c58950:8"]]
- 0047a8f4 bytes cb691f94
+ 0047cb24 bytes 8b6f1f94
- 0047a914 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a914 ["INT_ADD", "register:40f0:8", ["const:47a914:8", "const:4:8"]]
- 0047a914 ["CALLIND", null, ["register:0:8"]]
+ 0047cb44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cb44 ["INT_ADD", "register:40f0:8", ["const:47cb44:8", "const:4:8"]]
+ 0047cb44 ["CALLIND", null, ["register:0:8"]]
- 0047a914 bytes 00013fd6
+ 0047cb44 bytes 00013fd6
~~~


<a id="compare-ffaf7173196aa6516be5e4616766ca6a"></a>

### [`0047a928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md) → [`0047cb58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb58.md) FUN_0047cb58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`00916198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00916/00916198.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 2件 [`0085a724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0085a/0085a724.md) [`00918948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00918/00918948.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047a944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md#insn-0047a944) · [`0047a964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a928.md#insn-0047a964)
- 新版 [`0047cb74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb58.md#insn-0047cb74) · [`0047cb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cb58.md#insn-0047cb94)

~~~diff
- 0047a944 ["INT_ADD", "register:40f0:8", ["const:47a944:8", "const:4:8"]]
- 0047a944 ["CALL", null, ["callee:00c58950:8"]]
+ 0047cb74 ["INT_ADD", "register:40f0:8", ["const:47cb74:8", "const:4:8"]]
+ 0047cb74 ["CALL", null, ["callee:00c58950:8"]]
- 0047a944 bytes b7691f94
+ 0047cb74 bytes 776f1f94
- 0047a964 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047a964 ["INT_ADD", "register:40f0:8", ["const:47a964:8", "const:4:8"]]
- 0047a964 ["CALLIND", null, ["register:0:8"]]
+ 0047cb94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cb94 ["INT_ADD", "register:40f0:8", ["const:47cb94:8", "const:4:8"]]
+ 0047cb94 ["CALLIND", null, ["register:0:8"]]
- 0047a964 bytes 00013fd6
+ 0047cb94 bytes 00013fd6
~~~


<a id="compare-a1761a222e77ab3184272d05e5fb2041"></a>

### [`0047aab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md) → [`0047cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cce4.md) FUN_0047cce4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0047c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c720.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047aad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md#insn-0047aad0) · [`0047aaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047aab4.md#insn-0047aaf0)
- 新版 [`0047cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cce4.md#insn-0047cd00) · [`0047cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cce4.md#insn-0047cd20)

~~~diff
- 0047aad0 ["INT_ADD", "register:40f0:8", ["const:47aad0:8", "const:4:8"]]
- 0047aad0 ["CALL", null, ["callee:00c58950:8"]]
+ 0047cd00 ["INT_ADD", "register:40f0:8", ["const:47cd00:8", "const:4:8"]]
+ 0047cd00 ["CALL", null, ["callee:00c58950:8"]]
- 0047aad0 bytes 54691f94
+ 0047cd00 bytes 146f1f94
- 0047aaf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047aaf0 ["INT_ADD", "register:40f0:8", ["const:47aaf0:8", "const:4:8"]]
- 0047aaf0 ["CALLIND", null, ["register:0:8"]]
+ 0047cd20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cd20 ["INT_ADD", "register:40f0:8", ["const:47cd20:8", "const:4:8"]]
+ 0047cd20 ["CALLIND", null, ["register:0:8"]]
- 0047aaf0 bytes 00013fd6
+ 0047cd20 bytes 00013fd6
~~~


<a id="compare-841c4d1aef5d88a39bf77e3ef3107f97"></a>

### [`0047ab04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md) → [`0047cd34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cd34.md) FUN_0047cd34

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0047c720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047c720.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047ab24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab24) · [`0047ab38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab38) · [`0047ab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047ab04.md#insn-0047ab40)
- 新版 [`0047cd54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cd34.md#insn-0047cd54) · [`0047cd68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cd34.md#insn-0047cd68) · [`0047cd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047c/0047cd34.md#insn-0047cd70)

~~~diff
- 0047ab24 ["INT_ADD", "register:40f0:8", ["const:47ab24:8", "const:4:8"]]
- 0047ab24 ["CALL", null, ["callee:00c58950:8"]]
+ 0047cd54 ["INT_ADD", "register:40f0:8", ["const:47cd54:8", "const:4:8"]]
+ 0047cd54 ["CALL", null, ["callee:00c58950:8"]]
- 0047ab24 bytes 3f691f94
+ 0047cd54 bytes ff6e1f94
- 0047ab38 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047ab38 ["INT_ADD", "register:40f0:8", ["const:47ab38:8", "const:4:8"]]
- 0047ab38 ["CALLIND", null, ["register:0:8"]]
+ 0047cd68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047cd68 ["INT_ADD", "register:40f0:8", ["const:47cd68:8", "const:4:8"]]
+ 0047cd68 ["CALLIND", null, ["register:0:8"]]
- 0047ab38 bytes 00013fd6
+ 0047cd68 bytes 00013fd6
- 0047ab40 ["INT_ADD", "register:40f0:8", ["const:47ab40:8", "const:4:8"]]
- 0047ab40 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0047cd70 ["INT_ADD", "register:40f0:8", ["const:47cd70:8", "const:4:8"]]
+ 0047cd70 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047ab40 bytes 9c791f94
+ 0047cd70 bytes 587f1f94
~~~


<a id="compare-cbf2848b8b4459dd00e09f699a6eb462"></a>

### [`0047b114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md) → [`0047d344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d344.md) FUN_0047d344

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0047b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b064.md) [`0047fdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fdbc.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0047d294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d294.md) [`00481fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481fec.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047b134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b134) · [`0047b140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b140) · [`0047b154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b114.md#insn-0047b154)
- 新版 [`0047d364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d344.md#insn-0047d364) · [`0047d370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d344.md#insn-0047d370) · [`0047d384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d344.md#insn-0047d384)

~~~diff
- 0047b134 ["INT_ADD", "register:40f0:8", ["const:47b134:8", "const:4:8"]]
- 0047b134 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047d364 ["INT_ADD", "register:40f0:8", ["const:47d364:8", "const:4:8"]]
+ 0047d364 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047b134 bytes 2b781f94
+ 0047d364 bytes e77d1f94
- 0047b140 ["INT_ADD", "register:40f0:8", ["const:47b140:8", "const:4:8"]]
- 0047b140 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047d370 ["INT_ADD", "register:40f0:8", ["const:47d370:8", "const:4:8"]]
+ 0047d370 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047b140 bytes 28781f94
+ 0047d370 bytes e47d1f94
- 0047b154 ["INT_ADD", "register:40f0:8", ["const:47b154:8", "const:4:8"]]
- 0047b154 ["CALL", null, ["callee:00c58950:8"]]
+ 0047d384 ["INT_ADD", "register:40f0:8", ["const:47d384:8", "const:4:8"]]
+ 0047d384 ["CALL", null, ["callee:00c58950:8"]]
- 0047b154 bytes b3671f94
+ 0047d384 bytes 736d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e4fadaa15edc74c9f80a917216006dc"></a>

### [`0047b87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md) → [`0047daac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047daac.md) FUN_0047daac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) [`007c8a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c8/007c8a74.md) [`0080cdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md) [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 7件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`0047d4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d4b0.md) [`007cb8e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cb/007cb8e0.md) [`0080f45c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0080f/0080f45c.md) [`00b17f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b17/00b17f2c.md) · 呼出先 7件 [`0047fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md) [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047b928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b928) · [`0047b95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b95c) · [`0047b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md#insn-0047b9c0)
- 新版 [`0047db58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047daac.md#insn-0047db58) · [`0047db8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047daac.md#insn-0047db8c) · [`0047dbf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047daac.md#insn-0047dbf0)

~~~diff
- 0047b928 ["INT_ADD", "register:40f0:8", ["const:47b928:8", "const:4:8"]]
- 0047b928 ["CALL", null, ["callee:0047fb54:8"]]
+ 0047db58 ["INT_ADD", "register:40f0:8", ["const:47db58:8", "const:4:8"]]
+ 0047db58 ["CALL", null, ["callee:0047fb54:8"]]
- 0047b928 bytes ff070094
+ 0047db58 bytes ff070094
- 0047b95c ["INT_ADD", "register:40f0:8", ["const:47b95c:8", "const:4:8"]]
- 0047b95c ["CALL", null, ["callee:00c5cb90:8"]]
+ 0047db8c ["INT_ADD", "register:40f0:8", ["const:47db8c:8", "const:4:8"]]
+ 0047db8c ["CALL", null, ["callee:00c5cb90:8"]]
- 0047b95c bytes 45761f94
+ 0047db8c bytes 017c1f94
- 0047b9c0 ["INT_ADD", "register:40f0:8", ["const:47b9c0:8", "const:4:8"]]
- 0047b9c0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0047dbf0 ["INT_ADD", "register:40f0:8", ["const:47dbf0:8", "const:4:8"]]
+ 0047dbf0 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047b9c0 bytes 08761f94
+ 0047dbf0 bytes c47b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c725d86e155f283c65130276f644c4c0"></a>

### [`0047bb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md) → [`0047dd6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047dd6c.md) FUN_0047dd6c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b2d738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d738.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00b31074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b31/00b31074.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047bb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb74) · [`0047bb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb88) · [`0047bb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047bb3c.md#insn-0047bb90)
- 新版 [`0047dda4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047dd6c.md#insn-0047dda4) · [`0047ddb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047dd6c.md#insn-0047ddb8) · [`0047ddc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047dd6c.md#insn-0047ddc0)

~~~diff
- 0047bb74 ["INT_ADD", "register:40f0:8", ["const:47bb74:8", "const:4:8"]]
- 0047bb74 ["CALL", null, ["callee:00c58950:8"]]
+ 0047dda4 ["INT_ADD", "register:40f0:8", ["const:47dda4:8", "const:4:8"]]
+ 0047dda4 ["CALL", null, ["callee:00c58950:8"]]
- 0047bb74 bytes 2b651f94
+ 0047dda4 bytes eb6a1f94
- 0047bb88 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047bb88 ["INT_ADD", "register:40f0:8", ["const:47bb88:8", "const:4:8"]]
- 0047bb88 ["CALLIND", null, ["register:0:8"]]
+ 0047ddb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047ddb8 ["INT_ADD", "register:40f0:8", ["const:47ddb8:8", "const:4:8"]]
+ 0047ddb8 ["CALLIND", null, ["register:0:8"]]
- 0047bb88 bytes 00013fd6
+ 0047ddb8 bytes 00013fd6
- 0047bb90 ["INT_ADD", "register:40f0:8", ["const:47bb90:8", "const:4:8"]]
- 0047bb90 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0047ddc0 ["INT_ADD", "register:40f0:8", ["const:47ddc0:8", "const:4:8"]]
+ 0047ddc0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047bb90 bytes 88751f94
+ 0047ddc0 bytes 447b1f94
~~~


<a id="compare-16f3ca8f6b2e325ffe20725c138575a0"></a>

### [`0047ccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md) → [`0047ef08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047ef08.md) FUN_0047ef08

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 27件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) [`006316f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316f4.md) [`00633114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633114.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0047dbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047dbd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`0047e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e5e8.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00615498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00615/00615498.md) [`0063373c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00633/0063373c.md) [`0063515c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/0063515c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0047fe00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fe00.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047cd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd2c) · [`0047cd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd3c) · [`0047cd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047ccd8.md#insn-0047cd6c)
- 新版 [`0047ef5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047ef08.md#insn-0047ef5c) · [`0047ef6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047ef08.md#insn-0047ef6c) · [`0047ef9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047ef08.md#insn-0047ef9c)

~~~diff
- 0047cd2c ["INT_ADD", "register:40f0:8", ["const:47cd2c:8", "const:4:8"]]
- 0047cd2c ["CALL", null, ["callee:0043e0c0:8"]]
+ 0047ef5c ["INT_ADD", "register:40f0:8", ["const:47ef5c:8", "const:4:8"]]
+ 0047ef5c ["CALL", null, ["callee:0043e0c0:8"]]
- 0047cd2c bytes 59fcfe97
+ 0047ef5c bytes 59fcfe97
- 0047cd3c ["INT_ADD", "register:40f0:8", ["const:47cd3c:8", "const:4:8"]]
- 0047cd3c ["CALL", null, ["callee:0043e0c0:8"]]
+ 0047ef6c ["INT_ADD", "register:40f0:8", ["const:47ef6c:8", "const:4:8"]]
+ 0047ef6c ["CALL", null, ["callee:0043e0c0:8"]]
- 0047cd3c bytes 55fcfe97
+ 0047ef6c bytes 55fcfe97
- 0047cd6c ["INT_ADD", "register:40f0:8", ["const:47cd6c:8", "const:4:8"]]
- 0047cd6c ["CALL", null, ["callee:0047fe00:8"]]
+ 0047ef9c ["INT_ADD", "register:40f0:8", ["const:47ef9c:8", "const:4:8"]]
+ 0047ef9c ["CALL", null, ["callee:0047fe00:8"]]
- 0047cd6c bytes 99030094
+ 0047ef9c bytes 99030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-25eb8b9b0d66c31cdf4ccf9d4b460df9"></a>

### [`0047cdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md) → [`0047f02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f02c.md) FUN_0047f02c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 26件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) [`005e71fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e7/005e71fc.md) [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0064e77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064e/0064e77c.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 27件 [`0047e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e5e8.md) [`005e9414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e9/005e9414.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`006507c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00650/006507c8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047cf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf2c) · [`0047cf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf4c) · [`0047cf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047cdfc.md#insn-0047cf60)
- 新版 [`0047f15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f02c.md#insn-0047f15c) · [`0047f17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f02c.md#insn-0047f17c) · [`0047f190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f02c.md#insn-0047f190)

~~~diff
- 0047cf2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047cf2c ["INT_ADD", "register:40f0:8", ["const:47cf2c:8", "const:4:8"]]
- 0047cf2c ["CALLIND", null, ["register:0:8"]]
+ 0047f15c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f15c ["INT_ADD", "register:40f0:8", ["const:47f15c:8", "const:4:8"]]
+ 0047f15c ["CALLIND", null, ["register:0:8"]]
- 0047cf2c bytes 00013fd6
+ 0047f15c bytes 00013fd6
- 0047cf4c ["INT_ADD", "register:40f0:8", ["const:47cf4c:8", "const:4:8"]]
- 0047cf4c ["CALL", null, ["callee:00c58950:8"]]
+ 0047f17c ["INT_ADD", "register:40f0:8", ["const:47f17c:8", "const:4:8"]]
+ 0047f17c ["CALL", null, ["callee:00c58950:8"]]
- 0047cf4c bytes 35601f94
+ 0047f17c bytes f5651f94
- 0047cf60 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047cf60 ["INT_ADD", "register:40f0:8", ["const:47cf60:8", "const:4:8"]]
- 0047cf60 ["CALLIND", null, ["register:0:8"]]
+ 0047f190 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f190 ["INT_ADD", "register:40f0:8", ["const:47f190:8", "const:4:8"]]
+ 0047f190 ["CALLIND", null, ["register:0:8"]]
- 0047cf60 bytes 00013fd6
+ 0047f190 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68aa9786cd108869491f012885140796"></a>

### [`0047d098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md) → [`0047f2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f2c8.md) FUN_0047f2c8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0047e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e5e8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0c4) · [`0047d0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0d8) · [`0047d0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d098.md#insn-0047d0e0)
- 新版 [`0047f2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f2c8.md#insn-0047f2f4) · [`0047f308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f2c8.md#insn-0047f308) · [`0047f310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f2c8.md#insn-0047f310)

~~~diff
- 0047d0c4 ["INT_ADD", "register:40f0:8", ["const:47d0c4:8", "const:4:8"]]
- 0047d0c4 ["CALL", null, ["callee:00c58950:8"]]
+ 0047f2f4 ["INT_ADD", "register:40f0:8", ["const:47f2f4:8", "const:4:8"]]
+ 0047f2f4 ["CALL", null, ["callee:00c58950:8"]]
- 0047d0c4 bytes d75f1f94
+ 0047f2f4 bytes 97651f94
- 0047d0d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d0d8 ["INT_ADD", "register:40f0:8", ["const:47d0d8:8", "const:4:8"]]
- 0047d0d8 ["CALLIND", null, ["register:0:8"]]
+ 0047f308 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f308 ["INT_ADD", "register:40f0:8", ["const:47f308:8", "const:4:8"]]
+ 0047f308 ["CALLIND", null, ["register:0:8"]]
- 0047d0d8 bytes 00013fd6
+ 0047f308 bytes 00013fd6
- 0047d0e0 ["INT_ADD", "register:40f0:8", ["const:47d0e0:8", "const:4:8"]]
- 0047d0e0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0047f310 ["INT_ADD", "register:40f0:8", ["const:47f310:8", "const:4:8"]]
+ 0047f310 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047d0e0 bytes 34701f94
+ 0047f310 bytes f0751f94
~~~


<a id="compare-83916d8d5dfe8e860a0778387024e049"></a>

### [`0047d0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md) → [`0047f324`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f324.md) FUN_0047f324

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0047e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e5e8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md#insn-0047d110) · [`0047d130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d0f4.md#insn-0047d130)
- 新版 [`0047f340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f324.md#insn-0047f340) · [`0047f360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f324.md#insn-0047f360)

~~~diff
- 0047d110 ["INT_ADD", "register:40f0:8", ["const:47d110:8", "const:4:8"]]
- 0047d110 ["CALL", null, ["callee:00c58950:8"]]
+ 0047f340 ["INT_ADD", "register:40f0:8", ["const:47f340:8", "const:4:8"]]
+ 0047f340 ["CALL", null, ["callee:00c58950:8"]]
- 0047d110 bytes c45f1f94
+ 0047f340 bytes 84651f94
- 0047d130 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d130 ["INT_ADD", "register:40f0:8", ["const:47d130:8", "const:4:8"]]
- 0047d130 ["CALLIND", null, ["register:0:8"]]
+ 0047f360 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f360 ["INT_ADD", "register:40f0:8", ["const:47f360:8", "const:4:8"]]
+ 0047f360 ["CALLIND", null, ["register:0:8"]]
- 0047d130 bytes 00013fd6
+ 0047f360 bytes 00013fd6
~~~


<a id="compare-f2e54004b518433ea70c62891abf4277"></a>

### [`0047d198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md) → [`0047f3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md) FUN_0047f3c8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`00616b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616b1c.md) [`006ff72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ff72c.md) [`007fe478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe478.md) [`00855768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00855/00855768.md) [`008932cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00893/008932cc.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 6件 [`00618b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/00618b68.md) [`007017f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/007017f4.md) [`00800af8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800af8.md) [`00857ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/00857ec0.md) [`00895aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00895/00895aa8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d1c8) · [`0047d220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d220) · [`0047d240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d198.md#insn-0047d240)
- 新版 [`0047f3f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md#insn-0047f3f8) · [`0047f450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md#insn-0047f450) · [`0047f470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f3c8.md#insn-0047f470)

~~~diff
- 0047d1c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d1c8 ["INT_ADD", "register:40f0:8", ["const:47d1c8:8", "const:4:8"]]
- 0047d1c8 ["CALLIND", null, ["register:0:8"]]
+ 0047f3f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f3f8 ["INT_ADD", "register:40f0:8", ["const:47f3f8:8", "const:4:8"]]
+ 0047f3f8 ["CALLIND", null, ["register:0:8"]]
- 0047d1c8 bytes 00013fd6
+ 0047f3f8 bytes 00013fd6
- 0047d220 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d220 ["INT_ADD", "register:40f0:8", ["const:47d220:8", "const:4:8"]]
- 0047d220 ["CALLIND", null, ["register:0:8"]]
+ 0047f450 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f450 ["INT_ADD", "register:40f0:8", ["const:47f450:8", "const:4:8"]]
+ 0047f450 ["CALLIND", null, ["register:0:8"]]
- 0047d220 bytes 00013fd6
+ 0047f450 bytes 00013fd6
- 0047d240 ["INT_ADD", "register:40f0:8", ["const:47d240:8", "const:4:8"]]
- 0047d240 ["CALL", null, ["callee:00c58950:8"]]
+ 0047f470 ["INT_ADD", "register:40f0:8", ["const:47f470:8", "const:4:8"]]
+ 0047f470 ["CALL", null, ["callee:00c58950:8"]]
- 0047d240 bytes 785f1f94
+ 0047f470 bytes 38651f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-214aaa9f7ce7351ba2a12903febb839d"></a>

### [`0047d278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md) → [`0047f4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f4a8.md) FUN_0047f4a8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`00616d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/00616d50.md) [`006ffa54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ff/006ffa54.md) [`007fe6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fe/007fe6ec.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) · 呼出先 1件 [`0047c3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c3b8.md)
- 新版 呼出元 7件 [`005bcdc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bcdc4.md) [`00618d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00618/00618d9c.md) [`00701b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00701/00701b1c.md) [`00800d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00800/00800d6c.md) [`0085752c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00857/0085752c.md) · 呼出先 1件 [`0047e5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e5e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d278.md#insn-0047d2e0)
- 新版 [`0047f510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f4a8.md#insn-0047f510)

~~~diff
- 0047d2e0 ["INT_ADD", "register:40f0:8", ["const:47d2e0:8", "const:4:8"]]
- 0047d2e0 ["CALL", null, ["callee:0047e5e8:8"]]
+ 0047f510 ["INT_ADD", "register:40f0:8", ["const:47f510:8", "const:4:8"]]
+ 0047f510 ["CALL", null, ["callee:0047e5e8:8"]]
- 0047d2e0 bytes 36fcff97
+ 0047f510 bytes 36fcff97
~~~


<a id="compare-b7467407d74edabcfd3e51b7b0763c77"></a>

### [`0047d328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d328.md) → [`0047f558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f558.md) FUN_0047f558

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`008817a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00881/008817a8.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 3件 [`00883f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00883/00883f90.md) [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d328.md#insn-0047d39c) · [`0047d3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d328.md#insn-0047d3bc) · [`0047d3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d328.md#insn-0047d3d0)
- 新版 [`0047f5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f558.md#insn-0047f5cc) · [`0047f5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f558.md#insn-0047f5ec) · [`0047f600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f558.md#insn-0047f600)

~~~diff
- 0047d39c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d39c ["INT_ADD", "register:40f0:8", ["const:47d39c:8", "const:4:8"]]
- 0047d39c ["CALLIND", null, ["register:0:8"]]
+ 0047f5cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f5cc ["INT_ADD", "register:40f0:8", ["const:47f5cc:8", "const:4:8"]]
+ 0047f5cc ["CALLIND", null, ["register:0:8"]]
- 0047d39c bytes 00013fd6
+ 0047f5cc bytes 00013fd6
- 0047d3bc ["INT_ADD", "register:40f0:8", ["const:47d3bc:8", "const:4:8"]]
- 0047d3bc ["CALL", null, ["callee:00c58950:8"]]
+ 0047f5ec ["INT_ADD", "register:40f0:8", ["const:47f5ec:8", "const:4:8"]]
+ 0047f5ec ["CALL", null, ["callee:00c58950:8"]]
- 0047d3bc bytes 195f1f94
+ 0047f5ec bytes d9641f94
- 0047d3d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d3d0 ["INT_ADD", "register:40f0:8", ["const:47d3d0:8", "const:4:8"]]
- 0047d3d0 ["CALLIND", null, ["register:0:8"]]
+ 0047f600 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f600 ["INT_ADD", "register:40f0:8", ["const:47f600:8", "const:4:8"]]
+ 0047f600 ["CALLIND", null, ["register:0:8"]]
- 0047d3d0 bytes 00013fd6
+ 0047f600 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75a6aa530f2ffd5881334e705ca43cd1"></a>

### [`0047d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d48c.md) → [`0047f6bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f6bc.md) FUN_0047f6bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`009349ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00934/009349ec.md) [`009352c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009352c0.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 0件 
- 新版 呼出元 3件 [`009386b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/009386b4.md) [`00938f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00938/00938f88.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d48c.md#insn-0047d510)
- 新版 [`0047f740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f6bc.md#insn-0047f740)

~~~diff
- 0047d510 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047d510 ["INT_ADD", "register:40f0:8", ["const:47d510:8", "const:4:8"]]
- 0047d510 ["CALLIND", null, ["register:0:8"]]
+ 0047f740 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047f740 ["INT_ADD", "register:40f0:8", ["const:47f740:8", "const:4:8"]]
+ 0047f740 ["CALLIND", null, ["register:0:8"]]
- 0047d510 bytes 00013fd6
+ 0047f740 bytes 00013fd6
~~~


<a id="compare-44376b86784daa5d3526faf5c34f9ddc"></a>

### [`0047d5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d5ec.md) → [`0047f81c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f81c.md) FUN_0047f81c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0047d774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d774.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0047d4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d4b0.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0047f9a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f9a4.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d5ec.md#insn-0047d664) · [`0047d688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d5ec.md#insn-0047d688) · [`0047d6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d5ec.md#insn-0047d6b4)
- 新版 [`0047f894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f81c.md#insn-0047f894) · [`0047f8b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f81c.md#insn-0047f8b8) · [`0047f8e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f81c.md#insn-0047f8e4)

~~~diff
- 0047d664 ["INT_ADD", "register:40f0:8", ["const:47d664:8", "const:4:8"]]
- 0047d664 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047f894 ["INT_ADD", "register:40f0:8", ["const:47f894:8", "const:4:8"]]
+ 0047f894 ["CALL", null, ["callee:00c5cae0:8"]]
- 0047d664 bytes d76e1f94
+ 0047f894 bytes 93741f94
- 0047d688 ["INT_ADD", "register:40f0:8", ["const:47d688:8", "const:4:8"]]
- 0047d688 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0047f8b8 ["INT_ADD", "register:40f0:8", ["const:47f8b8:8", "const:4:8"]]
+ 0047f8b8 ["CALL", null, ["callee:00c5cce0:8"]]
- 0047d688 bytes 4e6f1f94
+ 0047f8b8 bytes 0a751f94
- 0047d6b4 ["INT_ADD", "register:40f0:8", ["const:47d6b4:8", "const:4:8"]]
- 0047d6b4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0047f8e4 ["INT_ADD", "register:40f0:8", ["const:47f8e4:8", "const:4:8"]]
+ 0047f8e4 ["CALL", null, ["callee:00c5cce0:8"]]
- 0047d6b4 bytes 436f1f94
+ 0047f8e4 bytes ff741f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f0aceb8ed288faddfe9e51a7013fb25"></a>

### [`0047d788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d788.md) → [`0047f9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f9b8.md) FUN_0047f9b8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b280.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0047d910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d910.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`0047d4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047d4b0.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0047fb40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb40.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d788.md#insn-0047d800) · [`0047d824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d788.md#insn-0047d824) · [`0047d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d788.md#insn-0047d850)
- 新版 [`0047fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f9b8.md#insn-0047fa30) · [`0047fa54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f9b8.md#insn-0047fa54) · [`0047fa80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047f9b8.md#insn-0047fa80)

~~~diff
- 0047d800 ["INT_ADD", "register:40f0:8", ["const:47d800:8", "const:4:8"]]
- 0047d800 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047fa30 ["INT_ADD", "register:40f0:8", ["const:47fa30:8", "const:4:8"]]
+ 0047fa30 ["CALL", null, ["callee:00c5cae0:8"]]
- 0047d800 bytes 706e1f94
+ 0047fa30 bytes 2c741f94
- 0047d824 ["INT_ADD", "register:40f0:8", ["const:47d824:8", "const:4:8"]]
- 0047d824 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0047fa54 ["INT_ADD", "register:40f0:8", ["const:47fa54:8", "const:4:8"]]
+ 0047fa54 ["CALL", null, ["callee:00c5cce0:8"]]
- 0047d824 bytes e76e1f94
+ 0047fa54 bytes a3741f94
- 0047d850 ["INT_ADD", "register:40f0:8", ["const:47d850:8", "const:4:8"]]
- 0047d850 ["CALL", null, ["callee:00c5cce0:8"]]
+ 0047fa80 ["INT_ADD", "register:40f0:8", ["const:47fa80:8", "const:4:8"]]
+ 0047fa80 ["CALL", null, ["callee:00c5cce0:8"]]
- 0047d850 bytes dc6e1f94
+ 0047fa80 bytes 98741f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb23090f90e38d48f4b68c03a365627e"></a>

### [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) → [`0047fb54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md) FUN_0047fb54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0047b87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md) [`0049b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b810.md) [`0049f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md) [`00810224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810224.md) [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`0047daac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047d/0047daac.md) [`0049da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049d/0049da40.md) [`004a1244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a1244.md) [`008128ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00812/008128ac.md) [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 3件 [`0047fc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fc58.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047d954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md#insn-0047d954) · [`0047da24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md#insn-0047da24)
- 新版 [`0047fb84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md#insn-0047fb84) · [`0047fc54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fb54.md#insn-0047fc54)

~~~diff
- 0047d954 ["INT_ADD", "register:40f0:8", ["const:47d954:8", "const:4:8"]]
- 0047d954 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0047fb84 ["INT_ADD", "register:40f0:8", ["const:47fb84:8", "const:4:8"]]
+ 0047fb84 ["CALL", null, ["callee:00c5cae0:8"]]
- 0047d954 bytes 1b6e1f94
+ 0047fb84 bytes d7731f94
- 0047da24 ["INT_ADD", "register:40f0:8", ["const:47da24:8", "const:4:8"]]
- 0047da24 ["CALL", null, ["callee:0047fc58:8"]]
+ 0047fc54 ["INT_ADD", "register:40f0:8", ["const:47fc54:8", "const:4:8"]]
+ 0047fc54 ["CALL", null, ["callee:0047fc58:8"]]
- 0047da24 bytes 01000094
+ 0047fc54 bytes 01000094
~~~


<a id="compare-6ce2aa7ca167d19b900c610069ee0c0e"></a>

### [`0047da94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da94.md) → [`0047fcc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fcc4.md) FUN_0047fcc4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047c150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047c/0047c150.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0047e380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047e/0047e380.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da94.md#insn-0047daec) · [`0047db08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da94.md#insn-0047db08) · [`0047db1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da94.md#insn-0047db1c)
- 新版 [`0047fd1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fcc4.md#insn-0047fd1c) · [`0047fd38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fcc4.md#insn-0047fd38) · [`0047fd4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0047f/0047fcc4.md#insn-0047fd4c)

~~~diff
- 0047daec ["COPY", "register:0:8", ["register:4040:8"]]
- 0047daec ["INT_ADD", "register:40f0:8", ["const:47daec:8", "const:4:8"]]
- 0047daec ["CALLIND", null, ["register:0:8"]]
+ 0047fd1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047fd1c ["INT_ADD", "register:40f0:8", ["const:47fd1c:8", "const:4:8"]]
+ 0047fd1c ["CALLIND", null, ["register:0:8"]]
- 0047daec bytes 00013fd6
+ 0047fd1c bytes 00013fd6
- 0047db08 ["INT_ADD", "register:40f0:8", ["const:47db08:8", "const:4:8"]]
- 0047db08 ["CALL", null, ["callee:00c58950:8"]]
+ 0047fd38 ["INT_ADD", "register:40f0:8", ["const:47fd38:8", "const:4:8"]]
+ 0047fd38 ["CALL", null, ["callee:00c58950:8"]]
- 0047db08 bytes 465d1f94
+ 0047fd38 bytes 06631f94
- 0047db1c ["COPY", "register:0:8", ["register:4040:8"]]
- 0047db1c ["INT_ADD", "register:40f0:8", ["const:47db1c:8", "const:4:8"]]
- 0047db1c ["CALLIND", null, ["register:0:8"]]
+ 0047fd4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0047fd4c ["INT_ADD", "register:40f0:8", ["const:47fd4c:8", "const:4:8"]]
+ 0047fd4c ["CALLIND", null, ["register:0:8"]]
- 0047db1c bytes 00013fd6
+ 0047fd4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-af27e973521c9e725b76fb5b2f0766eb"></a>

### [`0047f054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f054.md) → [`00481284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481284.md) FUN_00481284

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0047fa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59810.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00481c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c74.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f054.md#insn-0047f080) · [`0047f098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f054.md#insn-0047f098) · [`0047f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f054.md#insn-0047f0a0)
- 新版 [`004812b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481284.md#insn-004812b0) · [`004812c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481284.md#insn-004812c8) · [`004812d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481284.md#insn-004812d0)

~~~diff
- 0047f080 ["INT_ADD", "register:40f0:8", ["const:47f080:8", "const:4:8"]]
- 0047f080 ["CALL", null, ["callee:00481c74:8"]]
+ 004812b0 ["INT_ADD", "register:40f0:8", ["const:4812b0:8", "const:4:8"]]
+ 004812b0 ["CALL", null, ["callee:00481c74:8"]]
- 0047f080 bytes 71020094
+ 004812b0 bytes 71020094
- 0047f098 ["INT_ADD", "register:40f0:8", ["const:47f098:8", "const:4:8"]]
- 0047f098 ["CALL", null, ["callee:00c5d130:8"]]
+ 004812c8 ["INT_ADD", "register:40f0:8", ["const:4812c8:8", "const:4:8"]]
+ 004812c8 ["CALL", null, ["callee:00c5d130:8"]]
- 0047f098 bytes de691f94
+ 004812c8 bytes 9a6f1f94
- 0047f0a0 ["INT_ADD", "register:40f0:8", ["const:47f0a0:8", "const:4:8"]]
- 0047f0a0 ["CALL", null, ["callee:00c5d130:8"]]
+ 004812d0 ["INT_ADD", "register:40f0:8", ["const:4812d0:8", "const:4:8"]]
+ 004812d0 ["CALL", null, ["callee:00c5d130:8"]]
- 0047f0a0 bytes dc691f94
+ 004812d0 bytes 986f1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88ad89a24eaf33e77be67946ec425ac0"></a>

### [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) → [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) FUN_00481354

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 207件 [`0047e57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e57c.md) [`005ba710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba710.md) [`005c465c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c465c.md) [`005cc5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005cc5b4.md) [`005e1fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1fb8.md) · 呼出先 4件 [`0047f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md) [`0047f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md) [`00497fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 207件 [`004807ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/004807ac.md) [`005bc93c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc93c.md) [`005c6888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6888.md) [`005ce7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ce/005ce7e0.md) [`005e41d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005e4/005e41d8.md) · 呼出先 4件 [`004813a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md) [`00481450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md) [`0049a21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0049a/0049a21c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md#insn-0047f144) · [`0047f14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md#insn-0047f14c) · [`0047f158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md#insn-0047f158)
- 新版 [`00481374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md#insn-00481374) · [`0048137c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md#insn-0048137c) · [`00481388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md#insn-00481388)

~~~diff
- 0047f144 ["INT_ADD", "register:40f0:8", ["const:47f144:8", "const:4:8"]]
- 0047f144 ["CALL", null, ["callee:0049a21c:8"]]
+ 00481374 ["INT_ADD", "register:40f0:8", ["const:481374:8", "const:4:8"]]
+ 00481374 ["CALL", null, ["callee:0049a21c:8"]]
- 0047f144 bytes aa630094
+ 00481374 bytes aa630094
- 0047f14c ["INT_ADD", "register:40f0:8", ["const:47f14c:8", "const:4:8"]]
- 0047f14c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0048137c ["INT_ADD", "register:40f0:8", ["const:48137c:8", "const:4:8"]]
+ 0048137c ["CALL", null, ["callee:00c5cb00:8"]]
- 0047f14c bytes 25681f94
+ 0048137c bytes e16d1f94
- 0047f158 ["INT_ADD", "register:40f0:8", ["const:47f158:8", "const:4:8"]]
- 0047f158 ["CALL", null, ["callee:004813a0:8"]]
+ 00481388 ["INT_ADD", "register:40f0:8", ["const:481388:8", "const:4:8"]]
+ 00481388 ["CALL", null, ["callee:004813a0:8"]]
- 0047f158 bytes 06000094
+ 00481388 bytes 06000094
~~~


<a id="compare-a52fcd1a1c38745379b226e9256efa8a"></a>

### [`0047f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md) → [`004813a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md) FUN_004813a0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0047f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md) · 呼出先 3件 [`0047f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`004813a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md) · 呼出先 3件 [`004813a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md#insn-0047f18c) · [`0047f198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md#insn-0047f198) · [`0047f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f170.md#insn-0047f1a4)
- 新版 [`004813bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md#insn-004813bc) · [`004813c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md#insn-004813c8) · [`004813d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004813a0.md#insn-004813d4)

~~~diff
- 0047f18c ["INT_ADD", "register:40f0:8", ["const:47f18c:8", "const:4:8"]]
- 0047f18c ["CALL", null, ["local:b0:8"]]
+ 004813bc ["INT_ADD", "register:40f0:8", ["const:4813bc:8", "const:4:8"]]
+ 004813bc ["CALL", null, ["local:b0:8"]]
- 0047f18c bytes f9ffff97
+ 004813bc bytes f9ffff97
- 0047f198 ["INT_ADD", "register:40f0:8", ["const:47f198:8", "const:4:8"]]
- 0047f198 ["CALL", null, ["local:b0:8"]]
+ 004813c8 ["INT_ADD", "register:40f0:8", ["const:4813c8:8", "const:4:8"]]
+ 004813c8 ["CALL", null, ["local:b0:8"]]
- 0047f198 bytes f6ffff97
+ 004813c8 bytes f6ffff97
- 0047f1a4 ["INT_ADD", "register:40f0:8", ["const:47f1a4:8", "const:4:8"]]
- 0047f1a4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 004813d4 ["INT_ADD", "register:40f0:8", ["const:4813d4:8", "const:4:8"]]
+ 004813d4 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047f1a4 bytes 03681f94
+ 004813d4 bytes bf6d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd7c94700911970c1d848e667c86bb45"></a>

### [`0047f1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f1dc.md) → [`0048140c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/0048140c.md) FUN_0048140c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f1dc.md#insn-0047f1f8)
- 新版 [`00481428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/0048140c.md#insn-00481428)

~~~diff
- 0047f1f8 ["INT_ADD", "register:40f0:8", ["const:47f1f8:8", "const:4:8"]]
- 0047f1f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00481428 ["INT_ADD", "register:40f0:8", ["const:481428:8", "const:4:8"]]
+ 00481428 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047f1f8 bytes fa671f94
+ 00481428 bytes b66d1f94
~~~


<a id="compare-edb69539661303718c14bfea9225f9e9"></a>

### [`0047f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md) → [`00481450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md) FUN_00481450

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047f124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f124.md) [`0047f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md) · 呼出先 3件 [`0047f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00481354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481354.md) [`00481450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md) · 呼出先 3件 [`00481450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md#insn-0047f23c) · [`0047f248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md#insn-0047f248) · [`0047f254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f220.md#insn-0047f254)
- 新版 [`0048146c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md#insn-0048146c) · [`00481478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md#insn-00481478) · [`00481484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481450.md#insn-00481484)

~~~diff
- 0047f23c ["INT_ADD", "register:40f0:8", ["const:47f23c:8", "const:4:8"]]
- 0047f23c ["CALL", null, ["local:b0:8"]]
+ 0048146c ["INT_ADD", "register:40f0:8", ["const:48146c:8", "const:4:8"]]
+ 0048146c ["CALL", null, ["local:b0:8"]]
- 0047f23c bytes f9ffff97
+ 0048146c bytes f9ffff97
- 0047f248 ["INT_ADD", "register:40f0:8", ["const:47f248:8", "const:4:8"]]
- 0047f248 ["CALL", null, ["local:b0:8"]]
+ 00481478 ["INT_ADD", "register:40f0:8", ["const:481478:8", "const:4:8"]]
+ 00481478 ["CALL", null, ["local:b0:8"]]
- 0047f248 bytes f6ffff97
+ 00481478 bytes f6ffff97
- 0047f254 ["INT_ADD", "register:40f0:8", ["const:47f254:8", "const:4:8"]]
- 0047f254 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00481484 ["INT_ADD", "register:40f0:8", ["const:481484:8", "const:4:8"]]
+ 00481484 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047f254 bytes d7671f94
+ 00481484 bytes 936d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-85cfbff520c7da4ce4ad8fbfc87535ea"></a>

### [`0047f27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f27c.md) → [`004814ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004814ac.md) FUN_004814ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f27c.md#insn-0047f2e8) · [`0047f344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f27c.md#insn-0047f344)
- 新版 [`00481518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004814ac.md#insn-00481518) · [`00481574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004814ac.md#insn-00481574)

~~~diff
- 0047f2e8 ["INT_ADD", "register:40f0:8", ["const:47f2e8:8", "const:4:8"]]
- 0047f2e8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481518 ["INT_ADD", "register:40f0:8", ["const:481518:8", "const:4:8"]]
+ 00481518 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f2e8 bytes 26681f94
+ 00481518 bytes e26d1f94
- 0047f344 ["INT_ADD", "register:40f0:8", ["const:47f344:8", "const:4:8"]]
- 0047f344 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481574 ["INT_ADD", "register:40f0:8", ["const:481574:8", "const:4:8"]]
+ 00481574 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f344 bytes 0f681f94
+ 00481574 bytes cb6d1f94
~~~


<a id="compare-5790a0feac9de65e5f67ffaf71e71951"></a>

### [`0047f3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f3cc.md) → [`004815fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004815fc.md) FUN_004815fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047f3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f3c0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004815f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004815f0.md) · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f3cc.md#insn-0047f3ec) · [`0047f400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f3cc.md#insn-0047f400) · [`0047f408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f3cc.md#insn-0047f408)
- 新版 [`0048161c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004815fc.md#insn-0048161c) · [`00481630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004815fc.md#insn-00481630) · [`00481638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004815fc.md#insn-00481638)

~~~diff
- 0047f3ec ["INT_ADD", "register:40f0:8", ["const:47f3ec:8", "const:4:8"]]
- 0047f3ec ["CALL", null, ["callee:00c58950:8"]]
+ 0048161c ["INT_ADD", "register:40f0:8", ["const:48161c:8", "const:4:8"]]
+ 0048161c ["CALL", null, ["callee:00c58950:8"]]
- 0047f3ec bytes 0d571f94
+ 0048161c bytes cd5c1f94
- 0047f400 ["COPY", "register:0:8", ["register:4040:8"]]
- 0047f400 ["INT_ADD", "register:40f0:8", ["const:47f400:8", "const:4:8"]]
- 0047f400 ["CALLIND", null, ["register:0:8"]]
+ 00481630 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00481630 ["INT_ADD", "register:40f0:8", ["const:481630:8", "const:4:8"]]
+ 00481630 ["CALLIND", null, ["register:0:8"]]
- 0047f400 bytes 00013fd6
+ 00481630 bytes 00013fd6
- 0047f408 ["INT_ADD", "register:40f0:8", ["const:47f408:8", "const:4:8"]]
- 0047f408 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00481638 ["INT_ADD", "register:40f0:8", ["const:481638:8", "const:4:8"]]
+ 00481638 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047f408 bytes 6a671f94
+ 00481638 bytes 266d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c162b165bbda104f171fd992b097ea4"></a>

### [`0047f4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f4bc.md) → [`004816ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004816ec.md) FUN_004816ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047e97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047e97c.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00480bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480bac.md) [`006357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/006357bc.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f4bc.md#insn-0047f540) · [`0047f56c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f4bc.md#insn-0047f56c)
- 新版 [`00481770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004816ec.md#insn-00481770) · [`0048179c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004816ec.md#insn-0048179c)

~~~diff
- 0047f540 ["INT_ADD", "register:40f0:8", ["const:47f540:8", "const:4:8"]]
- 0047f540 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481770 ["INT_ADD", "register:40f0:8", ["const:481770:8", "const:4:8"]]
+ 00481770 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f540 bytes 90671f94
+ 00481770 bytes 4c6d1f94
- 0047f56c ["INT_ADD", "register:40f0:8", ["const:47f56c:8", "const:4:8"]]
- 0047f56c ["CALL", null, ["callee:00c5cca0:8"]]
+ 0048179c ["INT_ADD", "register:40f0:8", ["const:48179c:8", "const:4:8"]]
+ 0048179c ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f56c bytes 85671f94
+ 0048179c bytes 416d1f94
~~~


<a id="compare-ecfe6ab24f841a3cf4052f15dca0313e"></a>

### [`0047f5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md) → [`004817f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md) FUN_004817f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`0047f7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) · 呼出先 3件 [`0047f6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f6cc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`004819fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md) [`00635c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/00635c2c.md) · 呼出先 3件 [`004818fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004818fc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md#insn-0047f634) · [`0047f664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md#insn-0047f664) · [`0047f694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md#insn-0047f694)
- 新版 [`00481864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md#insn-00481864) · [`00481894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md#insn-00481894) · [`004818c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md#insn-004818c4)

~~~diff
- 0047f634 ["INT_ADD", "register:40f0:8", ["const:47f634:8", "const:4:8"]]
- 0047f634 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481864 ["INT_ADD", "register:40f0:8", ["const:481864:8", "const:4:8"]]
+ 00481864 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f634 bytes 53671f94
+ 00481864 bytes 0f6d1f94
- 0047f664 ["INT_ADD", "register:40f0:8", ["const:47f664:8", "const:4:8"]]
- 0047f664 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481894 ["INT_ADD", "register:40f0:8", ["const:481894:8", "const:4:8"]]
+ 00481894 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f664 bytes 47671f94
+ 00481894 bytes 036d1f94
- 0047f694 ["INT_ADD", "register:40f0:8", ["const:47f694:8", "const:4:8"]]
- 0047f694 ["CALL", null, ["callee:004818fc:8"]]
+ 004818c4 ["INT_ADD", "register:40f0:8", ["const:4818c4:8", "const:4:8"]]
+ 004818c4 ["CALL", null, ["callee:004818fc:8"]]
- 0047f694 bytes 0e000094
+ 004818c4 bytes 0e000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68d5f288904199341fad01a74ad12c5e"></a>

### [`0047f6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f6cc.md) → [`004818fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004818fc.md) FUN_004818fc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0047f5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`004817f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f6cc.md#insn-0047f738) · [`0047f768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f6cc.md#insn-0047f768)
- 新版 [`00481968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004818fc.md#insn-00481968) · [`00481998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004818fc.md#insn-00481998)

~~~diff
- 0047f738 ["INT_ADD", "register:40f0:8", ["const:47f738:8", "const:4:8"]]
- 0047f738 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481968 ["INT_ADD", "register:40f0:8", ["const:481968:8", "const:4:8"]]
+ 00481968 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f738 bytes 12671f94
+ 00481968 bytes ce6c1f94
- 0047f768 ["INT_ADD", "register:40f0:8", ["const:47f768:8", "const:4:8"]]
- 0047f768 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00481998 ["INT_ADD", "register:40f0:8", ["const:481998:8", "const:4:8"]]
+ 00481998 ["CALL", null, ["callee:00c5cca0:8"]]
- 0047f768 bytes 06671f94
+ 00481998 bytes c26c1f94
~~~


<a id="compare-e63e87e1b78e0fcc7f64142167f7eda1"></a>

### [`0047f7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md) → [`004819fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md) FUN_004819fc

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0047f5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f5c0.md) [`0047f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f8fc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00480e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00480/00480e7c.md) [`00635c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00635/00635c2c.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`004817f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004817f0.md) [`00481b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481b2c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md#insn-0047f834) · [`0047f848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md#insn-0047f848) · [`0047f878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md#insn-0047f878)
- 新版 [`00481a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md#insn-00481a64) · [`00481a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md#insn-00481a78) · [`00481aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md#insn-00481aa8)

~~~diff
- 0047f834 ["INT_ADD", "register:40f0:8", ["const:47f834:8", "const:4:8"]]
- 0047f834 ["CALL", null, ["callee:004817f0:8"]]
+ 00481a64 ["INT_ADD", "register:40f0:8", ["const:481a64:8", "const:4:8"]]
+ 00481a64 ["CALL", null, ["callee:004817f0:8"]]
- 0047f834 bytes 63ffff97
+ 00481a64 bytes 63ffff97
- 0047f848 ["INT_ADD", "register:40f0:8", ["const:47f848:8", "const:4:8"]]
- 0047f848 ["CALL", null, ["callee:004817f0:8"]]
+ 00481a78 ["INT_ADD", "register:40f0:8", ["const:481a78:8", "const:4:8"]]
+ 00481a78 ["CALL", null, ["callee:004817f0:8"]]
- 0047f848 bytes 5effff97
+ 00481a78 bytes 5effff97
- 0047f878 ["INT_ADD", "register:40f0:8", ["const:47f878:8", "const:4:8"]]
- 0047f878 ["CALL", null, ["callee:00481b2c:8"]]
+ 00481aa8 ["INT_ADD", "register:40f0:8", ["const:481aa8:8", "const:4:8"]]
+ 00481aa8 ["CALL", null, ["callee:00481b2c:8"]]
- 0047f878 bytes 21000094
+ 00481aa8 bytes 21000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-435cb42241c85c75effaf2e083d1dcb3"></a>

### [`0047f8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f8fc.md) → [`00481b2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481b2c.md) FUN_00481b2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0047f7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f7cc.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`004819fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/004819fc.md) · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047f91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f8fc.md#insn-0047f91c) · [`0047f954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f8fc.md#insn-0047f954) · [`0047f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f8fc.md#insn-0047f980)
- 新版 [`00481b4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481b2c.md#insn-00481b4c) · [`00481b84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481b2c.md#insn-00481b84) · [`00481bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481b2c.md#insn-00481bb0)

~~~diff
- 0047f91c ["INT_ADD", "register:40f0:8", ["const:47f91c:8", "const:4:8"]]
- 0047f91c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00481b4c ["INT_ADD", "register:40f0:8", ["const:481b4c:8", "const:4:8"]]
+ 00481b4c ["CALL", null, ["callee:00c5cae0:8"]]
- 0047f91c bytes 29661f94
+ 00481b4c bytes e56b1f94
- 0047f954 ["INT_ADD", "register:40f0:8", ["const:47f954:8", "const:4:8"]]
- 0047f954 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00481b84 ["INT_ADD", "register:40f0:8", ["const:481b84:8", "const:4:8"]]
+ 00481b84 ["CALL", null, ["callee:0043e0c0:8"]]
- 0047f954 bytes 4ff1fe97
+ 00481b84 bytes 4ff1fe97
- 0047f980 ["INT_ADD", "register:40f0:8", ["const:47f980:8", "const:4:8"]]
- 0047f980 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00481bb0 ["INT_ADD", "register:40f0:8", ["const:481bb0:8", "const:4:8"]]
+ 00481bb0 ["CALL", null, ["callee:0043e0c0:8"]]
- 0047f980 bytes 44f1fe97
+ 00481bb0 bytes 44f1fe97
~~~


<a id="compare-c11d7ac1299a02da2e00976cfa61ee36"></a>

### [`0047f9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f9dc.md) → [`00481c0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c0c.md) FUN_00481c0c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047fa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f9dc.md#insn-0047fa04) · [`0047fa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f9dc.md#insn-0047fa14) · [`0047fa24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047f9dc.md#insn-0047fa24)
- 新版 [`00481c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c0c.md#insn-00481c34) · [`00481c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c0c.md#insn-00481c44) · [`00481c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c0c.md#insn-00481c54)

~~~diff
- 0047fa04 ["INT_ADD", "register:40f0:8", ["const:47fa04:8", "const:4:8"]]
- 0047fa04 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00481c34 ["INT_ADD", "register:40f0:8", ["const:481c34:8", "const:4:8"]]
+ 00481c34 ["CALL", null, ["callee:00c5cad0:8"]]
- 0047fa04 bytes eb651f94
+ 00481c34 bytes a76b1f94
- 0047fa14 ["INT_ADD", "register:40f0:8", ["const:47fa14:8", "const:4:8"]]
- 0047fa14 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00481c44 ["INT_ADD", "register:40f0:8", ["const:481c44:8", "const:4:8"]]
+ 00481c44 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047fa14 bytes f3651f94
+ 00481c44 bytes af6b1f94
- 0047fa24 ["INT_ADD", "register:40f0:8", ["const:47fa24:8", "const:4:8"]]
- 0047fa24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00481c54 ["INT_ADD", "register:40f0:8", ["const:481c54:8", "const:4:8"]]
+ 00481c54 ["CALL", null, ["callee:00c5cb00:8"]]
- 0047fa24 bytes ef651f94
+ 00481c54 bytes ab6b1f94
~~~


<a id="compare-8c8774a92c6cefc14df57776d49a744f"></a>

### [`0047fcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fcec.md) → [`00481f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481f1c.md) FUN_00481f1c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0047fa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fa44.md) · 呼出先 2件 [`00c59860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59860.md) [`00c59870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59870.md)
- 新版 呼出元 1件 [`00481c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481c74.md) · 呼出先 2件 [`00c5d180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d180.md) [`00c5d190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0047fcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fcec.md#insn-0047fcfc)
- 新版 [`00481f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481f1c.md#insn-00481f2c)

~~~diff
- 0047fcfc ["INT_ADD", "register:40f0:8", ["const:47fcfc:8", "const:4:8"]]
- 0047fcfc ["CALL", null, ["callee:00c5d180:8"]]
+ 00481f2c ["INT_ADD", "register:40f0:8", ["const:481f2c:8", "const:4:8"]]
+ 00481f2c ["CALL", null, ["callee:00c5d180:8"]]
- 0047fcfc bytes d9661f94
+ 00481f2c bytes 956c1f94
~~~


<a id="compare-c099e7a9b8350b9ed34e24f60046a018"></a>

### [`0047ffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047ffdc.md) → [`0048220c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/0048220c.md) FUN_0048220c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0047fb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047fb8c.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 1件 [`00481dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00481/00481dbc.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd80.md) [`00c5cd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd90.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047ffdc.md#insn-00480004) · [`00480014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047ffdc.md#insn-00480014) · [`00480030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047f/0047ffdc.md#insn-00480030)
- 新版 [`00482234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/0048220c.md#insn-00482234) · [`00482244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/0048220c.md#insn-00482244) · [`00482260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/0048220c.md#insn-00482260)

~~~diff
- 00480004 ["INT_ADD", "register:40f0:8", ["const:480004:8", "const:4:8"]]
- 00480004 ["CALL", null, ["callee:00c5cd80:8"]]
+ 00482234 ["INT_ADD", "register:40f0:8", ["const:482234:8", "const:4:8"]]
+ 00482234 ["CALL", null, ["callee:00c5cd80:8"]]
- 00480004 bytes 17651f94
+ 00482234 bytes d36a1f94
- 00480014 ["INT_ADD", "register:40f0:8", ["const:480014:8", "const:4:8"]]
- 00480014 ["CALL", null, ["callee:00c5cd90:8"]]
+ 00482244 ["INT_ADD", "register:40f0:8", ["const:482244:8", "const:4:8"]]
+ 00482244 ["CALL", null, ["callee:00c5cd90:8"]]
- 00480014 bytes 17651f94
+ 00482244 bytes d36a1f94
- 00480030 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480030 ["INT_ADD", "register:40f0:8", ["const:480030:8", "const:4:8"]]
- 00480030 ["CALLIND", null, ["register:0:8"]]
+ 00482260 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482260 ["INT_ADD", "register:40f0:8", ["const:482260:8", "const:4:8"]]
+ 00482260 ["CALLIND", null, ["register:0:8"]]
- 00480030 bytes 00013fd6
+ 00482260 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71b0fea77eeddc0c89f65d2a94c8f630"></a>

### [`004800a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004800a8.md) → [`004822d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004822d8.md) FUN_004822d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004800d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004800a8.md#insn-004800d0) · [`004800d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004800a8.md#insn-004800d8)
- 新版 [`00482300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004822d8.md#insn-00482300) · [`00482308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004822d8.md#insn-00482308)

~~~diff
- 004800d0 ["INT_ADD", "register:40f0:8", ["const:4800d0:8", "const:4:8"]]
- 004800d0 ["CALL", null, ["callee:00c5cda0:8"]]
+ 00482300 ["INT_ADD", "register:40f0:8", ["const:482300:8", "const:4:8"]]
+ 00482300 ["CALL", null, ["callee:00c5cda0:8"]]
- 004800d0 bytes ec641f94
+ 00482300 bytes a86a1f94
- 004800d8 ["INT_ADD", "register:40f0:8", ["const:4800d8:8", "const:4:8"]]
- 004800d8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00482308 ["INT_ADD", "register:40f0:8", ["const:482308:8", "const:4:8"]]
+ 00482308 ["CALL", null, ["callee:00c5cb00:8"]]
- 004800d8 bytes 42641f94
+ 00482308 bytes fe691f94
~~~


<a id="compare-fcc1876aa280d882bd0b53b4fbb104b9"></a>

### [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) → [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) FUN_004826b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 23件 [`005c0f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md) [`0066b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b764.md) [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) [`0072f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f13c.md) [`00732d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732d58.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 23件 [`005c31c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md) [`0066d7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d7b0.md) [`006dd564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md) [`00731258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731258.md) [`00734e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734e74.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004804b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md#insn-004804b4) · [`004804e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md#insn-004804e4)
- 新版 [`004826e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md#insn-004826e4) · [`00482714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md#insn-00482714)

~~~diff
- 004804b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004804b4 ["INT_ADD", "register:40f0:8", ["const:4804b4:8", "const:4:8"]]
- 004804b4 ["CALLIND", null, ["register:0:8"]]
+ 004826e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004826e4 ["INT_ADD", "register:40f0:8", ["const:4826e4:8", "const:4:8"]]
+ 004826e4 ["CALLIND", null, ["register:0:8"]]
- 004804b4 bytes 00013fd6
+ 004826e4 bytes 00013fd6
- 004804e4 ["INT_ADD", "register:40f0:8", ["const:4804e4:8", "const:4:8"]]
- 004804e4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00482714 ["INT_ADD", "register:40f0:8", ["const:482714:8", "const:4:8"]]
+ 00482714 ["CALL", null, ["callee:00c5cb30:8"]]
- 004804e4 bytes 4b631f94
+ 00482714 bytes 07691f94
~~~


<a id="compare-58e26c86a10178e3f569faf9ed87e7de"></a>

### [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) → [`00482718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md) FUN_00482718

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 27件 [`005c0f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md) [`00675f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f94.md) [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) [`00738bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738bc0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 27件 [`005c31c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c31c4.md) [`00677fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00677/00677fd8.md) [`006a6d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6d4c.md) [`006dd564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md) [`0073acd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073acd8.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md#insn-00480514) · [`00480544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md#insn-00480544)
- 新版 [`00482744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md#insn-00482744) · [`00482774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482718.md#insn-00482774)

~~~diff
- 00480514 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480514 ["INT_ADD", "register:40f0:8", ["const:480514:8", "const:4:8"]]
- 00480514 ["CALLIND", null, ["register:0:8"]]
+ 00482744 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482744 ["INT_ADD", "register:40f0:8", ["const:482744:8", "const:4:8"]]
+ 00482744 ["CALLIND", null, ["register:0:8"]]
- 00480514 bytes 00013fd6
+ 00482744 bytes 00013fd6
- 00480544 ["INT_ADD", "register:40f0:8", ["const:480544:8", "const:4:8"]]
- 00480544 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00482774 ["INT_ADD", "register:40f0:8", ["const:482774:8", "const:4:8"]]
+ 00482774 ["CALL", null, ["callee:00c5cb30:8"]]
- 00480544 bytes 33631f94
+ 00482774 bytes ef681f94
~~~


<a id="compare-9b408e138b9ff319dbaa34dab6d08c1f"></a>

### [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) → [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md) FUN_00482778

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 19件 [`0066bd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066bd6c.md) [`006a4d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a4/006a4d14.md) [`006dcb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006dc/006dcb5c.md) [`00738bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00738/00738bc0.md) [`007453a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/007453a0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 20件 [`0066ddb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066ddb8.md) [`006a6d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006a6/006a6d4c.md) [`006dec40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006de/006dec40.md) [`0073acd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0073a/0073acd8.md) [`007474b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/007474b4.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md#insn-00480574) · [`004805a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md#insn-004805a4)
- 新版 [`004827a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md#insn-004827a4) · [`004827d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md#insn-004827d4)

~~~diff
- 00480574 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480574 ["INT_ADD", "register:40f0:8", ["const:480574:8", "const:4:8"]]
- 00480574 ["CALLIND", null, ["register:0:8"]]
+ 004827a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004827a4 ["INT_ADD", "register:40f0:8", ["const:4827a4:8", "const:4:8"]]
+ 004827a4 ["CALLIND", null, ["register:0:8"]]
- 00480574 bytes 00013fd6
+ 004827a4 bytes 00013fd6
- 004805a4 ["INT_ADD", "register:40f0:8", ["const:4805a4:8", "const:4:8"]]
- 004805a4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004827d4 ["INT_ADD", "register:40f0:8", ["const:4827d4:8", "const:4:8"]]
+ 004827d4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004805a4 bytes 1b631f94
+ 004827d4 bytes d7681f94
~~~


<a id="compare-c4be5f0643d6fdfe551bd059018e69c9"></a>

### [`004805a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004805a8.md) → [`004827d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004827d8.md) FUN_004827d8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004805d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004805a8.md#insn-004805d4) · [`00480604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004805a8.md#insn-00480604)
- 新版 [`00482804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004827d8.md#insn-00482804) · [`00482834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004827d8.md#insn-00482834)

~~~diff
- 004805d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004805d4 ["INT_ADD", "register:40f0:8", ["const:4805d4:8", "const:4:8"]]
- 004805d4 ["CALLIND", null, ["register:0:8"]]
+ 00482804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482804 ["INT_ADD", "register:40f0:8", ["const:482804:8", "const:4:8"]]
+ 00482804 ["CALLIND", null, ["register:0:8"]]
- 004805d4 bytes 00013fd6
+ 00482804 bytes 00013fd6
- 00480604 ["INT_ADD", "register:40f0:8", ["const:480604:8", "const:4:8"]]
- 00480604 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00482834 ["INT_ADD", "register:40f0:8", ["const:482834:8", "const:4:8"]]
+ 00482834 ["CALL", null, ["callee:00c5cb30:8"]]
- 00480604 bytes 03631f94
+ 00482834 bytes bf681f94
~~~


<a id="compare-5e3180cbf829f02e1a57eb9660b417f2"></a>

### [`00480608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480608.md) → [`00482838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482838.md) FUN_00482838

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480608.md#insn-00480634) · [`00480664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480608.md#insn-00480664)
- 新版 [`00482864`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482838.md#insn-00482864) · [`00482894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482838.md#insn-00482894)

~~~diff
- 00480634 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480634 ["INT_ADD", "register:40f0:8", ["const:480634:8", "const:4:8"]]
- 00480634 ["CALLIND", null, ["register:0:8"]]
+ 00482864 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00482864 ["INT_ADD", "register:40f0:8", ["const:482864:8", "const:4:8"]]
+ 00482864 ["CALLIND", null, ["register:0:8"]]
- 00480634 bytes 00013fd6
+ 00482864 bytes 00013fd6
- 00480664 ["INT_ADD", "register:40f0:8", ["const:480664:8", "const:4:8"]]
- 00480664 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00482894 ["INT_ADD", "register:40f0:8", ["const:482894:8", "const:4:8"]]
+ 00482894 ["CALL", null, ["callee:00c5cb30:8"]]
- 00480664 bytes eb621f94
+ 00482894 bytes a7681f94
~~~


<a id="compare-7966e0b095cdfa7b390fed13af61dbed"></a>

### [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) → [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md) FUN_00482898

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 32件 [`005b9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md) [`0066b764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b764.md) [`006db480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006db/006db480.md) [`0072f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072f/0072f13c.md) [`00732d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00732/00732d58.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 32件 [`005bc07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005bc/005bc07c.md) [`0066d7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d7b0.md) [`006dd564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006dd/006dd564.md) [`00731258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00731/00731258.md) [`00734e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00734/00734e74.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00480694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md#insn-00480694) · [`004806c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md#insn-004806c8)
- 新版 [`004828c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md#insn-004828c4) · [`004828f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md#insn-004828f8)

~~~diff
- 00480694 ["COPY", "register:0:8", ["register:4040:8"]]
- 00480694 ["INT_ADD", "register:40f0:8", ["const:480694:8", "const:4:8"]]
- 00480694 ["CALLIND", null, ["register:0:8"]]
+ 004828c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004828c4 ["INT_ADD", "register:40f0:8", ["const:4828c4:8", "const:4:8"]]
+ 004828c4 ["CALLIND", null, ["register:0:8"]]
- 00480694 bytes 00013fd6
+ 004828c4 bytes 00013fd6
- 004806c8 ["INT_ADD", "register:40f0:8", ["const:4806c8:8", "const:4:8"]]
- 004806c8 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004828f8 ["INT_ADD", "register:40f0:8", ["const:4828f8:8", "const:4:8"]]
+ 004828f8 ["CALL", null, ["callee:00c5cb30:8"]]
- 004806c8 bytes d2621f94
+ 004828f8 bytes 8e681f94
~~~


