# v16.0.4 → v16.1.0 · 要調査の変更候補 (7)

[一覧の目次](README.md)

<a id="compare-9e80ce765e6ac9fccc1e90afba6a8c8a"></a>

### [`004ccacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md) → [`004cecfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004cecfc.md) _ZN5Botan17hex_decode_lockedERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5d730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ccb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb08) · [`004ccb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb1c) · [`004ccb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccacc.md#insn-004ccb34)
- 新版 [`004ced38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004cecfc.md#insn-004ced38) · [`004ced4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004cecfc.md#insn-004ced4c) · [`004ced64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004cecfc.md#insn-004ced64)

~~~diff
- 004ccb08 ["INT_ADD", "register:40f0:8", ["const:4ccb08:8", "const:4:8"]]
- 004ccb08 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004ced38 ["INT_ADD", "register:40f0:8", ["const:4ced38:8", "const:4:8"]]
+ 004ced38 ["CALL", null, ["callee:004b5aa8:8"]]
- 004ccb08 bytes 5c9bff97
+ 004ced38 bytes 5c9bff97
- 004ccb1c ["INT_ADD", "register:40f0:8", ["const:4ccb1c:8", "const:4:8"]]
- 004ccb1c ["CALL", null, ["callee:00c5d730:8"]]
+ 004ced4c ["INT_ADD", "register:40f0:8", ["const:4ced4c:8", "const:4:8"]]
+ 004ced4c ["CALL", null, ["callee:00c5d730:8"]]
- 004ccb1c bytes bd341e94
+ 004ced4c bytes 793a1e94
- 004ccb34 ["INT_ADD", "register:40f0:8", ["const:4ccb34:8", "const:4:8"]]
- 004ccb34 ["CALL", null, ["callee:00542a8c:8"]]
+ 004ced64 ["INT_ADD", "register:40f0:8", ["const:4ced64:8", "const:4:8"]]
+ 004ced64 ["CALL", null, ["callee:00542a8c:8"]]
- 004ccb34 bytes 4acf0194
+ 004ced64 bytes 4acf0194
~~~


<a id="compare-afe6bfb7499e4834a0b0e58b3e3139c7"></a>

### [`004ccb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md) → [`004ced9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ced9c.md) _ZN5Botan10hex_decodeEPKcmb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a480.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5dda0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dda0.md) · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ccbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbac) · [`004ccbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbc8) · [`004ccbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004ccb6c.md#insn-004ccbe0)
- 新版 [`004ceddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ced9c.md#insn-004ceddc) · [`004cedf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ced9c.md#insn-004cedf8) · [`004cee10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ced9c.md#insn-004cee10)

~~~diff
- 004ccbac ["INT_ADD", "register:40f0:8", ["const:4ccbac:8", "const:4:8"]]
- 004ccbac ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ceddc ["INT_ADD", "register:40f0:8", ["const:4ceddc:8", "const:4:8"]]
+ 004ceddc ["CALL", null, ["callee:00c5cae0:8"]]
- 004ccbac bytes 85311e94
+ 004ceddc bytes 41371e94
- 004ccbc8 ["INT_ADD", "register:40f0:8", ["const:4ccbc8:8", "const:4:8"]]
- 004ccbc8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004cedf8 ["INT_ADD", "register:40f0:8", ["const:4cedf8:8", "const:4:8"]]
+ 004cedf8 ["CALL", null, ["callee:00c5cce0:8"]]
- 004ccbc8 bytes fe311e94
+ 004cedf8 bytes ba371e94
- 004ccbe0 ["INT_ADD", "register:40f0:8", ["const:4ccbe0:8", "const:4:8"]]
- 004ccbe0 ["CALL", null, ["callee:00c5d730:8"]]
+ 004cee10 ["INT_ADD", "register:40f0:8", ["const:4cee10:8", "const:4:8"]]
+ 004cee10 ["CALL", null, ["callee:00c5d730:8"]]
- 004ccbe0 bytes 8c341e94
+ 004cee10 bytes 483a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf9f1be5e48233e8818921807756f835"></a>

### [`004cd4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md) → [`004cf6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf6e0.md) _ZN5Botan4HMAC5clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4b0.md) · 呼出先 2件 [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5ddd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5ddd0.md) · 呼出先 2件 [`00543118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543118.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4cc) · [`004cd4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4e4) · [`004cd4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd4b0.md#insn-004cd4f4)
- 新版 [`004cf6fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf6e0.md#insn-004cf6fc) · [`004cf714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf6e0.md#insn-004cf714) · [`004cf724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf6e0.md#insn-004cf724)

~~~diff
- 004cd4cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004cd4cc ["INT_ADD", "register:40f0:8", ["const:4cd4cc:8", "const:4:8"]]
- 004cd4cc ["CALLIND", null, ["register:0:8"]]
+ 004cf6fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cf6fc ["INT_ADD", "register:40f0:8", ["const:4cf6fc:8", "const:4:8"]]
+ 004cf6fc ["CALLIND", null, ["register:0:8"]]
- 004cd4cc bytes 00013fd6
+ 004cf6fc bytes 00013fd6
- 004cd4e4 ["INT_ADD", "register:40f0:8", ["const:4cd4e4:8", "const:4:8"]]
- 004cd4e4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004cf714 ["INT_ADD", "register:40f0:8", ["const:4cf714:8", "const:4:8"]]
+ 004cf714 ["CALL", null, ["callee:00c5cce0:8"]]
- 004cd4e4 bytes b72f1e94
+ 004cf714 bytes 73351e94
- 004cd4f4 ["INT_ADD", "register:40f0:8", ["const:4cd4f4:8", "const:4:8"]]
- 004cd4f4 ["CALL", null, ["callee:00543118:8"]]
+ 004cf724 ["INT_ADD", "register:40f0:8", ["const:4cf724:8", "const:4:8"]]
+ 004cf724 ["CALL", null, ["callee:00543118:8"]]
- 004cd4f4 bytes 7dce0194
+ 004cf724 bytes 7dce0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae054af306bf38d726254e1e95dd543e"></a>

### [`004cd64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md) → [`004cf87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf87c.md) _ZNK5Botan4HMAC5cloneEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5ddf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5ddf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd660) · [`004cd678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd678) · [`004cd684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd64c.md#insn-004cd684)
- 新版 [`004cf890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf87c.md#insn-004cf890) · [`004cf8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf87c.md#insn-004cf8a8) · [`004cf8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cf87c.md#insn-004cf8b4)

~~~diff
- 004cd660 ["INT_ADD", "register:40f0:8", ["const:4cd660:8", "const:4:8"]]
- 004cd660 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004cf890 ["INT_ADD", "register:40f0:8", ["const:4cf890:8", "const:4:8"]]
+ 004cf890 ["CALL", null, ["callee:00c5cae0:8"]]
- 004cd660 bytes d82e1e94
+ 004cf890 bytes 94341e94
- 004cd678 ["COPY", "register:0:8", ["register:4048:8"]]
- 004cd678 ["INT_ADD", "register:40f0:8", ["const:4cd678:8", "const:4:8"]]
- 004cd678 ["CALLIND", null, ["register:0:8"]]
+ 004cf8a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004cf8a8 ["INT_ADD", "register:40f0:8", ["const:4cf8a8:8", "const:4:8"]]
+ 004cf8a8 ["CALLIND", null, ["register:0:8"]]
- 004cd678 bytes 20013fd6
+ 004cf8a8 bytes 20013fd6
- 004cd684 ["INT_ADD", "register:40f0:8", ["const:4cd684:8", "const:4:8"]]
- 004cd684 ["CALL", null, ["callee:00c5ddf0:8"]]
+ 004cf8b4 ["INT_ADD", "register:40f0:8", ["const:4cf8b4:8", "const:4:8"]]
+ 004cf8b4 ["CALL", null, ["callee:00c5ddf0:8"]]
- 004cd684 bytes 93331e94
+ 004cf8b4 bytes 4f391e94
~~~


<a id="compare-5d767eaa77dff724646bec8341b0f0c0"></a>

### [`004cd86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md) → [`004cfa9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfa9c.md) _ZN5Botan3KDF6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4e0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c5de00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de00.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cd8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8b4) · [`004cd8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8c0) · [`004cd8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cd86c.md#insn-004cd8d0)
- 新版 [`004cfae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfa9c.md#insn-004cfae4) · [`004cfaf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfa9c.md#insn-004cfaf0) · [`004cfb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfa9c.md#insn-004cfb00)

~~~diff
- 004cd8b4 ["INT_ADD", "register:40f0:8", ["const:4cd8b4:8", "const:4:8"]]
- 004cd8b4 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004cfae4 ["INT_ADD", "register:40f0:8", ["const:4cfae4:8", "const:4:8"]]
+ 004cfae4 ["CALL", null, ["callee:0043e0c0:8"]]
- 004cd8b4 bytes 77b9fd97
+ 004cfae4 bytes 77b9fd97
- 004cd8c0 ["INT_ADD", "register:40f0:8", ["const:4cd8c0:8", "const:4:8"]]
- 004cd8c0 ["CALL", null, ["callee:00c5d990:8"]]
+ 004cfaf0 ["INT_ADD", "register:40f0:8", ["const:4cfaf0:8", "const:4:8"]]
+ 004cfaf0 ["CALL", null, ["callee:00c5d990:8"]]
- 004cd8c0 bytes ec311e94
+ 004cfaf0 bytes a8371e94
- 004cd8d0 ["INT_ADD", "register:40f0:8", ["const:4cd8d0:8", "const:4:8"]]
- 004cd8d0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004cfb00 ["INT_ADD", "register:40f0:8", ["const:4cfb00:8", "const:4:8"]]
+ 004cfb00 ["CALL", null, ["callee:00c5cb00:8"]]
- 004cd8d0 bytes 442e1e94
+ 004cfb00 bytes 00341e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f23768385e35f4595b73da9fd0bce64"></a>

### [`004cdaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md) → [`004cfd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfd28.md) _ZN5Botan3KDF9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004cfe48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cdb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb44) · [`004cdb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb54) · [`004cdb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md#insn-004cdb90)
- 新版 [`004cfd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfd28.md#insn-004cfd74) · [`004cfd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfd28.md#insn-004cfd84) · [`004cfdc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfd28.md#insn-004cfdc0)

~~~diff
- 004cdb44 ["INT_ADD", "register:40f0:8", ["const:4cdb44:8", "const:4:8"]]
- 004cdb44 ["CALL", null, ["callee:00475ae0:8"]]
+ 004cfd74 ["INT_ADD", "register:40f0:8", ["const:4cfd74:8", "const:4:8"]]
+ 004cfd74 ["CALL", null, ["callee:00475ae0:8"]]
- 004cdb44 bytes 5b97fe97
+ 004cfd74 bytes 5b97fe97
- 004cdb54 ["INT_ADD", "register:40f0:8", ["const:4cdb54:8", "const:4:8"]]
- 004cdb54 ["CALL", null, ["callee:004cfe48:8"]]
+ 004cfd84 ["INT_ADD", "register:40f0:8", ["const:4cfd84:8", "const:4:8"]]
+ 004cfd84 ["CALL", null, ["callee:004cfe48:8"]]
- 004cdb54 bytes 31000094
+ 004cfd84 bytes 31000094
- 004cdb90 ["INT_ADD", "register:40f0:8", ["const:4cdb90:8", "const:4:8"]]
- 004cdb90 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004cfdc0 ["INT_ADD", "register:40f0:8", ["const:4cfdc0:8", "const:4:8"]]
+ 004cfdc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 004cdb90 bytes 942d1e94
+ 004cfdc0 bytes 50331e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c81c33a4218181099f576fb189d0d50"></a>

### [`004cdc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md) → [`004cfe48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md) FUN_004cfe48

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cdaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdaf8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a4e0.md)
- 新版 呼出元 1件 [`004cfd28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfd28.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5de00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cdc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc68) · [`004cdc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc7c) · [`004cdc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cd/004cdc18.md#insn-004cdc94)
- 新版 [`004cfe98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md#insn-004cfe98) · [`004cfeac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md#insn-004cfeac) · [`004cfec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cf/004cfe48.md#insn-004cfec4)

~~~diff
- 004cdc68 ["INT_ADD", "register:40f0:8", ["const:4cdc68:8", "const:4:8"]]
- 004cdc68 ["CALL", null, ["callee:0054331c:8"]]
+ 004cfe98 ["INT_ADD", "register:40f0:8", ["const:4cfe98:8", "const:4:8"]]
+ 004cfe98 ["CALL", null, ["callee:0054331c:8"]]
- 004cdc68 bytes 21cd0194
+ 004cfe98 bytes 21cd0194
- 004cdc7c ["COPY", "register:0:8", ["register:4040:8"]]
- 004cdc7c ["INT_ADD", "register:40f0:8", ["const:4cdc7c:8", "const:4:8"]]
- 004cdc7c ["CALLIND", null, ["register:0:8"]]
+ 004cfeac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cfeac ["INT_ADD", "register:40f0:8", ["const:4cfeac:8", "const:4:8"]]
+ 004cfeac ["CALLIND", null, ["register:0:8"]]
- 004cdc7c bytes 00013fd6
+ 004cfeac bytes 00013fd6
- 004cdc94 ["INT_ADD", "register:40f0:8", ["const:4cdc94:8", "const:4:8"]]
- 004cdc94 ["CALL", null, ["callee:00c5de00:8"]]
+ 004cfec4 ["INT_ADD", "register:40f0:8", ["const:4cfec4:8", "const:4:8"]]
+ 004cfec4 ["CALL", null, ["callee:00c5de00:8"]]
- 004cdc94 bytes 13321e94
+ 004cfec4 bytes cf371e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-58e66f5a8088f249c3c909e3767a308e"></a>

### [`004ce3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3c0.md) → [`004d05f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d05f0.md) _ZNK5Botan16PK_Encryptor_EME18maximum_input_sizeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3c0.md#insn-004ce3d4)
- 新版 [`004d0604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d05f0.md#insn-004d0604)

~~~diff
- 004ce3d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ce3d4 ["INT_ADD", "register:40f0:8", ["const:4ce3d4:8", "const:4:8"]]
- 004ce3d4 ["CALLIND", null, ["register:0:8"]]
+ 004d0604 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d0604 ["INT_ADD", "register:40f0:8", ["const:4d0604:8", "const:4:8"]]
+ 004d0604 ["CALLIND", null, ["register:0:8"]]
- 004ce3d4 bytes 00013fd6
+ 004d0604 bytes 00013fd6
~~~


<a id="compare-7a1123e6dfe03740f6614768db131e33"></a>

### [`004ce3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md) → [`004d0614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0614.md) _ZN5Botan7KeyPair27signature_consistency_checkERNS_21RandomNumberGeneratorERKNS_11Private_KeyERKNS_10Public_KeyERKNSt6__ndk112basic_stringIc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a550.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a560.md) [`00c5a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a570.md)
- 新版 呼出元 1件 [`00c5de70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de70.md) · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5de80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de80.md) [`00c5de90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce428) · [`004ce438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce438) · [`004ce454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce3e4.md#insn-004ce454)
- 新版 [`004d0658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0614.md#insn-004d0658) · [`004d0668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0614.md#insn-004d0668) · [`004d0684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0614.md#insn-004d0684)

~~~diff
- 004ce428 ["INT_ADD", "register:40f0:8", ["const:4ce428:8", "const:4:8"]]
- 004ce428 ["CALL", null, ["callee:00c5de80:8"]]
+ 004d0658 ["INT_ADD", "register:40f0:8", ["const:4d0658:8", "const:4:8"]]
+ 004d0658 ["CALL", null, ["callee:00c5de80:8"]]
- 004ce428 bytes 4e301e94
+ 004d0658 bytes 0a361e94
- 004ce438 ["INT_ADD", "register:40f0:8", ["const:4ce438:8", "const:4:8"]]
- 004ce438 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d0668 ["INT_ADD", "register:40f0:8", ["const:4d0668:8", "const:4:8"]]
+ 004d0668 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ce438 bytes 6a2b1e94
+ 004d0668 bytes 26311e94
- 004ce454 ["INT_ADD", "register:40f0:8", ["const:4ce454:8", "const:4:8"]]
- 004ce454 ["CALL", null, ["callee:00c5de90:8"]]
+ 004d0684 ["INT_ADD", "register:40f0:8", ["const:4d0684:8", "const:4:8"]]
+ 004d0684 ["CALL", null, ["callee:00c5de90:8"]]
- 004ce454 bytes 47301e94
+ 004d0684 bytes 03361e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b630591c629ee40dc3539e7704babcd"></a>

### [`004ce63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md) → [`004d086c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d086c.md) _ZN5Botan25MessageAuthenticationCode6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md) · 呼出先 8件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ec0.md)
- 新版 呼出元 1件 [`00c5dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dae0.md) · 呼出先 8件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d7e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce688) · [`004ce694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce694) · [`004ce6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce63c.md#insn-004ce6a4)
- 新版 [`004d08b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d086c.md#insn-004d08b8) · [`004d08c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d086c.md#insn-004d08c4) · [`004d08d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d086c.md#insn-004d08d4)

~~~diff
- 004ce688 ["INT_ADD", "register:40f0:8", ["const:4ce688:8", "const:4:8"]]
- 004ce688 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004d08b8 ["INT_ADD", "register:40f0:8", ["const:4d08b8:8", "const:4:8"]]
+ 004d08b8 ["CALL", null, ["callee:0043e0c0:8"]]
- 004ce688 bytes 02b6fd97
+ 004d08b8 bytes 02b6fd97
- 004ce694 ["INT_ADD", "register:40f0:8", ["const:4ce694:8", "const:4:8"]]
- 004ce694 ["CALL", null, ["callee:00c5d990:8"]]
+ 004d08c4 ["INT_ADD", "register:40f0:8", ["const:4d08c4:8", "const:4:8"]]
+ 004d08c4 ["CALL", null, ["callee:00c5d990:8"]]
- 004ce694 bytes 772e1e94
+ 004d08c4 bytes 33341e94
- 004ce6a4 ["INT_ADD", "register:40f0:8", ["const:4ce6a4:8", "const:4:8"]]
- 004ce6a4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d08d4 ["INT_ADD", "register:40f0:8", ["const:4d08d4:8", "const:4:8"]]
+ 004d08d4 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ce6a4 bytes cf2a1e94
+ 004d08d4 bytes 8b301e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-866c0912005254742e549b031f3a17fb"></a>

### [`004ce8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md) → [`004d0b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0b24.md) _ZN5Botan25MessageAuthenticationCode9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004d0c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ce964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce964) · [`004ce974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce974) · [`004ce9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md#insn-004ce9b0)
- 新版 [`004d0b94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0b24.md#insn-004d0b94) · [`004d0ba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0b24.md#insn-004d0ba4) · [`004d0be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0b24.md#insn-004d0be0)

~~~diff
- 004ce964 ["INT_ADD", "register:40f0:8", ["const:4ce964:8", "const:4:8"]]
- 004ce964 ["CALL", null, ["callee:00475ae0:8"]]
+ 004d0b94 ["INT_ADD", "register:40f0:8", ["const:4d0b94:8", "const:4:8"]]
+ 004d0b94 ["CALL", null, ["callee:00475ae0:8"]]
- 004ce964 bytes d393fe97
+ 004d0b94 bytes d393fe97
- 004ce974 ["INT_ADD", "register:40f0:8", ["const:4ce974:8", "const:4:8"]]
- 004ce974 ["CALL", null, ["callee:004d0c88:8"]]
+ 004d0ba4 ["INT_ADD", "register:40f0:8", ["const:4d0ba4:8", "const:4:8"]]
+ 004d0ba4 ["CALL", null, ["callee:004d0c88:8"]]
- 004ce974 bytes 39000094
+ 004d0ba4 bytes 39000094
- 004ce9b0 ["INT_ADD", "register:40f0:8", ["const:4ce9b0:8", "const:4:8"]]
- 004ce9b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d0be0 ["INT_ADD", "register:40f0:8", ["const:4d0be0:8", "const:4:8"]]
+ 004d0be0 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ce9b0 bytes 0c2a1e94
+ 004d0be0 bytes c82f1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e038cff18f36da6e3840dce2a8279f37"></a>

### [`004cea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md) → [`004d0c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md) FUN_004d0c88

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004ce8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004ce8f4.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1c0.md)
- 新版 呼出元 1件 [`004d0b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0b24.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ceaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004ceaa8) · [`004ceabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004ceabc) · [`004cead8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cea58.md#insn-004cead8)
- 新版 [`004d0cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md#insn-004d0cd8) · [`004d0cec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md#insn-004d0cec) · [`004d0d08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d0/004d0c88.md#insn-004d0d08)

~~~diff
- 004ceaa8 ["INT_ADD", "register:40f0:8", ["const:4ceaa8:8", "const:4:8"]]
- 004ceaa8 ["CALL", null, ["callee:0054331c:8"]]
+ 004d0cd8 ["INT_ADD", "register:40f0:8", ["const:4d0cd8:8", "const:4:8"]]
+ 004d0cd8 ["CALL", null, ["callee:0054331c:8"]]
- 004ceaa8 bytes 91c90194
+ 004d0cd8 bytes 91c90194
- 004ceabc ["COPY", "register:0:8", ["register:4040:8"]]
- 004ceabc ["INT_ADD", "register:40f0:8", ["const:4ceabc:8", "const:4:8"]]
- 004ceabc ["CALLIND", null, ["register:0:8"]]
+ 004d0cec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d0cec ["INT_ADD", "register:40f0:8", ["const:4d0cec:8", "const:4:8"]]
+ 004d0cec ["CALLIND", null, ["register:0:8"]]
- 004ceabc bytes 00013fd6
+ 004d0cec bytes 00013fd6
- 004cead8 ["INT_ADD", "register:40f0:8", ["const:4cead8:8", "const:4:8"]]
- 004cead8 ["CALL", null, ["callee:00c5dae0:8"]]
+ 004d0d08 ["INT_ADD", "register:40f0:8", ["const:4d0d08:8", "const:4:8"]]
+ 004d0d08 ["CALL", null, ["callee:00c5dae0:8"]]
- 004cead8 bytes ba2d1e94
+ 004d0d08 bytes 76331e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bcabf1694bb59e1017e808611528e48c"></a>

### [`004cede8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cede8.md) → [`004d1018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1018.md) _ZN5Botan3MD510compress_nEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ce/004cede8.md#insn-004cf800)
- 新版 [`004d1a30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1018.md#insn-004d1a30)

~~~diff
- 004cf800 ["INT_ADD", "register:40f0:8", ["const:4cf800:8", "const:4:8"]]
- 004cf800 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004d1a30 ["INT_ADD", "register:40f0:8", ["const:4d1a30:8", "const:4:8"]]
+ 004d1a30 ["CALL", null, ["callee:00c5cc50:8"]]
- 004cf800 bytes cc261e94
+ 004d1a30 bytes 882c1e94
~~~


<a id="compare-d37245a31c6fe3d418cc41516bef9d17"></a>

### [`004cf8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8c0.md) → [`004d1af0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1af0.md) _ZN5Botan16MDx_HashFunction5clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf8c0.md#insn-004cf8e4)
- 新版 [`004d1b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1af0.md#insn-004d1b14)

~~~diff
- 004cf8e4 ["INT_ADD", "register:40f0:8", ["const:4cf8e4:8", "const:4:8"]]
- 004cf8e4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d1b14 ["INT_ADD", "register:40f0:8", ["const:4d1b14:8", "const:4:8"]]
+ 004d1b14 ["CALL", null, ["callee:00c5cce0:8"]]
- 004cf8e4 bytes b7261e94
+ 004d1b14 bytes 732c1e94
~~~


<a id="compare-60bf1e9333d028179d969f5d7e7ed1a8"></a>

### [`004cf94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md) → [`004d1b7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1b7c.md) _ZN5Botan16MDx_HashFunction8add_dataEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cf99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cf99c) · [`004cf9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cf9c8) · [`004cfa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cf94c.md#insn-004cfa1c)
- 新版 [`004d1bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1b7c.md#insn-004d1bcc) · [`004d1bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1b7c.md#insn-004d1bf8) · [`004d1c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1b7c.md#insn-004d1c4c)

~~~diff
- 004cf99c ["INT_ADD", "register:40f0:8", ["const:4cf99c:8", "const:4:8"]]
- 004cf99c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004d1bcc ["INT_ADD", "register:40f0:8", ["const:4d1bcc:8", "const:4:8"]]
+ 004d1bcc ["CALL", null, ["callee:00c5cb90:8"]]
- 004cf99c bytes 35261e94
+ 004d1bcc bytes f12b1e94
- 004cf9c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cf9c8 ["INT_ADD", "register:40f0:8", ["const:4cf9c8:8", "const:4:8"]]
- 004cf9c8 ["CALLIND", null, ["register:0:8"]]
+ 004d1bf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d1bf8 ["INT_ADD", "register:40f0:8", ["const:4d1bf8:8", "const:4:8"]]
+ 004d1bf8 ["CALLIND", null, ["register:0:8"]]
- 004cf9c8 bytes 00013fd6
+ 004d1bf8 bytes 00013fd6
- 004cfa1c ["COPY", "register:0:8", ["register:4040:8"]]
- 004cfa1c ["INT_ADD", "register:40f0:8", ["const:4cfa1c:8", "const:4:8"]]
- 004cfa1c ["CALLIND", null, ["register:0:8"]]
+ 004d1c4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d1c4c ["INT_ADD", "register:40f0:8", ["const:4d1c4c:8", "const:4:8"]]
+ 004d1c4c ["CALLIND", null, ["register:0:8"]]
- 004cfa1c bytes 00013fd6
+ 004d1c4c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-766ce823888b860b28749b0902d559ed"></a>

### [`004cfa78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md) → [`004d1ca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1ca8.md) _ZN5Botan16MDx_HashFunction12final_resultEPh

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cfb04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb04) · [`004cfb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb18) · [`004cfb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cf/004cfa78.md#insn-004cfb34)
- 新版 [`004d1d34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1ca8.md#insn-004d1d34) · [`004d1d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1ca8.md#insn-004d1d48) · [`004d1d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d1/004d1ca8.md#insn-004d1d64)

~~~diff
- 004cfb04 ["COPY", "register:0:8", ["register:4048:8"]]
- 004cfb04 ["INT_ADD", "register:40f0:8", ["const:4cfb04:8", "const:4:8"]]
- 004cfb04 ["CALLIND", null, ["register:0:8"]]
+ 004d1d34 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004d1d34 ["INT_ADD", "register:40f0:8", ["const:4d1d34:8", "const:4:8"]]
+ 004d1d34 ["CALLIND", null, ["register:0:8"]]
- 004cfb04 bytes 20013fd6
+ 004d1d34 bytes 20013fd6
- 004cfb18 ["INT_ADD", "register:40f0:8", ["const:4cfb18:8", "const:4:8"]]
- 004cfb18 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d1d48 ["INT_ADD", "register:40f0:8", ["const:4d1d48:8", "const:4:8"]]
+ 004d1d48 ["CALL", null, ["callee:00c5cce0:8"]]
- 004cfb18 bytes 2a261e94
+ 004d1d48 bytes e62b1e94
- 004cfb34 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cfb34 ["INT_ADD", "register:40f0:8", ["const:4cfb34:8", "const:4:8"]]
- 004cfb34 ["CALLIND", null, ["register:0:8"]]
+ 004d1d64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004d1d64 ["INT_ADD", "register:40f0:8", ["const:4d1d64:8", "const:4:8"]]
+ 004d1d64 ["CALLIND", null, ["register:0:8"]]
- 004cfb34 bytes 00013fd6
+ 004d1d64 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-098c1f1879dc083f55e48c80b948326e"></a>

### [`004d0138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md) → [`004d2368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2368.md) _ZNK5Botan13PKCS7_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/0054504c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054727c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054727c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d01a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md#insn-004d01a4) · [`004d01d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0138.md#insn-004d01d0)
- 新版 [`004d23d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2368.md#insn-004d23d4) · [`004d2400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2368.md#insn-004d2400)

~~~diff
- 004d01a4 ["INT_ADD", "register:40f0:8", ["const:4d01a4:8", "const:4:8"]]
- 004d01a4 ["CALL", null, ["callee:0054727c:8"]]
+ 004d23d4 ["INT_ADD", "register:40f0:8", ["const:4d23d4:8", "const:4:8"]]
+ 004d23d4 ["CALL", null, ["callee:0054727c:8"]]
- 004d01a4 bytes aad30194
+ 004d23d4 bytes aad30194
- 004d01d0 ["INT_ADD", "register:40f0:8", ["const:4d01d0:8", "const:4:8"]]
- 004d01d0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004d2400 ["INT_ADD", "register:40f0:8", ["const:4d2400:8", "const:4:8"]]
+ 004d2400 ["CALL", null, ["callee:00c5cb30:8"]]
- 004d01d0 bytes 10241e94
+ 004d2400 bytes cc291e94
~~~


<a id="compare-9833cdffaeb6b19cc3bd64308a64c17e"></a>

### [`004d05fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md) → [`004d282c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d282c.md) _ZNK5Botan17ANSI_X923_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`0054504c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/0054504c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00543744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543744.md) [`0054727c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/0054727c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d064c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d064c) · [`004d0698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d0698) · [`004d06c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d05fc.md#insn-004d06c4)
- 新版 [`004d287c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d282c.md#insn-004d287c) · [`004d28c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d282c.md#insn-004d28c8) · [`004d28f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d282c.md#insn-004d28f4)

~~~diff
- 004d064c ["INT_ADD", "register:40f0:8", ["const:4d064c:8", "const:4:8"]]
- 004d064c ["CALL", null, ["callee:00543744:8"]]
+ 004d287c ["INT_ADD", "register:40f0:8", ["const:4d287c:8", "const:4:8"]]
+ 004d287c ["CALL", null, ["callee:00543744:8"]]
- 004d064c bytes b2c30194
+ 004d287c bytes b2c30194
- 004d0698 ["INT_ADD", "register:40f0:8", ["const:4d0698:8", "const:4:8"]]
- 004d0698 ["CALL", null, ["callee:0054727c:8"]]
+ 004d28c8 ["INT_ADD", "register:40f0:8", ["const:4d28c8:8", "const:4:8"]]
+ 004d28c8 ["CALL", null, ["callee:0054727c:8"]]
- 004d0698 bytes 6dd20194
+ 004d28c8 bytes 6dd20194
- 004d06c4 ["INT_ADD", "register:40f0:8", ["const:4d06c4:8", "const:4:8"]]
- 004d06c4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004d28f4 ["INT_ADD", "register:40f0:8", ["const:4d28f4:8", "const:4:8"]]
+ 004d28f4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004d06c4 bytes d3221e94
+ 004d28f4 bytes 8f281e94
~~~


<a id="compare-f17af384f97fb1d230f80d6dd4e567b4"></a>

### [`004d0ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md) → [`004d2cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2cf4.md) _ZNK5Botan19OneAndZeros_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00543744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d0b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b14) · [`004d0b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b68) · [`004d0b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0ac4.md#insn-004d0b94)
- 新版 [`004d2d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2cf4.md#insn-004d2d44) · [`004d2d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2cf4.md#insn-004d2d98) · [`004d2dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2cf4.md#insn-004d2dc4)

~~~diff
- 004d0b14 ["INT_ADD", "register:40f0:8", ["const:4d0b14:8", "const:4:8"]]
- 004d0b14 ["CALL", null, ["callee:00543744:8"]]
+ 004d2d44 ["INT_ADD", "register:40f0:8", ["const:4d2d44:8", "const:4:8"]]
+ 004d2d44 ["CALL", null, ["callee:00543744:8"]]
- 004d0b14 bytes 80c20194
+ 004d2d44 bytes 80c20194
- 004d0b68 ["INT_ADD", "register:40f0:8", ["const:4d0b68:8", "const:4:8"]]
- 004d0b68 ["CALL", null, ["callee:00543744:8"]]
+ 004d2d98 ["INT_ADD", "register:40f0:8", ["const:4d2d98:8", "const:4:8"]]
+ 004d2d98 ["CALL", null, ["callee:00543744:8"]]
- 004d0b68 bytes 6bc20194
+ 004d2d98 bytes 6bc20194
- 004d0b94 ["INT_ADD", "register:40f0:8", ["const:4d0b94:8", "const:4:8"]]
- 004d0b94 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004d2dc4 ["INT_ADD", "register:40f0:8", ["const:4d2dc4:8", "const:4:8"]]
+ 004d2dc4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004d0b94 bytes 9f211e94
+ 004d2dc4 bytes 5b271e94
~~~


<a id="compare-71035b9d8ce90a48019b90a49d4e3b0a"></a>

### [`004d0c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md) → [`004d2e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2e6c.md) _ZNK5Botan11ESP_Padding11add_paddingERNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00543744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d0c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md#insn-004d0c7c) · [`004d0ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d0/004d0c3c.md#insn-004d0ccc)
- 新版 [`004d2eac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2e6c.md#insn-004d2eac) · [`004d2efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d2/004d2e6c.md#insn-004d2efc)

~~~diff
- 004d0c7c ["INT_ADD", "register:40f0:8", ["const:4d0c7c:8", "const:4:8"]]
- 004d0c7c ["CALL", null, ["callee:00543744:8"]]
+ 004d2eac ["INT_ADD", "register:40f0:8", ["const:4d2eac:8", "const:4:8"]]
+ 004d2eac ["CALL", null, ["callee:00543744:8"]]
- 004d0c7c bytes 26c20194
+ 004d2eac bytes 26c20194
- 004d0ccc ["INT_ADD", "register:40f0:8", ["const:4d0ccc:8", "const:4:8"]]
- 004d0ccc ["CALL", null, ["callee:00c5cb30:8"]]
+ 004d2efc ["INT_ADD", "register:40f0:8", ["const:4d2efc:8", "const:4:8"]]
+ 004d2efc ["CALL", null, ["callee:00c5cb30:8"]]
- 004d0ccc bytes 51211e94
+ 004d2efc bytes 0d271e94
~~~


<a id="compare-e1ccf741d7829a2c3261db816a01916c"></a>

### [`004d10e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md) → [`004d3310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d3/004d3310.md) _ZN5Botan12StreamCipher6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a190.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c5dab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dab0.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d1128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1128) · [`004d1134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1134) · [`004d1144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d10e0.md#insn-004d1144)
- 新版 [`004d3358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d3/004d3310.md#insn-004d3358) · [`004d3364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d3/004d3310.md#insn-004d3364) · [`004d3374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d3/004d3310.md#insn-004d3374)

~~~diff
- 004d1128 ["INT_ADD", "register:40f0:8", ["const:4d1128:8", "const:4:8"]]
- 004d1128 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004d3358 ["INT_ADD", "register:40f0:8", ["const:4d3358:8", "const:4:8"]]
+ 004d3358 ["CALL", null, ["callee:0043e0c0:8"]]
- 004d1128 bytes 5aabfd97
+ 004d3358 bytes 5aabfd97
- 004d1134 ["INT_ADD", "register:40f0:8", ["const:4d1134:8", "const:4:8"]]
- 004d1134 ["CALL", null, ["callee:00c5d990:8"]]
+ 004d3364 ["INT_ADD", "register:40f0:8", ["const:4d3364:8", "const:4:8"]]
+ 004d3364 ["CALL", null, ["callee:00c5d990:8"]]
- 004d1134 bytes cf231e94
+ 004d3364 bytes 8b291e94
- 004d1144 ["INT_ADD", "register:40f0:8", ["const:4d1144:8", "const:4:8"]]
- 004d1144 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d3374 ["INT_ADD", "register:40f0:8", ["const:4d3374:8", "const:4:8"]]
+ 004d3374 ["CALL", null, ["callee:00c5cb00:8"]]
- 004d1144 bytes 27201e94
+ 004d3374 bytes e3251e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5aa5bce4bf4a51cb04e94e67b6069d85"></a>

### [`004d1fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md) → [`004d41e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d41e0.md) _ZN5Botan11Cipher_Mode9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d2028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2028) · [`004d2038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2038) · [`004d2048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d1/004d1fb0.md#insn-004d2048)
- 新版 [`004d4258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d41e0.md#insn-004d4258) · [`004d4268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d41e0.md#insn-004d4268) · [`004d4278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d41e0.md#insn-004d4278)

~~~diff
- 004d2028 ["INT_ADD", "register:40f0:8", ["const:4d2028:8", "const:4:8"]]
- 004d2028 ["CALL", null, ["callee:00475ae0:8"]]
+ 004d4258 ["INT_ADD", "register:40f0:8", ["const:4d4258:8", "const:4:8"]]
+ 004d4258 ["CALL", null, ["callee:00475ae0:8"]]
- 004d2028 bytes 2286fe97
+ 004d4258 bytes 2286fe97
- 004d2038 ["INT_ADD", "register:40f0:8", ["const:4d2038:8", "const:4:8"]]
- 004d2038 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d4268 ["INT_ADD", "register:40f0:8", ["const:4d4268:8", "const:4:8"]]
+ 004d4268 ["CALL", null, ["callee:00c5cb00:8"]]
- 004d2038 bytes 6a1c1e94
+ 004d4268 bytes 26221e94
- 004d2048 ["INT_ADD", "register:40f0:8", ["const:4d2048:8", "const:4:8"]]
- 004d2048 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004d4278 ["INT_ADD", "register:40f0:8", ["const:4d4278:8", "const:4:8"]]
+ 004d4278 ["CALL", null, ["callee:00c5cb00:8"]]
- 004d2048 bytes 661c1e94
+ 004d4278 bytes 22221e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bce9791546209140c355aa8b2121625"></a>

### [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) → [`004d9408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md) FUN_004d9408

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004b7f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7f80.md) [`004ba564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba564.md) [`004dba10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004db/004dba10.md) [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) · 呼出先 10件 [`004b9450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9450.md) [`004d2300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2300.md) [`004d270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d270c.md) [`004d2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2f00.md) [`004d3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d3/004d3ad4.md)
- 新版 呼出元 5件 [`004ba1b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba1b0.md) [`004bc794`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc794.md) [`004ddc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004dd/004ddc40.md) [`004e1c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e1c7c.md) [`004e29c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e2/004e29c8.md) · 呼出先 10件 [`004bb680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb680.md) [`004d4530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d4530.md) [`004d493c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d493c.md) [`004d5130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d5/004d5130.md) [`004d5d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d5/004d5d04.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md#insn-004d7224) · [`004d741c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md#insn-004d741c)
- 新版 [`004d9454`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md#insn-004d9454) · [`004d964c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md#insn-004d964c)

~~~diff
- 004d7224 ["INT_ADD", "register:40f0:8", ["const:4d7224:8", "const:4:8"]]
- 004d7224 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d9454 ["INT_ADD", "register:40f0:8", ["const:4d9454:8", "const:4:8"]]
+ 004d9454 ["CALL", null, ["callee:00c5cce0:8"]]
- 004d7224 bytes 67081e94
+ 004d9454 bytes 230e1e94
- 004d741c ["INT_ADD", "register:40f0:8", ["const:4d741c:8", "const:4:8"]]
- 004d741c ["CALL", null, ["callee:004d985c:8"]]
+ 004d964c ["INT_ADD", "register:40f0:8", ["const:4d964c:8", "const:4:8"]]
+ 004d964c ["CALL", null, ["callee:004d985c:8"]]
- 004d741c bytes 84000094
+ 004d964c bytes 84000094
~~~


<a id="compare-de3470a87f3d2fa4d139f221dd9b1043"></a>

### [`004d7484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7484.md) → [`004d96b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d96b4.md) FUN_004d96b4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 4件 [`004d9408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md) [`004d9930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md) [`004d9c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9c64.md) [`004d9ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md) · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d74c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7484.md#insn-004d74c0)
- 新版 [`004d96f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d96b4.md#insn-004d96f0)

~~~diff
- 004d74c0 ["INT_ADD", "register:40f0:8", ["const:4d74c0:8", "const:4:8"]]
- 004d74c0 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d96f0 ["INT_ADD", "register:40f0:8", ["const:4d96f0:8", "const:4:8"]]
+ 004d96f0 ["CALL", null, ["callee:00c5cce0:8"]]
- 004d74c0 bytes c0071e94
+ 004d96f0 bytes 7c0d1e94
~~~


<a id="compare-9ad72e0775b956c6faeac07c5b622471"></a>

### [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) → [`004d9930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md) FUN_004d9930

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004d71d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d71d8.md) [`004d7700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md) · 呼出先 11件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004d270c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d270c.md) [`004d2f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2f00.md)
- 新版 呼出元 2件 [`004d9408`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9408.md) [`004d9930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md) · 呼出先 11件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) [`004bb10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md) [`004d493c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d493c.md) [`004d5130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d5/004d5130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7758) · [`004d7770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7770) · [`004d7788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7700.md#insn-004d7788)
- 新版 [`004d9988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md#insn-004d9988) · [`004d99a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md#insn-004d99a0) · [`004d99b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9930.md#insn-004d99b8)

~~~diff
- 004d7758 ["INT_ADD", "register:40f0:8", ["const:4d7758:8", "const:4:8"]]
- 004d7758 ["CALL", null, ["callee:004bad54:8"]]
+ 004d9988 ["INT_ADD", "register:40f0:8", ["const:4d9988:8", "const:4:8"]]
+ 004d9988 ["CALL", null, ["callee:004bad54:8"]]
- 004d7758 bytes f384ff97
+ 004d9988 bytes f384ff97
- 004d7770 ["INT_ADD", "register:40f0:8", ["const:4d7770:8", "const:4:8"]]
- 004d7770 ["CALL", null, ["callee:004bad54:8"]]
+ 004d99a0 ["INT_ADD", "register:40f0:8", ["const:4d99a0:8", "const:4:8"]]
+ 004d99a0 ["CALL", null, ["callee:004bad54:8"]]
- 004d7770 bytes ed84ff97
+ 004d99a0 bytes ed84ff97
- 004d7788 ["INT_ADD", "register:40f0:8", ["const:4d7788:8", "const:4:8"]]
- 004d7788 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d99b8 ["INT_ADD", "register:40f0:8", ["const:4d99b8:8", "const:4:8"]]
+ 004d99b8 ["CALL", null, ["callee:00c5cce0:8"]]
- 004d7788 bytes 0e071e94
+ 004d99b8 bytes ca0c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ba57cb36ca8fa365bd83ddac98868964"></a>

### [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) → [`004d9ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md) FUN_004d9ea8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004d7a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7a34.md) [`004d7c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md) · 呼出先 11件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004b8edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8edc.md) [`004d2488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2488.md) [`004d2a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d2/004d2a84.md)
- 新版 呼出元 2件 [`004d9c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9c64.md) [`004d9ea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md) · 呼出先 11件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) [`004bb10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb10c.md) [`004d46b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d46b8.md) [`004d4cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d4/004d4cb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d7ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7ccc) · [`004d7ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7ce4) · [`004d7d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7c78.md#insn-004d7d54)
- 新版 [`004d9efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md#insn-004d9efc) · [`004d9f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md#insn-004d9f14) · [`004d9f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d9ea8.md#insn-004d9f84)

~~~diff
- 004d7ccc ["INT_ADD", "register:40f0:8", ["const:4d7ccc:8", "const:4:8"]]
- 004d7ccc ["CALL", null, ["callee:004bad54:8"]]
+ 004d9efc ["INT_ADD", "register:40f0:8", ["const:4d9efc:8", "const:4:8"]]
+ 004d9efc ["CALL", null, ["callee:004bad54:8"]]
- 004d7ccc bytes 9683ff97
+ 004d9efc bytes 9683ff97
- 004d7ce4 ["INT_ADD", "register:40f0:8", ["const:4d7ce4:8", "const:4:8"]]
- 004d7ce4 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004d9f14 ["INT_ADD", "register:40f0:8", ["const:4d9f14:8", "const:4:8"]]
+ 004d9f14 ["CALL", null, ["callee:00c5cce0:8"]]
- 004d7ce4 bytes b7051e94
+ 004d9f14 bytes 730b1e94
- 004d7d54 ["INT_ADD", "register:40f0:8", ["const:4d7d54:8", "const:4:8"]]
- 004d7d54 ["CALL", null, ["callee:004baeec:8"]]
+ 004d9f84 ["INT_ADD", "register:40f0:8", ["const:4d9f84:8", "const:4:8"]]
+ 004d9f84 ["CALL", null, ["callee:004baeec:8"]]
- 004d7d54 bytes da83ff97
+ 004d9f84 bytes da83ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-311b5e46e6dfc444d1fc21e69d2ad40b"></a>

### [`004d7edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md) → [`004da10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004da/004da10c.md) FUN_004da10c

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004dfa4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004dfa4c.md) [`004e0798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e0798.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 2件 [`004e1c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e1c7c.md) [`004e29c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e2/004e29c8.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d813c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7edc.md#insn-004d813c)
- 新版 [`004da36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004da/004da10c.md#insn-004da36c)

~~~diff
- 004d813c ["INT_ADD", "register:40f0:8", ["const:4d813c:8", "const:4:8"]]
- 004d813c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004da36c ["INT_ADD", "register:40f0:8", ["const:4da36c:8", "const:4:8"]]
+ 004da36c ["CALL", null, ["callee:00c5cb90:8"]]
- 004d813c bytes 4d041e94
+ 004da36c bytes 090a1e94
~~~


<a id="compare-0165df03d177c0de998063dd9f0dfa32"></a>

### [`004d9788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md) → [`004db9b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004db/004db9b8.md) _ZN5Botan19generate_dsa_primesERNS_21RandomNumberGeneratorERNS_6BigIntES3_mm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5a5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a5e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5df00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5df00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004d97dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d97dc) · [`004d97f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d97f8) · [`004d9814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9788.md#insn-004d9814)
- 新版 [`004dba0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004db/004db9b8.md#insn-004dba0c) · [`004dba28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004db/004db9b8.md#insn-004dba28) · [`004dba44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004db/004db9b8.md#insn-004dba44)

~~~diff
- 004d97dc ["INT_ADD", "register:40f0:8", ["const:4d97dc:8", "const:4:8"]]
- 004d97dc ["CALL", null, ["callee:00c5cae0:8"]]
+ 004dba0c ["INT_ADD", "register:40f0:8", ["const:4dba0c:8", "const:4:8"]]
+ 004dba0c ["CALL", null, ["callee:00c5cae0:8"]]
- 004d97dc bytes 79fe1d94
+ 004dba0c bytes 35041e94
- 004d97f8 ["INT_ADD", "register:40f0:8", ["const:4d97f8:8", "const:4:8"]]
- 004d97f8 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004dba28 ["INT_ADD", "register:40f0:8", ["const:4dba28:8", "const:4:8"]]
+ 004dba28 ["CALL", null, ["callee:00c5cce0:8"]]
- 004d97f8 bytes f2fe1d94
+ 004dba28 bytes ae041e94
- 004d9814 ["COPY", "register:0:8", ["register:4040:8"]]
- 004d9814 ["INT_ADD", "register:40f0:8", ["const:4d9814:8", "const:4:8"]]
- 004d9814 ["CALLIND", null, ["register:0:8"]]
+ 004dba44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004dba44 ["INT_ADD", "register:40f0:8", ["const:4dba44:8", "const:4:8"]]
+ 004dba44 ["CALLIND", null, ["register:0:8"]]
- 004d9814 bytes 00013fd6
+ 004dba44 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d68b4e97d1b330896b21bc2296cacc60"></a>

### [`004dc9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md) → [`004dec28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004de/004dec28.md) _ZN5Botan29normalized_montgomery_inverseERKNS_6BigIntES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e00.md) [`00c5a6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a6d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d720.md) [`00c5dff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004dca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md#insn-004dca30) · [`004dca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dc/004dc9f8.md#insn-004dca78)
- 新版 [`004dec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004de/004dec28.md#insn-004dec60) · [`004deca8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004de/004dec28.md#insn-004deca8)

~~~diff
- 004dca30 ["INT_ADD", "register:40f0:8", ["const:4dca30:8", "const:4:8"]]
- 004dca30 ["CALL", null, ["callee:00c5dff0:8"]]
+ 004dec60 ["INT_ADD", "register:40f0:8", ["const:4dec60:8", "const:4:8"]]
+ 004dec60 ["CALL", null, ["callee:00c5dff0:8"]]
- 004dca30 bytes 28f71d94
+ 004dec60 bytes e4fc1d94
- 004dca78 ["INT_ADD", "register:40f0:8", ["const:4dca78:8", "const:4:8"]]
- 004dca78 ["CALL", null, ["callee:00c5d720:8"]]
+ 004deca8 ["INT_ADD", "register:40f0:8", ["const:4deca8:8", "const:4:8"]]
+ 004deca8 ["CALL", null, ["callee:00c5d720:8"]]
- 004dca78 bytes e2f41d94
+ 004deca8 bytes 9efa1d94
~~~


<a id="compare-4238f70d1c9588bb5d3a5368de054a20"></a>

### [`004ded8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md) → [`004e0fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e0fbc.md) _ZN5Botan9Power_ModaSERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004dedb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md#insn-004dedb4) · [`004dedd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004de/004ded8c.md#insn-004dedd0)
- 新版 [`004e0fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e0fbc.md#insn-004e0fe4) · [`004e1000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e0/004e0fbc.md#insn-004e1000)

~~~diff
- 004dedb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004dedb4 ["INT_ADD", "register:40f0:8", ["const:4dedb4:8", "const:4:8"]]
- 004dedb4 ["CALLIND", null, ["register:0:8"]]
+ 004e0fe4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e0fe4 ["INT_ADD", "register:40f0:8", ["const:4e0fe4:8", "const:4:8"]]
+ 004e0fe4 ["CALLIND", null, ["register:0:8"]]
- 004dedb4 bytes 00013fd6
+ 004e0fe4 bytes 00013fd6
- 004dedd0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004dedd0 ["INT_ADD", "register:40f0:8", ["const:4dedd0:8", "const:4:8"]]
- 004dedd0 ["CALLIND", null, ["register:0:8"]]
+ 004e1000 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004e1000 ["INT_ADD", "register:40f0:8", ["const:4e1000:8", "const:4:8"]]
+ 004e1000 ["CALLIND", null, ["register:0:8"]]
- 004dedd0 bytes 20013fd6
+ 004e1000 bytes 20013fd6
~~~


<a id="compare-a9f497cebee0960e866f6991fa7842a8"></a>

### [`004df274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df274.md) → [`004e14a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e14a4.md) FUN_004e14a4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004df2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df274.md#insn-004df2a0)
- 新版 [`004e14d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e14a4.md#insn-004e14d0)

~~~diff
- 004df2a0 ["INT_ADD", "register:40f0:8", ["const:4df2a0:8", "const:4:8"]]
- 004df2a0 ["CALL", null, ["callee:00545c7c:8"]]
+ 004e14d0 ["INT_ADD", "register:40f0:8", ["const:4e14d0:8", "const:4:8"]]
+ 004e14d0 ["CALL", null, ["callee:00545c7c:8"]]
- 004df2a0 bytes eb910194
+ 004e14d0 bytes eb910194
~~~


<a id="compare-83cd89074940b97c58c377af92851bdc"></a>

### [`004df990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df990.md) → [`004e1bc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e1bc0.md) FUN_004e1bc0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004df9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004df/004df990.md#insn-004df9bc)
- 新版 [`004e1bec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e1/004e1bc0.md#insn-004e1bec)

~~~diff
- 004df9bc ["INT_ADD", "register:40f0:8", ["const:4df9bc:8", "const:4:8"]]
- 004df9bc ["CALL", null, ["callee:00545c7c:8"]]
+ 004e1bec ["INT_ADD", "register:40f0:8", ["const:4e1bec:8", "const:4:8"]]
+ 004e1bec ["CALL", null, ["callee:00545c7c:8"]]
- 004df9bc bytes 24900194
+ 004e1bec bytes 24900194
~~~


<a id="compare-479bcc153678a5aeeb963229e72c59b5"></a>

### [`004e2768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md) → [`004e4998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e4998.md) _ZN5Botan13pbes2_encryptERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e279c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md#insn-004e279c) · [`004e27c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e2768.md#insn-004e27c0)
- 新版 [`004e49cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e4998.md#insn-004e49cc) · [`004e49f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e4998.md#insn-004e49f0)

~~~diff
- 004e279c ["INT_ADD", "register:40f0:8", ["const:4e279c:8", "const:4:8"]]
- 004e279c ["CALL", null, ["callee:004e49f4:8"]]
+ 004e49cc ["INT_ADD", "register:40f0:8", ["const:4e49cc:8", "const:4:8"]]
+ 004e49cc ["CALL", null, ["callee:004e49f4:8"]]
- 004e279c bytes 0a000094
+ 004e49cc bytes 0a000094
- 004e27c0 ["INT_ADD", "register:40f0:8", ["const:4e27c0:8", "const:4:8"]]
- 004e27c0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004e49f0 ["INT_ADD", "register:40f0:8", ["const:4e49f0:8", "const:4:8"]]
+ 004e49f0 ["CALL", null, ["callee:00c5cb30:8"]]
- 004e27c0 bytes 94da1d94
+ 004e49f0 bytes 50e01d94
~~~


<a id="compare-2e546168e4a1e08da0bbb8f356be3ca4"></a>

### [`004e3768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md) → [`004e5998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e5998.md) _ZN5Botan18pbes2_encrypt_msecERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004e27c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e2/004e27c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004e49f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e4/004e49f4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md#insn-004e3794) · [`004e37c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e3768.md#insn-004e37c4)
- 新版 [`004e59c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e5998.md#insn-004e59c4) · [`004e59f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e5998.md#insn-004e59f4)

~~~diff
- 004e3794 ["INT_ADD", "register:40f0:8", ["const:4e3794:8", "const:4:8"]]
- 004e3794 ["CALL", null, ["callee:004e49f4:8"]]
+ 004e59c4 ["INT_ADD", "register:40f0:8", ["const:4e59c4:8", "const:4:8"]]
+ 004e59c4 ["CALL", null, ["callee:004e49f4:8"]]
- 004e3794 bytes 0cfcff97
+ 004e59c4 bytes 0cfcff97
- 004e37c4 ["INT_ADD", "register:40f0:8", ["const:4e37c4:8", "const:4:8"]]
- 004e37c4 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004e59f4 ["INT_ADD", "register:40f0:8", ["const:4e59f4:8", "const:4:8"]]
+ 004e59f4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004e37c4 bytes 93d61d94
+ 004e59f4 bytes 4fdc1d94
~~~


<a id="compare-eca06b6177de5e6c6de6cff734413a6e"></a>

### [`004e37c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md) → [`004e59f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e59f8.md) FUN_004e59f8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e37e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md#insn-004e37e4) · [`004e37f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e3/004e37c8.md#insn-004e37f4)
- 新版 [`004e5a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e59f8.md#insn-004e5a14) · [`004e5a24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e5/004e59f8.md#insn-004e5a24)

~~~diff
- 004e37e4 ["INT_ADD", "register:40f0:8", ["const:4e37e4:8", "const:4:8"]]
- 004e37e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e5a14 ["INT_ADD", "register:40f0:8", ["const:4e5a14:8", "const:4:8"]]
+ 004e5a14 ["CALL", null, ["callee:00c5cb00:8"]]
- 004e37e4 bytes 7fd61d94
+ 004e5a14 bytes 3bdc1d94
- 004e37f4 ["INT_ADD", "register:40f0:8", ["const:4e37f4:8", "const:4:8"]]
- 004e37f4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e5a24 ["INT_ADD", "register:40f0:8", ["const:4e5a24:8", "const:4:8"]]
+ 004e5a24 ["CALL", null, ["callee:00c5cb00:8"]]
- 004e37f4 bytes 7bd61d94
+ 004e5a24 bytes 37dc1d94
~~~


<a id="compare-d5a1ef0f24b341019f7abc10bb9b8d80"></a>

### [`004e49c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md) → [`004e6bf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e6/004e6bf4.md) _ZNK5Botan5PBKDF16pbkdf_iterationsEmRKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKhmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c5a760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a760.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00c5e080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e49fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md#insn-004e49fc) · [`004e4a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e49c4.md#insn-004e4a1c)
- 新版 [`004e6c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e6/004e6bf4.md#insn-004e6c2c) · [`004e6c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e6/004e6bf4.md#insn-004e6c4c)

~~~diff
- 004e49fc ["INT_ADD", "register:40f0:8", ["const:4e49fc:8", "const:4:8"]]
- 004e49fc ["CALL", null, ["callee:004b5aa8:8"]]
+ 004e6c2c ["INT_ADD", "register:40f0:8", ["const:4e6c2c:8", "const:4:8"]]
+ 004e6c2c ["CALL", null, ["callee:004b5aa8:8"]]
- 004e49fc bytes 9f3bff97
+ 004e6c2c bytes 9f3bff97
- 004e4a1c ["INT_ADD", "register:40f0:8", ["const:4e4a1c:8", "const:4:8"]]
- 004e4a1c ["CALL", null, ["callee:00c5e080:8"]]
+ 004e6c4c ["INT_ADD", "register:40f0:8", ["const:4e6c4c:8", "const:4:8"]]
+ 004e6c4c ["CALL", null, ["callee:00c5e080:8"]]
- 004e4a1c bytes 51d71d94
+ 004e6c4c bytes 0ddd1d94
~~~


<a id="compare-2fad28deb886ba09996a07abcee589b8"></a>

### [`004e4f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md) → [`004e718c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e718c.md) _ZN5Botan5PBKDF9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004e50c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004e72f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e72f0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e4fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e4fcc) · [`004e4fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e4fdc) · [`004e5018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md#insn-004e5018)
- 新版 [`004e71fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e718c.md#insn-004e71fc) · [`004e720c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e718c.md#insn-004e720c) · [`004e7248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e718c.md#insn-004e7248)

~~~diff
- 004e4fcc ["INT_ADD", "register:40f0:8", ["const:4e4fcc:8", "const:4:8"]]
- 004e4fcc ["CALL", null, ["callee:00475ae0:8"]]
+ 004e71fc ["INT_ADD", "register:40f0:8", ["const:4e71fc:8", "const:4:8"]]
+ 004e71fc ["CALL", null, ["callee:00475ae0:8"]]
- 004e4fcc bytes 393afe97
+ 004e71fc bytes 393afe97
- 004e4fdc ["INT_ADD", "register:40f0:8", ["const:4e4fdc:8", "const:4:8"]]
- 004e4fdc ["CALL", null, ["callee:004e72f0:8"]]
+ 004e720c ["INT_ADD", "register:40f0:8", ["const:4e720c:8", "const:4:8"]]
+ 004e720c ["CALL", null, ["callee:004e72f0:8"]]
- 004e4fdc bytes 39000094
+ 004e720c bytes 39000094
- 004e5018 ["INT_ADD", "register:40f0:8", ["const:4e5018:8", "const:4:8"]]
- 004e5018 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e7248 ["INT_ADD", "register:40f0:8", ["const:4e7248:8", "const:4:8"]]
+ 004e7248 ["CALL", null, ["callee:00c5cb00:8"]]
- 004e5018 bytes 72d01d94
+ 004e7248 bytes 2ed61d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-293943755f3e5374ca54784c2da41cc3"></a>

### [`004e50c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md) → [`004e72f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e72f0.md) FUN_004e72f0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004e4f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e4/004e4f5c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a750.md)
- 新版 呼出元 1件 [`004e718c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e718c.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5110) · [`004e5124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5124) · [`004e5140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e50c0.md#insn-004e5140)
- 新版 [`004e7340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e72f0.md#insn-004e7340) · [`004e7354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e72f0.md#insn-004e7354) · [`004e7370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e72f0.md#insn-004e7370)

~~~diff
- 004e5110 ["INT_ADD", "register:40f0:8", ["const:4e5110:8", "const:4:8"]]
- 004e5110 ["CALL", null, ["callee:0054331c:8"]]
+ 004e7340 ["INT_ADD", "register:40f0:8", ["const:4e7340:8", "const:4:8"]]
+ 004e7340 ["CALL", null, ["callee:0054331c:8"]]
- 004e5110 bytes f76f0194
+ 004e7340 bytes f76f0194
- 004e5124 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5124 ["INT_ADD", "register:40f0:8", ["const:4e5124:8", "const:4:8"]]
- 004e5124 ["CALLIND", null, ["register:0:8"]]
+ 004e7354 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e7354 ["INT_ADD", "register:40f0:8", ["const:4e7354:8", "const:4:8"]]
+ 004e7354 ["CALLIND", null, ["register:0:8"]]
- 004e5124 bytes 00013fd6
+ 004e7354 bytes 00013fd6
- 004e5140 ["INT_ADD", "register:40f0:8", ["const:4e5140:8", "const:4:8"]]
- 004e5140 ["CALL", null, ["callee:00c5e070:8"]]
+ 004e7370 ["INT_ADD", "register:40f0:8", ["const:4e7370:8", "const:4:8"]]
+ 004e7370 ["CALL", null, ["callee:00c5e070:8"]]
- 004e5140 bytes 84d51d94
+ 004e7370 bytes 40db1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe163bacb90da2cc4c77bb19bf0fa787"></a>

### [`004e5200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5200.md) → [`004e7430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e7430.md) _ZNK5Botan5PBKDF11pbkdf_timedEPhmRKNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKhmNS2_6chrono8durationIxNS2_5ratioIL

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e5200.md#insn-004e5220)
- 新版 [`004e7450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e7430.md#insn-004e7450)

~~~diff
- 004e5220 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5220 ["INT_ADD", "register:40f0:8", ["const:4e5220:8", "const:4:8"]]
- 004e5220 ["CALLIND", null, ["register:0:8"]]
+ 004e7450 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e7450 ["INT_ADD", "register:40f0:8", ["const:4e7450:8", "const:4:8"]]
+ 004e7450 ["CALLIND", null, ["register:0:8"]]
- 004e5220 bytes 00013fd6
+ 004e7450 bytes 00013fd6
~~~


<a id="compare-34fece85ce84468fa52bffc9a45bea97"></a>

### [`004e53d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md) → [`004e7608`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e7608.md) _ZNK5Botan5PBKDF11pbkdf_timedEmRKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKhmNS1_6chrono8durationIxNS1_5ratioILl1

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e5414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md#insn-004e5414) · [`004e5440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e5/004e53d8.md#insn-004e5440)
- 新版 [`004e7644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e7608.md#insn-004e7644) · [`004e7670`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e7/004e7608.md#insn-004e7670)

~~~diff
- 004e5414 ["INT_ADD", "register:40f0:8", ["const:4e5414:8", "const:4:8"]]
- 004e5414 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004e7644 ["INT_ADD", "register:40f0:8", ["const:4e7644:8", "const:4:8"]]
+ 004e7644 ["CALL", null, ["callee:004b5aa8:8"]]
- 004e5414 bytes 1939ff97
+ 004e7644 bytes 1939ff97
- 004e5440 ["COPY", "register:0:8", ["register:4040:8"]]
- 004e5440 ["INT_ADD", "register:40f0:8", ["const:4e5440:8", "const:4:8"]]
- 004e5440 ["CALLIND", null, ["register:0:8"]]
+ 004e7670 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004e7670 ["INT_ADD", "register:40f0:8", ["const:4e7670:8", "const:4:8"]]
+ 004e7670 ["CALLIND", null, ["register:0:8"]]
- 004e5440 bytes 00013fd6
+ 004e7670 bytes 00013fd6
~~~


<a id="compare-54e0dbe819d24a35ecd282331539ad90"></a>

### [`004e7624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md) → [`004e9854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9854.md) _ZN5Botan13hash_for_emsaERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a870.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ec0.md) [`00c5a070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a070.md)
- 新版 呼出元 1件 [`00c5e190`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e190.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d7e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d7e0.md) [`00c5d990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e766c) · [`004e7678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e7678) · [`004e7688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7624.md#insn-004e7688)
- 新版 [`004e989c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9854.md#insn-004e989c) · [`004e98a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9854.md#insn-004e98a8) · [`004e98b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9854.md#insn-004e98b8)

~~~diff
- 004e766c ["INT_ADD", "register:40f0:8", ["const:4e766c:8", "const:4:8"]]
- 004e766c ["CALL", null, ["callee:0043e0c0:8"]]
+ 004e989c ["INT_ADD", "register:40f0:8", ["const:4e989c:8", "const:4:8"]]
+ 004e989c ["CALL", null, ["callee:0043e0c0:8"]]
- 004e766c bytes 0952fd97
+ 004e989c bytes 0952fd97
- 004e7678 ["INT_ADD", "register:40f0:8", ["const:4e7678:8", "const:4:8"]]
- 004e7678 ["CALL", null, ["callee:00c5d990:8"]]
+ 004e98a8 ["INT_ADD", "register:40f0:8", ["const:4e98a8:8", "const:4:8"]]
+ 004e98a8 ["CALL", null, ["callee:00c5d990:8"]]
- 004e7678 bytes 7eca1d94
+ 004e98a8 bytes 3ad01d94
- 004e7688 ["INT_ADD", "register:40f0:8", ["const:4e7688:8", "const:4:8"]]
- 004e7688 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e98b8 ["INT_ADD", "register:40f0:8", ["const:4e98b8:8", "const:4:8"]]
+ 004e98b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 004e7688 bytes d6c61d94
+ 004e98b8 bytes 92cc1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f9a701c496cbcfd9f812a2289e5a5bb"></a>

### [`004e7804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md) → [`004e9a34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md) FUN_004e9a34

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0054f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f7a0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00545548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/00545548.md) [`005457e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00545/005457e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`005519d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005519d0.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00547778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547778.md) [`00547a14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00547/00547a14.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e7854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e7854) · [`004e7884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e7884) · [`004e78a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7804.md#insn-004e78a0)
- 新版 [`004e9a84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md#insn-004e9a84) · [`004e9ab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md#insn-004e9ab4) · [`004e9ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9a34.md#insn-004e9ad0)

~~~diff
- 004e7854 ["INT_ADD", "register:40f0:8", ["const:4e7854:8", "const:4:8"]]
- 004e7854 ["CALL", null, ["callee:0043e144:8"]]
+ 004e9a84 ["INT_ADD", "register:40f0:8", ["const:4e9a84:8", "const:4:8"]]
+ 004e9a84 ["CALL", null, ["callee:0043e144:8"]]
- 004e7854 bytes b051fd97
+ 004e9a84 bytes b051fd97
- 004e7884 ["INT_ADD", "register:40f0:8", ["const:4e7884:8", "const:4:8"]]
- 004e7884 ["CALL", null, ["callee:00547778:8"]]
+ 004e9ab4 ["INT_ADD", "register:40f0:8", ["const:4e9ab4:8", "const:4:8"]]
+ 004e9ab4 ["CALL", null, ["callee:00547778:8"]]
- 004e7884 bytes 31770194
+ 004e9ab4 bytes 31770194
- 004e78a0 ["INT_ADD", "register:40f0:8", ["const:4e78a0:8", "const:4:8"]]
- 004e78a0 ["CALL", null, ["callee:00547a14:8"]]
+ 004e9ad0 ["INT_ADD", "register:40f0:8", ["const:4e9ad0:8", "const:4:8"]]
+ 004e9ad0 ["CALL", null, ["callee:00547a14:8"]]
- 004e78a0 bytes d1770194
+ 004e9ad0 bytes d1770194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b4ed45fe521292fe494a0d4b9e8cdb1"></a>

### [`004e7920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md) → [`004e9b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9b50.md) FUN_004e9b50

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md#insn-004e796c) · [`004e797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e7/004e7920.md#insn-004e797c)
- 新版 [`004e9b9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9b50.md#insn-004e9b9c) · [`004e9bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e9/004e9b50.md#insn-004e9bac)

~~~diff
- 004e796c ["INT_ADD", "register:40f0:8", ["const:4e796c:8", "const:4:8"]]
- 004e796c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e9b9c ["INT_ADD", "register:40f0:8", ["const:4e9b9c:8", "const:4:8"]]
+ 004e9b9c ["CALL", null, ["callee:00c5cb00:8"]]
- 004e796c bytes 1dc61d94
+ 004e9b9c bytes d9cb1d94
- 004e797c ["INT_ADD", "register:40f0:8", ["const:4e797c:8", "const:4:8"]]
- 004e797c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004e9bac ["INT_ADD", "register:40f0:8", ["const:4e9bac:8", "const:4:8"]]
+ 004e9bac ["CALL", null, ["callee:00c5cb00:8"]]
- 004e797c bytes 19c61d94
+ 004e9bac bytes d5cb1d94
~~~


<a id="compare-e7fa0426af79383a6e8a716e97f7d6aa"></a>

### [`004e9098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md) → [`004eb2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004eb2c8.md) _ZN5Botan18create_private_keyERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS_21RandomNumberGeneratorES8_S8_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b20.md) [`00c5a8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5d440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d440.md) [`00c5e200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e9128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e9128) · [`004e913c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e913c) · [`004e9150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9098.md#insn-004e9150)
- 新版 [`004eb358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004eb2c8.md#insn-004eb358) · [`004eb36c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004eb2c8.md#insn-004eb36c) · [`004eb380`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004eb2c8.md#insn-004eb380)

~~~diff
- 004e9128 ["INT_ADD", "register:40f0:8", ["const:4e9128:8", "const:4:8"]]
- 004e9128 ["CALL", null, ["callee:00c5d440:8"]]
+ 004eb358 ["INT_ADD", "register:40f0:8", ["const:4eb358:8", "const:4:8"]]
+ 004eb358 ["CALL", null, ["callee:00c5d440:8"]]
- 004e9128 bytes 7ec21d94
+ 004eb358 bytes 3ac81d94
- 004e913c ["INT_ADD", "register:40f0:8", ["const:4e913c:8", "const:4:8"]]
- 004e913c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004eb36c ["INT_ADD", "register:40f0:8", ["const:4eb36c:8", "const:4:8"]]
+ 004eb36c ["CALL", null, ["callee:00c5cae0:8"]]
- 004e913c bytes 21c01d94
+ 004eb36c bytes ddc51d94
- 004e9150 ["INT_ADD", "register:40f0:8", ["const:4e9150:8", "const:4:8"]]
- 004e9150 ["CALL", null, ["callee:00c5e200:8"]]
+ 004eb380 ["INT_ADD", "register:40f0:8", ["const:4eb380:8", "const:4:8"]]
+ 004eb380 ["CALL", null, ["callee:00c5e200:8"]]
- 004e9150 bytes e4c51d94
+ 004eb380 bytes a0cb1d94
~~~


<a id="compare-5ff86527b5b209635fac7590eff54a6f"></a>

### [`004e9d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md) → [`004ebfc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004ebfc8.md) _ZN5Botan26probe_provider_private_keyERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_6vectorIS6_NS4_IS6_EEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004e9e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md#insn-004e9e3c) · [`004e9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9d98.md#insn-004e9e50)
- 新版 [`004ec06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004ebfc8.md#insn-004ec06c) · [`004ec080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004eb/004ebfc8.md#insn-004ec080)

~~~diff
- 004e9e3c ["INT_ADD", "register:40f0:8", ["const:4e9e3c:8", "const:4:8"]]
- 004e9e3c ["CALL", null, ["callee:0043e0c0:8"]]
+ 004ec06c ["INT_ADD", "register:40f0:8", ["const:4ec06c:8", "const:4:8"]]
+ 004ec06c ["CALL", null, ["callee:0043e0c0:8"]]
- 004e9e3c bytes 1548fd97
+ 004ec06c bytes 1548fd97
- 004e9e50 ["INT_ADD", "register:40f0:8", ["const:4e9e50:8", "const:4:8"]]
- 004e9e50 ["CALL", null, ["callee:0054331c:8"]]
+ 004ec080 ["INT_ADD", "register:40f0:8", ["const:4ec080:8", "const:4:8"]]
+ 004ec080 ["CALL", null, ["callee:0054331c:8"]]
- 004e9e50 bytes a75c0194
+ 004ec080 bytes a75c0194
~~~


<a id="compare-cb70774c2fd285fa1c8f198cd65b539e"></a>

### [`004ea380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md) → [`004ec5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ec5b0.md) _ZNK5Botan10Public_Key7get_oidEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ea3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3b4) · [`004ea3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3c0) · [`004ea3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea380.md#insn-004ea3d0)
- 新版 [`004ec5e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ec5b0.md#insn-004ec5e4) · [`004ec5f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ec5b0.md#insn-004ec5f0) · [`004ec600`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004ec5b0.md#insn-004ec600)

~~~diff
- 004ea3b4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ea3b4 ["INT_ADD", "register:40f0:8", ["const:4ea3b4:8", "const:4:8"]]
- 004ea3b4 ["CALLIND", null, ["register:0:8"]]
+ 004ec5e4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004ec5e4 ["INT_ADD", "register:40f0:8", ["const:4ec5e4:8", "const:4:8"]]
+ 004ec5e4 ["CALLIND", null, ["register:0:8"]]
- 004ea3b4 bytes 20013fd6
+ 004ec5e4 bytes 20013fd6
- 004ea3c0 ["INT_ADD", "register:40f0:8", ["const:4ea3c0:8", "const:4:8"]]
- 004ea3c0 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 004ec5f0 ["INT_ADD", "register:40f0:8", ["const:4ec5f0:8", "const:4:8"]]
+ 004ec5f0 ["CALL", null, ["callee:00c5d2d0:8"]]
- 004ea3c0 bytes 7cbd1d94
+ 004ec5f0 bytes 38c31d94
- 004ea3d0 ["INT_ADD", "register:40f0:8", ["const:4ea3d0:8", "const:4:8"]]
- 004ea3d0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ec600 ["INT_ADD", "register:40f0:8", ["const:4ec600:8", "const:4:8"]]
+ 004ec600 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ea3d0 bytes 84bb1d94
+ 004ec600 bytes 40c11d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6958b3e82f88f6ac3e68946157ccdeb8"></a>

### [`004ea860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md) → [`004eca90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004eca90.md) _ZNK5Botan10Public_Key18fingerprint_publicERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8f0.md) [`00c5a900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a900.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e210.md) [`00c5e220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ea88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea88c) · [`004ea8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea8a0) · [`004ea8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ea/004ea860.md#insn-004ea8b0)
- 新版 [`004ecabc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004eca90.md#insn-004ecabc) · [`004ecad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004eca90.md#insn-004ecad0) · [`004ecae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ec/004eca90.md#insn-004ecae0)

~~~diff
- 004ea88c ["INT_ADD", "register:40f0:8", ["const:4ea88c:8", "const:4:8"]]
- 004ea88c ["CALL", null, ["callee:00c5e220:8"]]
+ 004ecabc ["INT_ADD", "register:40f0:8", ["const:4ecabc:8", "const:4:8"]]
+ 004ecabc ["CALL", null, ["callee:00c5e220:8"]]
- 004ea88c bytes 1dc01d94
+ 004ecabc bytes d9c51d94
- 004ea8a0 ["INT_ADD", "register:40f0:8", ["const:4ea8a0:8", "const:4:8"]]
- 004ea8a0 ["CALL", null, ["callee:00c5e210:8"]]
+ 004ecad0 ["INT_ADD", "register:40f0:8", ["const:4ecad0:8", "const:4:8"]]
+ 004ecad0 ["CALL", null, ["callee:00c5e210:8"]]
- 004ea8a0 bytes 14c01d94
+ 004ecad0 bytes d0c51d94
- 004ea8b0 ["INT_ADD", "register:40f0:8", ["const:4ea8b0:8", "const:4:8"]]
- 004ea8b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ecae0 ["INT_ADD", "register:40f0:8", ["const:4ecae0:8", "const:4:8"]]
+ 004ecae0 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ea8b0 bytes 4cba1d94
+ 004ecae0 bytes 08c01d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d841e16dbb292da549eada6d77eb182"></a>

### [`004ec5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md) → [`004ee7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee7f8.md) FUN_004ee7f8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`005d5db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005d5/005d5db4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ec5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md#insn-004ec5e4)
- 新版 [`004ee814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ee/004ee7f8.md#insn-004ee814)

~~~diff
- 004ec5e4 ["INT_ADD", "register:40f0:8", ["const:4ec5e4:8", "const:4:8"]]
- 004ec5e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ee814 ["INT_ADD", "register:40f0:8", ["const:4ee814:8", "const:4:8"]]
+ 004ee814 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ec5e4 bytes ffb21d94
+ 004ee814 bytes bbb81d94
~~~


<a id="compare-94acdf8e4385e046f8c3b42fc6f2ddf9"></a>

### [`004ecf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md) → [`004ef184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef184.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceENSt6__ndk18functionIFNS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEvEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ecf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecf98) · [`004ecfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecfc4) · [`004ecfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ecf54.md#insn-004ecfdc)
- 新版 [`004ef1c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef184.md#insn-004ef1c8) · [`004ef1f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef184.md#insn-004ef1f4) · [`004ef20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef184.md#insn-004ef20c)

~~~diff
- 004ecf98 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ecf98 ["INT_ADD", "register:40f0:8", ["const:4ecf98:8", "const:4:8"]]
- 004ecf98 ["CALLIND", null, ["register:0:8"]]
+ 004ef1c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ef1c8 ["INT_ADD", "register:40f0:8", ["const:4ef1c8:8", "const:4:8"]]
+ 004ef1c8 ["CALLIND", null, ["register:0:8"]]
- 004ecf98 bytes 00013fd6
+ 004ef1c8 bytes 00013fd6
- 004ecfc4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ecfc4 ["INT_ADD", "register:40f0:8", ["const:4ecfc4:8", "const:4:8"]]
- 004ecfc4 ["CALLIND", null, ["register:0:8"]]
+ 004ef1f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ef1f4 ["INT_ADD", "register:40f0:8", ["const:4ef1f4:8", "const:4:8"]]
+ 004ef1f4 ["CALLIND", null, ["register:0:8"]]
- 004ecfc4 bytes 00013fd6
+ 004ef1f4 bytes 00013fd6
- 004ecfdc ["INT_ADD", "register:40f0:8", ["const:4ecfdc:8", "const:4:8"]]
- 004ecfdc ["CALL", null, ["callee:004ef2b0:8"]]
+ 004ef20c ["INT_ADD", "register:40f0:8", ["const:4ef20c:8", "const:4:8"]]
+ 004ef20c ["CALL", null, ["callee:004ef2b0:8"]]
- 004ecfdc bytes 29000094
+ 004ef20c bytes 29000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f955fa9aec41058f62bb79118ee9702"></a>

### [`004ee388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md) → [`004f05b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f05b8.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorENSt6__ndk18functionIFNS5_12basic_stringIcNS5_11char_traitsIcEENS5_9all

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee3c4) · [`004ee3e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee3e4) · [`004ee414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee388.md#insn-004ee414)
- 新版 [`004f05f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f05b8.md#insn-004f05f4) · [`004f0614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f05b8.md#insn-004f0614) · [`004f0644`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f05b8.md#insn-004f0644)

~~~diff
- 004ee3c4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004ee3c4 ["INT_ADD", "register:40f0:8", ["const:4ee3c4:8", "const:4:8"]]
- 004ee3c4 ["CALLIND", null, ["register:0:8"]]
+ 004f05f4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f05f4 ["INT_ADD", "register:40f0:8", ["const:4f05f4:8", "const:4:8"]]
+ 004f05f4 ["CALLIND", null, ["register:0:8"]]
- 004ee3c4 bytes 20013fd6
+ 004f05f4 bytes 20013fd6
- 004ee3e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee3e4 ["INT_ADD", "register:40f0:8", ["const:4ee3e4:8", "const:4:8"]]
- 004ee3e4 ["CALLIND", null, ["register:0:8"]]
+ 004f0614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f0614 ["INT_ADD", "register:40f0:8", ["const:4f0614:8", "const:4:8"]]
+ 004f0614 ["CALLIND", null, ["register:0:8"]]
- 004ee3e4 bytes 00013fd6
+ 004f0614 bytes 00013fd6
- 004ee414 ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee414 ["INT_ADD", "register:40f0:8", ["const:4ee414:8", "const:4:8"]]
- 004ee414 ["CALLIND", null, ["register:0:8"]]
+ 004f0644 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f0644 ["INT_ADD", "register:40f0:8", ["const:4f0644:8", "const:4:8"]]
+ 004f0644 ["CALLIND", null, ["register:0:8"]]
- 004ee414 bytes 00013fd6
+ 004f0644 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8069dd5e0857a90bd20e8fc96f6359db"></a>

### [`004ee574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md) → [`004f07a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07a4.md) _ZN5Botan5PKCS88load_keyERNS_10DataSourceERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a960.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md#insn-004ee598) · [`004ee5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee574.md#insn-004ee5c0)
- 新版 [`004f07c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07a4.md#insn-004f07c8) · [`004f07f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f07a4.md#insn-004f07f0)

~~~diff
- 004ee598 ["INT_ADD", "register:40f0:8", ["const:4ee598:8", "const:4:8"]]
- 004ee598 ["CALL", null, ["callee:00c5e280:8"]]
+ 004f07c8 ["INT_ADD", "register:40f0:8", ["const:4f07c8:8", "const:4:8"]]
+ 004f07c8 ["CALL", null, ["callee:00c5e280:8"]]
- 004ee598 bytes f2b01d94
+ 004f07c8 bytes aeb61d94
- 004ee5c0 ["INT_ADD", "register:40f0:8", ["const:4ee5c0:8", "const:4:8"]]
- 004ee5c0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004f07f0 ["INT_ADD", "register:40f0:8", ["const:4f07f0:8", "const:4:8"]]
+ 004f07f0 ["CALL", null, ["callee:00c5cb30:8"]]
- 004ee5c0 bytes 14ab1d94
+ 004f07f0 bytes d0b01d94
~~~


<a id="compare-4d32b5f5ba375f8d9037e7b748fb83bb"></a>

### [`004ee6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md) → [`004f08d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f08d4.md) _ZN5Botan5PKCS88load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS_21RandomNumberGeneratorENS1_8functionIFS7_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ed080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ed/004ed080.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004ef2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ef/004ef2b0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ee6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee6d0) · [`004ee6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee6ec) · [`004ee71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004ee6a4.md#insn-004ee71c)
- 新版 [`004f0900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f08d4.md#insn-004f0900) · [`004f091c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f08d4.md#insn-004f091c) · [`004f094c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f08d4.md#insn-004f094c)

~~~diff
- 004ee6d0 ["INT_ADD", "register:40f0:8", ["const:4ee6d0:8", "const:4:8"]]
- 004ee6d0 ["CALL", null, ["callee:00c5e2b0:8"]]
+ 004f0900 ["INT_ADD", "register:40f0:8", ["const:4f0900:8", "const:4:8"]]
+ 004f0900 ["CALL", null, ["callee:00c5e2b0:8"]]
- 004ee6d0 bytes b0b01d94
+ 004f0900 bytes 6cb61d94
- 004ee6ec ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee6ec ["INT_ADD", "register:40f0:8", ["const:4ee6ec:8", "const:4:8"]]
- 004ee6ec ["CALLIND", null, ["register:0:8"]]
+ 004f091c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f091c ["INT_ADD", "register:40f0:8", ["const:4f091c:8", "const:4:8"]]
+ 004f091c ["CALLIND", null, ["register:0:8"]]
- 004ee6ec bytes 00013fd6
+ 004f091c bytes 00013fd6
- 004ee71c ["COPY", "register:0:8", ["register:4040:8"]]
- 004ee71c ["INT_ADD", "register:40f0:8", ["const:4ee71c:8", "const:4:8"]]
- 004ee71c ["CALLIND", null, ["register:0:8"]]
+ 004f094c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f094c ["INT_ADD", "register:40f0:8", ["const:4f094c:8", "const:4:8"]]
+ 004f094c ["CALLIND", null, ["register:0:8"]]
- 004ee71c bytes 00013fd6
+ 004f094c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3149d98c64df08a19eb74703032c74b9"></a>

### [`004eebb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md) → [`004f0de8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0de8.md) _ZN5Botan5PKCS88copy_keyERKNS_11Private_KeyERNS_21RandomNumberGeneratorE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a980.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e2a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004eebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md#insn-004eebd8) · [`004eec00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ee/004eebb8.md#insn-004eec00)
- 新版 [`004f0e08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0de8.md#insn-004f0e08) · [`004f0e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f0/004f0de8.md#insn-004f0e30)

~~~diff
- 004eebd8 ["INT_ADD", "register:40f0:8", ["const:4eebd8:8", "const:4:8"]]
- 004eebd8 ["CALL", null, ["callee:00c5e2a0:8"]]
+ 004f0e08 ["INT_ADD", "register:40f0:8", ["const:4f0e08:8", "const:4:8"]]
+ 004f0e08 ["CALL", null, ["callee:00c5e2a0:8"]]
- 004eebd8 bytes 6aaf1d94
+ 004f0e08 bytes 26b51d94
- 004eec00 ["INT_ADD", "register:40f0:8", ["const:4eec00:8", "const:4:8"]]
- 004eec00 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004f0e30 ["INT_ADD", "register:40f0:8", ["const:4f0e30:8", "const:4:8"]]
+ 004f0e30 ["CALL", null, ["callee:00c5cb30:8"]]
- 004eec00 bytes 84a91d94
+ 004f0e30 bytes 40af1d94
~~~


<a id="compare-76fd1342b338860e0b90e067779ab636"></a>

### [`004ef2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef2ac.md) → [`004f14dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f14dc.md) _ZN5Botan16PK_Encryptor_EMED0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a540.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5de60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ef2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef2ac.md#insn-004ef2bc)
- 新版 [`004f14ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f14dc.md#insn-004f14ec)

~~~diff
- 004ef2bc ["INT_ADD", "register:40f0:8", ["const:4ef2bc:8", "const:4:8"]]
- 004ef2bc ["CALL", null, ["callee:00c5de60:8"]]
+ 004f14ec ["INT_ADD", "register:40f0:8", ["const:4f14ec:8", "const:4:8"]]
+ 004f14ec ["CALL", null, ["callee:00c5de60:8"]]
- 004ef2bc bytes a1ac1d94
+ 004f14ec bytes 5db21d94
~~~


<a id="compare-b97cb2238a04b79272907806474a3708"></a>

### [`004ef670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef670.md) → [`004f18a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18a0.md) _ZN5Botan16PK_Decryptor_EMED0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a530.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5de50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5de50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ef680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004ef670.md#insn-004ef680)
- 新版 [`004f18b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f18a0.md#insn-004f18b0)

~~~diff
- 004ef680 ["INT_ADD", "register:40f0:8", ["const:4ef680:8", "const:4:8"]]
- 004ef680 ["CALL", null, ["callee:00c5de50:8"]]
+ 004f18b0 ["INT_ADD", "register:40f0:8", ["const:4f18b0:8", "const:4:8"]]
+ 004f18b0 ["CALL", null, ["callee:00c5de50:8"]]
- 004ef680 bytes acab1d94
+ 004f18b0 bytes 68b11d94
~~~


<a id="compare-b0154b52c21a226b4a3d018fb44a4929"></a>

### [`004efdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efdc4.md) → [`004f1ff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1ff4.md) _ZN5Botan16PK_Key_AgreementaSEOS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004efdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ef/004efdc4.md#insn-004efdfc)
- 新版 [`004f202c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f1/004f1ff4.md#insn-004f202c)

~~~diff
- 004efdfc ["COPY", "register:0:8", ["register:4048:8"]]
- 004efdfc ["INT_ADD", "register:40f0:8", ["const:4efdfc:8", "const:4:8"]]
- 004efdfc ["CALLIND", null, ["register:0:8"]]
+ 004f202c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004f202c ["INT_ADD", "register:40f0:8", ["const:4f202c:8", "const:4:8"]]
+ 004f202c ["CALLIND", null, ["register:0:8"]]
- 004efdfc bytes 20013fd6
+ 004f202c bytes 20013fd6
~~~


<a id="compare-df6e5ac58b961ae13948c5c4f5ff0253"></a>

### [`004f0a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0a5c.md) → [`004f2c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2c8c.md) _ZN5Botan11PK_Verifier14verify_messageEPKhmS2_m

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9d0.md) · 呼出先 1件 [`00c5a590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a590.md)
- 新版 呼出元 1件 [`00c5e2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2f0.md) · 呼出先 1件 [`00c5deb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5deb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f0a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0a5c.md#insn-004f0a84)
- 新版 [`004f2cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2c8c.md#insn-004f2cb4)

~~~diff
- 004f0a84 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f0a84 ["INT_ADD", "register:40f0:8", ["const:4f0a84:8", "const:4:8"]]
- 004f0a84 ["CALLIND", null, ["register:0:8"]]
+ 004f2cb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f2cb4 ["INT_ADD", "register:40f0:8", ["const:4f2cb4:8", "const:4:8"]]
+ 004f2cb4 ["CALLIND", null, ["register:0:8"]]
- 004f0a84 bytes 00013fd6
+ 004f2cb4 bytes 00013fd6
~~~


<a id="compare-4fd22ad1a13160dcdf9217c6c4af5391"></a>

### [`004f0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md) → [`004f3120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3120.md) FUN_004f3120

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004f0ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ab4.md) · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`004f2ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f2/004f2ce4.md) · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f0f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f68) · [`004f0f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f84) · [`004f0f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f0/004f0ef0.md#insn-004f0f94)
- 新版 [`004f3198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3120.md#insn-004f3198) · [`004f31b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3120.md#insn-004f31b4) · [`004f31c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3120.md#insn-004f31c4)

~~~diff
- 004f0f68 ["INT_ADD", "register:40f0:8", ["const:4f0f68:8", "const:4:8"]]
- 004f0f68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004f3198 ["INT_ADD", "register:40f0:8", ["const:4f3198:8", "const:4:8"]]
+ 004f3198 ["CALL", null, ["callee:00c5cae0:8"]]
- 004f0f68 bytes 96a01d94
+ 004f3198 bytes 52a61d94
- 004f0f84 ["INT_ADD", "register:40f0:8", ["const:4f0f84:8", "const:4:8"]]
- 004f0f84 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004f31b4 ["INT_ADD", "register:40f0:8", ["const:4f31b4:8", "const:4:8"]]
+ 004f31b4 ["CALL", null, ["callee:00c5cce0:8"]]
- 004f0f84 bytes 0fa11d94
+ 004f31b4 bytes cba61d94
- 004f0f94 ["INT_ADD", "register:40f0:8", ["const:4f0f94:8", "const:4:8"]]
- 004f0f94 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004f31c4 ["INT_ADD", "register:40f0:8", ["const:4f31c4:8", "const:4:8"]]
+ 004f31c4 ["CALL", null, ["callee:00c5cc50:8"]]
- 004f0f94 bytes e7a01d94
+ 004f31c4 bytes a3a61d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f30278174e520aded557747f7af948d3"></a>

### [`004f18b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md) → [`004f3ae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3ae8.md) _ZN5Botan4X5098load_keyERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a990.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md) [`00c5aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa00.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e2b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2b0.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md) [`00c5e320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f18e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18e0) · [`004f18e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18e8) · [`004f18f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f18b8.md#insn-004f18f4)
- 新版 [`004f3b10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3ae8.md#insn-004f3b10) · [`004f3b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3ae8.md#insn-004f3b18) · [`004f3b24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3ae8.md#insn-004f3b24)

~~~diff
- 004f18e0 ["INT_ADD", "register:40f0:8", ["const:4f18e0:8", "const:4:8"]]
- 004f18e0 ["CALL", null, ["callee:00c5e2b0:8"]]
+ 004f3b10 ["INT_ADD", "register:40f0:8", ["const:4f3b10:8", "const:4:8"]]
+ 004f3b10 ["CALL", null, ["callee:00c5e2b0:8"]]
- 004f18e0 bytes 2ca41d94
+ 004f3b10 bytes e8a91d94
- 004f18e8 ["INT_ADD", "register:40f0:8", ["const:4f18e8:8", "const:4:8"]]
- 004f18e8 ["CALL", null, ["callee:00c5e320:8"]]
+ 004f3b18 ["INT_ADD", "register:40f0:8", ["const:4f3b18:8", "const:4:8"]]
+ 004f3b18 ["CALL", null, ["callee:00c5e320:8"]]
- 004f18e8 bytes 46a41d94
+ 004f3b18 bytes 02aa1d94
- 004f18f4 ["INT_ADD", "register:40f0:8", ["const:4f18f4:8", "const:4:8"]]
- 004f18f4 ["CALL", null, ["callee:00c5e2c0:8"]]
+ 004f3b24 ["INT_ADD", "register:40f0:8", ["const:4f3b24:8", "const:4:8"]]
+ 004f3b24 ["CALL", null, ["callee:00c5e2c0:8"]]
- 004f18f4 bytes 2ba41d94
+ 004f3b24 bytes e7a91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b758d5e7d07ece6c083ce4999a1250d"></a>

### [`004f1b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md) → [`004f3d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3d3c.md) _ZN5Botan21RandomNumberGenerator23randomize_with_ts_inputEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md) [`00c5aa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa40.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) [`00c5e350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e350.md) [`00c5e360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e360.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b40) · [`004f1b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b48) · [`004f1b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1b0c.md#insn-004f1b6c)
- 新版 [`004f3d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3d3c.md#insn-004f3d70) · [`004f3d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3d3c.md#insn-004f3d78) · [`004f3d9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3d3c.md#insn-004f3d9c)

~~~diff
- 004f1b40 ["INT_ADD", "register:40f0:8", ["const:4f1b40:8", "const:4:8"]]
- 004f1b40 ["CALL", null, ["callee:00c5e350:8"]]
+ 004f3d70 ["INT_ADD", "register:40f0:8", ["const:4f3d70:8", "const:4:8"]]
+ 004f3d70 ["CALL", null, ["callee:00c5e350:8"]]
- 004f1b40 bytes bca31d94
+ 004f3d70 bytes 78a91d94
- 004f1b48 ["INT_ADD", "register:40f0:8", ["const:4f1b48:8", "const:4:8"]]
- 004f1b48 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004f3d78 ["INT_ADD", "register:40f0:8", ["const:4f3d78:8", "const:4:8"]]
+ 004f3d78 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004f1b48 bytes 5a9f1d94
+ 004f3d78 bytes 16a51d94
- 004f1b6c ["INT_ADD", "register:40f0:8", ["const:4f1b6c:8", "const:4:8"]]
- 004f1b6c ["CALL", null, ["callee:00c5e360:8"]]
+ 004f3d9c ["INT_ADD", "register:40f0:8", ["const:4f3d9c:8", "const:4:8"]]
+ 004f3d9c ["CALL", null, ["callee:00c5e360:8"]]
- 004f1b6c bytes b5a31d94
+ 004f3d9c bytes 71a91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f3cd6d0aea92c76e73e47a89c6a895b"></a>

### [`004f1bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md) → [`004f3dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3dec.md) _ZN5Botan2OS23get_system_timestamp_nsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md) [`00c5e350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1be0) · [`004f1be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1be8) · [`004f1c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1bbc.md#insn-004f1c28)
- 新版 [`004f3e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3dec.md#insn-004f3e10) · [`004f3e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3dec.md#insn-004f3e18) · [`004f3e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3dec.md#insn-004f3e58)

~~~diff
- 004f1be0 ["INT_ADD", "register:40f0:8", ["const:4f1be0:8", "const:4:8"]]
- 004f1be0 ["CALL", null, ["callee:00c5e350:8"]]
+ 004f3e10 ["INT_ADD", "register:40f0:8", ["const:4f3e10:8", "const:4:8"]]
+ 004f3e10 ["CALL", null, ["callee:00c5e350:8"]]
- 004f1be0 bytes 94a31d94
+ 004f3e10 bytes 50a91d94
- 004f1be8 ["INT_ADD", "register:40f0:8", ["const:4f1be8:8", "const:4:8"]]
- 004f1be8 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004f3e18 ["INT_ADD", "register:40f0:8", ["const:4f3e18:8", "const:4:8"]]
+ 004f3e18 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004f1be8 bytes 329f1d94
+ 004f3e18 bytes eea41d94
- 004f1c28 ["INT_ADD", "register:40f0:8", ["const:4f1c28:8", "const:4:8"]]
- 004f1c28 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004f3e58 ["INT_ADD", "register:40f0:8", ["const:4f3e58:8", "const:4:8"]]
+ 004f3e58 ["CALL", null, ["callee:00c5cb30:8"]]
- 004f1c28 bytes 7a9d1d94
+ 004f3e58 bytes 36a31d94
~~~


<a id="compare-d6a2e527d950b2dc1a03057316ec1110"></a>

### [`004f1c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md) → [`004f3e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3e5c.md) _ZN5Botan2OS25get_high_resolution_clockEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aa40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa40.md) · 呼出先 3件 [`00c591f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591f0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa30.md)
- 新版 呼出元 1件 [`00c5e360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e360.md) · 呼出先 3件 [`00c5cb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb10.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c50) · [`004f1c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c60) · [`004f1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1c2c.md#insn-004f1c70)
- 新版 [`004f3e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3e5c.md#insn-004f3e80) · [`004f3e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3e5c.md#insn-004f3e90) · [`004f3ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3e5c.md#insn-004f3ea0)

~~~diff
- 004f1c50 ["INT_ADD", "register:40f0:8", ["const:4f1c50:8", "const:4:8"]]
- 004f1c50 ["CALL", null, ["callee:00c5e350:8"]]
+ 004f3e80 ["INT_ADD", "register:40f0:8", ["const:4f3e80:8", "const:4:8"]]
+ 004f3e80 ["CALL", null, ["callee:00c5e350:8"]]
- 004f1c50 bytes 78a31d94
+ 004f3e80 bytes 34a91d94
- 004f1c60 ["INT_ADD", "register:40f0:8", ["const:4f1c60:8", "const:4:8"]]
- 004f1c60 ["CALL", null, ["callee:00c5e350:8"]]
+ 004f3e90 ["INT_ADD", "register:40f0:8", ["const:4f3e90:8", "const:4:8"]]
+ 004f3e90 ["CALL", null, ["callee:00c5e350:8"]]
- 004f1c60 bytes 74a31d94
+ 004f3e90 bytes 30a91d94
- 004f1c70 ["INT_ADD", "register:40f0:8", ["const:4f1c70:8", "const:4:8"]]
- 004f1c70 ["CALL", null, ["callee:00c5e350:8"]]
+ 004f3ea0 ["INT_ADD", "register:40f0:8", ["const:4f3ea0:8", "const:4:8"]]
+ 004f3ea0 ["CALL", null, ["callee:00c5e350:8"]]
- 004f1c70 bytes 70a31d94
+ 004f3ea0 bytes 2ca91d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-23591884aea09b90e7b63548f49e4c23"></a>

### [`004f1ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ccc.md) → [`004f3efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3efc.md) _ZN5Botan21RandomNumberGenerator20randomize_with_inputEPhmPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1ccc.md#insn-004f1cf8)
- 新版 [`004f3f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3efc.md#insn-004f3f28)

~~~diff
- 004f1cf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f1cf8 ["INT_ADD", "register:40f0:8", ["const:4f1cf8:8", "const:4:8"]]
- 004f1cf8 ["CALLIND", null, ["register:0:8"]]
+ 004f3f28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f3f28 ["INT_ADD", "register:40f0:8", ["const:4f3f28:8", "const:4:8"]]
+ 004f3f28 ["CALLIND", null, ["register:0:8"]]
- 004f1cf8 bytes 00013fd6
+ 004f3f28 bytes 00013fd6
~~~


<a id="compare-bf469ceead9f3c179c260dd6a1cbdba0"></a>

### [`004f1d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md) → [`004f3f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3f50.md) _ZN5Botan21RandomNumberGenerator6reseedERNS_15Entropy_SourcesEmNSt6__ndk16chrono8durationIxNS3_5ratioILl1ELl1000EEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f1d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d44) · [`004f1d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d74) · [`004f1d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f1/004f1d20.md#insn-004f1d84)
- 新版 [`004f3f74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3f50.md#insn-004f3f74) · [`004f3fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3f50.md#insn-004f3fa4) · [`004f3fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f3/004f3f50.md#insn-004f3fb4)

~~~diff
- 004f1d44 ["INT_ADD", "register:40f0:8", ["const:4f1d44:8", "const:4:8"]]
- 004f1d44 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004f3f74 ["INT_ADD", "register:40f0:8", ["const:4f3f74:8", "const:4:8"]]
+ 004f3f74 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004f1d44 bytes db9e1d94
+ 004f3f74 bytes 97a41d94
- 004f1d74 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f1d74 ["INT_ADD", "register:40f0:8", ["const:4f1d74:8", "const:4:8"]]
- 004f1d74 ["CALLIND", null, ["register:0:8"]]
+ 004f3fa4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004f3fa4 ["INT_ADD", "register:40f0:8", ["const:4f3fa4:8", "const:4:8"]]
+ 004f3fa4 ["CALLIND", null, ["register:0:8"]]
- 004f1d74 bytes 00013fd6
+ 004f3fa4 bytes 00013fd6
- 004f1d84 ["INT_ADD", "register:40f0:8", ["const:4f1d84:8", "const:4:8"]]
- 004f1d84 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004f3fb4 ["INT_ADD", "register:40f0:8", ["const:4f3fb4:8", "const:4:8"]]
+ 004f3fb4 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004f1d84 bytes cb9e1d94
+ 004f3fb4 bytes 87a41d94
~~~


<a id="compare-d0aa427915a7ad626c04486416c58619"></a>

### [`004f22b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md) → [`004f44e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f44e4.md) _ZNK5Botan13RSA_PublicKey20algorithm_identifierEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f22ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f22ec) · [`004f22fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f22fc) · [`004f230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f22b4.md#insn-004f230c)
- 新版 [`004f451c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f44e4.md#insn-004f451c) · [`004f452c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f44e4.md#insn-004f452c) · [`004f453c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f44e4.md#insn-004f453c)

~~~diff
- 004f22ec ["COPY", "register:0:8", ["register:4050:8"]]
- 004f22ec ["INT_ADD", "register:40f0:8", ["const:4f22ec:8", "const:4:8"]]
- 004f22ec ["CALLIND", null, ["register:0:8"]]
+ 004f451c ["COPY", "register:0:8", ["register:4050:8"]]
+ 004f451c ["INT_ADD", "register:40f0:8", ["const:4f451c:8", "const:4:8"]]
+ 004f451c ["CALLIND", null, ["register:0:8"]]
- 004f22ec bytes 40013fd6
+ 004f451c bytes 40013fd6
- 004f22fc ["INT_ADD", "register:40f0:8", ["const:4f22fc:8", "const:4:8"]]
- 004f22fc ["CALL", null, ["callee:00c5e370:8"]]
+ 004f452c ["INT_ADD", "register:40f0:8", ["const:4f452c:8", "const:4:8"]]
+ 004f452c ["CALL", null, ["callee:00c5e370:8"]]
- 004f22fc bytes d5a11d94
+ 004f452c bytes 91a71d94
- 004f230c ["INT_ADD", "register:40f0:8", ["const:4f230c:8", "const:4:8"]]
- 004f230c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004f453c ["INT_ADD", "register:40f0:8", ["const:4f453c:8", "const:4:8"]]
+ 004f453c ["CALL", null, ["callee:00c5cb00:8"]]
- 004f230c bytes b59b1d94
+ 004f453c bytes 71a11d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae6bd5128202f4ab5829fd31051b2f03"></a>

### [`004f2364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md) → [`004f4594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4594.md) _ZTv0_n72_NK5Botan13RSA_PublicKey20algorithm_identifierEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e370.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f23a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23a8) · [`004f23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23b8) · [`004f23c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f2/004f2364.md#insn-004f23c8)
- 新版 [`004f45d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4594.md#insn-004f45d8) · [`004f45e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4594.md#insn-004f45e8) · [`004f45f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f4/004f4594.md#insn-004f45f8)

~~~diff
- 004f23a8 ["COPY", "register:0:8", ["register:4058:8"]]
- 004f23a8 ["INT_ADD", "register:40f0:8", ["const:4f23a8:8", "const:4:8"]]
- 004f23a8 ["CALLIND", null, ["register:0:8"]]
+ 004f45d8 ["COPY", "register:0:8", ["register:4058:8"]]
+ 004f45d8 ["INT_ADD", "register:40f0:8", ["const:4f45d8:8", "const:4:8"]]
+ 004f45d8 ["CALLIND", null, ["register:0:8"]]
- 004f23a8 bytes 60013fd6
+ 004f45d8 bytes 60013fd6
- 004f23b8 ["INT_ADD", "register:40f0:8", ["const:4f23b8:8", "const:4:8"]]
- 004f23b8 ["CALL", null, ["callee:00c5e370:8"]]
+ 004f45e8 ["INT_ADD", "register:40f0:8", ["const:4f45e8:8", "const:4:8"]]
+ 004f45e8 ["CALL", null, ["callee:00c5e370:8"]]
- 004f23b8 bytes a6a11d94
+ 004f45e8 bytes 62a71d94
- 004f23c8 ["INT_ADD", "register:40f0:8", ["const:4f23c8:8", "const:4:8"]]
- 004f23c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004f45f8 ["INT_ADD", "register:40f0:8", ["const:4f45f8:8", "const:4:8"]]
+ 004f45f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 004f23c8 bytes 869b1d94
+ 004f45f8 bytes 42a11d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f3b53d3a775744924334021f0bd3f20"></a>

### [`004f5578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5578.md) → [`004f77a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77a8.md) _ZTv0_n104_NK5Botan13RSA_PublicKey20create_encryption_opERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9a

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5aa90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e3b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f558c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5578.md#insn-004f558c)
- 新版 [`004f77bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f7/004f77a8.md#insn-004f77bc)

~~~diff
- 004f558c ["INT_ADD", "register:40f0:8", ["const:4f558c:8", "const:4:8"]]
- 004f558c ["CALL", null, ["callee:00c5e3b0:8"]]
+ 004f77bc ["INT_ADD", "register:40f0:8", ["const:4f77bc:8", "const:4:8"]]
+ 004f77bc ["CALL", null, ["callee:00c5e3b0:8"]]
- 004f558c bytes 41951d94
+ 004f77bc bytes fd9a1d94
~~~


<a id="compare-27badfb7d0be482bc5f83b1e2f449881"></a>

### [`004f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5eb8.md) → [`004f80e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f80e8.md) _ZN5Botan7SHA_16010compress_nEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f5f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f5/004f5eb8.md#insn-004f5f18)
- 新版 [`004f8148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004f8/004f80e8.md#insn-004f8148)

~~~diff
- 004f5f18 ["INT_ADD", "register:40f0:8", ["const:4f5f18:8", "const:4:8"]]
- 004f5f18 ["CALL", null, ["callee:00542ec0:8"]]
+ 004f8148 ["INT_ADD", "register:40f0:8", ["const:4f8148:8", "const:4:8"]]
+ 004f8148 ["CALL", null, ["callee:00542ec0:8"]]
- 004f5f18 bytes 5e2b0194
+ 004f8148 bytes 5e2b0194
~~~


<a id="compare-17a6b89574a3a3d826f54901b2c9ac81"></a>

### [`004f8e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md) → [`004fb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb0a8.md) _ZN5Botan12StreamCipher9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004f8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004fb20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb20c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f8ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8ee8) · [`004f8ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8ef8) · [`004f8f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md#insn-004f8f34)
- 新版 [`004fb118`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb0a8.md#insn-004fb118) · [`004fb128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb0a8.md#insn-004fb128) · [`004fb164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb0a8.md#insn-004fb164)

~~~diff
- 004f8ee8 ["INT_ADD", "register:40f0:8", ["const:4f8ee8:8", "const:4:8"]]
- 004f8ee8 ["CALL", null, ["callee:00475ae0:8"]]
+ 004fb118 ["INT_ADD", "register:40f0:8", ["const:4fb118:8", "const:4:8"]]
+ 004fb118 ["CALL", null, ["callee:00475ae0:8"]]
- 004f8ee8 bytes 72eafd97
+ 004fb118 bytes 72eafd97
- 004f8ef8 ["INT_ADD", "register:40f0:8", ["const:4f8ef8:8", "const:4:8"]]
- 004f8ef8 ["CALL", null, ["callee:004fb20c:8"]]
+ 004fb128 ["INT_ADD", "register:40f0:8", ["const:4fb128:8", "const:4:8"]]
+ 004fb128 ["CALL", null, ["callee:004fb20c:8"]]
- 004f8ef8 bytes 39000094
+ 004fb128 bytes 39000094
- 004f8f34 ["INT_ADD", "register:40f0:8", ["const:4f8f34:8", "const:4:8"]]
- 004f8f34 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004fb164 ["INT_ADD", "register:40f0:8", ["const:4fb164:8", "const:4:8"]]
+ 004fb164 ["CALL", null, ["callee:00c5cb00:8"]]
- 004f8f34 bytes ab801d94
+ 004fb164 bytes 67861d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-679a47aca1ff0e33fb603f2e14a49da0"></a>

### [`004f8fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md) → [`004fb20c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb20c.md) FUN_004fb20c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004f8e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8e78.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a190.md)
- 新版 呼出元 1件 [`004fb0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb0a8.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dab0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f902c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f902c) · [`004f9040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f9040) · [`004f9058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f8/004f8fdc.md#insn-004f9058)
- 新版 [`004fb25c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb20c.md#insn-004fb25c) · [`004fb270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb20c.md#insn-004fb270) · [`004fb288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb20c.md#insn-004fb288)

~~~diff
- 004f902c ["INT_ADD", "register:40f0:8", ["const:4f902c:8", "const:4:8"]]
- 004f902c ["CALL", null, ["callee:0054331c:8"]]
+ 004fb25c ["INT_ADD", "register:40f0:8", ["const:4fb25c:8", "const:4:8"]]
+ 004fb25c ["CALL", null, ["callee:0054331c:8"]]
- 004f902c bytes 30200194
+ 004fb25c bytes 30200194
- 004f9040 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f9040 ["INT_ADD", "register:40f0:8", ["const:4f9040:8", "const:4:8"]]
- 004f9040 ["CALLIND", null, ["register:0:8"]]
+ 004fb270 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fb270 ["INT_ADD", "register:40f0:8", ["const:4fb270:8", "const:4:8"]]
+ 004fb270 ["CALLIND", null, ["register:0:8"]]
- 004f9040 bytes 00013fd6
+ 004fb270 bytes 00013fd6
- 004f9058 ["INT_ADD", "register:40f0:8", ["const:4f9058:8", "const:4:8"]]
- 004f9058 ["CALL", null, ["callee:00c5dab0:8"]]
+ 004fb288 ["INT_ADD", "register:40f0:8", ["const:4fb288:8", "const:4:8"]]
+ 004fb288 ["CALL", null, ["callee:00c5dab0:8"]]
- 004f9058 bytes 4e841d94
+ 004fb288 bytes 0a8a1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dfc2fd1d556a61f2d20c50eed6efcbe"></a>

### [`004f92dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md) → [`004fb50c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb50c.md) FUN_004fb50c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004f9118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9118.md) [`005362d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/005362d4.md) · 呼出先 1件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)
- 新版 呼出元 2件 [`004fb348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb348.md) [`00538504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00538/00538504.md) · 呼出先 1件 [`00c5e420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f92f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f92dc.md#insn-004f92f0)
- 新版 [`004fb520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fb50c.md#insn-004fb520)

~~~diff
- 004f92f0 ["INT_ADD", "register:40f0:8", ["const:4f92f0:8", "const:4:8"]]
- 004f92f0 ["CALL", null, ["callee:00c5e420:8"]]
+ 004fb520 ["INT_ADD", "register:40f0:8", ["const:4fb520:8", "const:4:8"]]
+ 004fb520 ["CALL", null, ["callee:00c5e420:8"]]
- 004f92f0 bytes 04861d94
+ 004fb520 bytes c08b1d94
~~~


<a id="compare-4a59c64e7cf76e49495480ba7899be92"></a>

### [`004f9cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md) → [`004fbf24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fbf24.md) _ZN5Botan10DataSource12discard_nextEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md#insn-004f9d50) · [`004f9d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9cf4.md#insn-004f9d8c)
- 新版 [`004fbf80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fbf24.md#insn-004fbf80) · [`004fbfbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fbf24.md#insn-004fbfbc)

~~~diff
- 004f9d50 ["COPY", "register:0:8", ["register:4040:8"]]
- 004f9d50 ["INT_ADD", "register:40f0:8", ["const:4f9d50:8", "const:4:8"]]
- 004f9d50 ["CALLIND", null, ["register:0:8"]]
+ 004fbf80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fbf80 ["INT_ADD", "register:40f0:8", ["const:4fbf80:8", "const:4:8"]]
+ 004fbf80 ["CALLIND", null, ["register:0:8"]]
- 004f9d50 bytes 00013fd6
+ 004fbf80 bytes 00013fd6
- 004f9d8c ["INT_ADD", "register:40f0:8", ["const:4f9d8c:8", "const:4:8"]]
- 004f9d8c ["CALL", null, ["callee:00c5cb30:8"]]
+ 004fbfbc ["INT_ADD", "register:40f0:8", ["const:4fbfbc:8", "const:4:8"]]
+ 004fbfbc ["CALL", null, ["callee:00c5cb30:8"]]
- 004f9d8c bytes 217d1d94
+ 004fbfbc bytes dd821d94
~~~


<a id="compare-115302808684ccde51cd5735b7c2d03e"></a>

### [`004f9d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9d90.md) → [`004fbfc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fbfc0.md) _ZN5Botan17DataSource_Memory4readEPhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004aff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004aff80.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004b21b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b2/004b21b0.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9d90.md#insn-004f9dc8)
- 新版 [`004fbff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fb/004fbfc0.md#insn-004fbff8)

~~~diff
- 004f9dc8 ["INT_ADD", "register:40f0:8", ["const:4f9dc8:8", "const:4:8"]]
- 004f9dc8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004fbff8 ["INT_ADD", "register:40f0:8", ["const:4fbff8:8", "const:4:8"]]
+ 004fbff8 ["CALL", null, ["callee:00c5cb90:8"]]
- 004f9dc8 bytes 2a7d1d94
+ 004fbff8 bytes e6821d94
~~~


<a id="compare-d513cf0b8edfc6760e0b057b90a3df30"></a>

### [`004f9e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e04.md) → [`004fc034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc034.md) _ZNK5Botan17DataSource_Memory4peekEPhmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004f9e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9e04.md#insn-004f9e44)
- 新版 [`004fc074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc034.md#insn-004fc074)

~~~diff
- 004f9e44 ["INT_ADD", "register:40f0:8", ["const:4f9e44:8", "const:4:8"]]
- 004f9e44 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004fc074 ["INT_ADD", "register:40f0:8", ["const:4fc074:8", "const:4:8"]]
+ 004fc074 ["CALL", null, ["callee:00c5cb90:8"]]
- 004f9e44 bytes 0b7d1d94
+ 004fc074 bytes c7821d94
~~~


<a id="compare-26461538149aaf3bbf623aab013fde92"></a>

### [`004f9ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md) → [`004fc22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc22c.md) _ZN5Botan17DataSource_Stream15check_availableEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5ab10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab10.md) [`00c5ab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab20.md) [`00c5ab30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5e430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e430.md) [`00c5e440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e440.md) [`00c5e450`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa018) · [`004fa030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa030) · [`004fa038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004f9/004f9ffc.md#insn-004fa038)
- 新版 [`004fc248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc22c.md#insn-004fc248) · [`004fc260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc22c.md#insn-004fc260) · [`004fc268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc22c.md#insn-004fc268)

~~~diff
- 004fa018 ["INT_ADD", "register:40f0:8", ["const:4fa018:8", "const:4:8"]]
- 004fa018 ["CALL", null, ["callee:00c5e430:8"]]
+ 004fc248 ["INT_ADD", "register:40f0:8", ["const:4fc248:8", "const:4:8"]]
+ 004fc248 ["CALL", null, ["callee:00c5e430:8"]]
- 004fa018 bytes be821d94
+ 004fc248 bytes 7a881d94
- 004fa030 ["INT_ADD", "register:40f0:8", ["const:4fa030:8", "const:4:8"]]
- 004fa030 ["CALL", null, ["callee:00c5e440:8"]]
+ 004fc260 ["INT_ADD", "register:40f0:8", ["const:4fc260:8", "const:4:8"]]
+ 004fc260 ["CALL", null, ["callee:00c5e440:8"]]
- 004fa030 bytes bc821d94
+ 004fc260 bytes 78881d94
- 004fa038 ["INT_ADD", "register:40f0:8", ["const:4fa038:8", "const:4:8"]]
- 004fa038 ["CALL", null, ["callee:00c5e430:8"]]
+ 004fc268 ["INT_ADD", "register:40f0:8", ["const:4fc268:8", "const:4:8"]]
+ 004fc268 ["CALL", null, ["callee:00c5e430:8"]]
- 004fa038 bytes b6821d94
+ 004fc268 bytes 72881d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-520b15289f1a8b45475a0e83ae0112cd"></a>

### [`004fa6f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa6f4.md) → [`004fc924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc924.md) _ZN5Botan17DataSource_StreamD1Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa6f4.md#insn-004fa718)
- 新版 [`004fc948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc924.md#insn-004fc948)

~~~diff
- 004fa718 ["COPY", "register:0:8", ["register:4040:8"]]
- 004fa718 ["INT_ADD", "register:40f0:8", ["const:4fa718:8", "const:4:8"]]
- 004fa718 ["CALLIND", null, ["register:0:8"]]
+ 004fc948 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004fc948 ["INT_ADD", "register:40f0:8", ["const:4fc948:8", "const:4:8"]]
+ 004fc948 ["CALLIND", null, ["register:0:8"]]
- 004fa718 bytes 00013fd6
+ 004fc948 bytes 00013fd6
~~~


<a id="compare-470ba52aae1ac4dccd8e8610f4c2103f"></a>

### [`004fa740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa740.md) → [`004fc970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc970.md) _ZN5Botan17DataSource_StreamD0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a9a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5e2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e2c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fa750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fa/004fa740.md#insn-004fa750)
- 新版 [`004fc980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fc/004fc970.md#insn-004fc980)

~~~diff
- 004fa750 ["INT_ADD", "register:40f0:8", ["const:4fa750:8", "const:4:8"]]
- 004fa750 ["CALL", null, ["callee:00c5e2c0:8"]]
+ 004fc980 ["INT_ADD", "register:40f0:8", ["const:4fc980:8", "const:4:8"]]
+ 004fc980 ["CALL", null, ["callee:00c5e2c0:8"]]
- 004fa750 bytes 94801d94
+ 004fc980 bytes 50861d94
~~~


<a id="compare-a202e16af6208adf64e5b1c1f91ba111"></a>

### [`004fca4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md) → [`004fec7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fec7c.md) FUN_004fec7c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004fff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fca9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md#insn-004fca9c) · [`004fcaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fca4c.md#insn-004fcaac)
- 新版 [`004feccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fec7c.md#insn-004feccc) · [`004fecdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004fe/004fec7c.md#insn-004fecdc)

~~~diff
- 004fca9c ["INT_ADD", "register:40f0:8", ["const:4fca9c:8", "const:4:8"]]
- 004fca9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004feccc ["INT_ADD", "register:40f0:8", ["const:4feccc:8", "const:4:8"]]
+ 004feccc ["CALL", null, ["callee:00c5cb00:8"]]
- 004fca9c bytes d1711d94
+ 004feccc bytes 8d771d94
- 004fcaac ["INT_ADD", "register:40f0:8", ["const:4fcaac:8", "const:4:8"]]
- 004fcaac ["CALL", null, ["callee:00c5cb00:8"]]
+ 004fecdc ["INT_ADD", "register:40f0:8", ["const:4fecdc:8", "const:4:8"]]
+ 004fecdc ["CALL", null, ["callee:00c5cb00:8"]]
- 004fcaac bytes cd711d94
+ 004fecdc bytes 89771d94
~~~


<a id="compare-1a4f49765f025b549847b585b5a8d5a5"></a>

### [`004fda8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fda8c.md) → [`004ffcbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffcbc.md) _ZN5Botan11erase_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fda8c.md#insn-004fdad4)
- 新版 [`004ffd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffcbc.md#insn-004ffd04)

~~~diff
- 004fdad4 ["INT_ADD", "register:40f0:8", ["const:4fdad4:8", "const:4:8"]]
- 004fdad4 ["CALL", null, ["callee:00c5d250:8"]]
+ 004ffd04 ["INT_ADD", "register:40f0:8", ["const:4ffd04:8", "const:4:8"]]
+ 004ffd04 ["CALL", null, ["callee:00c5d250:8"]]
- 004fdad4 bytes 976f1d94
+ 004ffd04 bytes 53751d94
~~~


<a id="compare-451250bd66bfd28200eb98c60a09940a"></a>

### [`004fdb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdb44.md) → [`004ffd74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffd74.md) _ZN5Botan13replace_charsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIcNS0_4lessIcEES5_EEc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdb44.md#insn-004fdb84)
- 新版 [`004ffdb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffd74.md#insn-004ffdb4)

~~~diff
- 004fdb84 ["INT_ADD", "register:40f0:8", ["const:4fdb84:8", "const:4:8"]]
- 004fdb84 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004ffdb4 ["INT_ADD", "register:40f0:8", ["const:4ffdb4:8", "const:4:8"]]
+ 004ffdb4 ["CALL", null, ["callee:0043e0c0:8"]]
- 004fdb84 bytes c3f8fc97
+ 004ffdb4 bytes c3f8fc97
~~~


<a id="compare-8b83d56f1cc5704985cc520d7b3c565d"></a>

### [`004fdc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdc28.md) → [`004ffe58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffe58.md) _ZN5Botan12replace_charERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEcc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fdc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdc28.md#insn-004fdc68)
- 新版 [`004ffe98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004ffe58.md#insn-004ffe98)

~~~diff
- 004fdc68 ["INT_ADD", "register:40f0:8", ["const:4fdc68:8", "const:4:8"]]
- 004fdc68 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004ffe98 ["INT_ADD", "register:40f0:8", ["const:4ffe98:8", "const:4:8"]]
+ 004ffe98 ["CALL", null, ["callee:0043e0c0:8"]]
- 004fdc68 bytes 8af8fc97
+ 004ffe98 bytes 8af8fc97
~~~


<a id="compare-68eaebb58c629d5bdf8bd28385e1fbbe"></a>

### [`004fe610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md) → [`00500840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/00500840.md) _ZN5Botan8clean_wsERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac70.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5e590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e590.md) · 呼出先 4件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00444ebc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00444/00444ebc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004fe748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe748) · [`004fe768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe768) · [`004fe78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe610.md#insn-004fe78c)
- 新版 [`00500978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/00500840.md#insn-00500978) · [`00500998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/00500840.md#insn-00500998) · [`005009bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00500/00500840.md#insn-005009bc)

~~~diff
- 004fe748 ["INT_ADD", "register:40f0:8", ["const:4fe748:8", "const:4:8"]]
- 004fe748 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00500978 ["INT_ADD", "register:40f0:8", ["const:500978:8", "const:4:8"]]
+ 00500978 ["CALL", null, ["callee:00c5cae0:8"]]
- 004fe748 bytes 9e6a1d94
+ 00500978 bytes 5a701d94
- 004fe768 ["INT_ADD", "register:40f0:8", ["const:4fe768:8", "const:4:8"]]
- 004fe768 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00500998 ["INT_ADD", "register:40f0:8", ["const:500998:8", "const:4:8"]]
+ 00500998 ["CALL", null, ["callee:00c5cb90:8"]]
- 004fe768 bytes c26a1d94
+ 00500998 bytes 7e701d94
- 004fe78c ["INT_ADD", "register:40f0:8", ["const:4fe78c:8", "const:4:8"]]
- 004fe78c ["CALL", null, ["callee:00444ebc:8"]]
+ 005009bc ["INT_ADD", "register:40f0:8", ["const:5009bc:8", "const:4:8"]]
+ 005009bc ["CALL", null, ["callee:00444ebc:8"]]
- 004fe78c bytes 4011fd97
+ 005009bc bytes 4011fd97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7517a9e8f81de2a0c05b4bfb225b0559"></a>

### [`004ff3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md) → [`005015e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005015e0.md) _ZN5Botan15AlternativeName13add_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac80.md) · 呼出先 3件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c5e5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5a0.md) · 呼出先 3件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`0054a150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a150.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md#insn-004ff408) · [`004ff49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md#insn-004ff49c)
- 新版 [`00501638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005015e0.md#insn-00501638) · [`005016cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005015e0.md#insn-005016cc)

~~~diff
- 004ff408 ["INT_ADD", "register:40f0:8", ["const:4ff408:8", "const:4:8"]]
- 004ff408 ["CALL", null, ["callee:0054a150:8"]]
+ 00501638 ["INT_ADD", "register:40f0:8", ["const:501638:8", "const:4:8"]]
+ 00501638 ["CALL", null, ["callee:0054a150:8"]]
- 004ff408 bytes c6220194
+ 00501638 bytes c6220194
- 004ff49c ["INT_ADD", "register:40f0:8", ["const:4ff49c:8", "const:4:8"]]
- 004ff49c ["CALL", null, ["callee:00c5cca0:8"]]
+ 005016cc ["INT_ADD", "register:40f0:8", ["const:5016cc:8", "const:4:8"]]
+ 005016cc ["CALL", null, ["callee:00c5cca0:8"]]
- 004ff49c bytes b9671d94
+ 005016cc bytes 756d1d94
~~~


<a id="compare-5404203bffb9dd6c5111f09d866cc0b4"></a>

### [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) → [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) FUN_00501740

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`004ff3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff3b0.md) [`004ff798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md) [`00504d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d34.md) [`00504d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504d38.md) [`00504de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00504/00504de0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 18件 [`005015e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005015e0.md) [`005019c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005019c8.md) [`00506f64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f64.md) [`00506f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00506/00506f68.md) [`00507010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00507/00507010.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054b674`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054b/0054b674.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff560) · [`004ff58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff58c) · [`004ff598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md#insn-004ff598)
- 新版 [`00501790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md#insn-00501790) · [`005017bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md#insn-005017bc) · [`005017c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md#insn-005017c8)

~~~diff
- 004ff560 ["INT_ADD", "register:40f0:8", ["const:4ff560:8", "const:4:8"]]
- 004ff560 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00501790 ["INT_ADD", "register:40f0:8", ["const:501790:8", "const:4:8"]]
+ 00501790 ["CALL", null, ["callee:0043e0c0:8"]]
- 004ff560 bytes 4cf2fc97
+ 00501790 bytes 4cf2fc97
- 004ff58c ["INT_ADD", "register:40f0:8", ["const:4ff58c:8", "const:4:8"]]
- 004ff58c ["CALL", null, ["callee:0043e0c0:8"]]
+ 005017bc ["INT_ADD", "register:40f0:8", ["const:5017bc:8", "const:4:8"]]
+ 005017bc ["CALL", null, ["callee:0043e0c0:8"]]
- 004ff58c bytes 41f2fc97
+ 005017bc bytes 41f2fc97
- 004ff598 ["INT_ADD", "register:40f0:8", ["const:4ff598:8", "const:4:8"]]
- 004ff598 ["CALL", null, ["callee:0054b674:8"]]
+ 005017c8 ["INT_ADD", "register:40f0:8", ["const:5017c8:8", "const:4:8"]]
+ 005017c8 ["CALL", null, ["callee:0054b674:8"]]
- 004ff598 bytes ab270194
+ 005017c8 bytes ab270194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ec9af2fd823beed2a5fa6cbb3832437"></a>

### [`004ff620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md) → [`00501850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501850.md) _ZN5Botan15AlternativeName13add_othernameERKNS_3OIDERKNSt6__ndk112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS_8ASN1_TagE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac90.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e5b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff66c) · [`004ff67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff67c) · [`004ff68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md#insn-004ff68c)
- 新版 [`0050189c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501850.md#insn-0050189c) · [`005018ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501850.md#insn-005018ac) · [`005018bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501850.md#insn-005018bc)

~~~diff
- 004ff66c ["INT_ADD", "register:40f0:8", ["const:4ff66c:8", "const:4:8"]]
- 004ff66c ["CALL", null, ["callee:00c5e5b0:8"]]
+ 0050189c ["INT_ADD", "register:40f0:8", ["const:50189c:8", "const:4:8"]]
+ 0050189c ["CALL", null, ["callee:00c5e5b0:8"]]
- 004ff66c bytes 896d1d94
+ 0050189c bytes 45731d94
- 004ff67c ["INT_ADD", "register:40f0:8", ["const:4ff67c:8", "const:4:8"]]
- 004ff67c ["CALL", null, ["callee:0050191c:8"]]
+ 005018ac ["INT_ADD", "register:40f0:8", ["const:5018ac:8", "const:4:8"]]
+ 005018ac ["CALL", null, ["callee:0050191c:8"]]
- 004ff67c bytes 1c000094
+ 005018ac bytes 1c000094
- 004ff68c ["INT_ADD", "register:40f0:8", ["const:4ff68c:8", "const:4:8"]]
- 004ff68c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005018bc ["INT_ADD", "register:40f0:8", ["const:5018bc:8", "const:4:8"]]
+ 005018bc ["CALL", null, ["callee:00c5cb00:8"]]
- 004ff68c bytes d5661d94
+ 005018bc bytes 916c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-980b3be8a1d944256922bcba4d1563c0"></a>

### [`004ff6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md) → [`0050191c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md) FUN_0050191c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`004ff620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff620.md) [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) [`00514428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00514/00514428.md) [`0052e18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e18c.md) · 呼出先 4件 [`00548134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548134.md) [`0054829c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/0054829c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 4件 [`00501850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501850.md) [`005023c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/005023c0.md) [`00516658`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00516/00516658.md) [`005303bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005303bc.md) · 呼出先 4件 [`0054a364`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a364.md) [`0054a4cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a4cc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff710) · [`004ff71c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff71c) · [`004ff72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff6ec.md#insn-004ff72c)
- 新版 [`00501940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md#insn-00501940) · [`0050194c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md#insn-0050194c) · [`0050195c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/0050191c.md#insn-0050195c)

~~~diff
- 004ff710 ["INT_ADD", "register:40f0:8", ["const:4ff710:8", "const:4:8"]]
- 004ff710 ["CALL", null, ["callee:0054a4cc:8"]]
+ 00501940 ["INT_ADD", "register:40f0:8", ["const:501940:8", "const:4:8"]]
+ 00501940 ["CALL", null, ["callee:0054a4cc:8"]]
- 004ff710 bytes e3220194
+ 00501940 bytes e3220194
- 004ff71c ["INT_ADD", "register:40f0:8", ["const:4ff71c:8", "const:4:8"]]
- 004ff71c ["CALL", null, ["callee:0054a364:8"]]
+ 0050194c ["INT_ADD", "register:40f0:8", ["const:50194c:8", "const:4:8"]]
+ 0050194c ["CALL", null, ["callee:0054a364:8"]]
- 004ff71c bytes 86220194
+ 0050194c bytes 86220194
- 004ff72c ["INT_ADD", "register:40f0:8", ["const:4ff72c:8", "const:4:8"]]
- 004ff72c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0050195c ["INT_ADD", "register:40f0:8", ["const:50195c:8", "const:4:8"]]
+ 0050195c ["CALL", null, ["callee:00c5cb00:8"]]
- 004ff72c bytes ad661d94
+ 0050195c bytes 696c1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c0e739e23198a1295b92adf6d3e62b2d"></a>

### [`004ff798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md) → [`005019c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005019c8.md) _ZNK5Botan15AlternativeName8contentsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aca0.md) · 呼出先 4件 [`004ff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59be0.md)
- 新版 呼出元 1件 [`00c5e5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5c0.md) · 呼出先 4件 [`00501740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501740.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d500.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff834) · [`004ff87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff87c) · [`004ff88c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff798.md#insn-004ff88c)
- 新版 [`00501a64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005019c8.md#insn-00501a64) · [`00501aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005019c8.md#insn-00501aac) · [`00501abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/005019c8.md#insn-00501abc)

~~~diff
- 004ff834 ["INT_ADD", "register:40f0:8", ["const:4ff834:8", "const:4:8"]]
- 004ff834 ["CALL", null, ["callee:00501740:8"]]
+ 00501a64 ["INT_ADD", "register:40f0:8", ["const:501a64:8", "const:4:8"]]
+ 00501a64 ["CALL", null, ["callee:00501740:8"]]
- 004ff834 bytes 37ffff97
+ 00501a64 bytes 37ffff97
- 004ff87c ["INT_ADD", "register:40f0:8", ["const:4ff87c:8", "const:4:8"]]
- 004ff87c ["CALL", null, ["callee:00c5d500:8"]]
+ 00501aac ["INT_ADD", "register:40f0:8", ["const:501aac:8", "const:4:8"]]
+ 00501aac ["CALL", null, ["callee:00c5d500:8"]]
- 004ff87c bytes d9681d94
+ 00501aac bytes 956e1d94
- 004ff88c ["INT_ADD", "register:40f0:8", ["const:4ff88c:8", "const:4:8"]]
- 004ff88c ["CALL", null, ["callee:00501740:8"]]
+ 00501abc ["INT_ADD", "register:40f0:8", ["const:501abc:8", "const:4:8"]]
+ 00501abc ["CALL", null, ["callee:00501740:8"]]
- 004ff88c bytes 21ffff97
+ 00501abc bytes 21ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-755dbe195f6bdcbab14b008d28f7f966"></a>

### [`004ff918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff918.md) → [`00501b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b48.md) _ZNK5Botan15AlternativeName9has_fieldERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff918.md#insn-004ff924)
- 新版 [`00501b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b48.md#insn-00501b54)

~~~diff
- 004ff924 ["INT_ADD", "register:40f0:8", ["const:4ff924:8", "const:4:8"]]
- 004ff924 ["CALL", null, ["callee:0054a638:8"]]
+ 00501b54 ["INT_ADD", "register:40f0:8", ["const:501b54:8", "const:4:8"]]
+ 00501b54 ["CALL", null, ["callee:0054a638:8"]]
- 004ff924 bytes b9220194
+ 00501b54 bytes b9220194
~~~


<a id="compare-0352b5c3fcc9fca0b5dd12ffa71d57d3"></a>

### [`004ff938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md) → [`00501b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b68.md) _ZNK5Botan15AlternativeName19get_first_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ff9a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md#insn-004ff9a8) · [`004ffa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ff938.md#insn-004ffa30)
- 新版 [`00501bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b68.md#insn-00501bd8) · [`00501c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501b68.md#insn-00501c60)

~~~diff
- 004ff9a8 ["INT_ADD", "register:40f0:8", ["const:4ff9a8:8", "const:4:8"]]
- 004ff9a8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00501bd8 ["INT_ADD", "register:40f0:8", ["const:501bd8:8", "const:4:8"]]
+ 00501bd8 ["CALL", null, ["callee:00c5cca0:8"]]
- 004ff9a8 bytes 76661d94
+ 00501bd8 bytes 326c1d94
- 004ffa30 ["INT_ADD", "register:40f0:8", ["const:4ffa30:8", "const:4:8"]]
- 004ffa30 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00501c60 ["INT_ADD", "register:40f0:8", ["const:501c60:8", "const:4:8"]]
+ 00501c60 ["CALL", null, ["callee:00c5cca0:8"]]
- 004ffa30 bytes 54661d94
+ 00501c60 bytes 106c1d94
~~~


<a id="compare-f30b6c018240a9456b19295bbaef0c64"></a>

### [`004ffa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md) → [`00501cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501cc4.md) _ZNK5Botan15AlternativeName13get_attributeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5acb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5acb0.md) · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)
- 新版 呼出元 1件 [`00c5e5d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e5d0.md) · 呼出先 3件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`0054a638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054a638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ffab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffab4) · [`004ffb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffb0c) · [`004ffb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffa94.md#insn-004ffb20)
- 新版 [`00501ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501cc4.md#insn-00501ce4) · [`00501d3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501cc4.md#insn-00501d3c) · [`00501d50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501cc4.md#insn-00501d50)

~~~diff
- 004ffab4 ["INT_ADD", "register:40f0:8", ["const:4ffab4:8", "const:4:8"]]
- 004ffab4 ["CALL", null, ["callee:0054a638:8"]]
+ 00501ce4 ["INT_ADD", "register:40f0:8", ["const:501ce4:8", "const:4:8"]]
+ 00501ce4 ["CALL", null, ["callee:0054a638:8"]]
- 004ffab4 bytes 55220194
+ 00501ce4 bytes 55220194
- 004ffb0c ["INT_ADD", "register:40f0:8", ["const:4ffb0c:8", "const:4:8"]]
- 004ffb0c ["CALL", null, ["callee:0054331c:8"]]
+ 00501d3c ["INT_ADD", "register:40f0:8", ["const:501d3c:8", "const:4:8"]]
+ 00501d3c ["CALL", null, ["callee:0054331c:8"]]
- 004ffb0c bytes 78050194
+ 00501d3c bytes 78050194
- 004ffb20 ["INT_ADD", "register:40f0:8", ["const:4ffb20:8", "const:4:8"]]
- 004ffb20 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00501d50 ["INT_ADD", "register:40f0:8", ["const:501d50:8", "const:4:8"]]
+ 00501d50 ["CALL", null, ["callee:0043e0c0:8"]]
- 004ffb20 bytes dcf0fc97
+ 00501d50 bytes dcf0fc97
~~~


<a id="compare-cda8c6ba0c64c0595a38874062580846"></a>

### [`004ffba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md) → [`00501dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501dd8.md) _ZNK5Botan15AlternativeName11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0050204c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00502/0050204c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d300.md) [`00c5d320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ffbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffbe0) · [`004ffc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffc14) · [`004ffc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffba8.md#insn-004ffc24)
- 新版 [`00501e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501dd8.md#insn-00501e10) · [`00501e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501dd8.md#insn-00501e44) · [`00501e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00501/00501dd8.md#insn-00501e54)

~~~diff
- 004ffbe0 ["INT_ADD", "register:40f0:8", ["const:4ffbe0:8", "const:4:8"]]
- 004ffbe0 ["CALL", null, ["callee:00c5d300:8"]]
+ 00501e10 ["INT_ADD", "register:40f0:8", ["const:501e10:8", "const:4:8"]]
+ 00501e10 ["CALL", null, ["callee:00c5d300:8"]]
- 004ffbe0 bytes 80671d94
+ 00501e10 bytes 3c6d1d94
- 004ffc14 ["INT_ADD", "register:40f0:8", ["const:4ffc14:8", "const:4:8"]]
- 004ffc14 ["CALL", null, ["callee:0050204c:8"]]
+ 00501e44 ["INT_ADD", "register:40f0:8", ["const:501e44:8", "const:4:8"]]
+ 00501e44 ["CALL", null, ["callee:0050204c:8"]]
- 004ffc14 bytes 82000094
+ 00501e44 bytes 82000094
- 004ffc24 ["INT_ADD", "register:40f0:8", ["const:4ffc24:8", "const:4:8"]]
- 004ffc24 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00501e54 ["INT_ADD", "register:40f0:8", ["const:501e54:8", "const:4:8"]]
+ 00501e54 ["CALL", null, ["callee:00c5cb00:8"]]
- 004ffc24 bytes 6f651d94
+ 00501e54 bytes 2b6b1d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21e429ce84b79465bb673353a8f08ed4"></a>

### [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) → [`005034ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034ac.md) FUN_005034ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 2件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md#insn-00501298)
- 新版 [`005034c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/005034ac.md#insn-005034c8)

~~~diff
- 00501298 ["INT_ADD", "register:40f0:8", ["const:501298:8", "const:4:8"]]
- 00501298 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005034c8 ["INT_ADD", "register:40f0:8", ["const:5034c8:8", "const:4:8"]]
+ 005034c8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00501298 bytes d25f1d94
+ 005034c8 bytes 8e651d94
~~~


<a id="compare-bdc3cc433e354338692950f1726b81b3"></a>

### [`005018e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md) → [`00503b14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b14.md) _ZNK5Botan16X509_CertificateeqERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501910) · [`00501920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501920) · [`00501940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005018e4.md#insn-00501940)
- 新版 [`00503b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b14.md#insn-00503b40) · [`00503b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b14.md#insn-00503b50) · [`00503b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b14.md#insn-00503b70)

~~~diff
- 00501910 ["INT_ADD", "register:40f0:8", ["const:501910:8", "const:4:8"]]
- 00501910 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00503b40 ["INT_ADD", "register:40f0:8", ["const:503b40:8", "const:4:8"]]
+ 00503b40 ["CALL", null, ["callee:00c5cca0:8"]]
- 00501910 bytes 9c5e1d94
+ 00503b40 bytes 58641d94
- 00501920 ["INT_ADD", "register:40f0:8", ["const:501920:8", "const:4:8"]]
- 00501920 ["CALL", null, ["callee:00c5d2f0:8"]]
+ 00503b50 ["INT_ADD", "register:40f0:8", ["const:503b50:8", "const:4:8"]]
+ 00503b50 ["CALL", null, ["callee:00c5d2f0:8"]]
- 00501920 bytes 2c601d94
+ 00503b50 bytes e8651d94
- 00501940 ["INT_ADD", "register:40f0:8", ["const:501940:8", "const:4:8"]]
- 00501940 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00503b70 ["INT_ADD", "register:40f0:8", ["const:503b70:8", "const:4:8"]]
+ 00503b70 ["CALL", null, ["callee:00c5cca0:8"]]
- 00501940 bytes 905e1d94
+ 00503b70 bytes 4c641d94
~~~


<a id="compare-c018edb7ea493e89cdd236cf5272ac31"></a>

### [`00501960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md) → [`00503b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b90.md) FUN_00503b90

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0050197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md#insn-0050197c) · [`0050199c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501960.md#insn-0050199c)
- 新版 [`00503bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b90.md#insn-00503bac) · [`00503bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503b90.md#insn-00503bcc)

~~~diff
- 0050197c ["INT_ADD", "register:40f0:8", ["const:50197c:8", "const:4:8"]]
- 0050197c ["CALL", null, ["callee:00c58950:8"]]
+ 00503bac ["INT_ADD", "register:40f0:8", ["const:503bac:8", "const:4:8"]]
+ 00503bac ["CALL", null, ["callee:00c58950:8"]]
- 0050197c bytes a94d1d94
+ 00503bac bytes 69531d94
- 0050199c ["COPY", "register:0:8", ["register:4040:8"]]
- 0050199c ["INT_ADD", "register:40f0:8", ["const:50199c:8", "const:4:8"]]
- 0050199c ["CALLIND", null, ["register:0:8"]]
+ 00503bcc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00503bcc ["INT_ADD", "register:40f0:8", ["const:503bcc:8", "const:4:8"]]
+ 00503bcc ["CALLIND", null, ["register:0:8"]]
- 0050199c bytes 00013fd6
+ 00503bcc bytes 00013fd6
~~~


<a id="compare-c4be7d77e8f22db0113204761606bbb7"></a>

### [`005019b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md) → [`00503be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503be0.md) _ZN5Botan27Certificate_Store_In_Memory15add_certificateENSt6__ndk110shared_ptrIKNS_16X509_CertificateEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ad10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad10.md) · 呼出先 4件 [`00548908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548908.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)
- 新版 呼出元 1件 [`00c5e630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e630.md) · 呼出先 4件 [`0054ab38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab38.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a1c) · [`00501a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a2c) · [`00501a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/005019b0.md#insn-00501a4c)
- 新版 [`00503c4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503be0.md#insn-00503c4c) · [`00503c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503be0.md#insn-00503c5c) · [`00503c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503be0.md#insn-00503c7c)

~~~diff
- 00501a1c ["INT_ADD", "register:40f0:8", ["const:501a1c:8", "const:4:8"]]
- 00501a1c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00503c4c ["INT_ADD", "register:40f0:8", ["const:503c4c:8", "const:4:8"]]
+ 00503c4c ["CALL", null, ["callee:00c5cca0:8"]]
- 00501a1c bytes 595e1d94
+ 00503c4c bytes 15641d94
- 00501a2c ["INT_ADD", "register:40f0:8", ["const:501a2c:8", "const:4:8"]]
- 00501a2c ["CALL", null, ["callee:00c5d2f0:8"]]
+ 00503c5c ["INT_ADD", "register:40f0:8", ["const:503c5c:8", "const:4:8"]]
+ 00503c5c ["CALL", null, ["callee:00c5d2f0:8"]]
- 00501a2c bytes e95f1d94
+ 00503c5c bytes a5651d94
- 00501a4c ["INT_ADD", "register:40f0:8", ["const:501a4c:8", "const:4:8"]]
- 00501a4c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00503c7c ["INT_ADD", "register:40f0:8", ["const:503c7c:8", "const:4:8"]]
+ 00503c7c ["CALL", null, ["callee:00c5cca0:8"]]
- 00501a4c bytes 4d5e1d94
+ 00503c7c bytes 09641d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee350b4ba5733f54d6f2732baa3b68cb"></a>

### [`00501ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md) → [`00503ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md) _ZNK5Botan27Certificate_Store_In_Memory12all_subjectsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`00548a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548a64.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00504d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504d98.md) [`0054ac94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ac94.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501ae4) · [`00501afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501afc) · [`00501b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501ab0.md#insn-00501b14)
- 新版 [`00503d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md#insn-00503d14) · [`00503d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md#insn-00503d2c) · [`00503d44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503ce0.md#insn-00503d44)

~~~diff
- 00501ae4 ["INT_ADD", "register:40f0:8", ["const:501ae4:8", "const:4:8"]]
- 00501ae4 ["CALL", null, ["callee:0054ac94:8"]]
+ 00503d14 ["INT_ADD", "register:40f0:8", ["const:503d14:8", "const:4:8"]]
+ 00503d14 ["CALL", null, ["callee:0054ac94:8"]]
- 00501ae4 bytes e01b0194
+ 00503d14 bytes e01b0194
- 00501afc ["INT_ADD", "register:40f0:8", ["const:501afc:8", "const:4:8"]]
- 00501afc ["CALL", null, ["callee:00c5e640:8"]]
+ 00503d2c ["INT_ADD", "register:40f0:8", ["const:503d2c:8", "const:4:8"]]
+ 00503d2c ["CALL", null, ["callee:00c5e640:8"]]
- 00501afc bytes 89641d94
+ 00503d2c bytes 456a1d94
- 00501b14 ["INT_ADD", "register:40f0:8", ["const:501b14:8", "const:4:8"]]
- 00501b14 ["CALL", null, ["callee:00504d98:8"]]
+ 00503d44 ["INT_ADD", "register:40f0:8", ["const:503d44:8", "const:4:8"]]
+ 00503d44 ["CALL", null, ["callee:00504d98:8"]]
- 00501b14 bytes 15040094
+ 00503d44 bytes 15040094
~~~


<a id="compare-cc3bc6c24f173f42304a46d0ec4d68ae"></a>

### [`00501b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b50.md) → [`00503d80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d80.md) _ZNK5Botan16X509_Certificate10subject_dnEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b50.md#insn-00501b58)
- 新版 [`00503d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d80.md#insn-00503d88)

~~~diff
- 00501b58 ["INT_ADD", "register:40f0:8", ["const:501b58:8", "const:4:8"]]
- 00501b58 ["CALL", null, ["callee:00c5e640:8"]]
+ 00503d88 ["INT_ADD", "register:40f0:8", ["const:503d88:8", "const:4:8"]]
+ 00503d88 ["CALL", null, ["callee:00c5e640:8"]]
- 00501b58 bytes 72641d94
+ 00503d88 bytes 2e6a1d94
~~~


<a id="compare-ac343b1c3d9e82bcad0087c1038930c4"></a>

### [`00501b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md) → [`00503d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d98.md) FUN_00503d98

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md#insn-00501ba4) · [`00501bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md#insn-00501bc0)
- 新版 [`00503dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d98.md#insn-00503dd4) · [`00503df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503d98.md#insn-00503df0)

~~~diff
- 00501ba4 ["INT_ADD", "register:40f0:8", ["const:501ba4:8", "const:4:8"]]
- 00501ba4 ["CALL", null, ["callee:0053d530:8"]]
+ 00503dd4 ["INT_ADD", "register:40f0:8", ["const:503dd4:8", "const:4:8"]]
+ 00503dd4 ["CALL", null, ["callee:0053d530:8"]]
- 00501ba4 bytes d7e50094
+ 00503dd4 bytes d7e50094
- 00501bc0 ["INT_ADD", "register:40f0:8", ["const:501bc0:8", "const:4:8"]]
- 00501bc0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00503df0 ["INT_ADD", "register:40f0:8", ["const:503df0:8", "const:4:8"]]
+ 00503df0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00501bc0 bytes 885d1d94
+ 00503df0 bytes 44631d94
~~~


<a id="compare-6e136902cc1ea54bcddb26574e2ac88e"></a>

### [`00501bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md) → [`00503e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503e20.md) _ZNK5Botan27Certificate_Store_In_Memory9find_certERKNS_7X509_DNERKNSt6__ndk16vectorIhNS4_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ad30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad30.md) · 呼出先 9件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c5e650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e650.md) · 呼出先 9件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c3c) · [`00501c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c44) · [`00501c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501bf0.md#insn-00501c50)
- 新版 [`00503e6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503e20.md#insn-00503e6c) · [`00503e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503e20.md#insn-00503e74) · [`00503e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503e20.md#insn-00503e80)

~~~diff
- 00501c3c ["INT_ADD", "register:40f0:8", ["const:501c3c:8", "const:4:8"]]
- 00501c3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00503e6c ["INT_ADD", "register:40f0:8", ["const:503e6c:8", "const:4:8"]]
+ 00503e6c ["CALL", null, ["callee:00c5cb00:8"]]
- 00501c3c bytes 695d1d94
+ 00503e6c bytes 25631d94
- 00501c44 ["INT_ADD", "register:40f0:8", ["const:501c44:8", "const:4:8"]]
- 00501c44 ["CALL", null, ["callee:00c5e640:8"]]
+ 00503e74 ["INT_ADD", "register:40f0:8", ["const:503e74:8", "const:4:8"]]
+ 00503e74 ["CALL", null, ["callee:00c5e640:8"]]
- 00501c44 bytes 37641d94
+ 00503e74 bytes f3691d94
- 00501c50 ["INT_ADD", "register:40f0:8", ["const:501c50:8", "const:4:8"]]
- 00501c50 ["CALL", null, ["callee:00c5e660:8"]]
+ 00503e80 ["INT_ADD", "register:40f0:8", ["const:503e80:8", "const:4:8"]]
+ 00503e80 ["CALL", null, ["callee:00c5e660:8"]]
- 00501c50 bytes 3c641d94
+ 00503e80 bytes f8691d94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5fe90180e5e5b3cb8ec68ba119f29f9"></a>

### [`00501d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501d8c.md) → [`00503fbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fbc.md) _ZNK5Botan16X509_Certificate14subject_key_idEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00501d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501d8c.md#insn-00501d94)
- 新版 [`00503fc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00503/00503fbc.md#insn-00503fc4)

~~~diff
- 00501d94 ["INT_ADD", "register:40f0:8", ["const:501d94:8", "const:4:8"]]
- 00501d94 ["CALL", null, ["callee:00c5e640:8"]]
+ 00503fc4 ["INT_ADD", "register:40f0:8", ["const:503fc4:8", "const:4:8"]]
+ 00503fc4 ["CALL", null, ["callee:00c5e640:8"]]
- 00501d94 bytes e3631d94
+ 00503fc4 bytes 9f691d94
~~~


