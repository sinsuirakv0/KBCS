# v16.0.4 → v16.1.0 · 要調査の変更候補 (9)

[一覧の目次](README.md)

<a id="compare-ba722bb6dd2ab5ea474d1ab6bd510097"></a>

### [`00522d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d18.md) → [`00524f48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f48.md) _ZNK5Botan16X509_Certificate9not_afterEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d18.md#insn-00522d20)
- 新版 [`00524f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f48.md#insn-00524f50)

~~~diff
- 00522d20 ["INT_ADD", "register:40f0:8", ["const:522d20:8", "const:4:8"]]
- 00522d20 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f50 ["INT_ADD", "register:40f0:8", ["const:524f50:8", "const:4:8"]]
+ 00524f50 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d20 bytes 00e01c94
+ 00524f50 bytes bce51c94
~~~


<a id="compare-22b1c66225ce7534b47a1d646acca30f"></a>

### [`00522d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d30.md) → [`00524f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f60.md) _ZNK5Botan16X509_Certificate23subject_public_key_algoEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d30.md#insn-00522d38)
- 新版 [`00524f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f60.md#insn-00524f68)

~~~diff
- 00522d38 ["INT_ADD", "register:40f0:8", ["const:522d38:8", "const:4:8"]]
- 00522d38 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f68 ["INT_ADD", "register:40f0:8", ["const:524f68:8", "const:4:8"]]
+ 00524f68 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d38 bytes fadf1c94
+ 00524f68 bytes b6e51c94
~~~


<a id="compare-a2d3d194d8878c679d9c5e34cc0a09ad"></a>

### [`00522d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d48.md) → [`00524f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f78.md) _ZNK5Botan16X509_Certificate16v2_issuer_key_idEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d48.md#insn-00522d50)
- 新版 [`00524f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f78.md#insn-00524f80)

~~~diff
- 00522d50 ["INT_ADD", "register:40f0:8", ["const:522d50:8", "const:4:8"]]
- 00522d50 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f80 ["INT_ADD", "register:40f0:8", ["const:524f80:8", "const:4:8"]]
+ 00524f80 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d50 bytes f4df1c94
+ 00524f80 bytes b0e51c94
~~~


<a id="compare-01bc901b4053f3093fb7be4d522f0f1d"></a>

### [`00522d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d60.md) → [`00524f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f90.md) _ZNK5Botan16X509_Certificate17v2_subject_key_idEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d60.md#insn-00522d68)
- 新版 [`00524f98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524f90.md#insn-00524f98)

~~~diff
- 00522d68 ["INT_ADD", "register:40f0:8", ["const:522d68:8", "const:4:8"]]
- 00522d68 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524f98 ["INT_ADD", "register:40f0:8", ["const:524f98:8", "const:4:8"]]
+ 00524f98 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d68 bytes eedf1c94
+ 00524f98 bytes aae51c94
~~~


<a id="compare-3dc328e9fab0c3202949dcc3dc10e32d"></a>

### [`00522d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d78.md) → [`00524fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fa8.md) _ZNK5Botan16X509_Certificate23subject_public_key_bitsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d78.md#insn-00522d80)
- 新版 [`00524fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fa8.md#insn-00524fb0)

~~~diff
- 00522d80 ["INT_ADD", "register:40f0:8", ["const:522d80:8", "const:4:8"]]
- 00522d80 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524fb0 ["INT_ADD", "register:40f0:8", ["const:524fb0:8", "const:4:8"]]
+ 00524fb0 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d80 bytes e8df1c94
+ 00524fb0 bytes a4e51c94
~~~


<a id="compare-0d07e8e16904cf27ab35998e73e5d156"></a>

### [`00522d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d90.md) → [`00524fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fc0.md) _ZNK5Botan16X509_Certificate18is_serial_negativeEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522d90.md#insn-00522d98)
- 新版 [`00524fc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fc0.md#insn-00524fc8)

~~~diff
- 00522d98 ["INT_ADD", "register:40f0:8", ["const:522d98:8", "const:4:8"]]
- 00522d98 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524fc8 ["INT_ADD", "register:40f0:8", ["const:524fc8:8", "const:4:8"]]
+ 00524fc8 ["CALL", null, ["callee:00c5e640:8"]]
- 00522d98 bytes e2df1c94
+ 00524fc8 bytes 9ee51c94
~~~


<a id="compare-869dc8c025bd3aa3112c9e5ec8af579f"></a>

### [`00522da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522da8.md) → [`00524fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fd8.md) _ZNK5Botan16X509_Certificate10path_limitEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522da8.md#insn-00522db0)
- 新版 [`00524fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524fd8.md#insn-00524fe0)

~~~diff
- 00522db0 ["INT_ADD", "register:40f0:8", ["const:522db0:8", "const:4:8"]]
- 00522db0 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524fe0 ["INT_ADD", "register:40f0:8", ["const:524fe0:8", "const:4:8"]]
+ 00524fe0 ["CALL", null, ["callee:00c5e640:8"]]
- 00522db0 bytes dcdf1c94
+ 00524fe0 bytes 98e51c94
~~~


<a id="compare-36f8a51555cea343872663c489fecd6d"></a>

### [`00522dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dc0.md) → [`00524ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524ff0.md) _ZNK5Botan16X509_Certificate11constraintsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dc0.md#insn-00522dc8)
- 新版 [`00524ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00524/00524ff0.md#insn-00524ff8)

~~~diff
- 00522dc8 ["INT_ADD", "register:40f0:8", ["const:522dc8:8", "const:4:8"]]
- 00522dc8 ["CALL", null, ["callee:00c5e640:8"]]
+ 00524ff8 ["INT_ADD", "register:40f0:8", ["const:524ff8:8", "const:4:8"]]
+ 00524ff8 ["CALL", null, ["callee:00c5e640:8"]]
- 00522dc8 bytes d6df1c94
+ 00524ff8 bytes 92e51c94
~~~


<a id="compare-2a4f92c14e1162089e77c617023ebad6"></a>

### [`00522dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dd8.md) → [`00525008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525008.md) _ZNK5Botan16X509_Certificate18extended_key_usageEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522dd8.md#insn-00522de0)
- 新版 [`00525010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525008.md#insn-00525010)

~~~diff
- 00522de0 ["INT_ADD", "register:40f0:8", ["const:522de0:8", "const:4:8"]]
- 00522de0 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525010 ["INT_ADD", "register:40f0:8", ["const:525010:8", "const:4:8"]]
+ 00525010 ["CALL", null, ["callee:00c5e640:8"]]
- 00522de0 bytes d0df1c94
+ 00525010 bytes 8ce51c94
~~~


<a id="compare-b6985d263ef123f9301fdcf165efafe0"></a>

### [`00522df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522df0.md) → [`00525020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525020.md) _ZNK5Botan16X509_Certificate23certificate_policy_oidsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522df0.md#insn-00522df8)
- 新版 [`00525028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525020.md#insn-00525028)

~~~diff
- 00522df8 ["INT_ADD", "register:40f0:8", ["const:522df8:8", "const:4:8"]]
- 00522df8 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525028 ["INT_ADD", "register:40f0:8", ["const:525028:8", "const:4:8"]]
+ 00525028 ["CALL", null, ["callee:00c5e640:8"]]
- 00522df8 bytes cadf1c94
+ 00525028 bytes 86e51c94
~~~


<a id="compare-c76e995d81b1ca466a912dea9cd75cc3"></a>

### [`00522e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e08.md) → [`00525038`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525038.md) _ZNK5Botan16X509_Certificate16name_constraintsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e08.md#insn-00522e10)
- 新版 [`00525040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525038.md#insn-00525040)

~~~diff
- 00522e10 ["INT_ADD", "register:40f0:8", ["const:522e10:8", "const:4:8"]]
- 00522e10 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525040 ["INT_ADD", "register:40f0:8", ["const:525040:8", "const:4:8"]]
+ 00525040 ["CALL", null, ["callee:00c5e640:8"]]
- 00522e10 bytes c4df1c94
+ 00525040 bytes 80e51c94
~~~


<a id="compare-2fac63f32c45b52b0083b73c3e01320b"></a>

### [`00522e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e20.md) → [`00525050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525050.md) _ZNK5Botan16X509_Certificate13v3_extensionsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e20.md#insn-00522e28)
- 新版 [`00525058`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525050.md#insn-00525058)

~~~diff
- 00522e28 ["INT_ADD", "register:40f0:8", ["const:522e28:8", "const:4:8"]]
- 00522e28 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525058 ["INT_ADD", "register:40f0:8", ["const:525058:8", "const:4:8"]]
+ 00525058 ["CALL", null, ["callee:00c5e640:8"]]
- 00522e28 bytes bedf1c94
+ 00525058 bytes 7ae51c94
~~~


<a id="compare-83ddb8b5597e78087a92d2aa689d5122"></a>

### [`00522e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e38.md) → [`00525068`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525068.md) _ZNK5Botan16X509_Certificate22allowed_extended_usageERKNS_3OIDE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00522e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00522/00522e38.md#insn-00522e48)
- 新版 [`00525078`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525068.md#insn-00525078)

~~~diff
- 00522e48 ["INT_ADD", "register:40f0:8", ["const:522e48:8", "const:4:8"]]
- 00522e48 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525078 ["INT_ADD", "register:40f0:8", ["const:525078:8", "const:4:8"]]
+ 00525078 ["CALL", null, ["callee:00c5e640:8"]]
- 00522e48 bytes b6df1c94
+ 00525078 bytes 72e51c94
~~~


<a id="compare-8245e329c0610163701fcd0d9f26a107"></a>

### [`0052311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md) → [`0052534c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052534c.md) _ZNK5Botan16X509_Certificate15has_constraintsENS_15Key_ConstraintsE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md#insn-00523130) · [`00523140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/0052311c.md#insn-00523140)
- 新版 [`00525360`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052534c.md#insn-00525360) · [`00525370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/0052534c.md#insn-00525370)

~~~diff
- 00523130 ["INT_ADD", "register:40f0:8", ["const:523130:8", "const:4:8"]]
- 00523130 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525360 ["INT_ADD", "register:40f0:8", ["const:525360:8", "const:4:8"]]
+ 00525360 ["CALL", null, ["callee:00c5e640:8"]]
- 00523130 bytes fcde1c94
+ 00525360 bytes b8e41c94
- 00523140 ["INT_ADD", "register:40f0:8", ["const:523140:8", "const:4:8"]]
- 00523140 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525370 ["INT_ADD", "register:40f0:8", ["const:525370:8", "const:4:8"]]
+ 00525370 ["CALL", null, ["callee:00c5e640:8"]]
- 00523140 bytes f8de1c94
+ 00525370 bytes b4e41c94
~~~


<a id="compare-ee92dc2b8bad6f52f1607ef2d5a26d25"></a>

### [`00523164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md) → [`00525394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525394.md) _ZNK5Botan16X509_Certificate17has_ex_constraintERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599b0.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2d0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523190) · [`00523198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523198) · [`00523214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523164.md#insn-00523214)
- 新版 [`005253c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525394.md#insn-005253c0) · [`005253c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525394.md#insn-005253c8) · [`00525444`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525394.md#insn-00525444)

~~~diff
- 00523190 ["INT_ADD", "register:40f0:8", ["const:523190:8", "const:4:8"]]
- 00523190 ["CALL", null, ["callee:00c5d2d0:8"]]
+ 005253c0 ["INT_ADD", "register:40f0:8", ["const:5253c0:8", "const:4:8"]]
+ 005253c0 ["CALL", null, ["callee:00c5d2d0:8"]]
- 00523190 bytes 08da1c94
+ 005253c0 bytes c4df1c94
- 00523198 ["INT_ADD", "register:40f0:8", ["const:523198:8", "const:4:8"]]
- 00523198 ["CALL", null, ["callee:00c5e640:8"]]
+ 005253c8 ["INT_ADD", "register:40f0:8", ["const:5253c8:8", "const:4:8"]]
+ 005253c8 ["CALL", null, ["callee:00c5e640:8"]]
- 00523198 bytes e2de1c94
+ 005253c8 bytes 9ee41c94
- 00523214 ["INT_ADD", "register:40f0:8", ["const:523214:8", "const:4:8"]]
- 00523214 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00525444 ["INT_ADD", "register:40f0:8", ["const:525444:8", "const:4:8"]]
+ 00525444 ["CALL", null, ["callee:00c5cb00:8"]]
- 00523214 bytes f3d71c94
+ 00525444 bytes afdd1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f643f3127466359f63074b7b4a588ee"></a>

### [`00523284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523284.md) → [`005254b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/005254b4.md) _ZNK5Botan16X509_Certificate17has_ex_constraintERKNS_3OIDE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523284.md#insn-00523294)
- 新版 [`005254c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/005254b4.md#insn-005254c4)

~~~diff
- 00523294 ["INT_ADD", "register:40f0:8", ["const:523294:8", "const:4:8"]]
- 00523294 ["CALL", null, ["callee:00c5e640:8"]]
+ 005254c4 ["INT_ADD", "register:40f0:8", ["const:5254c4:8", "const:4:8"]]
+ 005254c4 ["CALL", null, ["callee:00c5e640:8"]]
- 00523294 bytes a3de1c94
+ 005254c4 bytes 5fe41c94
~~~


<a id="compare-89caae2968a09032bb93956c2f7824a1"></a>

### [`00523314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523314.md) → [`00525544`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525544.md) _ZNK5Botan16X509_Certificate14ocsp_responderEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523314.md#insn-00523324)
- 新版 [`00525554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525544.md#insn-00525554)

~~~diff
- 00523324 ["INT_ADD", "register:40f0:8", ["const:523324:8", "const:4:8"]]
- 00523324 ["CALL", null, ["callee:00c5e640:8"]]
+ 00525554 ["INT_ADD", "register:40f0:8", ["const:525554:8", "const:4:8"]]
+ 00525554 ["CALL", null, ["callee:00c5e640:8"]]
- 00523324 bytes 7fde1c94
+ 00525554 bytes 3be41c94
~~~


<a id="compare-801d67a4411cb9f24954293d76c8ee5f"></a>

### [`00523368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523368.md) → [`00525598`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525598.md) _ZNK5Botan16X509_Certificate10ca_issuersEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542cfc.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00523378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523368.md#insn-00523378)
- 新版 [`005255a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525598.md#insn-005255a8)

~~~diff
- 00523378 ["INT_ADD", "register:40f0:8", ["const:523378:8", "const:4:8"]]
- 00523378 ["CALL", null, ["callee:00c5e640:8"]]
+ 005255a8 ["INT_ADD", "register:40f0:8", ["const:5255a8:8", "const:4:8"]]
+ 005255a8 ["CALL", null, ["callee:00c5e640:8"]]
- 00523378 bytes 6ade1c94
+ 005255a8 bytes 26e41c94
~~~


<a id="compare-ad71087537edcbd4fbeff6f6a693220f"></a>

### [`005233b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md) → [`005255e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/005255e0.md) _ZNK5Botan16X509_Certificate22crl_distribution_pointEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005233c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md#insn-005233c4) · [`005233dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/005233b0.md#insn-005233dc)
- 新版 [`005255f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/005255e0.md#insn-005255f4) · [`0052560c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/005255e0.md#insn-0052560c)

~~~diff
- 005233c4 ["INT_ADD", "register:40f0:8", ["const:5233c4:8", "const:4:8"]]
- 005233c4 ["CALL", null, ["callee:00c5e640:8"]]
+ 005255f4 ["INT_ADD", "register:40f0:8", ["const:5255f4:8", "const:4:8"]]
+ 005255f4 ["CALL", null, ["callee:00c5e640:8"]]
- 005233c4 bytes 57de1c94
+ 005255f4 bytes 13e41c94
- 005233dc ["INT_ADD", "register:40f0:8", ["const:5233dc:8", "const:4:8"]]
- 005233dc ["CALL", null, ["callee:00c5e640:8"]]
+ 0052560c ["INT_ADD", "register:40f0:8", ["const:52560c:8", "const:4:8"]]
+ 0052560c ["CALL", null, ["callee:00c5e640:8"]]
- 005233dc bytes 51de1c94
+ 0052560c bytes 0de41c94
~~~


<a id="compare-0dc0262ec3681aa8c8cbb3096d194e2d"></a>

### [`00523424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523424.md) → [`00525654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525654.md) _ZNK5Botan16X509_Certificate15issuer_alt_nameEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00523/00523424.md#insn-0052342c)
- 新版 [`0052565c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00525/00525654.md#insn-0052565c)

~~~diff
- 0052342c ["INT_ADD", "register:40f0:8", ["const:52342c:8", "const:4:8"]]
- 0052342c ["CALL", null, ["callee:00c5e640:8"]]
+ 0052565c ["INT_ADD", "register:40f0:8", ["const:52565c:8", "const:4:8"]]
+ 0052565c ["CALL", null, ["callee:00c5e640:8"]]
- 0052342c bytes 3dde1c94
+ 0052565c bytes f9e31c94
~~~


<a id="compare-26c5940109138828c670b3d46c21035f"></a>

### [`00524158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md) → [`00526388`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526388.md) _ZNK5Botan16X509_Certificate23load_subject_public_keyEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5af40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5af40.md) · 呼出先 5件 [`004a6f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6f8c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5aa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5aa20.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 1件 [`00c5e860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e860.md) · 呼出先 5件 [`004a91bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a9/004a91bc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e340.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052417c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-0052417c) · [`00524188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-00524188) · [`00524190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524158.md#insn-00524190)
- 新版 [`005263ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526388.md#insn-005263ac) · [`005263b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526388.md#insn-005263b8) · [`005263c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526388.md#insn-005263c0)

~~~diff
- 0052417c ["INT_ADD", "register:40f0:8", ["const:52417c:8", "const:4:8"]]
- 0052417c ["CALL", null, ["callee:00c5e640:8"]]
+ 005263ac ["INT_ADD", "register:40f0:8", ["const:5263ac:8", "const:4:8"]]
+ 005263ac ["CALL", null, ["callee:00c5e640:8"]]
- 0052417c bytes e9da1c94
+ 005263ac bytes a5e01c94
- 00524188 ["INT_ADD", "register:40f0:8", ["const:524188:8", "const:4:8"]]
- 00524188 ["CALL", null, ["callee:004a91bc:8"]]
+ 005263b8 ["INT_ADD", "register:40f0:8", ["const:5263b8:8", "const:4:8"]]
+ 005263b8 ["CALL", null, ["callee:004a91bc:8"]]
- 00524188 bytes 810bfe97
+ 005263b8 bytes 810bfe97
- 00524190 ["INT_ADD", "register:40f0:8", ["const:524190:8", "const:4:8"]]
- 00524190 ["CALL", null, ["callee:00c5e340:8"]]
+ 005263c0 ["INT_ADD", "register:40f0:8", ["const:5263c0:8", "const:4:8"]]
+ 005263c0 ["CALL", null, ["callee:00c5e340:8"]]
- 00524190 bytes 24da1c94
+ 005263c0 bytes e0df1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-615e7c4cc7a84fd65a0167cd33aa72ff"></a>

### [`005242cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md) → [`005264fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005264fc.md) _ZNK5Botan16X509_Certificate20raw_issuer_dn_sha256Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052432c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052432c) · [`0052433c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052433c) · [`0052434c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005242cc.md#insn-0052434c)
- 新版 [`0052655c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005264fc.md#insn-0052655c) · [`0052656c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005264fc.md#insn-0052656c) · [`0052657c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005264fc.md#insn-0052657c)

~~~diff
- 0052432c ["INT_ADD", "register:40f0:8", ["const:52432c:8", "const:4:8"]]
- 0052432c ["CALL", null, ["callee:00c5dac0:8"]]
+ 0052655c ["INT_ADD", "register:40f0:8", ["const:52655c:8", "const:4:8"]]
+ 0052655c ["CALL", null, ["callee:00c5dac0:8"]]
- 0052432c bytes 9dd71c94
+ 0052655c bytes 59dd1c94
- 0052433c ["INT_ADD", "register:40f0:8", ["const:52433c:8", "const:4:8"]]
- 0052433c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052656c ["INT_ADD", "register:40f0:8", ["const:52656c:8", "const:4:8"]]
+ 0052656c ["CALL", null, ["callee:00c5cb00:8"]]
- 0052433c bytes a9d31c94
+ 0052656c bytes 65d91c94
- 0052434c ["INT_ADD", "register:40f0:8", ["const:52434c:8", "const:4:8"]]
- 0052434c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052657c ["INT_ADD", "register:40f0:8", ["const:52657c:8", "const:4:8"]]
+ 0052657c ["CALL", null, ["callee:00c5cb00:8"]]
- 0052434c bytes a5d31c94
+ 0052657c bytes 61d91c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff34b17864c447fb5d39b0387d7eefea"></a>

### [`005244bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md) → [`005266ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005266ec.md) _ZNK5Botan16X509_Certificate21raw_subject_dn_sha256Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)
- 新版 呼出元 0件  · 呼出先 6件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-0052451c) · [`00524528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-00524528) · [`00524540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005244bc.md#insn-00524540)
- 新版 [`0052674c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005266ec.md#insn-0052674c) · [`00526758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005266ec.md#insn-00526758) · [`00526770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005266ec.md#insn-00526770)

~~~diff
- 0052451c ["INT_ADD", "register:40f0:8", ["const:52451c:8", "const:4:8"]]
- 0052451c ["CALL", null, ["callee:00c5da40:8"]]
+ 0052674c ["INT_ADD", "register:40f0:8", ["const:52674c:8", "const:4:8"]]
+ 0052674c ["CALL", null, ["callee:00c5da40:8"]]
- 0052451c bytes 01d71c94
+ 0052674c bytes bddc1c94
- 00524528 ["INT_ADD", "register:40f0:8", ["const:524528:8", "const:4:8"]]
- 00524528 ["CALL", null, ["callee:00c5e640:8"]]
+ 00526758 ["INT_ADD", "register:40f0:8", ["const:526758:8", "const:4:8"]]
+ 00526758 ["CALL", null, ["callee:00c5e640:8"]]
- 00524528 bytes fed91c94
+ 00526758 bytes badf1c94
- 00524540 ["COPY", "register:0:8", ["register:4040:8"]]
- 00524540 ["INT_ADD", "register:40f0:8", ["const:524540:8", "const:4:8"]]
- 00524540 ["CALLIND", null, ["register:0:8"]]
+ 00526770 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00526770 ["INT_ADD", "register:40f0:8", ["const:526770:8", "const:4:8"]]
+ 00526770 ["CALLIND", null, ["register:0:8"]]
- 00524540 bytes 00013fd6
+ 00526770 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-540258e12b7b8488b22b012c6cc8f1b5"></a>

### [`00524654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md) → [`00526884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526884.md) _ZNK5Botan16X509_Certificate14ex_constraintsEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005268ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md#insn-00524664)
- 新版 [`00526894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526884.md#insn-00526894)

~~~diff
- 00524664 ["INT_ADD", "register:40f0:8", ["const:524664:8", "const:4:8"]]
- 00524664 ["CALL", null, ["callee:00c5e640:8"]]
+ 00526894 ["INT_ADD", "register:40f0:8", ["const:526894:8", "const:4:8"]]
+ 00526894 ["CALL", null, ["callee:00c5e640:8"]]
- 00524664 bytes afd91c94
+ 00526894 bytes 6bdf1c94
~~~


<a id="compare-8e9f6df683c1239e460c6da9ae77ab65"></a>

### [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) → [`005268ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md) FUN_005268ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00524654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524654.md) [`005248ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00526884`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526884.md) [`00526adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526adc.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-00524708) · [`00524770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-00524770) · [`005247b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md#insn-005247b4)
- 新版 [`00526938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md#insn-00526938) · [`005269a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md#insn-005269a0) · [`005269e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md#insn-005269e4)

~~~diff
- 00524708 ["INT_ADD", "register:40f0:8", ["const:524708:8", "const:4:8"]]
- 00524708 ["CALL", null, ["callee:00c5d500:8"]]
+ 00526938 ["INT_ADD", "register:40f0:8", ["const:526938:8", "const:4:8"]]
+ 00526938 ["CALL", null, ["callee:00c5d500:8"]]
- 00524708 bytes 36d51c94
+ 00526938 bytes f2da1c94
- 00524770 ["INT_ADD", "register:40f0:8", ["const:524770:8", "const:4:8"]]
- 00524770 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005269a0 ["INT_ADD", "register:40f0:8", ["const:5269a0:8", "const:4:8"]]
+ 005269a0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00524770 bytes 94d21c94
+ 005269a0 bytes 50d81c94
- 005247b4 ["INT_ADD", "register:40f0:8", ["const:5247b4:8", "const:4:8"]]
- 005247b4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 005269e4 ["INT_ADD", "register:40f0:8", ["const:5269e4:8", "const:4:8"]]
+ 005269e4 ["CALL", null, ["callee:00c5cc50:8"]]
- 005247b4 bytes dfd21c94
+ 005269e4 bytes 9bd81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c71ecea97ced03971350de823855e1a2"></a>

### [`005248ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md) → [`00526adc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526adc.md) _ZNK5Botan16X509_Certificate8policiesEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052467c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/0052467c.md) [`00c5ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ad20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005268ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/005268ac.md) [`00c5e640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005248bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248ac.md#insn-005248bc)
- 新版 [`00526aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526adc.md#insn-00526aec)

~~~diff
- 005248bc ["INT_ADD", "register:40f0:8", ["const:5248bc:8", "const:4:8"]]
- 005248bc ["CALL", null, ["callee:00c5e640:8"]]
+ 00526aec ["INT_ADD", "register:40f0:8", ["const:526aec:8", "const:4:8"]]
+ 00526aec ["CALL", null, ["callee:00c5e640:8"]]
- 005248bc bytes 19d91c94
+ 00526aec bytes d5de1c94
~~~


<a id="compare-0d971629ab9e556729b8c99cef286a32"></a>

### [`005248d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md) → [`00526b04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526b04.md) _ZNK5Botan16X509_Certificate11fingerprintERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a8f0.md) [`00c5b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1b0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e210.md) [`00c5ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5ead0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524900) · [`00524914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524914) · [`00524924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/005248d4.md#insn-00524924)
- 新版 [`00526b30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526b04.md#insn-00526b30) · [`00526b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526b04.md#insn-00526b44) · [`00526b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526b04.md#insn-00526b54)

~~~diff
- 00524900 ["INT_ADD", "register:40f0:8", ["const:524900:8", "const:4:8"]]
- 00524900 ["CALL", null, ["callee:00c5ead0:8"]]
+ 00526b30 ["INT_ADD", "register:40f0:8", ["const:526b30:8", "const:4:8"]]
+ 00526b30 ["CALL", null, ["callee:00c5ead0:8"]]
- 00524900 bytes 2cda1c94
+ 00526b30 bytes e8df1c94
- 00524914 ["INT_ADD", "register:40f0:8", ["const:524914:8", "const:4:8"]]
- 00524914 ["CALL", null, ["callee:00c5e210:8"]]
+ 00526b44 ["INT_ADD", "register:40f0:8", ["const:526b44:8", "const:4:8"]]
+ 00526b44 ["CALL", null, ["callee:00c5e210:8"]]
- 00524914 bytes f7d71c94
+ 00526b44 bytes b3dd1c94
- 00524924 ["INT_ADD", "register:40f0:8", ["const:524924:8", "const:4:8"]]
- 00524924 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00526b54 ["INT_ADD", "register:40f0:8", ["const:526b54:8", "const:4:8"]]
+ 00526b54 ["CALL", null, ["callee:00c5cb00:8"]]
- 00524924 bytes 2fd21c94
+ 00526b54 bytes ebd71c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b75c5dbbe73cb2fa1f44f44a63c8c0a"></a>

### [`00524980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md) → [`00526bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526bb0.md) _ZNK5Botan16X509_Certificate16matches_dns_nameERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ac50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ac50.md) [`00c5b1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b1e0.md)
- 新版 呼出元 1件 [`00c5eb10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb10.md) · 呼出先 4件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e570.md) [`00c5eb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005249e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-005249e0) · [`005249f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-005249f0) · [`00524a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524980.md#insn-00524a24)
- 新版 [`00526c10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526bb0.md#insn-00526c10) · [`00526c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526bb0.md#insn-00526c20) · [`00526c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526bb0.md#insn-00526c54)

~~~diff
- 005249e0 ["INT_ADD", "register:40f0:8", ["const:5249e0:8", "const:4:8"]]
- 005249e0 ["CALL", null, ["callee:00c5eb00:8"]]
+ 00526c10 ["INT_ADD", "register:40f0:8", ["const:526c10:8", "const:4:8"]]
+ 00526c10 ["CALL", null, ["callee:00c5eb00:8"]]
- 005249e0 bytes 00da1c94
+ 00526c10 bytes bcdf1c94
- 005249f0 ["INT_ADD", "register:40f0:8", ["const:5249f0:8", "const:4:8"]]
- 005249f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00526c20 ["INT_ADD", "register:40f0:8", ["const:526c20:8", "const:4:8"]]
+ 00526c20 ["CALL", null, ["callee:00c5cb00:8"]]
- 005249f0 bytes fcd11c94
+ 00526c20 bytes b8d71c94
- 00524a24 ["INT_ADD", "register:40f0:8", ["const:524a24:8", "const:4:8"]]
- 00524a24 ["CALL", null, ["callee:00c5eb00:8"]]
+ 00526c54 ["INT_ADD", "register:40f0:8", ["const:526c54:8", "const:4:8"]]
+ 00526c54 ["CALL", null, ["callee:00c5eb00:8"]]
- 00524a24 bytes efd91c94
+ 00526c54 bytes abdf1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dc82a3b6b75ebc9b10430b9379c23e1e"></a>

### [`00524be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524be0.md) → [`00526e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526e10.md) _ZNK5Botan16X509_CertificateltERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524be0.md#insn-00524c1c)
- 新版 [`00526e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526e10.md#insn-00526e4c)

~~~diff
- 00524c1c ["INT_ADD", "register:40f0:8", ["const:524c1c:8", "const:4:8"]]
- 00524c1c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00526e4c ["INT_ADD", "register:40f0:8", ["const:526e4c:8", "const:4:8"]]
+ 00526e4c ["CALL", null, ["callee:00c5cca0:8"]]
- 00524c1c bytes d9d11c94
+ 00526e4c bytes 95d71c94
~~~


<a id="compare-f1353631990b5b4fcc863567613bfe29"></a>

### [`00524cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md) → [`00526f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f04.md) _ZN5BotanneERKNS_16X509_CertificateES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5d2f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d2f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00524d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d00) · [`00524d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d10) · [`00524d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00524/00524cd4.md#insn-00524d30)
- 新版 [`00526f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f04.md#insn-00526f30) · [`00526f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f04.md#insn-00526f40) · [`00526f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00526/00526f04.md#insn-00526f60)

~~~diff
- 00524d00 ["INT_ADD", "register:40f0:8", ["const:524d00:8", "const:4:8"]]
- 00524d00 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00526f30 ["INT_ADD", "register:40f0:8", ["const:526f30:8", "const:4:8"]]
+ 00526f30 ["CALL", null, ["callee:00c5cca0:8"]]
- 00524d00 bytes a0d11c94
+ 00526f30 bytes 5cd71c94
- 00524d10 ["INT_ADD", "register:40f0:8", ["const:524d10:8", "const:4:8"]]
- 00524d10 ["CALL", null, ["callee:00c5d2f0:8"]]
+ 00526f40 ["INT_ADD", "register:40f0:8", ["const:526f40:8", "const:4:8"]]
+ 00526f40 ["CALL", null, ["callee:00c5d2f0:8"]]
- 00524d10 bytes 30d31c94
+ 00526f40 bytes ecd81c94
- 00524d30 ["INT_ADD", "register:40f0:8", ["const:524d30:8", "const:4:8"]]
- 00524d30 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00526f60 ["INT_ADD", "register:40f0:8", ["const:526f60:8", "const:4:8"]]
+ 00526f60 ["CALL", null, ["callee:00c5cca0:8"]]
- 00524d30 bytes 94d11c94
+ 00526f60 bytes 50d71c94
~~~


<a id="compare-c92e886573646f664254351a504af04e"></a>

### [`00526580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md) → [`005287b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/005287b0.md) _ZN5Botan17X509_Cert_Options10not_beforeERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b200.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005265a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md#insn-005265a8) · [`005265e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526580.md#insn-005265e0)
- 新版 [`005287d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/005287b0.md#insn-005287d8) · [`00528810`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/005287b0.md#insn-00528810)

~~~diff
- 005265a8 ["INT_ADD", "register:40f0:8", ["const:5265a8:8", "const:4:8"]]
- 005265a8 ["CALL", null, ["callee:00c5eb20:8"]]
+ 005287d8 ["INT_ADD", "register:40f0:8", ["const:5287d8:8", "const:4:8"]]
+ 005287d8 ["CALL", null, ["callee:00c5eb20:8"]]
- 005265a8 bytes 16d31c94
+ 005287d8 bytes d2d81c94
- 005265e0 ["INT_ADD", "register:40f0:8", ["const:5265e0:8", "const:4:8"]]
- 005265e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00528810 ["INT_ADD", "register:40f0:8", ["const:528810:8", "const:4:8"]]
+ 00528810 ["CALL", null, ["callee:00c5cb30:8"]]
- 005265e0 bytes 0ccb1c94
+ 00528810 bytes c8d01c94
~~~


<a id="compare-a8eb64de12ba209db79a7a087ce2cc51"></a>

### [`005265e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md) → [`00528814`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528814.md) _ZN5Botan17X509_Cert_Options9not_afterERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b200.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eb20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052660c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md#insn-0052660c) · [`00526644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/005265e4.md#insn-00526644)
- 新版 [`0052883c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528814.md#insn-0052883c) · [`00528874`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528814.md#insn-00528874)

~~~diff
- 0052660c ["INT_ADD", "register:40f0:8", ["const:52660c:8", "const:4:8"]]
- 0052660c ["CALL", null, ["callee:00c5eb20:8"]]
+ 0052883c ["INT_ADD", "register:40f0:8", ["const:52883c:8", "const:4:8"]]
+ 0052883c ["CALL", null, ["callee:00c5eb20:8"]]
- 0052660c bytes fdd21c94
+ 0052883c bytes b9d81c94
- 00526644 ["INT_ADD", "register:40f0:8", ["const:526644:8", "const:4:8"]]
- 00526644 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00528874 ["INT_ADD", "register:40f0:8", ["const:528874:8", "const:4:8"]]
+ 00528874 ["CALL", null, ["callee:00c5cb30:8"]]
- 00526644 bytes f3ca1c94
+ 00528874 bytes afd01c94
~~~


<a id="compare-0b52bc30f78abf81a6e1e796fd720d70"></a>

### [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) → [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) FUN_0052a35c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00526d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00526/00526d40.md) [`00528198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/00528198.md) [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) · 呼出先 2件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00528f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00528/00528f70.md) [`0052a3c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a3c8.md) [`0052e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md) [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) · 呼出先 2件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00528164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md#insn-00528164)
- 新版 [`0052a394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md#insn-0052a394)

~~~diff
- 00528164 ["INT_ADD", "register:40f0:8", ["const:528164:8", "const:4:8"]]
- 00528164 ["CALL", null, ["callee:00541db0:8"]]
+ 0052a394 ["INT_ADD", "register:40f0:8", ["const:52a394:8", "const:4:8"]]
+ 0052a394 ["CALL", null, ["callee:00541db0:8"]]
- 00528164 bytes 875e0094
+ 0052a394 bytes 875e0094
~~~


<a id="compare-11b28554c71a72d6fcec91b6c10653ab"></a>

### [`0052a028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md) → [`0052c258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c258.md) FUN_0052c258

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a074) · [`0052a088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a088) · [`0052a090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052a/0052a028.md#insn-0052a090)
- 新版 [`0052c2a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c258.md#insn-0052c2a4) · [`0052c2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c258.md#insn-0052c2b8) · [`0052c2c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052c/0052c258.md#insn-0052c2c0)

~~~diff
- 0052a074 ["INT_ADD", "register:40f0:8", ["const:52a074:8", "const:4:8"]]
- 0052a074 ["CALL", null, ["callee:00c58950:8"]]
+ 0052c2a4 ["INT_ADD", "register:40f0:8", ["const:52c2a4:8", "const:4:8"]]
+ 0052c2a4 ["CALL", null, ["callee:00c58950:8"]]
- 0052a074 bytes ebab1c94
+ 0052c2a4 bytes abb11c94
- 0052a088 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052a088 ["INT_ADD", "register:40f0:8", ["const:52a088:8", "const:4:8"]]
- 0052a088 ["CALLIND", null, ["register:0:8"]]
+ 0052c2b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052c2b8 ["INT_ADD", "register:40f0:8", ["const:52c2b8:8", "const:4:8"]]
+ 0052c2b8 ["CALLIND", null, ["register:0:8"]]
- 0052a088 bytes 00013fd6
+ 0052c2b8 bytes 00013fd6
- 0052a090 ["INT_ADD", "register:40f0:8", ["const:52a090:8", "const:4:8"]]
- 0052a090 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0052c2c0 ["INT_ADD", "register:40f0:8", ["const:52c2c0:8", "const:4:8"]]
+ 0052c2c0 ["CALL", null, ["callee:00c5cad0:8"]]
- 0052a090 bytes 48bc1c94
+ 0052c2c0 bytes 04c21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8900d888182b3c6e769def683e96232d"></a>

### [`0052b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md) → [`0052d5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d5e0.md) FUN_0052d5e0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052b3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md#insn-0052b3cc) · [`0052b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b3b0.md#insn-0052b3ec)
- 新版 [`0052d5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d5e0.md#insn-0052d5fc) · [`0052d61c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d5e0.md#insn-0052d61c)

~~~diff
- 0052b3cc ["INT_ADD", "register:40f0:8", ["const:52b3cc:8", "const:4:8"]]
- 0052b3cc ["CALL", null, ["callee:00c58950:8"]]
+ 0052d5fc ["INT_ADD", "register:40f0:8", ["const:52d5fc:8", "const:4:8"]]
+ 0052d5fc ["CALL", null, ["callee:00c58950:8"]]
- 0052b3cc bytes 15a71c94
+ 0052d5fc bytes d5ac1c94
- 0052b3ec ["COPY", "register:0:8", ["register:4040:8"]]
- 0052b3ec ["INT_ADD", "register:40f0:8", ["const:52b3ec:8", "const:4:8"]]
- 0052b3ec ["CALLIND", null, ["register:0:8"]]
+ 0052d61c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052d61c ["INT_ADD", "register:40f0:8", ["const:52d61c:8", "const:4:8"]]
+ 0052d61c ["CALLIND", null, ["register:0:8"]]
- 0052b3ec bytes 00013fd6
+ 0052d61c bytes 00013fd6
~~~


<a id="compare-5f0156119e40323dfcfeedad44bfe0ca"></a>

### [`0052b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md) → [`0052d630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d630.md) FUN_0052d630

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b44c) · [`0052b460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b460) · [`0052b468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052b400.md#insn-0052b468)
- 新版 [`0052d67c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d630.md#insn-0052d67c) · [`0052d690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d630.md#insn-0052d690) · [`0052d698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052d630.md#insn-0052d698)

~~~diff
- 0052b44c ["INT_ADD", "register:40f0:8", ["const:52b44c:8", "const:4:8"]]
- 0052b44c ["CALL", null, ["callee:00c58950:8"]]
+ 0052d67c ["INT_ADD", "register:40f0:8", ["const:52d67c:8", "const:4:8"]]
+ 0052d67c ["CALL", null, ["callee:00c58950:8"]]
- 0052b44c bytes f5a61c94
+ 0052d67c bytes b5ac1c94
- 0052b460 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052b460 ["INT_ADD", "register:40f0:8", ["const:52b460:8", "const:4:8"]]
- 0052b460 ["CALLIND", null, ["register:0:8"]]
+ 0052d690 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052d690 ["INT_ADD", "register:40f0:8", ["const:52d690:8", "const:4:8"]]
+ 0052d690 ["CALLIND", null, ["register:0:8"]]
- 0052b460 bytes 00013fd6
+ 0052d690 bytes 00013fd6
- 0052b468 ["INT_ADD", "register:40f0:8", ["const:52b468:8", "const:4:8"]]
- 0052b468 ["CALL", null, ["callee:00c5cad0:8"]]
+ 0052d698 ["INT_ADD", "register:40f0:8", ["const:52d698:8", "const:4:8"]]
+ 0052d698 ["CALL", null, ["callee:00c5cad0:8"]]
- 0052b468 bytes 52b71c94
+ 0052d698 bytes 0ebd1c94
~~~


<a id="compare-f804a5aced1f091424a4741888b9845f"></a>

### [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) → [`0052e7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md) FUN_0052e7e4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) [`0052c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md) [`0054f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f074.md) · 呼出先 4件 [`0053fb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053fb80.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) [`0052ea68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ea68.md) [`005512a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005512a4.md) · 呼出先 4件 [`00541db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541db0.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c600) · [`0052c614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c614) · [`0052c61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md#insn-0052c61c)
- 新版 [`0052e830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md#insn-0052e830) · [`0052e844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md#insn-0052e844) · [`0052e84c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md#insn-0052e84c)

~~~diff
- 0052c600 ["INT_ADD", "register:40f0:8", ["const:52c600:8", "const:4:8"]]
- 0052c600 ["CALL", null, ["callee:00c58950:8"]]
+ 0052e830 ["INT_ADD", "register:40f0:8", ["const:52e830:8", "const:4:8"]]
+ 0052e830 ["CALL", null, ["callee:00c58950:8"]]
- 0052c600 bytes 88a21c94
+ 0052e830 bytes 48a81c94
- 0052c614 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052c614 ["INT_ADD", "register:40f0:8", ["const:52c614:8", "const:4:8"]]
- 0052c614 ["CALLIND", null, ["register:0:8"]]
+ 0052e844 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052e844 ["INT_ADD", "register:40f0:8", ["const:52e844:8", "const:4:8"]]
+ 0052e844 ["CALLIND", null, ["register:0:8"]]
- 0052c614 bytes 00013fd6
+ 0052e844 bytes 00013fd6
- 0052c61c ["INT_ADD", "register:40f0:8", ["const:52c61c:8", "const:4:8"]]
- 0052c61c ["CALL", null, ["callee:00c5cad0:8"]]
+ 0052e84c ["INT_ADD", "register:40f0:8", ["const:52e84c:8", "const:4:8"]]
+ 0052e84c ["CALL", null, ["callee:00c5cad0:8"]]
- 0052c61c bytes e5b21c94
+ 0052e84c bytes a1b81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c4766f7253a3520167616c8d5d39d55"></a>

### [`0052c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md) → [`0052e8f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md) FUN_0052e8f4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0052baa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052b/0052baa8.md) · 呼出先 7件 [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`005488f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005488f4.md) [`0054eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054e/0054eefc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)
- 新版 呼出元 1件 [`0052dcd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052d/0052dcd8.md) · 呼出先 7件 [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) [`0054ab24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054a/0054ab24.md) [`0055112c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/0055112c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c718) · [`0052c73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c73c) · [`0052c768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c6c4.md#insn-0052c768)
- 新版 [`0052e948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md#insn-0052e948) · [`0052e96c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md#insn-0052e96c) · [`0052e998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e8f4.md#insn-0052e998)

~~~diff
- 0052c718 ["INT_ADD", "register:40f0:8", ["const:52c718:8", "const:4:8"]]
- 0052c718 ["CALL", null, ["callee:0055112c:8"]]
+ 0052e948 ["INT_ADD", "register:40f0:8", ["const:52e948:8", "const:4:8"]]
+ 0052e948 ["CALL", null, ["callee:0055112c:8"]]
- 0052c718 bytes f9890094
+ 0052e948 bytes f9890094
- 0052c73c ["INT_ADD", "register:40f0:8", ["const:52c73c:8", "const:4:8"]]
- 0052c73c ["CALL", null, ["callee:0055112c:8"]]
+ 0052e96c ["INT_ADD", "register:40f0:8", ["const:52e96c:8", "const:4:8"]]
+ 0052e96c ["CALL", null, ["callee:0055112c:8"]]
- 0052c73c bytes f0890094
+ 0052e96c bytes f0890094
- 0052c768 ["INT_ADD", "register:40f0:8", ["const:52c768:8", "const:4:8"]]
- 0052c768 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052e998 ["INT_ADD", "register:40f0:8", ["const:52e998:8", "const:4:8"]]
+ 0052e998 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052c768 bytes 96b21c94
+ 0052e998 bytes 52b81c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5bf7efd321fe7b85f6911e4a068d610"></a>

### [`0052c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md) → [`0052ea68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ea68.md) FUN_0052ea68

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052c5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c5b4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052e7e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052e7e4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c838.md#insn-0052c86c)
- 新版 [`0052ea9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ea68.md#insn-0052ea9c)

~~~diff
- 0052c86c ["INT_ADD", "register:40f0:8", ["const:52c86c:8", "const:4:8"]]
- 0052c86c ["CALL", null, ["callee:0052e7e4:8"]]
+ 0052ea9c ["INT_ADD", "register:40f0:8", ["const:52ea9c:8", "const:4:8"]]
+ 0052ea9c ["CALL", null, ["callee:0052e7e4:8"]]
- 0052c86c bytes 52ffff97
+ 0052ea9c bytes 52ffff97
~~~


<a id="compare-170ea390f1cc878447828c93f6638a94"></a>

### [`0052c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md) → [`0052ead0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ead0.md) FUN_0052ead0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c8e4) · [`0052c92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c92c) · [`0052c940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c8a0.md#insn-0052c940)
- 新版 [`0052eb14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ead0.md#insn-0052eb14) · [`0052eb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ead0.md#insn-0052eb5c) · [`0052eb70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ead0.md#insn-0052eb70)

~~~diff
- 0052c8e4 ["INT_ADD", "register:40f0:8", ["const:52c8e4:8", "const:4:8"]]
- 0052c8e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052eb14 ["INT_ADD", "register:40f0:8", ["const:52eb14:8", "const:4:8"]]
+ 0052eb14 ["CALL", null, ["callee:00c5cb00:8"]]
- 0052c8e4 bytes 3fb21c94
+ 0052eb14 bytes fbb71c94
- 0052c92c ["INT_ADD", "register:40f0:8", ["const:52c92c:8", "const:4:8"]]
- 0052c92c ["CALL", null, ["callee:00c58950:8"]]
+ 0052eb5c ["INT_ADD", "register:40f0:8", ["const:52eb5c:8", "const:4:8"]]
+ 0052eb5c ["CALL", null, ["callee:00c58950:8"]]
- 0052c92c bytes bda11c94
+ 0052eb5c bytes 7da71c94
- 0052c940 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052c940 ["INT_ADD", "register:40f0:8", ["const:52c940:8", "const:4:8"]]
- 0052c940 ["CALLIND", null, ["register:0:8"]]
+ 0052eb70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052eb70 ["INT_ADD", "register:40f0:8", ["const:52eb70:8", "const:4:8"]]
+ 0052eb70 ["CALLIND", null, ["register:0:8"]]
- 0052c940 bytes 00013fd6
+ 0052eb70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef6401c4fe052d31596451c5b41927ca"></a>

### [`0052c988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md) → [`0052ebb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ebb8.md) _ZN5Botan18x509_path_validateERKNS_16X509_CertificateERKNS_28Path_Validation_RestrictionsERKNSt6__ndk16vectorIPNS_17Certificate_StoreENS6_9a

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`0054f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f280.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005514b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005514b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052c9e4) · [`0052ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052ca10) · [`0052ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052c988.md#insn-0052ca40)
- 新版 [`0052ec14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ebb8.md#insn-0052ec14) · [`0052ec40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ebb8.md#insn-0052ec40) · [`0052ec70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ebb8.md#insn-0052ec70)

~~~diff
- 0052c9e4 ["INT_ADD", "register:40f0:8", ["const:52c9e4:8", "const:4:8"]]
- 0052c9e4 ["CALL", null, ["callee:005514b0:8"]]
+ 0052ec14 ["INT_ADD", "register:40f0:8", ["const:52ec14:8", "const:4:8"]]
+ 0052ec14 ["CALL", null, ["callee:005514b0:8"]]
- 0052c9e4 bytes 278a0094
+ 0052ec14 bytes 278a0094
- 0052ca10 ["INT_ADD", "register:40f0:8", ["const:52ca10:8", "const:4:8"]]
- 0052ca10 ["CALL", null, ["callee:00c5eb90:8"]]
+ 0052ec40 ["INT_ADD", "register:40f0:8", ["const:52ec40:8", "const:4:8"]]
+ 0052ec40 ["CALL", null, ["callee:00c5eb90:8"]]
- 0052ca10 bytes 18ba1c94
+ 0052ec40 bytes d4bf1c94
- 0052ca40 ["COPY", "register:0:8", ["register:4040:8"]]
- 0052ca40 ["INT_ADD", "register:40f0:8", ["const:52ca40:8", "const:4:8"]]
- 0052ca40 ["CALLIND", null, ["register:0:8"]]
+ 0052ec70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0052ec70 ["INT_ADD", "register:40f0:8", ["const:52ec70:8", "const:4:8"]]
+ 0052ec70 ["CALLIND", null, ["register:0:8"]]
- 0052ca40 bytes 00013fd6
+ 0052ec70 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ca18e0f29cb31e8646e0641ddf9627e"></a>

### [`0052cab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md) → [`0052ece4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ece4.md) _ZN5Botan18x509_path_validateERKNSt6__ndk16vectorINS_16X509_CertificateENS0_9allocatorIS2_EEEERKNS_28Path_Validation_RestrictionsERKNS_17Cer

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052cb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cb08) · [`0052cb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cb44) · [`0052cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cab4.md#insn-0052cba0)
- 新版 [`0052ed38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ece4.md#insn-0052ed38) · [`0052ed74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ece4.md#insn-0052ed74) · [`0052edd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ece4.md#insn-0052edd0)

~~~diff
- 0052cb08 ["INT_ADD", "register:40f0:8", ["const:52cb08:8", "const:4:8"]]
- 0052cb08 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052ed38 ["INT_ADD", "register:40f0:8", ["const:52ed38:8", "const:4:8"]]
+ 0052ed38 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052cb08 bytes aeb11c94
+ 0052ed38 bytes 6ab71c94
- 0052cb44 ["INT_ADD", "register:40f0:8", ["const:52cb44:8", "const:4:8"]]
- 0052cb44 ["CALL", null, ["callee:00c5eb90:8"]]
+ 0052ed74 ["INT_ADD", "register:40f0:8", ["const:52ed74:8", "const:4:8"]]
+ 0052ed74 ["CALL", null, ["callee:00c5eb90:8"]]
- 0052cb44 bytes cbb91c94
+ 0052ed74 bytes 87bf1c94
- 0052cba0 ["INT_ADD", "register:40f0:8", ["const:52cba0:8", "const:4:8"]]
- 0052cba0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 0052edd0 ["INT_ADD", "register:40f0:8", ["const:52edd0:8", "const:4:8"]]
+ 0052edd0 ["CALL", null, ["callee:00c5cb30:8"]]
- 0052cba0 bytes 9cb11c94
+ 0052edd0 bytes 58b71c94
~~~


<a id="compare-00515aec03673546970f7b3924c2e982"></a>

### [`0052cba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md) → [`0052edd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052edd4.md) _ZN5Botan18x509_path_validateERKNS_16X509_CertificateERKNS_28Path_Validation_RestrictionsERKNS_17Certificate_StoreERKNSt6__ndk112basic_strin

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f280.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b270.md)
- 新版 呼出元 0件  · 呼出先 5件 [`005514b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/005514b0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5eb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc00) · [`0052cc0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc0c) · [`0052cc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cba4.md#insn-0052cc48)
- 新版 [`0052ee30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052edd4.md#insn-0052ee30) · [`0052ee3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052edd4.md#insn-0052ee3c) · [`0052ee78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052edd4.md#insn-0052ee78)

~~~diff
- 0052cc00 ["INT_ADD", "register:40f0:8", ["const:52cc00:8", "const:4:8"]]
- 0052cc00 ["CALL", null, ["callee:005514b0:8"]]
+ 0052ee30 ["INT_ADD", "register:40f0:8", ["const:52ee30:8", "const:4:8"]]
+ 0052ee30 ["CALL", null, ["callee:005514b0:8"]]
- 0052cc00 bytes a0890094
+ 0052ee30 bytes a0890094
- 0052cc0c ["INT_ADD", "register:40f0:8", ["const:52cc0c:8", "const:4:8"]]
- 0052cc0c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052ee3c ["INT_ADD", "register:40f0:8", ["const:52ee3c:8", "const:4:8"]]
+ 0052ee3c ["CALL", null, ["callee:00c5cae0:8"]]
- 0052cc0c bytes 6db11c94
+ 0052ee3c bytes 29b71c94
- 0052cc48 ["INT_ADD", "register:40f0:8", ["const:52cc48:8", "const:4:8"]]
- 0052cc48 ["CALL", null, ["callee:00c5eb90:8"]]
+ 0052ee78 ["INT_ADD", "register:40f0:8", ["const:52ee78:8", "const:4:8"]]
+ 0052ee78 ["CALL", null, ["callee:00c5eb90:8"]]
- 0052cc48 bytes 8ab91c94
+ 0052ee78 bytes 46bf1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d7f33d4c43754abd06fe2d4555a80c8"></a>

### [`0052cd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md) → [`0052ef38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ef38.md) _ZN5Botan28Path_Validation_RestrictionsC1Ebmb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052cd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cd84) · [`0052cd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cd9c) · [`0052cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052c/0052cd08.md#insn-0052cdd0)
- 新版 [`0052efb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ef38.md#insn-0052efb4) · [`0052efcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ef38.md#insn-0052efcc) · [`0052f000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052e/0052ef38.md#insn-0052f000)

~~~diff
- 0052cd84 ["INT_ADD", "register:40f0:8", ["const:52cd84:8", "const:4:8"]]
- 0052cd84 ["CALL", null, ["callee:0054cbb4:8"]]
+ 0052efb4 ["INT_ADD", "register:40f0:8", ["const:52efb4:8", "const:4:8"]]
+ 0052efb4 ["CALL", null, ["callee:0054cbb4:8"]]
- 0052cd84 bytes 00770094
+ 0052efb4 bytes 00770094
- 0052cd9c ["INT_ADD", "register:40f0:8", ["const:52cd9c:8", "const:4:8"]]
- 0052cd9c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0052efcc ["INT_ADD", "register:40f0:8", ["const:52efcc:8", "const:4:8"]]
+ 0052efcc ["CALL", null, ["callee:00c5cb00:8"]]
- 0052cd9c bytes 11b11c94
+ 0052efcc bytes cdb61c94
- 0052cdd0 ["INT_ADD", "register:40f0:8", ["const:52cdd0:8", "const:4:8"]]
- 0052cdd0 ["CALL", null, ["callee:0054cbb4:8"]]
+ 0052f000 ["INT_ADD", "register:40f0:8", ["const:52f000:8", "const:4:8"]]
+ 0052f000 ["CALL", null, ["callee:0054cbb4:8"]]
- 0052cdd0 bytes ed760094
+ 0052f000 bytes ed760094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-256e16267587a6cae2b51aa9fda9c863"></a>

### [`0052d160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md) → [`0052f390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md) _ZN5Botan22Path_Validation_ResultC1ENSt6__ndk16vectorINS1_3setINS_23Certificate_Status_CodeENS1_4lessIS4_EENS1_9allocatorIS4_EEEENS7_IS9_EEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b280.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00502128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502128.md) [`0052812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00528/0052812c.md) [`0053f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f6a0.md) [`0053f8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053f/0053f8b4.md)
- 新版 呼出元 1件 [`00c5eba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5eba0.md) · 呼出先 13件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00504358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00504/00504358.md) [`0052a35c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052a/0052a35c.md) [`005418d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/005418d0.md) [`00541ae4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00541/00541ae4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052d1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d1c0) · [`0052d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d1f0) · [`0052d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d160.md#insn-0052d200)
- 新版 [`0052f3f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md#insn-0052f3f0) · [`0052f420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md#insn-0052f420) · [`0052f430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f390.md#insn-0052f430)

~~~diff
- 0052d1c0 ["INT_ADD", "register:40f0:8", ["const:52d1c0:8", "const:4:8"]]
- 0052d1c0 ["CALL", null, ["callee:0055112c:8"]]
+ 0052f3f0 ["INT_ADD", "register:40f0:8", ["const:52f3f0:8", "const:4:8"]]
+ 0052f3f0 ["CALL", null, ["callee:0055112c:8"]]
- 0052d1c0 bytes 4f870094
+ 0052f3f0 bytes 4f870094
- 0052d1f0 ["INT_ADD", "register:40f0:8", ["const:52d1f0:8", "const:4:8"]]
- 0052d1f0 ["CALL", null, ["callee:005418d0:8"]]
+ 0052f420 ["INT_ADD", "register:40f0:8", ["const:52f420:8", "const:4:8"]]
+ 0052f420 ["CALL", null, ["callee:005418d0:8"]]
- 0052d1f0 bytes 2c490094
+ 0052f420 bytes 2c490094
- 0052d200 ["INT_ADD", "register:40f0:8", ["const:52d200:8", "const:4:8"]]
- 0052d200 ["CALL", null, ["callee:00541db0:8"]]
+ 0052f430 ["INT_ADD", "register:40f0:8", ["const:52f430:8", "const:4:8"]]
+ 0052f430 ["CALL", null, ["callee:00541db0:8"]]
- 0052d200 bytes 604a0094
+ 0052f430 bytes 604a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16ea068a629f0ffa9d8431c1be98b9bd"></a>

### [`0052d5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md) → [`0052f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f824.md) _ZNK5Botan22Path_Validation_Result14trusted_hashesEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0054cbb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0054c/0054cbb4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052d668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d668) · [`0052d678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d678) · [`0052d698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d698)
- 新版 [`0052f898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f824.md#insn-0052f898) · [`0052f8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f824.md#insn-0052f8a8) · [`0052f8c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052f824.md#insn-0052f8c8)

~~~diff
- 0052d668 ["INT_ADD", "register:40f0:8", ["const:52d668:8", "const:4:8"]]
- 0052d668 ["CALL", null, ["callee:00c5eae0:8"]]
+ 0052f898 ["INT_ADD", "register:40f0:8", ["const:52f898:8", "const:4:8"]]
+ 0052f898 ["CALL", null, ["callee:00c5eae0:8"]]
- 0052d668 bytes d6b61c94
+ 0052f898 bytes 92bc1c94
- 0052d678 ["INT_ADD", "register:40f0:8", ["const:52d678:8", "const:4:8"]]
- 0052d678 ["CALL", null, ["callee:0054cbb4:8"]]
+ 0052f8a8 ["INT_ADD", "register:40f0:8", ["const:52f8a8:8", "const:4:8"]]
+ 0052f8a8 ["CALL", null, ["callee:0054cbb4:8"]]
- 0052d678 bytes c3740094
+ 0052f8a8 bytes c3740094
- 0052d698 ["INT_ADD", "register:40f0:8", ["const:52d698:8", "const:4:8"]]
- 0052d698 ["CALL", null, ["callee:00c5cae0:8"]]
+ 0052f8c8 ["INT_ADD", "register:40f0:8", ["const:52f8c8:8", "const:4:8"]]
+ 0052f8c8 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052d698 bytes caae1c94
+ 0052f8c8 bytes 86b41c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e62b7df94a17a1b01cddfde64f56371"></a>

### [`0052df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md) → [`005301ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005301ac.md) FUN_005301ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 2件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 5件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052dfa0) · [`0052dfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052dfe8) · [`0052e008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052e008)
- 新版 [`005301d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005301ac.md#insn-005301d0) · [`00530218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005301ac.md#insn-00530218) · [`00530238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005301ac.md#insn-00530238)

~~~diff
- 0052dfa0 ["INT_ADD", "register:40f0:8", ["const:52dfa0:8", "const:4:8"]]
- 0052dfa0 ["CALL", null, ["callee:00c5cc30:8"]]
+ 005301d0 ["INT_ADD", "register:40f0:8", ["const:5301d0:8", "const:4:8"]]
+ 005301d0 ["CALL", null, ["callee:00c5cc30:8"]]
- 0052dfa0 bytes dcac1c94
+ 005301d0 bytes 98b21c94
- 0052dfe8 ["INT_ADD", "register:40f0:8", ["const:52dfe8:8", "const:4:8"]]
- 0052dfe8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00530218 ["INT_ADD", "register:40f0:8", ["const:530218:8", "const:4:8"]]
+ 00530218 ["CALL", null, ["callee:00c5cae0:8"]]
- 0052dfe8 bytes 76ac1c94
+ 00530218 bytes 32b21c94
- 0052e008 ["INT_ADD", "register:40f0:8", ["const:52e008:8", "const:4:8"]]
- 0052e008 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00530238 ["INT_ADD", "register:40f0:8", ["const:530238:8", "const:4:8"]]
+ 00530238 ["CALL", null, ["callee:00c5cb90:8"]]
- 0052e008 bytes 9aac1c94
+ 00530238 bytes 56b21c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a1be007a3a39b5dc9dc9409e5a19300"></a>

### [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) → [`005302a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md) FUN_005302a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 62件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) [`005cd104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd104.md) [`005db888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005db/005db888.md) [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 62件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) [`005cf330`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cf/005cf330.md) [`005ddab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005dd/005ddab4.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0053e250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053e/0053e250.md) [`00551734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00551/00551734.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e0c0) · [`0052e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e0f0) · [`0052e10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e10c)
- 新版 [`005302f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md#insn-005302f0) · [`00530320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md#insn-00530320) · [`0053033c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005302a0.md#insn-0053033c)

~~~diff
- 0052e0c0 ["INT_ADD", "register:40f0:8", ["const:52e0c0:8", "const:4:8"]]
- 0052e0c0 ["CALL", null, ["callee:0043e144:8"]]
+ 005302f0 ["INT_ADD", "register:40f0:8", ["const:5302f0:8", "const:4:8"]]
+ 005302f0 ["CALL", null, ["callee:0043e144:8"]]
- 0052e0c0 bytes 9537fc97
+ 005302f0 bytes 9537fc97
- 0052e0f0 ["INT_ADD", "register:40f0:8", ["const:52e0f0:8", "const:4:8"]]
- 0052e0f0 ["CALL", null, ["callee:00551734:8"]]
+ 00530320 ["INT_ADD", "register:40f0:8", ["const:530320:8", "const:4:8"]]
+ 00530320 ["CALL", null, ["callee:00551734:8"]]
- 0052e0f0 bytes 05850094
+ 00530320 bytes 05850094
- 0052e10c ["INT_ADD", "register:40f0:8", ["const:52e10c:8", "const:4:8"]]
- 0052e10c ["CALL", null, ["callee:0053e250:8"]]
+ 0053033c ["INT_ADD", "register:40f0:8", ["const:53033c:8", "const:4:8"]]
+ 0053033c ["CALL", null, ["callee:0053e250:8"]]
- 0052e10c bytes c5370094
+ 0053033c bytes c5370094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b37d42da975b05034f57ed96ae89d405"></a>

### [`0052f2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f2ec.md) → [`0053151c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053151c.md) FUN_0053151c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f2ec.md#insn-0052f308)
- 新版 [`00531538`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053151c.md#insn-00531538)

~~~diff
- 0052f308 ["INT_ADD", "register:40f0:8", ["const:52f308:8", "const:4:8"]]
- 0052f308 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00531538 ["INT_ADD", "register:40f0:8", ["const:531538:8", "const:4:8"]]
+ 00531538 ["CALL", null, ["callee:00c5cb00:8"]]
- 0052f308 bytes b6a71c94
+ 00531538 bytes 72ad1c94
~~~


<a id="compare-5536f426fe4646a8c7197904da71b51d"></a>

### [`0052f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f424.md) → [`00531654`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531654.md) FUN_00531654

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00531560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531560.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f424.md#insn-0052f434)
- 新版 [`00531664`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531654.md#insn-00531664)

~~~diff
- 0052f434 ["INT_ADD", "register:40f0:8", ["const:52f434:8", "const:4:8"]]
- 0052f434 ["CALL", null, ["callee:00531560:8"]]
+ 00531664 ["INT_ADD", "register:40f0:8", ["const:531664:8", "const:4:8"]]
+ 00531664 ["CALL", null, ["callee:00531560:8"]]
- 0052f434 bytes bfffff97
+ 00531664 bytes bfffff97
~~~


<a id="compare-2036fc5412bde57d1d9ea1c9f941df06"></a>

### [`0052f710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f710.md) → [`00531940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531940.md) FUN_00531940

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053184c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/0053184c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f710.md#insn-0052f720)
- 新版 [`00531950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531940.md#insn-00531950)

~~~diff
- 0052f720 ["INT_ADD", "register:40f0:8", ["const:52f720:8", "const:4:8"]]
- 0052f720 ["CALL", null, ["callee:0053184c:8"]]
+ 00531950 ["INT_ADD", "register:40f0:8", ["const:531950:8", "const:4:8"]]
+ 00531950 ["CALL", null, ["callee:0053184c:8"]]
- 0052f720 bytes bfffff97
+ 00531950 bytes bfffff97
~~~


<a id="compare-ec3fbb2884717099612c9b032ca920bb"></a>

### [`0052f9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f9fc.md) → [`00531c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531c2c.md) FUN_00531c2c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00531b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531b38.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052fa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f9fc.md#insn-0052fa0c)
- 新版 [`00531c3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00531/00531c2c.md#insn-00531c3c)

~~~diff
- 0052fa0c ["INT_ADD", "register:40f0:8", ["const:52fa0c:8", "const:4:8"]]
- 0052fa0c ["CALL", null, ["callee:00531b38:8"]]
+ 00531c3c ["INT_ADD", "register:40f0:8", ["const:531c3c:8", "const:4:8"]]
+ 00531c3c ["CALL", null, ["callee:00531b38:8"]]
- 0052fa0c bytes bfffff97
+ 00531c3c bytes bfffff97
~~~


<a id="compare-5f87d213223c4c04e8addf0af54d8bc0"></a>

### [`005300ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md) → [`0053231c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053231c.md) FUN_0053231c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md#insn-00530108) · [`00530118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md#insn-00530118)
- 新版 [`00532338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053231c.md#insn-00532338) · [`00532348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053231c.md#insn-00532348)

~~~diff
- 00530108 ["INT_ADD", "register:40f0:8", ["const:530108:8", "const:4:8"]]
- 00530108 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00532338 ["INT_ADD", "register:40f0:8", ["const:532338:8", "const:4:8"]]
+ 00532338 ["CALL", null, ["callee:00c5cb00:8"]]
- 00530108 bytes 36a41c94
+ 00532338 bytes f2a91c94
- 00530118 ["INT_ADD", "register:40f0:8", ["const:530118:8", "const:4:8"]]
- 00530118 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00532348 ["INT_ADD", "register:40f0:8", ["const:532348:8", "const:4:8"]]
+ 00532348 ["CALL", null, ["callee:00c5cb00:8"]]
- 00530118 bytes 32a41c94
+ 00532348 bytes eea91c94
~~~


<a id="compare-1617d510a8b4642ca9f843d42568fe09"></a>

### [`0053012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053012c.md) → [`0053235c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053235c.md) FUN_0053235c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053014c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053012c.md#insn-0053014c)
- 新版 [`0053237c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053235c.md#insn-0053237c)

~~~diff
- 0053014c ["INT_ADD", "register:40f0:8", ["const:53014c:8", "const:4:8"]]
- 0053014c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053237c ["INT_ADD", "register:40f0:8", ["const:53237c:8", "const:4:8"]]
+ 0053237c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053014c bytes 25a41c94
+ 0053237c bytes e1a91c94
~~~


<a id="compare-90cd4443c5b3796e70e85453c16bfaaa"></a>

### [`00530160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md) → [`00532390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532390.md) FUN_00532390

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md#insn-0053017c) · [`0053018c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md#insn-0053018c)
- 新版 [`005323ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532390.md#insn-005323ac) · [`005323bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532390.md#insn-005323bc)

~~~diff
- 0053017c ["INT_ADD", "register:40f0:8", ["const:53017c:8", "const:4:8"]]
- 0053017c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005323ac ["INT_ADD", "register:40f0:8", ["const:5323ac:8", "const:4:8"]]
+ 005323ac ["CALL", null, ["callee:00c5cb00:8"]]
- 0053017c bytes 19a41c94
+ 005323ac bytes d5a91c94
- 0053018c ["INT_ADD", "register:40f0:8", ["const:53018c:8", "const:4:8"]]
- 0053018c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005323bc ["INT_ADD", "register:40f0:8", ["const:5323bc:8", "const:4:8"]]
+ 005323bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0053018c bytes 15a41c94
+ 005323bc bytes d1a91c94
~~~


<a id="compare-edf44a185159b74a9403699b9b2f40b0"></a>

### [`005301a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md) → [`005323d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005323d0.md) FUN_005323d0

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005301bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md#insn-005301bc) · [`005301cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md#insn-005301cc)
- 新版 [`005323ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005323d0.md#insn-005323ec) · [`005323fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005323d0.md#insn-005323fc)

~~~diff
- 005301bc ["INT_ADD", "register:40f0:8", ["const:5301bc:8", "const:4:8"]]
- 005301bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005323ec ["INT_ADD", "register:40f0:8", ["const:5323ec:8", "const:4:8"]]
+ 005323ec ["CALL", null, ["callee:00c5cb00:8"]]
- 005301bc bytes 09a41c94
+ 005323ec bytes c5a91c94
- 005301cc ["INT_ADD", "register:40f0:8", ["const:5301cc:8", "const:4:8"]]
- 005301cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005323fc ["INT_ADD", "register:40f0:8", ["const:5323fc:8", "const:4:8"]]
+ 005323fc ["CALL", null, ["callee:00c5cb00:8"]]
- 005301cc bytes 05a41c94
+ 005323fc bytes c1a91c94
~~~


<a id="compare-343230b7e8bfae05f6a42c9a5ec7e94e"></a>

### [`0053072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053072c.md) → [`0053295c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053295c.md) FUN_0053295c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00532888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532888.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053072c.md#insn-0053073c)
- 新版 [`0053296c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/0053295c.md#insn-0053296c)

~~~diff
- 0053073c ["INT_ADD", "register:40f0:8", ["const:53073c:8", "const:4:8"]]
- 0053073c ["CALL", null, ["callee:00532888:8"]]
+ 0053296c ["INT_ADD", "register:40f0:8", ["const:53296c:8", "const:4:8"]]
+ 0053296c ["CALL", null, ["callee:00532888:8"]]
- 0053073c bytes c7ffff97
+ 0053296c bytes c7ffff97
~~~


<a id="compare-086c1c191cb61a61c317965456600f4f"></a>

### [`00530750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md) → [`00532980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532980.md) FUN_00532980

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ce1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce1f0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md#insn-00530760) · [`00530768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md#insn-00530768)
- 新版 [`00532990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532980.md#insn-00532990) · [`00532998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532980.md#insn-00532998)

~~~diff
- 00530760 ["INT_ADD", "register:40f0:8", ["const:530760:8", "const:4:8"]]
- 00530760 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00532990 ["INT_ADD", "register:40f0:8", ["const:532990:8", "const:4:8"]]
+ 00532990 ["CALL", null, ["callee:00c5cae0:8"]]
- 00530760 bytes 98a21c94
+ 00532990 bytes 54a81c94
- 00530768 ["INT_ADD", "register:40f0:8", ["const:530768:8", "const:4:8"]]
- 00530768 ["CALL", null, ["callee:004ce1f0:8"]]
+ 00532998 ["INT_ADD", "register:40f0:8", ["const:532998:8", "const:4:8"]]
+ 00532998 ["CALL", null, ["callee:004ce1f0:8"]]
- 00530768 bytes 166efe97
+ 00532998 bytes 166efe97
~~~


<a id="compare-7a8a009e387bb84c6bc7510b30e7a495"></a>

### [`005307ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md) → [`005329dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005329dc.md) FUN_005329dc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005307c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md#insn-005307c8) · [`005307d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md#insn-005307d4)
- 新版 [`005329f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005329dc.md#insn-005329f8) · [`00532a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/005329dc.md#insn-00532a04)

~~~diff
- 005307c8 ["INT_ADD", "register:40f0:8", ["const:5307c8:8", "const:4:8"]]
- 005307c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005329f8 ["INT_ADD", "register:40f0:8", ["const:5329f8:8", "const:4:8"]]
+ 005329f8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005307c8 bytes 86a21c94
+ 005329f8 bytes 42a81c94
- 005307d4 ["INT_ADD", "register:40f0:8", ["const:5307d4:8", "const:4:8"]]
- 005307d4 ["CALL", null, ["callee:0053d530:8"]]
+ 00532a04 ["INT_ADD", "register:40f0:8", ["const:532a04:8", "const:4:8"]]
+ 00532a04 ["CALL", null, ["callee:0053d530:8"]]
- 005307d4 bytes cb2a0094
+ 00532a04 bytes cb2a0094
~~~


<a id="compare-4b2be444f8274d7aee7e38c29124d5cb"></a>

### [`00530980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530980.md) → [`00532bb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532bb0.md) FUN_00532bb0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005309a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530980.md#insn-005309a8)
- 新版 [`00532bd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532bb0.md#insn-00532bd8)

~~~diff
- 005309a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005309a8 ["INT_ADD", "register:40f0:8", ["const:5309a8:8", "const:4:8"]]
- 005309a8 ["CALLIND", null, ["register:0:8"]]
+ 00532bd8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00532bd8 ["INT_ADD", "register:40f0:8", ["const:532bd8:8", "const:4:8"]]
+ 00532bd8 ["CALLIND", null, ["register:0:8"]]
- 005309a8 bytes 20013fd6
+ 00532bd8 bytes 20013fd6
~~~


<a id="compare-effe5596963814a90a7cc496e5bd2900"></a>

### [`00530c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530c28.md) → [`00532e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532e58.md) FUN_00532e58

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530c28.md#insn-00530c38)
- 新版 [`00532e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532e58.md#insn-00532e68)

~~~diff
- 00530c38 ["INT_ADD", "register:40f0:8", ["const:530c38:8", "const:4:8"]]
- 00530c38 ["CALL", null, ["callee:00532d6c:8"]]
+ 00532e68 ["INT_ADD", "register:40f0:8", ["const:532e68:8", "const:4:8"]]
+ 00532e68 ["CALL", null, ["callee:00532d6c:8"]]
- 00530c38 bytes c1ffff97
+ 00532e68 bytes c1ffff97
~~~


<a id="compare-e3416fc0aa89d38579dc2830dd9491cd"></a>

### [`00530cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cbc.md) → [`00532eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532eec.md) FUN_00532eec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cbc.md#insn-00530cd0)
- 新版 [`00532f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532eec.md#insn-00532f00)

~~~diff
- 00530cd0 ["INT_ADD", "register:40f0:8", ["const:530cd0:8", "const:4:8"]]
- 00530cd0 ["CALL", null, ["callee:00532d6c:8"]]
+ 00532f00 ["INT_ADD", "register:40f0:8", ["const:532f00:8", "const:4:8"]]
+ 00532f00 ["CALL", null, ["callee:00532d6c:8"]]
- 00530cd0 bytes 9bffff97
+ 00532f00 bytes 9bffff97
~~~


<a id="compare-f0b0536c507decaa0127b3cd278b66c3"></a>

### [`00530db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530db8.md) → [`00532fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532fe8.md) FUN_00532fe8

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00532f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532f14.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530db8.md#insn-00530dc8)
- 新版 [`00532ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532fe8.md#insn-00532ff8)

~~~diff
- 00530dc8 ["INT_ADD", "register:40f0:8", ["const:530dc8:8", "const:4:8"]]
- 00530dc8 ["CALL", null, ["callee:00532f14:8"]]
+ 00532ff8 ["INT_ADD", "register:40f0:8", ["const:532ff8:8", "const:4:8"]]
+ 00532ff8 ["CALL", null, ["callee:00532f14:8"]]
- 00530dc8 bytes c7ffff97
+ 00532ff8 bytes c7ffff97
~~~


<a id="compare-86d94f5e79827a8e3e145789ad43b81b"></a>

### [`00530ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md) → [`0053300c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053300c.md) FUN_0053300c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cdccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdccc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md#insn-00530dec) · [`00530df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md#insn-00530df4)
- 新版 [`0053301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053300c.md#insn-0053301c) · [`00533024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053300c.md#insn-00533024)

~~~diff
- 00530dec ["INT_ADD", "register:40f0:8", ["const:530dec:8", "const:4:8"]]
- 00530dec ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053301c ["INT_ADD", "register:40f0:8", ["const:53301c:8", "const:4:8"]]
+ 0053301c ["CALL", null, ["callee:00c5cae0:8"]]
- 00530dec bytes f5a01c94
+ 0053301c bytes b1a61c94
- 00530df4 ["INT_ADD", "register:40f0:8", ["const:530df4:8", "const:4:8"]]
- 00530df4 ["CALL", null, ["callee:004cdccc:8"]]
+ 00533024 ["INT_ADD", "register:40f0:8", ["const:533024:8", "const:4:8"]]
+ 00533024 ["CALL", null, ["callee:004cdccc:8"]]
- 00530df4 bytes 2a6bfe97
+ 00533024 bytes 2a6bfe97
~~~


<a id="compare-e73090388cf5ddb8f32f383193ece6c0"></a>

### [`00530f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md) → [`005331b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005331b4.md) FUN_005331b4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cde88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cde88.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md#insn-00530f94) · [`00530f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md#insn-00530f9c)
- 新版 [`005331c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005331b4.md#insn-005331c4) · [`005331cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005331b4.md#insn-005331cc)

~~~diff
- 00530f94 ["INT_ADD", "register:40f0:8", ["const:530f94:8", "const:4:8"]]
- 00530f94 ["CALL", null, ["callee:00c5cae0:8"]]
+ 005331c4 ["INT_ADD", "register:40f0:8", ["const:5331c4:8", "const:4:8"]]
+ 005331c4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00530f94 bytes 8ba01c94
+ 005331c4 bytes 47a61c94
- 00530f9c ["INT_ADD", "register:40f0:8", ["const:530f9c:8", "const:4:8"]]
- 00530f9c ["CALL", null, ["callee:004cde88:8"]]
+ 005331cc ["INT_ADD", "register:40f0:8", ["const:5331cc:8", "const:4:8"]]
+ 005331cc ["CALL", null, ["callee:004cde88:8"]]
- 00530f9c bytes 2f6bfe97
+ 005331cc bytes 2f6bfe97
~~~


<a id="compare-74df8177a363bfff1512137adf08dde8"></a>

### [`0053112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md) → [`0053335c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053335c.md) FUN_0053335c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004ce03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce03c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md#insn-0053113c) · [`00531144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md#insn-00531144)
- 新版 [`0053336c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053335c.md#insn-0053336c) · [`00533374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/0053335c.md#insn-00533374)

~~~diff
- 0053113c ["INT_ADD", "register:40f0:8", ["const:53113c:8", "const:4:8"]]
- 0053113c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053336c ["INT_ADD", "register:40f0:8", ["const:53336c:8", "const:4:8"]]
+ 0053336c ["CALL", null, ["callee:00c5cae0:8"]]
- 0053113c bytes 21a01c94
+ 0053336c bytes dda51c94
- 00531144 ["INT_ADD", "register:40f0:8", ["const:531144:8", "const:4:8"]]
- 00531144 ["CALL", null, ["callee:004ce03c:8"]]
+ 00533374 ["INT_ADD", "register:40f0:8", ["const:533374:8", "const:4:8"]]
+ 00533374 ["CALL", null, ["callee:004ce03c:8"]]
- 00531144 bytes 326bfe97
+ 00533374 bytes 326bfe97
~~~


<a id="compare-b88ef0c3353422ae7c6cc2fec1d6d731"></a>

### [`00531194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md) → [`005333c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005333c4.md) FUN_005333c4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053d9c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d9c4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005311b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311b0) · [`005311e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311e8) · [`005311f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311f8)
- 新版 [`005333e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005333c4.md#insn-005333e0) · [`00533418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005333c4.md#insn-00533418) · [`00533428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/005333c4.md#insn-00533428)

~~~diff
- 005311b0 ["INT_ADD", "register:40f0:8", ["const:5311b0:8", "const:4:8"]]
- 005311b0 ["CALL", null, ["callee:0053d9c4:8"]]
+ 005333e0 ["INT_ADD", "register:40f0:8", ["const:5333e0:8", "const:4:8"]]
+ 005333e0 ["CALL", null, ["callee:0053d9c4:8"]]
- 005311b0 bytes 79290094
+ 005333e0 bytes 79290094
- 005311e8 ["INT_ADD", "register:40f0:8", ["const:5311e8:8", "const:4:8"]]
- 005311e8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00533418 ["INT_ADD", "register:40f0:8", ["const:533418:8", "const:4:8"]]
+ 00533418 ["CALL", null, ["callee:00c5cb00:8"]]
- 005311e8 bytes fe9f1c94
+ 00533418 bytes baa51c94
- 005311f8 ["INT_ADD", "register:40f0:8", ["const:5311f8:8", "const:4:8"]]
- 005311f8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00533428 ["INT_ADD", "register:40f0:8", ["const:533428:8", "const:4:8"]]
+ 00533428 ["CALL", null, ["callee:00c5cb00:8"]]
- 005311f8 bytes fa9f1c94
+ 00533428 bytes b6a51c94
~~~


<a id="compare-6af7bb85df7b6f7d9bab0f2b5f0ea226"></a>

### [`00531640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531640.md) → [`00533870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533870.md) FUN_00533870

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531640.md#insn-00531660)
- 新版 [`00533890`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533870.md#insn-00533890)

~~~diff
- 00531660 ["INT_ADD", "register:40f0:8", ["const:531660:8", "const:4:8"]]
- 00531660 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00533890 ["INT_ADD", "register:40f0:8", ["const:533890:8", "const:4:8"]]
+ 00533890 ["CALL", null, ["callee:00c5cb00:8"]]
- 00531660 bytes e09e1c94
+ 00533890 bytes 9ca41c94
~~~


<a id="compare-aab624457cb787e816317bd33a49ed63"></a>

### [`00531848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531848.md) → [`00533a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533a78.md) FUN_00533a78

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531848.md#insn-00531868)
- 新版 [`00533a98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533a78.md#insn-00533a98)

~~~diff
- 00531868 ["INT_ADD", "register:40f0:8", ["const:531868:8", "const:4:8"]]
- 00531868 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00533a98 ["INT_ADD", "register:40f0:8", ["const:533a98:8", "const:4:8"]]
+ 00533a98 ["CALL", null, ["callee:00c5cb00:8"]]
- 00531868 bytes 5e9e1c94
+ 00533a98 bytes 1aa41c94
~~~


<a id="compare-70d1409a38a7fc52a449f585f9e4ccf3"></a>

### [`0053188c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md) → [`00533abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533abc.md) FUN_00533abc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005318a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md#insn-005318a4) · [`005318b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md#insn-005318b0)
- 新版 [`00533ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533abc.md#insn-00533ad4) · [`00533ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533abc.md#insn-00533ae0)

~~~diff
- 005318a4 ["INT_ADD", "register:40f0:8", ["const:5318a4:8", "const:4:8"]]
- 005318a4 ["CALL", null, ["callee:0053d530:8"]]
+ 00533ad4 ["INT_ADD", "register:40f0:8", ["const:533ad4:8", "const:4:8"]]
+ 00533ad4 ["CALL", null, ["callee:0053d530:8"]]
- 005318a4 bytes 97260094
+ 00533ad4 bytes 97260094
- 005318b0 ["INT_ADD", "register:40f0:8", ["const:5318b0:8", "const:4:8"]]
- 005318b0 ["CALL", null, ["callee:0046fa30:8"]]
+ 00533ae0 ["INT_ADD", "register:40f0:8", ["const:533ae0:8", "const:4:8"]]
+ 00533ae0 ["CALL", null, ["callee:0046fa30:8"]]
- 005318b0 bytes d4effc97
+ 00533ae0 bytes d4effc97
~~~


<a id="compare-fe10f56744454cd5cb597edd52cfb39d"></a>

### [`00531a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a14.md) → [`00533c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533c44.md) FUN_00533c44

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a14.md#insn-00531a2c)
- 新版 [`00533c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533c44.md#insn-00533c5c)

~~~diff
- 00531a2c ["INT_ADD", "register:40f0:8", ["const:531a2c:8", "const:4:8"]]
- 00531a2c ["CALL", null, ["callee:0053d530:8"]]
+ 00533c5c ["INT_ADD", "register:40f0:8", ["const:533c5c:8", "const:4:8"]]
+ 00533c5c ["CALL", null, ["callee:0053d530:8"]]
- 00531a2c bytes 35260094
+ 00533c5c bytes 35260094
~~~


<a id="compare-b20e57789fec64964e0fb7ab2994108c"></a>

### [`00531a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md) → [`00533c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533c74.md) FUN_00533c74

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md#insn-00531a5c) · [`00531a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md#insn-00531a68)
- 新版 [`00533c8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533c74.md#insn-00533c8c) · [`00533c98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533c74.md#insn-00533c98)

~~~diff
- 00531a5c ["INT_ADD", "register:40f0:8", ["const:531a5c:8", "const:4:8"]]
- 00531a5c ["CALL", null, ["callee:0053d530:8"]]
+ 00533c8c ["INT_ADD", "register:40f0:8", ["const:533c8c:8", "const:4:8"]]
+ 00533c8c ["CALL", null, ["callee:0053d530:8"]]
- 00531a5c bytes 29260094
+ 00533c8c bytes 29260094
- 00531a68 ["INT_ADD", "register:40f0:8", ["const:531a68:8", "const:4:8"]]
- 00531a68 ["CALL", null, ["callee:0046fa30:8"]]
+ 00533c98 ["INT_ADD", "register:40f0:8", ["const:533c98:8", "const:4:8"]]
+ 00533c98 ["CALL", null, ["callee:0046fa30:8"]]
- 00531a68 bytes 66effc97
+ 00533c98 bytes 66effc97
~~~


<a id="compare-4f02ce24888583ede8f34d260bd215ed"></a>

### [`00531be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531be4.md) → [`00533e14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e14.md) FUN_00533e14

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531be4.md#insn-00531bfc)
- 新版 [`00533e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e14.md#insn-00533e2c)

~~~diff
- 00531bfc ["INT_ADD", "register:40f0:8", ["const:531bfc:8", "const:4:8"]]
- 00531bfc ["CALL", null, ["callee:0053d530:8"]]
+ 00533e2c ["INT_ADD", "register:40f0:8", ["const:533e2c:8", "const:4:8"]]
+ 00533e2c ["CALL", null, ["callee:0053d530:8"]]
- 00531bfc bytes c1250094
+ 00533e2c bytes c1250094
~~~


<a id="compare-a0197f0839d7b23bea879a52029e97dc"></a>

### [`00531c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md) → [`00533e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e44.md) FUN_00533e44

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md#insn-00531c2c) · [`00531c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md#insn-00531c38)
- 新版 [`00533e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e44.md#insn-00533e5c) · [`00533e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00533/00533e44.md#insn-00533e68)

~~~diff
- 00531c2c ["INT_ADD", "register:40f0:8", ["const:531c2c:8", "const:4:8"]]
- 00531c2c ["CALL", null, ["callee:0053d530:8"]]
+ 00533e5c ["INT_ADD", "register:40f0:8", ["const:533e5c:8", "const:4:8"]]
+ 00533e5c ["CALL", null, ["callee:0053d530:8"]]
- 00531c2c bytes b5250094
+ 00533e5c bytes b5250094
- 00531c38 ["INT_ADD", "register:40f0:8", ["const:531c38:8", "const:4:8"]]
- 00531c38 ["CALL", null, ["callee:0046fa30:8"]]
+ 00533e68 ["INT_ADD", "register:40f0:8", ["const:533e68:8", "const:4:8"]]
+ 00533e68 ["CALL", null, ["callee:0046fa30:8"]]
- 00531c38 bytes f2eefc97
+ 00533e68 bytes f2eefc97
~~~


<a id="compare-68c393859db6ff247573d3f6b743e6f4"></a>

### [`00531e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531e7c.md) → [`005340ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005340ac.md) FUN_005340ac

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531e7c.md#insn-00531ec4)
- 新版 [`005340f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005340ac.md#insn-005340f4)

~~~diff
- 00531ec4 ["INT_ADD", "register:40f0:8", ["const:531ec4:8", "const:4:8"]]
- 00531ec4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005340f4 ["INT_ADD", "register:40f0:8", ["const:5340f4:8", "const:4:8"]]
+ 005340f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00531ec4 bytes c79c1c94
+ 005340f4 bytes 83a21c94
~~~


<a id="compare-9c70d0bd582e95cc5b4690d282b30f2b"></a>

### [`00531ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md) → [`00534124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534124.md) FUN_00534124

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`0051198c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00511/0051198c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md#insn-00531f3c) · [`00531f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md#insn-00531f4c)
- 新版 [`0053416c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534124.md#insn-0053416c) · [`0053417c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534124.md#insn-0053417c)

~~~diff
- 00531f3c ["INT_ADD", "register:40f0:8", ["const:531f3c:8", "const:4:8"]]
- 00531f3c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053416c ["INT_ADD", "register:40f0:8", ["const:53416c:8", "const:4:8"]]
+ 0053416c ["CALL", null, ["callee:00c5cb00:8"]]
- 00531f3c bytes a99c1c94
+ 0053416c bytes 65a21c94
- 00531f4c ["INT_ADD", "register:40f0:8", ["const:531f4c:8", "const:4:8"]]
- 00531f4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053417c ["INT_ADD", "register:40f0:8", ["const:53417c:8", "const:4:8"]]
+ 0053417c ["CALL", null, ["callee:00c5cb00:8"]]
- 00531f4c bytes a59c1c94
+ 0053417c bytes 61a21c94
~~~


<a id="compare-145cbae783c701c827fe31fa1e19cb7b"></a>

### [`005320a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md) → [`005342d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005342d4.md) FUN_005342d4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0051d264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0051d/0051d264.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005320b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md#insn-005320b8)
- 新版 [`005342e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005342d4.md#insn-005342e8)

~~~diff
- 005320b8 ["INT_ADD", "register:40f0:8", ["const:5320b8:8", "const:4:8"]]
- 005320b8 ["CALL", null, ["callee:0051d264:8"]]
+ 005342e8 ["INT_ADD", "register:40f0:8", ["const:5342e8:8", "const:4:8"]]
+ 005342e8 ["CALL", null, ["callee:0051d264:8"]]
- 005320b8 bytes dfa3ff97
+ 005342e8 bytes dfa3ff97
~~~


<a id="compare-a96df00d739da51212b1ba02bccbac16"></a>

### [`005322ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005322ec.md) → [`0053451c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053451c.md) FUN_0053451c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005322ec.md#insn-00532334)
- 新版 [`00534564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/0053451c.md#insn-00534564)

~~~diff
- 00532334 ["INT_ADD", "register:40f0:8", ["const:532334:8", "const:4:8"]]
- 00532334 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534564 ["INT_ADD", "register:40f0:8", ["const:534564:8", "const:4:8"]]
+ 00534564 ["CALL", null, ["callee:00c5cb00:8"]]
- 00532334 bytes ab9b1c94
+ 00534564 bytes 67a11c94
~~~


<a id="compare-f56c3857b22a6a14f589b9d88e8e732d"></a>

### [`00532364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md) → [`00534594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534594.md) FUN_00534594

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005323ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md#insn-005323ac) · [`005323bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md#insn-005323bc)
- 新版 [`005345dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534594.md#insn-005345dc) · [`005345ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534594.md#insn-005345ec)

~~~diff
- 005323ac ["INT_ADD", "register:40f0:8", ["const:5323ac:8", "const:4:8"]]
- 005323ac ["CALL", null, ["callee:00c5cb00:8"]]
+ 005345dc ["INT_ADD", "register:40f0:8", ["const:5345dc:8", "const:4:8"]]
+ 005345dc ["CALL", null, ["callee:00c5cb00:8"]]
- 005323ac bytes 8d9b1c94
+ 005345dc bytes 49a11c94
- 005323bc ["INT_ADD", "register:40f0:8", ["const:5323bc:8", "const:4:8"]]
- 005323bc ["CALL", null, ["callee:00c5cb00:8"]]
+ 005345ec ["INT_ADD", "register:40f0:8", ["const:5345ec:8", "const:4:8"]]
+ 005345ec ["CALL", null, ["callee:00c5cb00:8"]]
- 005323bc bytes 899b1c94
+ 005345ec bytes 45a11c94
~~~


<a id="compare-95681d7ee2e3e763390af6cf6a4cebb7"></a>

### [`005325a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md) → [`005347d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005347d4.md) FUN_005347d4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005325f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md#insn-005325f0) · [`00532600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md#insn-00532600)
- 新版 [`00534820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005347d4.md#insn-00534820) · [`00534830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/005347d4.md#insn-00534830)

~~~diff
- 005325f0 ["INT_ADD", "register:40f0:8", ["const:5325f0:8", "const:4:8"]]
- 005325f0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534820 ["INT_ADD", "register:40f0:8", ["const:534820:8", "const:4:8"]]
+ 00534820 ["CALL", null, ["callee:00c5cb00:8"]]
- 005325f0 bytes fc9a1c94
+ 00534820 bytes b8a01c94
- 00532600 ["INT_ADD", "register:40f0:8", ["const:532600:8", "const:4:8"]]
- 00532600 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534830 ["INT_ADD", "register:40f0:8", ["const:534830:8", "const:4:8"]]
+ 00534830 ["CALL", null, ["callee:00c5cb00:8"]]
- 00532600 bytes f89a1c94
+ 00534830 bytes b4a01c94
~~~


<a id="compare-f0a3d1913020fb3465b46c366a17595d"></a>

### [`00532630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md) → [`00534860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534860.md) FUN_00534860

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053267c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053267c) · [`0053268c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053268c) · [`0053269c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053269c)
- 新版 [`005348ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534860.md#insn-005348ac) · [`005348bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534860.md#insn-005348bc) · [`005348cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534860.md#insn-005348cc)

~~~diff
- 0053267c ["INT_ADD", "register:40f0:8", ["const:53267c:8", "const:4:8"]]
- 0053267c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005348ac ["INT_ADD", "register:40f0:8", ["const:5348ac:8", "const:4:8"]]
+ 005348ac ["CALL", null, ["callee:00c5cb00:8"]]
- 0053267c bytes d99a1c94
+ 005348ac bytes 95a01c94
- 0053268c ["INT_ADD", "register:40f0:8", ["const:53268c:8", "const:4:8"]]
- 0053268c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005348bc ["INT_ADD", "register:40f0:8", ["const:5348bc:8", "const:4:8"]]
+ 005348bc ["CALL", null, ["callee:00c5cb00:8"]]
- 0053268c bytes d59a1c94
+ 005348bc bytes 91a01c94
- 0053269c ["INT_ADD", "register:40f0:8", ["const:53269c:8", "const:4:8"]]
- 0053269c ["CALL", null, ["callee:00c5cb00:8"]]
+ 005348cc ["INT_ADD", "register:40f0:8", ["const:5348cc:8", "const:4:8"]]
+ 005348cc ["CALL", null, ["callee:00c5cb00:8"]]
- 0053269c bytes d19a1c94
+ 005348cc bytes 8da01c94
~~~


<a id="compare-eeea82a7c924d5ea66a536b815467bc8"></a>

### [`00532a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md) → [`00534c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534c60.md) FUN_00534c60

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532a7c) · [`00532a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532a8c) · [`00532ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532ab4)
- 新版 [`00534cac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534c60.md#insn-00534cac) · [`00534cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534c60.md#insn-00534cbc) · [`00534ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534c60.md#insn-00534ce4)

~~~diff
- 00532a7c ["INT_ADD", "register:40f0:8", ["const:532a7c:8", "const:4:8"]]
- 00532a7c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534cac ["INT_ADD", "register:40f0:8", ["const:534cac:8", "const:4:8"]]
+ 00534cac ["CALL", null, ["callee:00c5cb00:8"]]
- 00532a7c bytes d9991c94
+ 00534cac bytes 959f1c94
- 00532a8c ["INT_ADD", "register:40f0:8", ["const:532a8c:8", "const:4:8"]]
- 00532a8c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534cbc ["INT_ADD", "register:40f0:8", ["const:534cbc:8", "const:4:8"]]
+ 00534cbc ["CALL", null, ["callee:00c5cb00:8"]]
- 00532a8c bytes d5991c94
+ 00534cbc bytes 919f1c94
- 00532ab4 ["INT_ADD", "register:40f0:8", ["const:532ab4:8", "const:4:8"]]
- 00532ab4 ["CALL", null, ["callee:0053d530:8"]]
+ 00534ce4 ["INT_ADD", "register:40f0:8", ["const:534ce4:8", "const:4:8"]]
+ 00534ce4 ["CALL", null, ["callee:0053d530:8"]]
- 00532ab4 bytes 13220094
+ 00534ce4 bytes 13220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a996fc857b5d901033e0d1a442ce18f0"></a>

### [`00532afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md) → [`00534d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534d2c.md) FUN_00534d2c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b48) · [`00532b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b58) · [`00532b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b80)
- 新版 [`00534d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534d2c.md#insn-00534d78) · [`00534d88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534d2c.md#insn-00534d88) · [`00534db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534d2c.md#insn-00534db0)

~~~diff
- 00532b48 ["INT_ADD", "register:40f0:8", ["const:532b48:8", "const:4:8"]]
- 00532b48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534d78 ["INT_ADD", "register:40f0:8", ["const:534d78:8", "const:4:8"]]
+ 00534d78 ["CALL", null, ["callee:00c5cb00:8"]]
- 00532b48 bytes a6991c94
+ 00534d78 bytes 629f1c94
- 00532b58 ["INT_ADD", "register:40f0:8", ["const:532b58:8", "const:4:8"]]
- 00532b58 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00534d88 ["INT_ADD", "register:40f0:8", ["const:534d88:8", "const:4:8"]]
+ 00534d88 ["CALL", null, ["callee:00c5cb00:8"]]
- 00532b58 bytes a2991c94
+ 00534d88 bytes 5e9f1c94
- 00532b80 ["INT_ADD", "register:40f0:8", ["const:532b80:8", "const:4:8"]]
- 00532b80 ["CALL", null, ["callee:0053d530:8"]]
+ 00534db0 ["INT_ADD", "register:40f0:8", ["const:534db0:8", "const:4:8"]]
+ 00534db0 ["CALL", null, ["callee:0053d530:8"]]
- 00532b80 bytes e0210094
+ 00534db0 bytes e0210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-676152c62aefae89d0d86e9adcb003e3"></a>

### [`00532bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532bd0.md) → [`00534e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e00.md) FUN_00534e00

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532bd0.md#insn-00532be8)
- 新版 [`00534e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e00.md#insn-00534e18)

~~~diff
- 00532be8 ["INT_ADD", "register:40f0:8", ["const:532be8:8", "const:4:8"]]
- 00532be8 ["CALL", null, ["callee:0053d530:8"]]
+ 00534e18 ["INT_ADD", "register:40f0:8", ["const:534e18:8", "const:4:8"]]
+ 00534e18 ["CALL", null, ["callee:0053d530:8"]]
- 00532be8 bytes c6210094
+ 00534e18 bytes c6210094
~~~


<a id="compare-3a728de56f18bd1985708929a3e74e01"></a>

### [`00532c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md) → [`00534e30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e30.md) FUN_00534e30

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md#insn-00532c18) · [`00532c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md#insn-00532c24)
- 新版 [`00534e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e30.md#insn-00534e48) · [`00534e54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534e30.md#insn-00534e54)

~~~diff
- 00532c18 ["INT_ADD", "register:40f0:8", ["const:532c18:8", "const:4:8"]]
- 00532c18 ["CALL", null, ["callee:0053d530:8"]]
+ 00534e48 ["INT_ADD", "register:40f0:8", ["const:534e48:8", "const:4:8"]]
+ 00534e48 ["CALL", null, ["callee:0053d530:8"]]
- 00532c18 bytes ba210094
+ 00534e48 bytes ba210094
- 00532c24 ["INT_ADD", "register:40f0:8", ["const:532c24:8", "const:4:8"]]
- 00532c24 ["CALL", null, ["callee:0046fa30:8"]]
+ 00534e54 ["INT_ADD", "register:40f0:8", ["const:534e54:8", "const:4:8"]]
+ 00534e54 ["CALL", null, ["callee:0046fa30:8"]]
- 00532c24 bytes f7eafc97
+ 00534e54 bytes f7eafc97
~~~


<a id="compare-699c079cf75294dc8fff6313ce98c55a"></a>

### [`00532d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d90.md) → [`00534fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534fc0.md) FUN_00534fc0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d90.md#insn-00532da8)
- 新版 [`00534fd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534fc0.md#insn-00534fd8)

~~~diff
- 00532da8 ["INT_ADD", "register:40f0:8", ["const:532da8:8", "const:4:8"]]
- 00532da8 ["CALL", null, ["callee:0053d530:8"]]
+ 00534fd8 ["INT_ADD", "register:40f0:8", ["const:534fd8:8", "const:4:8"]]
+ 00534fd8 ["CALL", null, ["callee:0053d530:8"]]
- 00532da8 bytes 56210094
+ 00534fd8 bytes 56210094
~~~


<a id="compare-41a8abfda9630cac27251cd5c54bad03"></a>

### [`00532dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md) → [`00534ff0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534ff0.md) FUN_00534ff0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`0053d530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0053d/0053d530.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md#insn-00532dd8) · [`00532de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md#insn-00532de4)
- 新版 [`00535008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534ff0.md#insn-00535008) · [`00535014`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00534/00534ff0.md#insn-00535014)

~~~diff
- 00532dd8 ["INT_ADD", "register:40f0:8", ["const:532dd8:8", "const:4:8"]]
- 00532dd8 ["CALL", null, ["callee:0053d530:8"]]
+ 00535008 ["INT_ADD", "register:40f0:8", ["const:535008:8", "const:4:8"]]
+ 00535008 ["CALL", null, ["callee:0053d530:8"]]
- 00532dd8 bytes 4a210094
+ 00535008 bytes 4a210094
- 00532de4 ["INT_ADD", "register:40f0:8", ["const:532de4:8", "const:4:8"]]
- 00532de4 ["CALL", null, ["callee:0046fa30:8"]]
+ 00535014 ["INT_ADD", "register:40f0:8", ["const:535014:8", "const:4:8"]]
+ 00535014 ["CALL", null, ["callee:0046fa30:8"]]
- 00532de4 bytes 87eafc97
+ 00535014 bytes 87eafc97
~~~


<a id="compare-f3649d8d4ed2298589162bf7ef18f4bc"></a>

### [`00532f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md) → [`005351ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005351ac.md) FUN_005351ac

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00540c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c2c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00542e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542e5c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-00533004) · [`0053303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-0053303c) · [`00533060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-00533060)
- 新版 [`00535234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005351ac.md#insn-00535234) · [`0053526c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005351ac.md#insn-0053526c) · [`00535290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005351ac.md#insn-00535290)

~~~diff
- 00533004 ["INT_ADD", "register:40f0:8", ["const:533004:8", "const:4:8"]]
- 00533004 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535234 ["INT_ADD", "register:40f0:8", ["const:535234:8", "const:4:8"]]
+ 00535234 ["CALL", null, ["callee:00c5cae0:8"]]
- 00533004 bytes 6f981c94
+ 00535234 bytes 2b9e1c94
- 0053303c ["INT_ADD", "register:40f0:8", ["const:53303c:8", "const:4:8"]]
- 0053303c ["CALL", null, ["callee:0043e144:8"]]
+ 0053526c ["INT_ADD", "register:40f0:8", ["const:53526c:8", "const:4:8"]]
+ 0053526c ["CALL", null, ["callee:0043e144:8"]]
- 0053303c bytes b623fc97
+ 0053526c bytes b623fc97
- 00533060 ["INT_ADD", "register:40f0:8", ["const:533060:8", "const:4:8"]]
- 00533060 ["CALL", null, ["callee:00542e5c:8"]]
+ 00535290 ["INT_ADD", "register:40f0:8", ["const:535290:8", "const:4:8"]]
+ 00535290 ["CALL", null, ["callee:00542e5c:8"]]
- 00533060 bytes f3360094
+ 00535290 bytes f3360094
~~~


<a id="compare-7627588b4f6f2cda73f0f7f590050737"></a>

### [`00533064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533064.md) → [`00535294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535294.md) FUN_00535294

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533064.md#insn-00533080)
- 新版 [`005352b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535294.md#insn-005352b0)

~~~diff
- 00533080 ["INT_ADD", "register:40f0:8", ["const:533080:8", "const:4:8"]]
- 00533080 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005352b0 ["INT_ADD", "register:40f0:8", ["const:5352b0:8", "const:4:8"]]
+ 005352b0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00533080 bytes 58981c94
+ 005352b0 bytes 149e1c94
~~~


<a id="compare-e71fa682773f5c7a9db9556ca9a520a1"></a>

### [`005330a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md) → [`005352d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005352d8.md) FUN_005352d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005330c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md#insn-005330c4) · [`005330d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md#insn-005330d4)
- 新版 [`005352f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005352d8.md#insn-005352f4) · [`00535304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005352d8.md#insn-00535304)

~~~diff
- 005330c4 ["INT_ADD", "register:40f0:8", ["const:5330c4:8", "const:4:8"]]
- 005330c4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005352f4 ["INT_ADD", "register:40f0:8", ["const:5352f4:8", "const:4:8"]]
+ 005352f4 ["CALL", null, ["callee:00c5cb00:8"]]
- 005330c4 bytes 47981c94
+ 005352f4 bytes 039e1c94
- 005330d4 ["INT_ADD", "register:40f0:8", ["const:5330d4:8", "const:4:8"]]
- 005330d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00535304 ["INT_ADD", "register:40f0:8", ["const:535304:8", "const:4:8"]]
+ 00535304 ["CALL", null, ["callee:00c5cb00:8"]]
- 005330d4 bytes 43981c94
+ 00535304 bytes ff9d1c94
~~~


<a id="compare-44d8313636992ee5c70a3fce08410e15"></a>

### [`005332bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332bc.md) → [`005354ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005354ec.md) FUN_005354ec

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005331ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053541c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/0053541c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005332cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332bc.md#insn-005332cc)
- 新版 [`005354fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005354ec.md#insn-005354fc)

~~~diff
- 005332cc ["INT_ADD", "register:40f0:8", ["const:5332cc:8", "const:4:8"]]
- 005332cc ["CALL", null, ["callee:0053541c:8"]]
+ 005354fc ["INT_ADD", "register:40f0:8", ["const:5354fc:8", "const:4:8"]]
+ 005354fc ["CALL", null, ["callee:0053541c:8"]]
- 005332cc bytes c8ffff97
+ 005354fc bytes c8ffff97
~~~


<a id="compare-7052979a5684b567875d0e7cf6495f82"></a>

### [`005332e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md) → [`00535510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535510.md) FUN_00535510

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540310.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542540.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005332f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md#insn-005332f4) · [`00533300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md#insn-00533300)
- 新版 [`00535524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535510.md#insn-00535524) · [`00535530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535510.md#insn-00535530)

~~~diff
- 005332f4 ["INT_ADD", "register:40f0:8", ["const:5332f4:8", "const:4:8"]]
- 005332f4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535524 ["INT_ADD", "register:40f0:8", ["const:535524:8", "const:4:8"]]
+ 00535524 ["CALL", null, ["callee:00c5cae0:8"]]
- 005332f4 bytes b3971c94
+ 00535524 bytes 6f9d1c94
- 00533300 ["INT_ADD", "register:40f0:8", ["const:533300:8", "const:4:8"]]
- 00533300 ["CALL", null, ["callee:00542540:8"]]
+ 00535530 ["INT_ADD", "register:40f0:8", ["const:535530:8", "const:4:8"]]
+ 00535530 ["CALL", null, ["callee:00542540:8"]]
- 00533300 bytes 04340094
+ 00535530 bytes 04340094
~~~


<a id="compare-139a3b16b8e2b15e0a13e574be41fb54"></a>

### [`0053349c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053349c.md) → [`005356cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356cc.md) FUN_005356cc

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00535558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535558.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005334ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053349c.md#insn-005334ac)
- 新版 [`005356dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356cc.md#insn-005356dc)

~~~diff
- 005334ac ["INT_ADD", "register:40f0:8", ["const:5334ac:8", "const:4:8"]]
- 005334ac ["CALL", null, ["callee:00535558:8"]]
+ 005356dc ["INT_ADD", "register:40f0:8", ["const:5356dc:8", "const:4:8"]]
+ 005356dc ["CALL", null, ["callee:00535558:8"]]
- 005334ac bytes 9fffff97
+ 005356dc bytes 9fffff97
~~~


<a id="compare-bf5e20a4eeb6b8b306f555ce30ff1c41"></a>

### [`005334c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md) → [`005356f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356f0.md) FUN_005356f0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005334dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md#insn-005334dc) · [`005334ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md#insn-005334ec)
- 新版 [`0053570c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356f0.md#insn-0053570c) · [`0053571c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005356f0.md#insn-0053571c)

~~~diff
- 005334dc ["INT_ADD", "register:40f0:8", ["const:5334dc:8", "const:4:8"]]
- 005334dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053570c ["INT_ADD", "register:40f0:8", ["const:53570c:8", "const:4:8"]]
+ 0053570c ["CALL", null, ["callee:00c5cb00:8"]]
- 005334dc bytes 41971c94
+ 0053570c bytes fd9c1c94
- 005334ec ["INT_ADD", "register:40f0:8", ["const:5334ec:8", "const:4:8"]]
- 005334ec ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053571c ["INT_ADD", "register:40f0:8", ["const:53571c:8", "const:4:8"]]
+ 0053571c ["CALL", null, ["callee:00c5cb00:8"]]
- 005334ec bytes 3d971c94
+ 0053571c bytes f99c1c94
~~~


<a id="compare-4c95051642bcf7eb3bebfb36a308f0eb"></a>

### [`00533500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md) → [`00535730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535730.md) FUN_00535730

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053351c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md#insn-0053351c) · [`0053352c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md#insn-0053352c)
- 新版 [`0053574c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535730.md#insn-0053574c) · [`0053575c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535730.md#insn-0053575c)

~~~diff
- 0053351c ["INT_ADD", "register:40f0:8", ["const:53351c:8", "const:4:8"]]
- 0053351c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053574c ["INT_ADD", "register:40f0:8", ["const:53574c:8", "const:4:8"]]
+ 0053574c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053351c bytes 31971c94
+ 0053574c bytes ed9c1c94
- 0053352c ["INT_ADD", "register:40f0:8", ["const:53352c:8", "const:4:8"]]
- 0053352c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053575c ["INT_ADD", "register:40f0:8", ["const:53575c:8", "const:4:8"]]
+ 0053575c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053352c bytes 2d971c94
+ 0053575c bytes e99c1c94
~~~


<a id="compare-71f6d6731cc54c9f3ae6806f3c8eb27c"></a>

### [`00533540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533540.md) → [`00535770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535770.md) FUN_00535770

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053355c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533540.md#insn-0053355c)
- 新版 [`0053578c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535770.md#insn-0053578c)

~~~diff
- 0053355c ["INT_ADD", "register:40f0:8", ["const:53355c:8", "const:4:8"]]
- 0053355c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053578c ["INT_ADD", "register:40f0:8", ["const:53578c:8", "const:4:8"]]
+ 0053578c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053355c bytes 21971c94
+ 0053578c bytes dd9c1c94
~~~


<a id="compare-3339b07f97eea4bd940f4eb441786db4"></a>

### [`0053358c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md) → [`005357bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005357bc.md) FUN_005357bc

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005335a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md#insn-005335a8) · [`005335c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md#insn-005335c0)
- 新版 [`005357d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005357bc.md#insn-005357d8) · [`005357f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/005357bc.md#insn-005357f0)

~~~diff
- 005335a8 ["INT_ADD", "register:40f0:8", ["const:5335a8:8", "const:4:8"]]
- 005335a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 005357d8 ["INT_ADD", "register:40f0:8", ["const:5357d8:8", "const:4:8"]]
+ 005357d8 ["CALL", null, ["callee:00c5cb00:8"]]
- 005335a8 bytes 0e971c94
+ 005357d8 bytes ca9c1c94
- 005335c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005335c0 ["INT_ADD", "register:40f0:8", ["const:5335c0:8", "const:4:8"]]
- 005335c0 ["CALLIND", null, ["register:0:8"]]
+ 005357f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005357f0 ["INT_ADD", "register:40f0:8", ["const:5357f0:8", "const:4:8"]]
+ 005357f0 ["CALLIND", null, ["register:0:8"]]
- 005335c0 bytes 00013fd6
+ 005357f0 bytes 00013fd6
~~~


<a id="compare-bc000c43d68dfe9cd16bae13ea0880c0"></a>

### [`005335d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md) → [`00535804`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535804.md) FUN_00535804

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a840.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5e160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e160.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005335e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-005335e8) · [`00533600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-00533600) · [`0053360c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-0053360c)
- 新版 [`00535818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535804.md#insn-00535818) · [`00535830`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535804.md#insn-00535830) · [`0053583c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535804.md#insn-0053583c)

~~~diff
- 005335e8 ["INT_ADD", "register:40f0:8", ["const:5335e8:8", "const:4:8"]]
- 005335e8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00535818 ["INT_ADD", "register:40f0:8", ["const:535818:8", "const:4:8"]]
+ 00535818 ["CALL", null, ["callee:00c5cae0:8"]]
- 005335e8 bytes f6961c94
+ 00535818 bytes b29c1c94
- 00533600 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533600 ["INT_ADD", "register:40f0:8", ["const:533600:8", "const:4:8"]]
- 00533600 ["CALLIND", null, ["register:0:8"]]
+ 00535830 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535830 ["INT_ADD", "register:40f0:8", ["const:535830:8", "const:4:8"]]
+ 00535830 ["CALLIND", null, ["register:0:8"]]
- 00533600 bytes 20013fd6
+ 00535830 bytes 20013fd6
- 0053360c ["INT_ADD", "register:40f0:8", ["const:53360c:8", "const:4:8"]]
- 0053360c ["CALL", null, ["callee:00c5e160:8"]]
+ 0053583c ["INT_ADD", "register:40f0:8", ["const:53583c:8", "const:4:8"]]
+ 0053583c ["CALL", null, ["callee:00c5e160:8"]]
- 0053360c bytes 8d9c1c94
+ 0053583c bytes 49a21c94
~~~


<a id="compare-e34d775aeed8cc03db2e3899e4421921"></a>

### [`00533728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md) → [`00535958`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535958.md) FUN_00535958

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a830.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5e150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053374c) · [`0053375c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053375c) · [`0053376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053376c)
- 新版 [`0053597c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535958.md#insn-0053597c) · [`0053598c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535958.md#insn-0053598c) · [`0053599c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535958.md#insn-0053599c)

~~~diff
- 0053374c ["INT_ADD", "register:40f0:8", ["const:53374c:8", "const:4:8"]]
- 0053374c ["CALL", null, ["callee:00c5cae0:8"]]
+ 0053597c ["INT_ADD", "register:40f0:8", ["const:53597c:8", "const:4:8"]]
+ 0053597c ["CALL", null, ["callee:00c5cae0:8"]]
- 0053374c bytes 9d961c94
+ 0053597c bytes 599c1c94
- 0053375c ["INT_ADD", "register:40f0:8", ["const:53375c:8", "const:4:8"]]
- 0053375c ["CALL", null, ["callee:00c5e150:8"]]
+ 0053598c ["INT_ADD", "register:40f0:8", ["const:53598c:8", "const:4:8"]]
+ 0053598c ["CALL", null, ["callee:00c5e150:8"]]
- 0053375c bytes 359c1c94
+ 0053598c bytes f1a11c94
- 0053376c ["INT_ADD", "register:40f0:8", ["const:53376c:8", "const:4:8"]]
- 0053376c ["CALL", null, ["callee:00c5cb00:8"]]
+ 0053599c ["INT_ADD", "register:40f0:8", ["const:53599c:8", "const:4:8"]]
+ 0053599c ["CALL", null, ["callee:00c5cb00:8"]]
- 0053376c bytes 9d961c94
+ 0053599c bytes 599c1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bbafc2a8a05b5690bcee1937874c60c"></a>

### [`005338ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005338ec.md) → [`00535b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b1c.md) FUN_00535b1c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005338ec.md#insn-00533914)
- 新版 [`00535b44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00535/00535b1c.md#insn-00535b44)

~~~diff
- 00533914 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533914 ["INT_ADD", "register:40f0:8", ["const:533914:8", "const:4:8"]]
- 00533914 ["CALLIND", null, ["register:0:8"]]
+ 00535b44 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535b44 ["INT_ADD", "register:40f0:8", ["const:535b44:8", "const:4:8"]]
+ 00535b44 ["CALLIND", null, ["register:0:8"]]
- 00533914 bytes 20013fd6
+ 00535b44 bytes 20013fd6
~~~


