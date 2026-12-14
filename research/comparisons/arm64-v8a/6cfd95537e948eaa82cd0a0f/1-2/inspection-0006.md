# v16.0.4 → v16.1.0 · 要調査の変更候補 (6)

[一覧の目次](README.md)

<a id="compare-da0b8e7b88a34bccfe40b54e2968840a"></a>

### [`004afd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md) → [`004b1f54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1f54.md) _ZN5Botan11BER_Decoder17discard_remainingEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004afd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md#insn-004afd58) · [`004afd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md#insn-004afd84)
- 新版 [`004b1f88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1f54.md#insn-004b1f88) · [`004b1fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b1/004b1f54.md#insn-004b1fb4)

~~~diff
- 004afd58 ["COPY", "register:0:8", ["register:4040:8"]]
- 004afd58 ["INT_ADD", "register:40f0:8", ["const:4afd58:8", "const:4:8"]]
- 004afd58 ["CALLIND", null, ["register:0:8"]]
+ 004b1f88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004b1f88 ["INT_ADD", "register:40f0:8", ["const:4b1f88:8", "const:4:8"]]
+ 004b1f88 ["CALLIND", null, ["register:0:8"]]
- 004afd58 bytes 00013fd6
+ 004b1f88 bytes 00013fd6
- 004afd84 ["INT_ADD", "register:40f0:8", ["const:4afd84:8", "const:4:8"]]
- 004afd84 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004b1fb4 ["INT_ADD", "register:40f0:8", ["const:4b1fb4:8", "const:4:8"]]
+ 004b1fb4 ["CALL", null, ["callee:00c5cb30:8"]]
- 004afd84 bytes 23a51e94
+ 004b1fb4 bytes dfaa1e94
~~~


<a id="compare-e6f22f70428042a07631962b3468af21"></a>

### [`004b17b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b17b8.md) → [`004b39e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b3/004b39e8.md) _ZN5Botan11BER_Decoder21get_next_octet_stringEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bd0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d4f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b17b8.md#insn-004b17e0)
- 新版 [`004b3a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b3/004b39e8.md#insn-004b3a10)

~~~diff
- 004b17e0 ["INT_ADD", "register:40f0:8", ["const:4b17e0:8", "const:4:8"]]
- 004b17e0 ["CALL", null, ["callee:00c5d4f0:8"]]
+ 004b3a10 ["INT_ADD", "register:40f0:8", ["const:4b3a10:8", "const:4:8"]]
+ 004b3a10 ["CALL", null, ["callee:00c5d4f0:8"]]
- 004b17e0 bytes fca01e94
+ 004b3a10 bytes b8a61e94
~~~


<a id="compare-0c11f20e58bc0e58272ca9cd256448f9"></a>

### [`004b2930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md) → [`004b4b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b4b60.md) FUN_004b4b60

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004ad820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad820.md) [`004b225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b225c.md) · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`004afa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004af/004afa50.md) [`004b448c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b448c.md) · 呼出先 2件 [`00543744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/00543744.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b2978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2978) · [`004b2a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2a24) · [`004b2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2a6c)
- 新版 [`004b4ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b4b60.md#insn-004b4ba8) · [`004b4c54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b4b60.md#insn-004b4c54) · [`004b4c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b4/004b4b60.md#insn-004b4c9c)

~~~diff
- 004b2978 ["INT_ADD", "register:40f0:8", ["const:4b2978:8", "const:4:8"]]
- 004b2978 ["CALL", null, ["callee:00543744:8"]]
+ 004b4ba8 ["INT_ADD", "register:40f0:8", ["const:4b4ba8:8", "const:4:8"]]
+ 004b4ba8 ["CALL", null, ["callee:00543744:8"]]
- 004b2978 bytes e73a0294
+ 004b4ba8 bytes e73a0294
- 004b2a24 ["INT_ADD", "register:40f0:8", ["const:4b2a24:8", "const:4:8"]]
- 004b2a24 ["CALL", null, ["callee:00543744:8"]]
+ 004b4c54 ["INT_ADD", "register:40f0:8", ["const:4b4c54:8", "const:4:8"]]
+ 004b4c54 ["CALL", null, ["callee:00543744:8"]]
- 004b2a24 bytes bc3a0294
+ 004b4c54 bytes bc3a0294
- 004b2a6c ["INT_ADD", "register:40f0:8", ["const:4b2a6c:8", "const:4:8"]]
- 004b2a6c ["CALL", null, ["callee:00543744:8"]]
+ 004b4c9c ["INT_ADD", "register:40f0:8", ["const:4b4c9c:8", "const:4:8"]]
+ 004b4c9c ["CALL", null, ["callee:00543744:8"]]
- 004b2a6c bytes aa3a0294
+ 004b4c9c bytes aa3a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b45955872fdffe3b7b1671f8f864bb68"></a>

### [`004b2f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md) → [`004b5180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5180.md) _ZN5Botan11DER_Encoder9raw_bytesEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5d310`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2f74) · [`004b2fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2fa0) · [`004b2fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2fc8)
- 新版 [`004b51a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5180.md#insn-004b51a4) · [`004b51d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5180.md#insn-004b51d0) · [`004b51f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5180.md#insn-004b51f8)

~~~diff
- 004b2f74 ["INT_ADD", "register:40f0:8", ["const:4b2f74:8", "const:4:8"]]
- 004b2f74 ["CALL", null, ["callee:00c5d310:8"]]
+ 004b51a4 ["INT_ADD", "register:40f0:8", ["const:4b51a4:8", "const:4:8"]]
+ 004b51a4 ["CALL", null, ["callee:00c5d310:8"]]
- 004b2f74 bytes 9f9a1e94
+ 004b51a4 bytes 5ba01e94
- 004b2fa0 ["INT_ADD", "register:40f0:8", ["const:4b2fa0:8", "const:4:8"]]
- 004b2fa0 ["CALL", null, ["callee:00542a8c:8"]]
+ 004b51d0 ["INT_ADD", "register:40f0:8", ["const:4b51d0:8", "const:4:8"]]
+ 004b51d0 ["CALL", null, ["callee:00542a8c:8"]]
- 004b2fa0 bytes 2f360294
+ 004b51d0 bytes 2f360294
- 004b2fc8 ["INT_ADD", "register:40f0:8", ["const:4b2fc8:8", "const:4:8"]]
- 004b2fc8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004b51f8 ["INT_ADD", "register:40f0:8", ["const:4b51f8:8", "const:4:8"]]
+ 004b51f8 ["CALL", null, ["callee:00c5cb90:8"]]
- 004b2fc8 bytes aa981e94
+ 004b51f8 bytes 669e1e94
~~~


<a id="compare-512aa799c036bbd76ebfc3d5d64786fe"></a>

### [`004b2ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md) → [`004b5224`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5224.md) _ZN5Botan11DER_Encoder6encodeEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b3028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md#insn-004b3028) · [`004b304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md#insn-004b304c)
- 新版 [`004b5258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5224.md#insn-004b5258) · [`004b527c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5224.md#insn-004b527c)

~~~diff
- 004b3028 ["INT_ADD", "register:40f0:8", ["const:4b3028:8", "const:4:8"]]
- 004b3028 ["CALL", null, ["callee:00c5d470:8"]]
+ 004b5258 ["INT_ADD", "register:40f0:8", ["const:4b5258:8", "const:4:8"]]
+ 004b5258 ["CALL", null, ["callee:00c5d470:8"]]
- 004b3028 bytes ca9a1e94
+ 004b5258 bytes 86a01e94
- 004b304c ["INT_ADD", "register:40f0:8", ["const:4b304c:8", "const:4:8"]]
- 004b304c ["CALL", null, ["callee:00c5cb30:8"]]
+ 004b527c ["INT_ADD", "register:40f0:8", ["const:4b527c:8", "const:4:8"]]
+ 004b527c ["CALL", null, ["callee:00c5cb30:8"]]
- 004b304c bytes 71981e94
+ 004b527c bytes 2d9e1e94
~~~


<a id="compare-831166f45ae6842b9dbb77816fbadc05"></a>

### [`004b3050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md) → [`004b5280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5280.md) _ZN5Botan11DER_Encoder6encodeEbNS_8ASN1_TagES1_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b3088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md#insn-004b3088) · [`004b30ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md#insn-004b30ac)
- 新版 [`004b52b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5280.md#insn-004b52b8) · [`004b52dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5280.md#insn-004b52dc)

~~~diff
- 004b3088 ["INT_ADD", "register:40f0:8", ["const:4b3088:8", "const:4:8"]]
- 004b3088 ["CALL", null, ["callee:00c5d470:8"]]
+ 004b52b8 ["INT_ADD", "register:40f0:8", ["const:4b52b8:8", "const:4:8"]]
+ 004b52b8 ["CALL", null, ["callee:00c5d470:8"]]
- 004b3088 bytes b29a1e94
+ 004b52b8 bytes 6ea01e94
- 004b30ac ["INT_ADD", "register:40f0:8", ["const:4b30ac:8", "const:4:8"]]
- 004b30ac ["CALL", null, ["callee:00c5cb30:8"]]
+ 004b52dc ["INT_ADD", "register:40f0:8", ["const:4b52dc:8", "const:4:8"]]
+ 004b52dc ["CALL", null, ["callee:00c5cb30:8"]]
- 004b30ac bytes 59981e94
+ 004b52dc bytes 159e1e94
~~~


<a id="compare-a9ccf729ce49f5b553a2e7403b04f3b2"></a>

### [`004b3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md) → [`004b59c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b59c4.md) _ZN5Botan11DER_Encoder10add_objectENS_8ASN1_TagES1_h

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b37bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md#insn-004b37bc) · [`004b37e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md#insn-004b37e0)
- 新版 [`004b59ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b59c4.md#insn-004b59ec) · [`004b5a10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b59c4.md#insn-004b5a10)

~~~diff
- 004b37bc ["INT_ADD", "register:40f0:8", ["const:4b37bc:8", "const:4:8"]]
- 004b37bc ["CALL", null, ["callee:00c5d470:8"]]
+ 004b59ec ["INT_ADD", "register:40f0:8", ["const:4b59ec:8", "const:4:8"]]
+ 004b59ec ["CALL", null, ["callee:00c5d470:8"]]
- 004b37bc bytes e5981e94
+ 004b59ec bytes a19e1e94
- 004b37e0 ["INT_ADD", "register:40f0:8", ["const:4b37e0:8", "const:4:8"]]
- 004b37e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 004b5a10 ["INT_ADD", "register:40f0:8", ["const:4b5a10:8", "const:4:8"]]
+ 004b5a10 ["CALL", null, ["callee:00c5cb30:8"]]
- 004b37e0 bytes 8c961e94
+ 004b5a10 bytes 489c1e94
~~~


<a id="compare-27a5f0d4d29c8e0c52623acb6f060a6f"></a>

### [`004b40ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b40ec.md) → [`004b631c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b631c.md) _ZN5Botan11DER_Encoder9encode_ifEbRKNS_11ASN1_ObjectE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b40ec.md#insn-004b4110)
- 新版 [`004b6340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b631c.md#insn-004b6340)

~~~diff
- 004b4110 ["COPY", "register:0:8", ["register:4040:8"]]
- 004b4110 ["INT_ADD", "register:40f0:8", ["const:4b4110:8", "const:4:8"]]
- 004b4110 ["CALLIND", null, ["register:0:8"]]
+ 004b6340 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004b6340 ["INT_ADD", "register:40f0:8", ["const:4b6340:8", "const:4:8"]]
+ 004b6340 ["CALLIND", null, ["register:0:8"]]
- 004b4110 bytes 00013fd6
+ 004b6340 bytes 00013fd6
~~~


<a id="compare-ed7efca2ca74d4b7e72c6cdfc8370ceb"></a>

### [`004b4124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md) → [`004b6354`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6354.md) _ZN5Botan9SCAN_NameC1EPKc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043dd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043d/0043dd04.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b4154) · [`004b41a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b41a0) · [`004b41c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b41c0)
- 新版 [`004b6384`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6354.md#insn-004b6384) · [`004b63d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6354.md#insn-004b63d0) · [`004b63f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6354.md#insn-004b63f0)

~~~diff
- 004b4154 ["INT_ADD", "register:40f0:8", ["const:4b4154:8", "const:4:8"]]
- 004b4154 ["CALL", null, ["callee:00c5cc30:8"]]
+ 004b6384 ["INT_ADD", "register:40f0:8", ["const:4b6384:8", "const:4:8"]]
+ 004b6384 ["CALL", null, ["callee:00c5cc30:8"]]
- 004b4154 bytes 6f941e94
+ 004b6384 bytes 2b9a1e94
- 004b41a0 ["INT_ADD", "register:40f0:8", ["const:4b41a0:8", "const:4:8"]]
- 004b41a0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004b63d0 ["INT_ADD", "register:40f0:8", ["const:4b63d0:8", "const:4:8"]]
+ 004b63d0 ["CALL", null, ["callee:00c5cae0:8"]]
- 004b41a0 bytes 08941e94
+ 004b63d0 bytes c4991e94
- 004b41c0 ["INT_ADD", "register:40f0:8", ["const:4b41c0:8", "const:4:8"]]
- 004b41c0 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004b63f0 ["INT_ADD", "register:40f0:8", ["const:4b63f0:8", "const:4:8"]]
+ 004b63f0 ["CALL", null, ["callee:00c5cc50:8"]]
- 004b41c0 bytes 5c941e94
+ 004b63f0 bytes 189a1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-34039751816bae03d29b7cc787c57b01"></a>

### [`004b4db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4db0.md) → [`004b6fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6fe0.md) FUN_004b6fe0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4db0.md#insn-004b4df8)
- 新版 [`004b7028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b6/004b6fe0.md#insn-004b7028)

~~~diff
- 004b4df8 ["INT_ADD", "register:40f0:8", ["const:4b4df8:8", "const:4:8"]]
- 004b4df8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004b7028 ["INT_ADD", "register:40f0:8", ["const:4b7028:8", "const:4:8"]]
+ 004b7028 ["CALL", null, ["callee:00c5cb00:8"]]
- 004b4df8 bytes fa901e94
+ 004b7028 bytes b6961e94
~~~


<a id="compare-6ad0f0db17c1ec50ab9810321c825eb6"></a>

### [`004b5138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5138.md) → [`004b7368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7368.md) _ZNK5Botan9SCAN_Name14arg_as_integerEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b20.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d440.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b516c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5138.md#insn-004b516c)
- 新版 [`004b739c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7368.md#insn-004b739c)

~~~diff
- 004b516c ["INT_ADD", "register:40f0:8", ["const:4b516c:8", "const:4:8"]]
- 004b516c ["CALL", null, ["callee:00c5d440:8"]]
+ 004b739c ["INT_ADD", "register:40f0:8", ["const:4b739c:8", "const:4:8"]]
+ 004b739c ["CALL", null, ["callee:00c5d440:8"]]
- 004b516c bytes 6d921e94
+ 004b739c bytes 29981e94
~~~


<a id="compare-6544882e9b65a9343c4bdb38ba1debd8"></a>

### [`004b5278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md) → [`004b74a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b74a8.md) _ZN5Botan11OctetStringC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5d730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b52b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52b0) · [`004b52d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52d4) · [`004b52ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52ec)
- 新版 [`004b74e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b74a8.md#insn-004b74e0) · [`004b7504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b74a8.md#insn-004b7504) · [`004b751c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b74a8.md#insn-004b751c)

~~~diff
- 004b52b0 ["INT_ADD", "register:40f0:8", ["const:4b52b0:8", "const:4:8"]]
- 004b52b0 ["CALL", null, ["callee:00542a8c:8"]]
+ 004b74e0 ["INT_ADD", "register:40f0:8", ["const:4b74e0:8", "const:4:8"]]
+ 004b74e0 ["CALL", null, ["callee:00542a8c:8"]]
- 004b52b0 bytes 6b2d0294
+ 004b74e0 bytes 6b2d0294
- 004b52d4 ["INT_ADD", "register:40f0:8", ["const:4b52d4:8", "const:4:8"]]
- 004b52d4 ["CALL", null, ["callee:00c5d730:8"]]
+ 004b7504 ["INT_ADD", "register:40f0:8", ["const:4b7504:8", "const:4:8"]]
+ 004b7504 ["CALL", null, ["callee:00c5d730:8"]]
- 004b52d4 bytes cf921e94
+ 004b7504 bytes 8b981e94
- 004b52ec ["INT_ADD", "register:40f0:8", ["const:4b52ec:8", "const:4:8"]]
- 004b52ec ["CALL", null, ["callee:00542a8c:8"]]
+ 004b751c ["INT_ADD", "register:40f0:8", ["const:4b751c:8", "const:4:8"]]
+ 004b751c ["CALL", null, ["callee:00542a8c:8"]]
- 004b52ec bytes 5c2d0294
+ 004b751c bytes 5c2d0294
~~~


<a id="compare-49528954438067757f7f3f1eb82b1be8"></a>

### [`004b5340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5340.md) → [`004b7570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7570.md) _ZN5Botan11OctetStringC1EPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00545960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b5360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5340.md#insn-004b5360)
- 新版 [`004b7590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7570.md#insn-004b7590)

~~~diff
- 004b5360 ["INT_ADD", "register:40f0:8", ["const:4b5360:8", "const:4:8"]]
- 004b5360 ["CALL", null, ["callee:00545960:8"]]
+ 004b7590 ["INT_ADD", "register:40f0:8", ["const:4b7590:8", "const:4:8"]]
+ 004b7590 ["CALL", null, ["callee:00545960:8"]]
- 004b5360 bytes f4380294
+ 004b7590 bytes f4380294
~~~


<a id="compare-fae9320ece70fc9b7cf36835ad2dddeb"></a>

### [`004b55c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b55c8.md) → [`004b77f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b77f8.md) _ZN5Botan11OctetStringeOERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b567c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b55c8.md#insn-004b567c)
- 新版 [`004b78ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b77f8.md#insn-004b78ac)

~~~diff
- 004b567c ["INT_ADD", "register:40f0:8", ["const:4b567c:8", "const:4:8"]]
- 004b567c ["CALL", null, ["callee:00c5cce0:8"]]
+ 004b78ac ["INT_ADD", "register:40f0:8", ["const:4b78ac:8", "const:4:8"]]
+ 004b78ac ["CALL", null, ["callee:00c5cce0:8"]]
- 004b567c bytes 518f1e94
+ 004b78ac bytes 0d951e94
~~~


<a id="compare-4698e58fa0f89f82872064fdda5b7632"></a>

### [`004b5814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5814.md) → [`004b7a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7a44.md) _ZN5BotanneERKNS_11OctetStringES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ee0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5814.md#insn-004b581c)
- 新版 [`004b7a4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b7/004b7a44.md#insn-004b7a4c)

~~~diff
- 004b581c ["INT_ADD", "register:40f0:8", ["const:4b581c:8", "const:4:8"]]
- 004b581c ["CALL", null, ["callee:00c5d800:8"]]
+ 004b7a4c ["INT_ADD", "register:40f0:8", ["const:4b7a4c:8", "const:4:8"]]
+ 004b7a4c ["CALL", null, ["callee:00c5d800:8"]]
- 004b581c bytes b1911e94
+ 004b7a4c bytes 6d971e94
~~~


<a id="compare-a4c799b1e3f32c2f6f13e35280f91604"></a>

### [`004b64d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md) → [`004b8700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8700.md) _ZN5Botan13base64_decodeEPKcmb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5d840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d840.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b6514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6514) · [`004b6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6528) · [`004b6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6540)
- 新版 [`004b8744`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8700.md#insn-004b8744) · [`004b8758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8700.md#insn-004b8758) · [`004b8770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b8700.md#insn-004b8770)

~~~diff
- 004b6514 ["INT_ADD", "register:40f0:8", ["const:4b6514:8", "const:4:8"]]
- 004b6514 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004b8744 ["INT_ADD", "register:40f0:8", ["const:4b8744:8", "const:4:8"]]
+ 004b8744 ["CALL", null, ["callee:004b5aa8:8"]]
- 004b6514 bytes d9f4ff97
+ 004b8744 bytes d9f4ff97
- 004b6528 ["INT_ADD", "register:40f0:8", ["const:4b6528:8", "const:4:8"]]
- 004b6528 ["CALL", null, ["callee:00c5d840:8"]]
+ 004b8758 ["INT_ADD", "register:40f0:8", ["const:4b8758:8", "const:4:8"]]
+ 004b8758 ["CALL", null, ["callee:00c5d840:8"]]
- 004b6528 bytes 7e8e1e94
+ 004b8758 bytes 3a941e94
- 004b6540 ["INT_ADD", "register:40f0:8", ["const:4b6540:8", "const:4:8"]]
- 004b6540 ["CALL", null, ["callee:00542a8c:8"]]
+ 004b8770 ["INT_ADD", "register:40f0:8", ["const:4b8770:8", "const:4:8"]]
+ 004b8770 ["CALL", null, ["callee:00542a8c:8"]]
- 004b6540 bytes c7280294
+ 004b8770 bytes c7280294
~~~


<a id="compare-3b3d091bceba373d6e03b46006211553"></a>

### [`004b659c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md) → [`004b87cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b87cc.md) _ZN5Botan13base64_decodeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f30.md) · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f20.md)
- 新版 呼出元 1件 [`00c5d850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d850.md) · 呼出先 3件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5d840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d840.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b65f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b65f0) · [`004b6604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b6604) · [`004b661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b661c)
- 新版 [`004b8820`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b87cc.md#insn-004b8820) · [`004b8834`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b87cc.md#insn-004b8834) · [`004b884c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b8/004b87cc.md#insn-004b884c)

~~~diff
- 004b65f0 ["INT_ADD", "register:40f0:8", ["const:4b65f0:8", "const:4:8"]]
- 004b65f0 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004b8820 ["INT_ADD", "register:40f0:8", ["const:4b8820:8", "const:4:8"]]
+ 004b8820 ["CALL", null, ["callee:004b5aa8:8"]]
- 004b65f0 bytes a2f4ff97
+ 004b8820 bytes a2f4ff97
- 004b6604 ["INT_ADD", "register:40f0:8", ["const:4b6604:8", "const:4:8"]]
- 004b6604 ["CALL", null, ["callee:00c5d840:8"]]
+ 004b8834 ["INT_ADD", "register:40f0:8", ["const:4b8834:8", "const:4:8"]]
+ 004b8834 ["CALL", null, ["callee:00c5d840:8"]]
- 004b6604 bytes 478e1e94
+ 004b8834 bytes 03941e94
- 004b661c ["INT_ADD", "register:40f0:8", ["const:4b661c:8", "const:4:8"]]
- 004b661c ["CALL", null, ["callee:00542a8c:8"]]
+ 004b884c ["INT_ADD", "register:40f0:8", ["const:4b884c:8", "const:4:8"]]
+ 004b884c ["CALL", null, ["callee:00542a8c:8"]]
- 004b661c bytes 90280294
+ 004b884c bytes 90280294
~~~


<a id="compare-9aa3702eb83134d06b8405e5158d0b4e"></a>

### [`004b778c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md) → [`004b99bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b99bc.md) _ZN5Botan6BigInt13encode_lockedERKS0_NS0_4BaseE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c70.md) [`00c59c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00c5d590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d590.md) [`00c5d5a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b77a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77a8) · [`004b77b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77b4) · [`004b77c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77c4)
- 新版 [`004b99d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b99bc.md#insn-004b99d8) · [`004b99e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b99bc.md#insn-004b99e4) · [`004b99f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b99bc.md#insn-004b99f4)

~~~diff
- 004b77a8 ["INT_ADD", "register:40f0:8", ["const:4b77a8:8", "const:4:8"]]
- 004b77a8 ["CALL", null, ["callee:00c5d590:8"]]
+ 004b99d8 ["INT_ADD", "register:40f0:8", ["const:4b99d8:8", "const:4:8"]]
+ 004b99d8 ["CALL", null, ["callee:00c5d590:8"]]
- 004b77a8 bytes 32891e94
+ 004b99d8 bytes ee8e1e94
- 004b77b4 ["INT_ADD", "register:40f0:8", ["const:4b77b4:8", "const:4:8"]]
- 004b77b4 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004b99e4 ["INT_ADD", "register:40f0:8", ["const:4b99e4:8", "const:4:8"]]
+ 004b99e4 ["CALL", null, ["callee:004b5aa8:8"]]
- 004b77b4 bytes 31f0ff97
+ 004b99e4 bytes 31f0ff97
- 004b77c4 ["INT_ADD", "register:40f0:8", ["const:4b77c4:8", "const:4:8"]]
- 004b77c4 ["CALL", null, ["callee:00c5d5a0:8"]]
+ 004b99f4 ["INT_ADD", "register:40f0:8", ["const:4b99f4:8", "const:4:8"]]
+ 004b99f4 ["CALL", null, ["callee:00c5d5a0:8"]]
- 004b77c4 bytes 2f891e94
+ 004b99f4 bytes eb8e1e94
~~~


<a id="compare-1b5c05da330b7754216dd512b43677a0"></a>

### [`004b7830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md) → [`004b9a60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9a60.md) _ZN5Botan6BigInt11encode_1363ERKS0_m

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00c5d8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md#insn-004b7848) · [`004b7858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md#insn-004b7858)
- 新版 [`004b9a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9a60.md#insn-004b9a78) · [`004b9a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9a60.md#insn-004b9a88)

~~~diff
- 004b7848 ["INT_ADD", "register:40f0:8", ["const:4b7848:8", "const:4:8"]]
- 004b7848 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004b9a78 ["INT_ADD", "register:40f0:8", ["const:4b9a78:8", "const:4:8"]]
+ 004b9a78 ["CALL", null, ["callee:004b5aa8:8"]]
- 004b7848 bytes 0cf0ff97
+ 004b9a78 bytes 0cf0ff97
- 004b7858 ["INT_ADD", "register:40f0:8", ["const:4b7858:8", "const:4:8"]]
- 004b7858 ["CALL", null, ["callee:00c5d8b0:8"]]
+ 004b9a88 ["INT_ADD", "register:40f0:8", ["const:4b9a88:8", "const:4:8"]]
+ 004b9a88 ["CALL", null, ["callee:00c5d8b0:8"]]
- 004b7858 bytes ce891e94
+ 004b9a88 bytes 8a8f1e94
~~~


<a id="compare-fb1bfadd9a31eea058f719352e49d004"></a>

### [`004b7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md) → [`004b9c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9c44.md) _ZN5Botan6BigInt28encode_fixed_length_int_pairERKS0_S2_m

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00c5d8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a3c) · [`004b7a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a4c) · [`004b7a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a60)
- 新版 [`004b9c6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9c44.md#insn-004b9c6c) · [`004b9c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9c44.md#insn-004b9c7c) · [`004b9c90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9c44.md#insn-004b9c90)

~~~diff
- 004b7a3c ["INT_ADD", "register:40f0:8", ["const:4b7a3c:8", "const:4:8"]]
- 004b7a3c ["CALL", null, ["callee:004b5aa8:8"]]
+ 004b9c6c ["INT_ADD", "register:40f0:8", ["const:4b9c6c:8", "const:4:8"]]
+ 004b9c6c ["CALL", null, ["callee:004b5aa8:8"]]
- 004b7a3c bytes 8fefff97
+ 004b9c6c bytes 8fefff97
- 004b7a4c ["INT_ADD", "register:40f0:8", ["const:4b7a4c:8", "const:4:8"]]
- 004b7a4c ["CALL", null, ["callee:00c5d8b0:8"]]
+ 004b9c7c ["INT_ADD", "register:40f0:8", ["const:4b9c7c:8", "const:4:8"]]
+ 004b9c7c ["CALL", null, ["callee:00c5d8b0:8"]]
- 004b7a4c bytes 51891e94
+ 004b9c7c bytes 0d8f1e94
- 004b7a60 ["INT_ADD", "register:40f0:8", ["const:4b7a60:8", "const:4:8"]]
- 004b7a60 ["CALL", null, ["callee:00c5d8b0:8"]]
+ 004b9c90 ["INT_ADD", "register:40f0:8", ["const:4b9c90:8", "const:4:8"]]
+ 004b9c90 ["CALL", null, ["callee:00c5d8b0:8"]]
- 004b7a60 bytes 4c891e94
+ 004b9c90 bytes 088f1e94
~~~


<a id="compare-d2d2c3357f0d657c83525abea4edc56e"></a>

### [`004b7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md) → [`004b9fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9fe4.md) _ZN5Botan17hex_decode_lockedEPKcmb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5d730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7de0) · [`004b7df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7df4) · [`004b7e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7e0c)
- 新版 [`004ba010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9fe4.md#insn-004ba010) · [`004ba024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9fe4.md#insn-004ba024) · [`004ba03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b9/004b9fe4.md#insn-004ba03c)

~~~diff
- 004b7de0 ["INT_ADD", "register:40f0:8", ["const:4b7de0:8", "const:4:8"]]
- 004b7de0 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004ba010 ["INT_ADD", "register:40f0:8", ["const:4ba010:8", "const:4:8"]]
+ 004ba010 ["CALL", null, ["callee:004b5aa8:8"]]
- 004b7de0 bytes a6eeff97
+ 004ba010 bytes a6eeff97
- 004b7df4 ["INT_ADD", "register:40f0:8", ["const:4b7df4:8", "const:4:8"]]
- 004b7df4 ["CALL", null, ["callee:00c5d730:8"]]
+ 004ba024 ["INT_ADD", "register:40f0:8", ["const:4ba024:8", "const:4:8"]]
+ 004ba024 ["CALL", null, ["callee:00c5d730:8"]]
- 004b7df4 bytes 07881e94
+ 004ba024 bytes c38d1e94
- 004b7e0c ["INT_ADD", "register:40f0:8", ["const:4b7e0c:8", "const:4:8"]]
- 004b7e0c ["CALL", null, ["callee:00542a8c:8"]]
+ 004ba03c ["INT_ADD", "register:40f0:8", ["const:4ba03c:8", "const:4:8"]]
+ 004ba03c ["CALL", null, ["callee:00542a8c:8"]]
- 004b7e0c bytes 94220294
+ 004ba03c bytes 94220294
~~~


<a id="compare-f14d3b5a27c0f31c5e877b1388bd9eb2"></a>

### [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) → [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) FUN_004bad54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md) [`004ba128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md) [`004ba2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md) · 呼出先 1件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md)
- 新版 呼出元 9件 [`004ba568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004ba568.md) [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004bb2b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb2b4.md) [`004bc358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md) [`004bc4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md) · 呼出先 1件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b8b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md#insn-004b8b4c)
- 新版 [`004bad7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md#insn-004bad7c)

~~~diff
- 004b8b4c ["INT_ADD", "register:40f0:8", ["const:4b8b4c:8", "const:4:8"]]
- 004b8b4c ["CALL", null, ["local:b0:8"]]
+ 004bad7c ["INT_ADD", "register:40f0:8", ["const:4bad7c:8", "const:4:8"]]
+ 004bad7c ["CALL", null, ["local:b0:8"]]
- 004b8b4c bytes f6ffff97
+ 004bad7c bytes f6ffff97
~~~


<a id="compare-f2b928e92dbcaf1f028efda68522b833"></a>

### [`004b97ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md) → [`004bb9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb9dc.md) _ZN5Botan6BigIntrSEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f60.md) · 呼出先 1件 [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md)
- 新版 呼出元 1件 [`00c5d880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d880.md) · 呼出先 1件 [`004bc1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc1d8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b97f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md#insn-004b97f4)
- 新版 [`004bba24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb9dc.md#insn-004bba24)

~~~diff
- 004b97f4 ["INT_ADD", "register:40f0:8", ["const:4b97f4:8", "const:4:8"]]
- 004b97f4 ["CALL", null, ["callee:004bc1d8:8"]]
+ 004bba24 ["INT_ADD", "register:40f0:8", ["const:4bba24:8", "const:4:8"]]
+ 004bba24 ["CALL", null, ["callee:004bc1d8:8"]]
- 004b97f4 bytes ed010094
+ 004bba24 bytes ed010094
~~~


<a id="compare-b2c9e9c9bb51638b791b49c1e70d4de8"></a>

### [`004b9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md) → [`004bc0a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc0a8.md) _ZN5Botan6BigIntlSEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f40.md) · 呼出先 3件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 1件 [`00c5d860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d860.md) · 呼出先 3件 [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b9f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f08) · [`004b9f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f44) · [`004b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f54)
- 新版 [`004bc138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc0a8.md#insn-004bc138) · [`004bc174`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc0a8.md#insn-004bc174) · [`004bc184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc0a8.md#insn-004bc184)

~~~diff
- 004b9f08 ["INT_ADD", "register:40f0:8", ["const:4b9f08:8", "const:4:8"]]
- 004b9f08 ["CALL", null, ["callee:00542ec0:8"]]
+ 004bc138 ["INT_ADD", "register:40f0:8", ["const:4bc138:8", "const:4:8"]]
+ 004bc138 ["CALL", null, ["callee:00542ec0:8"]]
- 004b9f08 bytes 621b0294
+ 004bc138 bytes 621b0294
- 004b9f44 ["INT_ADD", "register:40f0:8", ["const:4b9f44:8", "const:4:8"]]
- 004b9f44 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004bc174 ["INT_ADD", "register:40f0:8", ["const:4bc174:8", "const:4:8"]]
+ 004bc174 ["CALL", null, ["callee:00c5cb90:8"]]
- 004b9f44 bytes cb7c1e94
+ 004bc174 bytes 87821e94
- 004b9f54 ["INT_ADD", "register:40f0:8", ["const:4b9f54:8", "const:4:8"]]
- 004b9f54 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004bc184 ["INT_ADD", "register:40f0:8", ["const:4bc184:8", "const:4:8"]]
+ 004bc184 ["CALL", null, ["callee:00c5cce0:8"]]
- 004b9f54 bytes 1b7d1e94
+ 004bc184 bytes d7821e94
~~~


<a id="compare-a0046383b90f214ee24d6375626deb31"></a>

### [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) → [`004bc1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc1d8.md) FUN_004bc1d8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004b97ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md) [`004d9888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md) [`004daa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md) [`004dd678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md) [`004e016c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 5件 [`004bb9dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bb/004bb9dc.md) [`004dbab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004db/004dbab8.md) [`004dcc48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004dc/004dcc48.md) [`004df8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004df/004df8a8.md) [`004e239c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004e2/004e239c.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md#insn-004ba010) · [`004ba050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md#insn-004ba050)
- 新版 [`004bc240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc1d8.md#insn-004bc240) · [`004bc280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc1d8.md#insn-004bc280)

~~~diff
- 004ba010 ["INT_ADD", "register:40f0:8", ["const:4ba010:8", "const:4:8"]]
- 004ba010 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004bc240 ["INT_ADD", "register:40f0:8", ["const:4bc240:8", "const:4:8"]]
+ 004bc240 ["CALL", null, ["callee:00c5cb90:8"]]
- 004ba010 bytes 987c1e94
+ 004bc240 bytes 54821e94
- 004ba050 ["INT_ADD", "register:40f0:8", ["const:4ba050:8", "const:4:8"]]
- 004ba050 ["CALL", null, ["callee:00c5cce0:8"]]
+ 004bc280 ["INT_ADD", "register:40f0:8", ["const:4bc280:8", "const:4:8"]]
+ 004bc280 ["CALL", null, ["callee:00c5cce0:8"]]
- 004ba050 bytes dc7c1e94
+ 004bc280 bytes 98821e94
~~~


<a id="compare-5da728184e29ed2b3d0cdb2ca6f78267"></a>

### [`004ba128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md) → [`004bc358`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md) _ZN5BotanplERKNS_6BigIntES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fe0.md) · 呼出先 4件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004d7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7084.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)
- 新版 呼出元 1件 [`00c5d900`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d900.md) · 呼出先 4件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) [`004d92b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d92b4.md) [`00c5d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba1a4) · [`004ba1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba1d0) · [`004ba200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba200)
- 新版 [`004bc3d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md#insn-004bc3d4) · [`004bc400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md#insn-004bc400) · [`004bc430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc358.md#insn-004bc430)

~~~diff
- 004ba1a4 ["INT_ADD", "register:40f0:8", ["const:4ba1a4:8", "const:4:8"]]
- 004ba1a4 ["CALL", null, ["callee:00c5d870:8"]]
+ 004bc3d4 ["INT_ADD", "register:40f0:8", ["const:4bc3d4:8", "const:4:8"]]
+ 004bc3d4 ["CALL", null, ["callee:00c5d870:8"]]
- 004ba1a4 bytes 6b7f1e94
+ 004bc3d4 bytes 27851e94
- 004ba1d0 ["INT_ADD", "register:40f0:8", ["const:4ba1d0:8", "const:4:8"]]
- 004ba1d0 ["CALL", null, ["callee:004d92b4:8"]]
+ 004bc400 ["INT_ADD", "register:40f0:8", ["const:4bc400:8", "const:4:8"]]
+ 004bc400 ["CALL", null, ["callee:004d92b4:8"]]
- 004ba1d0 bytes ad730094
+ 004bc400 bytes ad730094
- 004ba200 ["INT_ADD", "register:40f0:8", ["const:4ba200:8", "const:4:8"]]
- 004ba200 ["CALL", null, ["callee:004bad54:8"]]
+ 004bc430 ["INT_ADD", "register:40f0:8", ["const:4bc430:8", "const:4:8"]]
+ 004bc430 ["CALL", null, ["callee:004bad54:8"]]
- 004ba200 bytes 49faff97
+ 004bc430 bytes 49faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04bb020ea2ec1d341e10ded5717cb389"></a>

### [`004ba2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md) → [`004bc4e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md) _ZN5BotanmiERKNS_6BigIntES2_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ff0.md) · 呼出先 4件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004d7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7084.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)
- 新版 呼出元 1件 [`00c5d910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d910.md) · 呼出先 4件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md) [`004baeec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004baeec.md) [`004d92b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004d9/004d92b4.md) [`00c5d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba328) · [`004ba344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba344) · [`004ba378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba378)
- 新版 [`004bc558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md#insn-004bc558) · [`004bc574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md#insn-004bc574) · [`004bc5a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bc4e0.md#insn-004bc5a8)

~~~diff
- 004ba328 ["INT_ADD", "register:40f0:8", ["const:4ba328:8", "const:4:8"]]
- 004ba328 ["CALL", null, ["callee:004bad54:8"]]
+ 004bc558 ["INT_ADD", "register:40f0:8", ["const:4bc558:8", "const:4:8"]]
+ 004bc558 ["CALL", null, ["callee:004bad54:8"]]
- 004ba328 bytes fff9ff97
+ 004bc558 bytes fff9ff97
- 004ba344 ["INT_ADD", "register:40f0:8", ["const:4ba344:8", "const:4:8"]]
- 004ba344 ["CALL", null, ["callee:00c5d870:8"]]
+ 004bc574 ["INT_ADD", "register:40f0:8", ["const:4bc574:8", "const:4:8"]]
+ 004bc574 ["CALL", null, ["callee:00c5d870:8"]]
- 004ba344 bytes 037f1e94
+ 004bc574 bytes bf841e94
- 004ba378 ["INT_ADD", "register:40f0:8", ["const:4ba378:8", "const:4:8"]]
- 004ba378 ["CALL", null, ["callee:004baeec:8"]]
+ 004bc5a8 ["INT_ADD", "register:40f0:8", ["const:4bc5a8:8", "const:4:8"]]
+ 004bc5a8 ["CALL", null, ["callee:004baeec:8"]]
- 004ba378 bytes 51faff97
+ 004bc5a8 bytes 51faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9bfcd1f6db7dac88a7f7d0449767c4ff"></a>

### [`004ba96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba96c.md) → [`004bcb9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bcb9c.md) _ZN5BotanlsERKNS_6BigIntEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md) [`00c5d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba96c.md#insn-004ba9cc)
- 新版 [`004bcbfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bcb9c.md#insn-004bcbfc)

~~~diff
- 004ba9cc ["INT_ADD", "register:40f0:8", ["const:4ba9cc:8", "const:4:8"]]
- 004ba9cc ["CALL", null, ["callee:00c5d870:8"]]
+ 004bcbfc ["INT_ADD", "register:40f0:8", ["const:4bcbfc:8", "const:4:8"]]
+ 004bcbfc ["CALL", null, ["callee:00c5d870:8"]]
- 004ba9cc bytes 617d1e94
+ 004bcbfc bytes 1d831e94
~~~


<a id="compare-ed2fc51afbcddcd78ada75d8e7271c7f"></a>

### [`004baabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baabc.md) → [`004bccec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bccec.md) _ZN5BotanrsERKNS_6BigIntEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a010.md) · 呼出先 3件 [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)
- 新版 呼出元 1件 [`00c5d930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d930.md) · 呼出先 3件 [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md) [`00c5d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baabc.md#insn-004bab98)
- 新版 [`004bcdc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bc/004bccec.md#insn-004bcdc8)

~~~diff
- 004bab98 ["INT_ADD", "register:40f0:8", ["const:4bab98:8", "const:4:8"]]
- 004bab98 ["CALL", null, ["callee:00c5d870:8"]]
+ 004bcdc8 ["INT_ADD", "register:40f0:8", ["const:4bcdc8:8", "const:4:8"]]
+ 004bcdc8 ["CALL", null, ["callee:00c5d870:8"]]
- 004bab98 bytes ee7c1e94
+ 004bcdc8 bytes aa821e94
~~~


<a id="compare-7f32e400e796ad824be46bb5bd6a5a42"></a>

### [`004bae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md) → [`004bd06c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd06c.md) _ZN5Botan6BigInt14random_integerERNS_21RandomNumberGeneratorERKS0_S4_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a030.md) · 呼出先 2件 [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) [`00c5a020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a020.md)
- 新版 呼出元 1件 [`00c5d950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d950.md) · 呼出先 2件 [`00c5d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d770.md) [`00c5d940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d940.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004baef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baef8) · [`004baf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baf08) · [`004baf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baf1c)
- 新版 [`004bd128`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd06c.md#insn-004bd128) · [`004bd138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd06c.md#insn-004bd138) · [`004bd14c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd06c.md#insn-004bd14c)

~~~diff
- 004baef8 ["INT_ADD", "register:40f0:8", ["const:4baef8:8", "const:4:8"]]
- 004baef8 ["CALL", null, ["callee:00c5d940:8"]]
+ 004bd128 ["INT_ADD", "register:40f0:8", ["const:4bd128:8", "const:4:8"]]
+ 004bd128 ["CALL", null, ["callee:00c5d940:8"]]
- 004baef8 bytes 4a7c1e94
+ 004bd128 bytes 06821e94
- 004baf08 ["INT_ADD", "register:40f0:8", ["const:4baf08:8", "const:4:8"]]
- 004baf08 ["CALL", null, ["callee:00c5d770:8"]]
+ 004bd138 ["INT_ADD", "register:40f0:8", ["const:4bd138:8", "const:4:8"]]
+ 004bd138 ["CALL", null, ["callee:00c5d770:8"]]
- 004baf08 bytes d27b1e94
+ 004bd138 bytes 8e811e94
- 004baf1c ["INT_ADD", "register:40f0:8", ["const:4baf1c:8", "const:4:8"]]
- 004baf1c ["CALL", null, ["callee:00c5d770:8"]]
+ 004bd14c ["INT_ADD", "register:40f0:8", ["const:4bd14c:8", "const:4:8"]]
+ 004bd14c ["CALL", null, ["callee:00c5d770:8"]]
- 004baf1c bytes cd7b1e94
+ 004bd14c bytes 89811e94
~~~


<a id="compare-bf9f039db3b7232f5f7138cf8ffadac0"></a>

### [`004baf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baf4c.md) → [`004bd17c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd17c.md) _ZN5Botan6BigIntC1Em

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 1件 [`00c5d570`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d570.md) · 呼出先 1件 [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004baf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baf4c.md#insn-004baf78)
- 新版 [`004bd1a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd17c.md#insn-004bd1a8)

~~~diff
- 004baf78 ["INT_ADD", "register:40f0:8", ["const:4baf78:8", "const:4:8"]]
- 004baf78 ["CALL", null, ["callee:00542ec0:8"]]
+ 004bd1a8 ["INT_ADD", "register:40f0:8", ["const:4bd1a8:8", "const:4:8"]]
+ 004bd1a8 ["CALL", null, ["callee:00542ec0:8"]]
- 004baf78 bytes 46170294
+ 004bd1a8 bytes 46170294
~~~


<a id="compare-cc9e4bb98f243905e89fbf539dc65cdb"></a>

### [`004bafa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bafa4.md) → [`004bd1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd1d4.md) _ZN5Botan6BigIntC1ENS0_4SignEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md) · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 1件 [`00c5d870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d870.md) · 呼出先 1件 [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bafe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bafa4.md#insn-004bafe8)
- 新版 [`004bd218`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd1d4.md#insn-004bd218)

~~~diff
- 004bafe8 ["INT_ADD", "register:40f0:8", ["const:4bafe8:8", "const:4:8"]]
- 004bafe8 ["CALL", null, ["callee:00542ec0:8"]]
+ 004bd218 ["INT_ADD", "register:40f0:8", ["const:4bd218:8", "const:4:8"]]
+ 004bd218 ["CALL", null, ["callee:00542ec0:8"]]
- 004bafe8 bytes 2a170294
+ 004bd218 bytes 2a170294
~~~


<a id="compare-69cf30e08666f6ceffff8d8e6c1c5ec6"></a>

### [`004bb010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb010.md) → [`004bd240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd240.md) _ZN5Botan6BigIntC2ERKS0_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)
- 新版 呼出元 1件 [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md) · 呼出先 1件 [`00545c7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545c7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb010.md#insn-004bb04c)
- 新版 [`004bd27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd240.md#insn-004bd27c)

~~~diff
- 004bb04c ["INT_ADD", "register:40f0:8", ["const:4bb04c:8", "const:4:8"]]
- 004bb04c ["CALL", null, ["callee:00545c7c:8"]]
+ 004bd27c ["INT_ADD", "register:40f0:8", ["const:4bd27c:8", "const:4:8"]]
+ 004bd27c ["CALL", null, ["callee:00545c7c:8"]]
- 004bb04c bytes 80220294
+ 004bd27c bytes 80220294
~~~


<a id="compare-263cb426e1061ca69f34d31eaf7ca2c6"></a>

### [`004bb364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb364.md) → [`004bd594`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd594.md) _ZN5Botan6BigIntC2ERNS_21RandomNumberGeneratorEmb

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a680.md) · 呼出先 1件 [`00c5a020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a020.md)
- 新版 呼出元 1件 [`00c5dfa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dfa0.md) · 呼出先 1件 [`00c5d940`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d940.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb364.md#insn-004bb384)
- 新版 [`004bd5b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd594.md#insn-004bd5b4)

~~~diff
- 004bb384 ["INT_ADD", "register:40f0:8", ["const:4bb384:8", "const:4:8"]]
- 004bb384 ["CALL", null, ["callee:00c5d940:8"]]
+ 004bd5b4 ["INT_ADD", "register:40f0:8", ["const:4bd5b4:8", "const:4:8"]]
+ 004bd5b4 ["CALL", null, ["callee:00c5d940:8"]]
- 004bb384 bytes 277b1e94
+ 004bd5b4 bytes e3801e94
~~~


<a id="compare-03f195c68884b38a6bb8bb0c1b3cad95"></a>

### [`004bb3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb3a8.md) → [`004bd5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd5d8.md) _ZNK5Botan6BigInt3cmpERKS0_b

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) · 呼出先 1件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md)
- 新版 呼出元 1件 [`00c5d770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d770.md) · 呼出先 1件 [`004bad54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ba/004bad54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb3a8.md#insn-004bb438)
- 新版 [`004bd668`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bd5d8.md#insn-004bd668)

~~~diff
- 004bb438 ["INT_ADD", "register:40f0:8", ["const:4bb438:8", "const:4:8"]]
- 004bb438 ["CALL", null, ["callee:004bad54:8"]]
+ 004bd668 ["INT_ADD", "register:40f0:8", ["const:4bd668:8", "const:4:8"]]
+ 004bd668 ["CALL", null, ["callee:004bad54:8"]]
- 004bb438 bytes bbf5ff97
+ 004bd668 bytes bbf5ff97
~~~


<a id="compare-ddb61aa263f4521b8dc1d88344f103ef"></a>

### [`004bb8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb8ec.md) → [`004bdb1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdb1c.md) _ZN5Botan6BigInt7set_bitEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00542ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb8ec.md#insn-004bb93c)
- 新版 [`004bdb6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdb1c.md#insn-004bdb6c)

~~~diff
- 004bb93c ["INT_ADD", "register:40f0:8", ["const:4bb93c:8", "const:4:8"]]
- 004bb93c ["CALL", null, ["callee:00542ec0:8"]]
+ 004bdb6c ["INT_ADD", "register:40f0:8", ["const:4bdb6c:8", "const:4:8"]]
+ 004bdb6c ["CALL", null, ["callee:00542ec0:8"]]
- 004bb93c bytes d5140294
+ 004bdb6c bytes d5140294
~~~


<a id="compare-23450a2c9ca127b6ac01e4eb41439229"></a>

### [`004bb99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb99c.md) → [`004bdbcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdbcc.md) _ZNK5Botan6BigIntngEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb99c.md#insn-004bb9b4)
- 新版 [`004bdbe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdbcc.md#insn-004bdbe4)

~~~diff
- 004bb9b4 ["INT_ADD", "register:40f0:8", ["const:4bb9b4:8", "const:4:8"]]
- 004bb9b4 ["CALL", null, ["callee:00c5d790:8"]]
+ 004bdbe4 ["INT_ADD", "register:40f0:8", ["const:4bdbe4:8", "const:4:8"]]
+ 004bdbe4 ["CALL", null, ["callee:00c5d790:8"]]
- 004bb9b4 bytes 2f791e94
+ 004bdbe4 bytes eb7e1e94
~~~


<a id="compare-46da7a6f9dff294e2024ca51e7b64046"></a>

### [`004bba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bba14.md) → [`004bdc44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdc44.md) _ZNK5Botan6BigInt3absEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d790.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bba14.md#insn-004bba2c)
- 新版 [`004bdc5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004bd/004bdc44.md#insn-004bdc5c)

~~~diff
- 004bba2c ["INT_ADD", "register:40f0:8", ["const:4bba2c:8", "const:4:8"]]
- 004bba2c ["CALL", null, ["callee:00c5d790:8"]]
+ 004bdc5c ["INT_ADD", "register:40f0:8", ["const:4bdc5c:8", "const:4:8"]]
+ 004bdc5c ["CALL", null, ["callee:00c5d790:8"]]
- 004bba2c bytes 11791e94
+ 004bdc5c bytes cd7e1e94
~~~


<a id="compare-147d34fc42993d82c443c717c87b5fb0"></a>

### [`004bc288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md) → [`004be4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be4b8.md) FUN_004be4b8

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004c386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c386c.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc2d4) · [`004bc2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc2e4) · [`004bc320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc320)
- 新版 [`004be504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be4b8.md#insn-004be504) · [`004be514`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be4b8.md#insn-004be514) · [`004be550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be4b8.md#insn-004be550)

~~~diff
- 004bc2d4 ["INT_ADD", "register:40f0:8", ["const:4bc2d4:8", "const:4:8"]]
- 004bc2d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004be504 ["INT_ADD", "register:40f0:8", ["const:4be504:8", "const:4:8"]]
+ 004be504 ["CALL", null, ["callee:00c5cb00:8"]]
- 004bc2d4 bytes c3731e94
+ 004be504 bytes 7f791e94
- 004bc2e4 ["INT_ADD", "register:40f0:8", ["const:4bc2e4:8", "const:4:8"]]
- 004bc2e4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004be514 ["INT_ADD", "register:40f0:8", ["const:4be514:8", "const:4:8"]]
+ 004be514 ["CALL", null, ["callee:00c5cb00:8"]]
- 004bc2e4 bytes bf731e94
+ 004be514 bytes 7b791e94
- 004bc320 ["INT_ADD", "register:40f0:8", ["const:4bc320:8", "const:4:8"]]
- 004bc320 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004be550 ["INT_ADD", "register:40f0:8", ["const:4be550:8", "const:4:8"]]
+ 004be550 ["CALL", null, ["callee:00c5cb00:8"]]
- 004bc320 bytes b0731e94
+ 004be550 bytes 6c791e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-412892388ace76fea1b4b8bcc67d5b7b"></a>

### [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) → [`004be6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md) _ZN5Botan11BlockCipher9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004bc5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004be818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc4f4) · [`004bc504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc504) · [`004bc540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc540)
- 新版 [`004be724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md#insn-004be724) · [`004be734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md#insn-004be734) · [`004be770`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md#insn-004be770)

~~~diff
- 004bc4f4 ["INT_ADD", "register:40f0:8", ["const:4bc4f4:8", "const:4:8"]]
- 004bc4f4 ["CALL", null, ["callee:00475ae0:8"]]
+ 004be724 ["INT_ADD", "register:40f0:8", ["const:4be724:8", "const:4:8"]]
+ 004be724 ["CALL", null, ["callee:00475ae0:8"]]
- 004bc4f4 bytes efdcfe97
+ 004be724 bytes efdcfe97
- 004bc504 ["INT_ADD", "register:40f0:8", ["const:4bc504:8", "const:4:8"]]
- 004bc504 ["CALL", null, ["callee:004be818:8"]]
+ 004be734 ["INT_ADD", "register:40f0:8", ["const:4be734:8", "const:4:8"]]
+ 004be734 ["CALL", null, ["callee:004be818:8"]]
- 004bc504 bytes 39000094
+ 004be734 bytes 39000094
- 004bc540 ["INT_ADD", "register:40f0:8", ["const:4bc540:8", "const:4:8"]]
- 004bc540 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004be770 ["INT_ADD", "register:40f0:8", ["const:4be770:8", "const:4:8"]]
+ 004be770 ["CALL", null, ["callee:00c5cb00:8"]]
- 004bc540 bytes 28731e94
+ 004be770 bytes e4781e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ca81ac12b65c4c0f9c1bba48465c604"></a>

### [`004bc5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md) → [`004be818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md) FUN_004be818

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a060.md)
- 新版 呼出元 1件 [`004be6b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be6b4.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5d980`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d980.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc638) · [`004bc64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc64c) · [`004bc668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc668)
- 新版 [`004be868`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md#insn-004be868) · [`004be87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md#insn-004be87c) · [`004be898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be818.md#insn-004be898)

~~~diff
- 004bc638 ["INT_ADD", "register:40f0:8", ["const:4bc638:8", "const:4:8"]]
- 004bc638 ["CALL", null, ["callee:0054331c:8"]]
+ 004be868 ["INT_ADD", "register:40f0:8", ["const:4be868:8", "const:4:8"]]
+ 004be868 ["CALL", null, ["callee:0054331c:8"]]
- 004bc638 bytes ad120294
+ 004be868 bytes ad120294
- 004bc64c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bc64c ["INT_ADD", "register:40f0:8", ["const:4bc64c:8", "const:4:8"]]
- 004bc64c ["CALLIND", null, ["register:0:8"]]
+ 004be87c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004be87c ["INT_ADD", "register:40f0:8", ["const:4be87c:8", "const:4:8"]]
+ 004be87c ["CALLIND", null, ["register:0:8"]]
- 004bc64c bytes 00013fd6
+ 004be87c bytes 00013fd6
- 004bc668 ["INT_ADD", "register:40f0:8", ["const:4bc668:8", "const:4:8"]]
- 004bc668 ["CALL", null, ["callee:00c5d980:8"]]
+ 004be898 ["INT_ADD", "register:40f0:8", ["const:4be898:8", "const:4:8"]]
+ 004be898 ["CALL", null, ["callee:00c5d980:8"]]
- 004bc668 bytes 7e761e94
+ 004be898 bytes 3a7c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a3a5fda10ad89b86724c486e7b5b26e"></a>

### [`004bca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bca50.md) → [`004bec80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bec80.md) _ZN5Botan8CBC_Mode5clearEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bca6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bca50.md#insn-004bca6c)
- 新版 [`004bec9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bec80.md#insn-004bec9c)

~~~diff
- 004bca6c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bca6c ["INT_ADD", "register:40f0:8", ["const:4bca6c:8", "const:4:8"]]
- 004bca6c ["CALLIND", null, ["register:0:8"]]
+ 004bec9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bec9c ["INT_ADD", "register:40f0:8", ["const:4bec9c:8", "const:4:8"]]
+ 004bec9c ["CALLIND", null, ["register:0:8"]]
- 004bca6c bytes 00013fd6
+ 004bec9c bytes 00013fd6
~~~


<a id="compare-4403f5d19bb691e858588e4d5a75dae1"></a>

### [`004bccec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md) → [`004bef1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bef1c.md) _ZNK5Botan8CBC_Mode18update_granularityEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bcd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md#insn-004bcd08) · [`004bcd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md#insn-004bcd1c)
- 新版 [`004bef38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bef1c.md#insn-004bef38) · [`004bef4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004bef1c.md#insn-004bef4c)

~~~diff
- 004bcd08 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bcd08 ["INT_ADD", "register:40f0:8", ["const:4bcd08:8", "const:4:8"]]
- 004bcd08 ["CALLIND", null, ["register:0:8"]]
+ 004bef38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bef38 ["INT_ADD", "register:40f0:8", ["const:4bef38:8", "const:4:8"]]
+ 004bef38 ["CALLIND", null, ["register:0:8"]]
- 004bcd08 bytes 00013fd6
+ 004bef38 bytes 00013fd6
- 004bcd1c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bcd1c ["INT_ADD", "register:40f0:8", ["const:4bcd1c:8", "const:4:8"]]
- 004bcd1c ["CALLIND", null, ["register:0:8"]]
+ 004bef4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bef4c ["INT_ADD", "register:40f0:8", ["const:4bef4c:8", "const:4:8"]]
+ 004bef4c ["CALLIND", null, ["register:0:8"]]
- 004bcd1c bytes 00013fd6
+ 004bef4c bytes 00013fd6
~~~


<a id="compare-ed90b144f6ddea19ca6c6a365a3c1ce6"></a>

### [`004be0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be0d8.md) → [`004c0308`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c0308.md) _ZN5Botan14CBC_Decryption5resetEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004be0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be0d8.md#insn-004be0fc)
- 新版 [`004c032c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c0/004c0308.md#insn-004c032c)

~~~diff
- 004be0fc ["INT_ADD", "register:40f0:8", ["const:4be0fc:8", "const:4:8"]]
- 004be0fc ["CALL", null, ["callee:00c5cce0:8"]]
+ 004c032c ["INT_ADD", "register:40f0:8", ["const:4c032c:8", "const:4:8"]]
+ 004c032c ["CALL", null, ["callee:00c5cce0:8"]]
- 004be0fc bytes b16c1e94
+ 004c032c bytes 6d721e94
~~~


<a id="compare-f144d8ed65adb8cd436dce349fe1dc0e"></a>

### [`004bee44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md) → [`004c1074`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1074.md) _ZN5Botan11string_joinERKNSt6__ndk16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEEc

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5d250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bee90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md#insn-004bee90) · [`004beeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md#insn-004beeb8)
- 新版 [`004c10c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1074.md#insn-004c10c0) · [`004c10e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1074.md#insn-004c10e8)

~~~diff
- 004bee90 ["INT_ADD", "register:40f0:8", ["const:4bee90:8", "const:4:8"]]
- 004bee90 ["CALL", null, ["callee:00c5d250:8"]]
+ 004c10c0 ["INT_ADD", "register:40f0:8", ["const:4c10c0:8", "const:4:8"]]
+ 004c10c0 ["CALL", null, ["callee:00c5d250:8"]]
- 004bee90 bytes a86a1e94
+ 004c10c0 bytes 64701e94
- 004beeb8 ["INT_ADD", "register:40f0:8", ["const:4beeb8:8", "const:4:8"]]
- 004beeb8 ["CALL", null, ["callee:00c5cbd0:8"]]
+ 004c10e8 ["INT_ADD", "register:40f0:8", ["const:4c10e8:8", "const:4:8"]]
+ 004c10e8 ["CALL", null, ["callee:00c5cbd0:8"]]
- 004beeb8 bytes fe681e94
+ 004c10e8 bytes ba6e1e94
~~~


<a id="compare-5f7d97d691fedc219b33eba031303907"></a>

### [`004bf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md) → [`004c1238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1238.md) _ZN5Botan5CPUID15bit_from_stringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004bf210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004c1440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1440.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf088) · [`004bf0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf0ec) · [`004bf138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf138)
- 新版 [`004c12b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1238.md#insn-004c12b8) · [`004c131c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1238.md#insn-004c131c) · [`004c1368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1238.md#insn-004c1368)

~~~diff
- 004bf088 ["INT_ADD", "register:40f0:8", ["const:4bf088:8", "const:4:8"]]
- 004bf088 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c12b8 ["INT_ADD", "register:40f0:8", ["const:4c12b8:8", "const:4:8"]]
+ 004c12b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 004bf088 bytes 4e681e94
+ 004c12b8 bytes 0a6e1e94
- 004bf0ec ["INT_ADD", "register:40f0:8", ["const:4bf0ec:8", "const:4:8"]]
- 004bf0ec ["CALL", null, ["callee:004c1440:8"]]
+ 004c131c ["INT_ADD", "register:40f0:8", ["const:4c131c:8", "const:4:8"]]
+ 004c131c ["CALL", null, ["callee:004c1440:8"]]
- 004bf0ec bytes 49000094
+ 004c131c bytes 49000094
- 004bf138 ["INT_ADD", "register:40f0:8", ["const:4bf138:8", "const:4:8"]]
- 004bf138 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c1368 ["INT_ADD", "register:40f0:8", ["const:4c1368:8", "const:4:8"]]
+ 004c1368 ["CALL", null, ["callee:00c5cae0:8"]]
- 004bf138 bytes 22681e94
+ 004c1368 bytes de6d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d129f72c0f0cec2316d496e87a5d8bb0"></a>

### [`004bf210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md) → [`004c1440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1440.md) FUN_004c1440

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004bf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md) · 呼出先 5件 [`00543d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543d30.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`004c1238`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1238.md) · 呼出先 5件 [`00545f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545f60.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf244) · [`004bf25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf25c) · [`004bf278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf278)
- 新版 [`004c1474`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1440.md#insn-004c1474) · [`004c148c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1440.md#insn-004c148c) · [`004c14a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1440.md#insn-004c14a8)

~~~diff
- 004bf244 ["INT_ADD", "register:40f0:8", ["const:4bf244:8", "const:4:8"]]
- 004bf244 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c1474 ["INT_ADD", "register:40f0:8", ["const:4c1474:8", "const:4:8"]]
+ 004c1474 ["CALL", null, ["callee:00c5cae0:8"]]
- 004bf244 bytes df671e94
+ 004c1474 bytes 9b6d1e94
- 004bf25c ["INT_ADD", "register:40f0:8", ["const:4bf25c:8", "const:4:8"]]
- 004bf25c ["CALL", null, ["callee:00c5cb90:8"]]
+ 004c148c ["INT_ADD", "register:40f0:8", ["const:4c148c:8", "const:4:8"]]
+ 004c148c ["CALL", null, ["callee:00c5cb90:8"]]
- 004bf25c bytes 05681e94
+ 004c148c bytes c16d1e94
- 004bf278 ["INT_ADD", "register:40f0:8", ["const:4bf278:8", "const:4:8"]]
- 004bf278 ["CALL", null, ["callee:00545f60:8"]]
+ 004c14a8 ["INT_ADD", "register:40f0:8", ["const:4c14a8:8", "const:4:8"]]
+ 004c14a8 ["CALL", null, ["callee:00545f60:8"]]
- 004bf278 bytes ae120294
+ 004c14a8 bytes ae120294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4610f5ee43d6a524a0a42ee605a684b"></a>

### [`004bf748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md) → [`004c1978`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1978.md) _ZNK5Botan8ECB_Mode18update_granularityEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md#insn-004bf764) · [`004bf778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md#insn-004bf778)
- 新版 [`004c1994`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1978.md#insn-004c1994) · [`004c19a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c1/004c1978.md#insn-004c19a8)

~~~diff
- 004bf764 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf764 ["INT_ADD", "register:40f0:8", ["const:4bf764:8", "const:4:8"]]
- 004bf764 ["CALLIND", null, ["register:0:8"]]
+ 004c1994 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1994 ["INT_ADD", "register:40f0:8", ["const:4c1994:8", "const:4:8"]]
+ 004c1994 ["CALLIND", null, ["register:0:8"]]
- 004bf764 bytes 00013fd6
+ 004c1994 bytes 00013fd6
- 004bf778 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf778 ["INT_ADD", "register:40f0:8", ["const:4bf778:8", "const:4:8"]]
- 004bf778 ["CALLIND", null, ["register:0:8"]]
+ 004c19a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c19a8 ["INT_ADD", "register:40f0:8", ["const:4c19a8:8", "const:4:8"]]
+ 004c19a8 ["CALLIND", null, ["register:0:8"]]
- 004bf778 bytes 00013fd6
+ 004c19a8 bytes 00013fd6
~~~


<a id="compare-6dd2c987e299b6dd6844eaa5493ac3cd"></a>

### [`004bffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md) → [`004c21e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c21e0.md) _ZN5Botan13EMSA_PKCS1v158raw_dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bffd0) · [`004bffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bffdc) · [`004bfff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bfff0)
- 新版 [`004c2200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c21e0.md#insn-004c2200) · [`004c220c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c21e0.md#insn-004c220c) · [`004c2220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c21e0.md#insn-004c2220)

~~~diff
- 004bffd0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bffd0 ["INT_ADD", "register:40f0:8", ["const:4bffd0:8", "const:4:8"]]
- 004bffd0 ["CALLIND", null, ["register:0:8"]]
+ 004c2200 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c2200 ["INT_ADD", "register:40f0:8", ["const:4c2200:8", "const:4:8"]]
+ 004c2200 ["CALLIND", null, ["register:0:8"]]
- 004bffd0 bytes 20013fd6
+ 004c2200 bytes 20013fd6
- 004bffdc ["INT_ADD", "register:40f0:8", ["const:4bffdc:8", "const:4:8"]]
- 004bffdc ["CALL", null, ["callee:004b5aa8:8"]]
+ 004c220c ["INT_ADD", "register:40f0:8", ["const:4c220c:8", "const:4:8"]]
+ 004c220c ["CALL", null, ["callee:004b5aa8:8"]]
- 004bffdc bytes 27ceff97
+ 004c220c bytes 27ceff97
- 004bfff0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bfff0 ["INT_ADD", "register:40f0:8", ["const:4bfff0:8", "const:4:8"]]
- 004bfff0 ["CALLIND", null, ["register:0:8"]]
+ 004c2220 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c2220 ["INT_ADD", "register:40f0:8", ["const:4c2220:8", "const:4:8"]]
+ 004c2220 ["CALLIND", null, ["register:0:8"]]
- 004bfff0 bytes 00013fd6
+ 004c2220 bytes 00013fd6
~~~


<a id="compare-cb0de2dca6f625f26427ab1416867fa5"></a>

### [`004c0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md) → [`004c2244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2244.md) FUN_004c2244

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c21b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md) · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)
- 新版 呼出元 1件 [`004c43e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c43e4.md) · 呼出先 1件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c0030) · [`004c003c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c003c) · [`004c0050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c0050)
- 新版 [`004c2260`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2244.md#insn-004c2260) · [`004c226c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2244.md#insn-004c226c) · [`004c2280`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2244.md#insn-004c2280)

~~~diff
- 004c0030 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c0030 ["INT_ADD", "register:40f0:8", ["const:4c0030:8", "const:4:8"]]
- 004c0030 ["CALLIND", null, ["register:0:8"]]
+ 004c2260 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c2260 ["INT_ADD", "register:40f0:8", ["const:4c2260:8", "const:4:8"]]
+ 004c2260 ["CALLIND", null, ["register:0:8"]]
- 004c0030 bytes 20013fd6
+ 004c2260 bytes 20013fd6
- 004c003c ["INT_ADD", "register:40f0:8", ["const:4c003c:8", "const:4:8"]]
- 004c003c ["CALL", null, ["callee:004b5aa8:8"]]
+ 004c226c ["INT_ADD", "register:40f0:8", ["const:4c226c:8", "const:4:8"]]
+ 004c226c ["CALL", null, ["callee:004b5aa8:8"]]
- 004c003c bytes 0fceff97
+ 004c226c bytes 0fceff97
- 004c0050 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c0050 ["INT_ADD", "register:40f0:8", ["const:4c0050:8", "const:4:8"]]
- 004c0050 ["CALLIND", null, ["register:0:8"]]
+ 004c2280 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c2280 ["INT_ADD", "register:40f0:8", ["const:4c2280:8", "const:4:8"]]
+ 004c2280 ["CALLIND", null, ["register:0:8"]]
- 004c0050 bytes 00013fd6
+ 004c2280 bytes 00013fd6
~~~


<a id="compare-46ad5cbeee24135386de36114dc95837"></a>

### [`004c0a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0a74.md) → [`004c2ca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2ca4.md) FUN_004c2ca4

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`004fff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md) [`008903c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00890/008903c4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0a74.md#insn-004c0ae0)
- 新版 [`004c2d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2ca4.md#insn-004c2d10)

~~~diff
- 004c0ae0 ["INT_ADD", "register:40f0:8", ["const:4c0ae0:8", "const:4:8"]]
- 004c0ae0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 004c2d10 ["INT_ADD", "register:40f0:8", ["const:4c2d10:8", "const:4:8"]]
+ 004c2d10 ["CALL", null, ["callee:00c5cca0:8"]]
- 004c0ae0 bytes 28621e94
+ 004c2d10 bytes e4671e94
~~~


<a id="compare-c9127040b87dbf2846e2838185e97e35"></a>

### [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) → [`004c2d54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md) FUN_004c2d54

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) [`004c286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a100.md)
- 新版 呼出元 2件 [`004c2728`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2728.md) [`004c4a9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c4/004c4a9c.md) · 呼出先 5件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5da20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b70) · [`004c0b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b7c) · [`004c0b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b8c)
- 新版 [`004c2da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md#insn-004c2da0) · [`004c2dac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md#insn-004c2dac) · [`004c2dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c2/004c2d54.md#insn-004c2dbc)

~~~diff
- 004c0b70 ["INT_ADD", "register:40f0:8", ["const:4c0b70:8", "const:4:8"]]
- 004c0b70 ["CALL", null, ["callee:0043e0c0:8"]]
+ 004c2da0 ["INT_ADD", "register:40f0:8", ["const:4c2da0:8", "const:4:8"]]
+ 004c2da0 ["CALL", null, ["callee:0043e0c0:8"]]
- 004c0b70 bytes c8ecfd97
+ 004c2da0 bytes c8ecfd97
- 004c0b7c ["INT_ADD", "register:40f0:8", ["const:4c0b7c:8", "const:4:8"]]
- 004c0b7c ["CALL", null, ["callee:00c5da20:8"]]
+ 004c2dac ["INT_ADD", "register:40f0:8", ["const:4c2dac:8", "const:4:8"]]
+ 004c2dac ["CALL", null, ["callee:00c5da20:8"]]
- 004c0b7c bytes 61651e94
+ 004c2dac bytes 1d6b1e94
- 004c0b8c ["INT_ADD", "register:40f0:8", ["const:4c0b8c:8", "const:4:8"]]
- 004c0b8c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004c2dbc ["INT_ADD", "register:40f0:8", ["const:4c2dbc:8", "const:4:8"]]
+ 004c2dbc ["CALL", null, ["callee:00c5cb00:8"]]
- 004c0b8c bytes 95611e94
+ 004c2dbc bytes 51671e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c54705ceb8b61b67bfeb118d03248ab"></a>

### [`004c0de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md) → [`004c3018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3018.md) FUN_004c3018

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`0052fab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0052f/0052fab0.md) [`005308d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00530/005308d4.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md#insn-004c0e04)
- 新版 [`004c3034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3018.md#insn-004c3034)

~~~diff
- 004c0e04 ["INT_ADD", "register:40f0:8", ["const:4c0e04:8", "const:4:8"]]
- 004c0e04 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004c3034 ["INT_ADD", "register:40f0:8", ["const:4c3034:8", "const:4:8"]]
+ 004c3034 ["CALL", null, ["callee:00c5cb00:8"]]
- 004c0e04 bytes f7601e94
+ 004c3034 bytes b3661e94
~~~


<a id="compare-0ecaf9b5109415e06404b87f710a0b61"></a>

### [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) → [`004c386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c386c.md) _ZN5Botan12HashFunction6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004bc288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md) [`004cba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) [`004cbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md) [`004cbe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md)
- 新版 呼出元 1件 [`00c5da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da40.md) · 呼出先 10件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`004be4b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004be/004be4b8.md) [`004cdccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdccc.md) [`004cde88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cde88.md) [`004ce03c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce03c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c1774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c1774) · [`004c177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c177c) · [`004c17b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c17b0)
- 新版 [`004c39a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c386c.md#insn-004c39a4) · [`004c39ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c386c.md#insn-004c39ac) · [`004c39e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c386c.md#insn-004c39e0)

~~~diff
- 004c1774 ["INT_ADD", "register:40f0:8", ["const:4c1774:8", "const:4:8"]]
- 004c1774 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c39a4 ["INT_ADD", "register:40f0:8", ["const:4c39a4:8", "const:4:8"]]
+ 004c39a4 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c1774 bytes 935e1e94
+ 004c39a4 bytes 4f641e94
- 004c177c ["INT_ADD", "register:40f0:8", ["const:4c177c:8", "const:4:8"]]
- 004c177c ["CALL", null, ["callee:004ce03c:8"]]
+ 004c39ac ["INT_ADD", "register:40f0:8", ["const:4c39ac:8", "const:4:8"]]
+ 004c39ac ["CALL", null, ["callee:004ce03c:8"]]
- 004c177c bytes a4290094
+ 004c39ac bytes a4290094
- 004c17b0 ["INT_ADD", "register:40f0:8", ["const:4c17b0:8", "const:4:8"]]
- 004c17b0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c39e0 ["INT_ADD", "register:40f0:8", ["const:4c39e0:8", "const:4:8"]]
+ 004c39e0 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c17b0 bytes 845e1e94
+ 004c39e0 bytes 40641e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3aa622f39ae0043722b7ab925a40e73"></a>

### [`004c18d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c18d0.md) → [`004c3b00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b00.md) _ZN5Botan17EMSA_PKCS1v15_Raw6updateEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c1908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c18d0.md#insn-004c1908)
- 新版 [`004c3b38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3b00.md#insn-004c3b38)

~~~diff
- 004c1908 ["INT_ADD", "register:40f0:8", ["const:4c1908:8", "const:4:8"]]
- 004c1908 ["CALL", null, ["callee:00542a8c:8"]]
+ 004c3b38 ["INT_ADD", "register:40f0:8", ["const:4c3b38:8", "const:4:8"]]
+ 004c3b38 ["CALL", null, ["callee:00542a8c:8"]]
- 004c1908 bytes d5fb0194
+ 004c3b38 bytes d5fb0194
~~~


<a id="compare-9dd2f18a516457c0963c2d5cf94c6911"></a>

### [`004c1c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md) → [`004c3e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3e50.md) _ZN5Botan4PSSR8raw_dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c40) · [`004c1c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c4c) · [`004c1c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c60)
- 新版 [`004c3e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3e50.md#insn-004c3e70) · [`004c3e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3e50.md#insn-004c3e7c) · [`004c3e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3e50.md#insn-004c3e90)

~~~diff
- 004c1c40 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c1c40 ["INT_ADD", "register:40f0:8", ["const:4c1c40:8", "const:4:8"]]
- 004c1c40 ["CALLIND", null, ["register:0:8"]]
+ 004c3e70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c3e70 ["INT_ADD", "register:40f0:8", ["const:4c3e70:8", "const:4:8"]]
+ 004c3e70 ["CALLIND", null, ["register:0:8"]]
- 004c1c40 bytes 20013fd6
+ 004c3e70 bytes 20013fd6
- 004c1c4c ["INT_ADD", "register:40f0:8", ["const:4c1c4c:8", "const:4:8"]]
- 004c1c4c ["CALL", null, ["callee:004b5aa8:8"]]
+ 004c3e7c ["INT_ADD", "register:40f0:8", ["const:4c3e7c:8", "const:4:8"]]
+ 004c3e7c ["CALL", null, ["callee:004b5aa8:8"]]
- 004c1c4c bytes 0bc7ff97
+ 004c3e7c bytes 0bc7ff97
- 004c1c60 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c1c60 ["INT_ADD", "register:40f0:8", ["const:4c1c60:8", "const:4:8"]]
- 004c1c60 ["CALLIND", null, ["register:0:8"]]
+ 004c3e90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c3e90 ["INT_ADD", "register:40f0:8", ["const:4c3e90:8", "const:4:8"]]
+ 004c3e90 ["CALLIND", null, ["register:0:8"]]
- 004c1c60 bytes 00013fd6
+ 004c3e90 bytes 00013fd6
~~~


<a id="compare-90a9687b00e3cabf42117a43b98b27ce"></a>

### [`004c365c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md) → [`004c588c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c588c.md) _ZN5Botan15Entropy_Sources10add_sourceENSt6__ndk110unique_ptrINS_14Entropy_SourceENS1_14default_deleteIS3_EEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a160.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00543fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c5da80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da80.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`005461e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/005461e8.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c36e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c36e0) · [`004c3718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c3718) · [`004c372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c372c)
- 新版 [`004c5910`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c588c.md#insn-004c5910) · [`004c5948`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c588c.md#insn-004c5948) · [`004c595c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c588c.md#insn-004c595c)

~~~diff
- 004c36e0 ["INT_ADD", "register:40f0:8", ["const:4c36e0:8", "const:4:8"]]
- 004c36e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c5910 ["INT_ADD", "register:40f0:8", ["const:4c5910:8", "const:4:8"]]
+ 004c5910 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c36e0 bytes b8561e94
+ 004c5910 bytes 745c1e94
- 004c3718 ["INT_ADD", "register:40f0:8", ["const:4c3718:8", "const:4:8"]]
- 004c3718 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004c5948 ["INT_ADD", "register:40f0:8", ["const:4c5948:8", "const:4:8"]]
+ 004c5948 ["CALL", null, ["callee:00c5cc50:8"]]
- 004c3718 bytes 06571e94
+ 004c5948 bytes c25c1e94
- 004c372c ["INT_ADD", "register:40f0:8", ["const:4c372c:8", "const:4:8"]]
- 004c372c ["CALL", null, ["callee:00c5cb00:8"]]
+ 004c595c ["INT_ADD", "register:40f0:8", ["const:4c595c:8", "const:4:8"]]
+ 004c595c ["CALL", null, ["callee:00c5cb00:8"]]
- 004c372c bytes ad561e94
+ 004c595c bytes 695c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-106b9ec7e7b7d21857b69c077cae18ea"></a>

### [`004c3754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md) → [`004c5984`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5984.md) _ZNK5Botan15Entropy_Sources15enabled_sourcesEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`004434fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/004434fc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c37f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c37f8) · [`004c3860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c3860) · [`004c38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c38a4)
- 新版 [`004c5a28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5984.md#insn-004c5a28) · [`004c5a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5984.md#insn-004c5a90) · [`004c5ad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5984.md#insn-004c5ad4)

~~~diff
- 004c37f8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c37f8 ["INT_ADD", "register:40f0:8", ["const:4c37f8:8", "const:4:8"]]
- 004c37f8 ["CALLIND", null, ["register:0:8"]]
+ 004c5a28 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c5a28 ["INT_ADD", "register:40f0:8", ["const:4c5a28:8", "const:4:8"]]
+ 004c5a28 ["CALLIND", null, ["register:0:8"]]
- 004c37f8 bytes 20013fd6
+ 004c5a28 bytes 20013fd6
- 004c3860 ["INT_ADD", "register:40f0:8", ["const:4c3860:8", "const:4:8"]]
- 004c3860 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004c5a90 ["INT_ADD", "register:40f0:8", ["const:4c5a90:8", "const:4:8"]]
+ 004c5a90 ["CALL", null, ["callee:00c5cae0:8"]]
- 004c3860 bytes 58561e94
+ 004c5a90 bytes 145c1e94
- 004c38a4 ["INT_ADD", "register:40f0:8", ["const:4c38a4:8", "const:4:8"]]
- 004c38a4 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004c5ad4 ["INT_ADD", "register:40f0:8", ["const:4c5ad4:8", "const:4:8"]]
+ 004c5ad4 ["CALL", null, ["callee:00c5cc50:8"]]
- 004c38a4 bytes a3561e94
+ 004c5ad4 bytes 5f5c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35f2755d6e6f64c1954f03ef72f7d420"></a>

### [`004c399c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md) → [`004c5bcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5bcc.md) _ZN5Botan15Entropy_Sources4pollERNS_21RandomNumberGeneratorEmNSt6__ndk16chrono8durationIxNS3_5ratioILl1ELl1000EEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d1d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d1d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c39c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c39c0) · [`004c39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c39f0) · [`004c3a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c3a00)
- 新版 [`004c5bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5bcc.md#insn-004c5bf0) · [`004c5c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5bcc.md#insn-004c5c20) · [`004c5c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5bcc.md#insn-004c5c30)

~~~diff
- 004c39c0 ["INT_ADD", "register:40f0:8", ["const:4c39c0:8", "const:4:8"]]
- 004c39c0 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004c5bf0 ["INT_ADD", "register:40f0:8", ["const:4c5bf0:8", "const:4:8"]]
+ 004c5bf0 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004c39c0 bytes bc571e94
+ 004c5bf0 bytes 785d1e94
- 004c39f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c39f0 ["INT_ADD", "register:40f0:8", ["const:4c39f0:8", "const:4:8"]]
- 004c39f0 ["CALLIND", null, ["register:0:8"]]
+ 004c5c20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c5c20 ["INT_ADD", "register:40f0:8", ["const:4c5c20:8", "const:4:8"]]
+ 004c5c20 ["CALLIND", null, ["register:0:8"]]
- 004c39f0 bytes 00013fd6
+ 004c5c20 bytes 00013fd6
- 004c3a00 ["INT_ADD", "register:40f0:8", ["const:4c3a00:8", "const:4:8"]]
- 004c3a00 ["CALL", null, ["callee:00c5d1d0:8"]]
+ 004c5c30 ["INT_ADD", "register:40f0:8", ["const:4c5c30:8", "const:4:8"]]
+ 004c5c30 ["CALL", null, ["callee:00c5d1d0:8"]]
- 004c3a00 bytes ac571e94
+ 004c5c30 bytes 685d1e94
~~~


<a id="compare-0741b4b6413c5179764262af91f11964"></a>

### [`004c3a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md) → [`004c5c70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5c70.md) _ZN5Botan15Entropy_Sources9poll_justERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3a9c) · [`004c3aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3aa8) · [`004c3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3ad4)
- 新版 [`004c5ccc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5c70.md#insn-004c5ccc) · [`004c5cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5c70.md#insn-004c5cd8) · [`004c5d04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5c70.md#insn-004c5d04)

~~~diff
- 004c3a9c ["INT_ADD", "register:40f0:8", ["const:4c3a9c:8", "const:4:8"]]
- 004c3a9c ["CALL", null, ["callee:00c5cca0:8"]]
+ 004c5ccc ["INT_ADD", "register:40f0:8", ["const:4c5ccc:8", "const:4:8"]]
+ 004c5ccc ["CALL", null, ["callee:00c5cca0:8"]]
- 004c3a9c bytes 39561e94
+ 004c5ccc bytes f55b1e94
- 004c3aa8 ["INT_ADD", "register:40f0:8", ["const:4c3aa8:8", "const:4:8"]]
- 004c3aa8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004c5cd8 ["INT_ADD", "register:40f0:8", ["const:4c5cd8:8", "const:4:8"]]
+ 004c5cd8 ["CALL", null, ["callee:00c5cb00:8"]]
- 004c3aa8 bytes ce551e94
+ 004c5cd8 bytes 8a5b1e94
- 004c3ad4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c3ad4 ["INT_ADD", "register:40f0:8", ["const:4c3ad4:8", "const:4:8"]]
- 004c3ad4 ["CALLIND", null, ["register:0:8"]]
+ 004c5d04 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c5d04 ["INT_ADD", "register:40f0:8", ["const:4c5d04:8", "const:4:8"]]
+ 004c5d04 ["CALLIND", null, ["register:0:8"]]
- 004c3ad4 bytes 20013fd6
+ 004c5d04 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a546778e2ad88c5b3f55d83a1fc3917f"></a>

### [`004c3bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3bc0.md) → [`004c5df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5df0.md) FUN_004c5df0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) [`0089e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089e/0089e834.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 3件 [`004fff1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ff/004fff1c.md) [`008a1010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a1/008a1010.md) [`008a23c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008a2/008a23c4.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3bc0.md#insn-004c3c2c)
- 新版 [`004c5e5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c5/004c5df0.md#insn-004c5e5c)

~~~diff
- 004c3c2c ["INT_ADD", "register:40f0:8", ["const:4c3c2c:8", "const:4:8"]]
- 004c3c2c ["CALL", null, ["callee:00c5cca0:8"]]
+ 004c5e5c ["INT_ADD", "register:40f0:8", ["const:4c5e5c:8", "const:4:8"]]
+ 004c5e5c ["CALL", null, ["callee:00c5cca0:8"]]
- 004c3c2c bytes d5551e94
+ 004c5e5c bytes 915b1e94
~~~


<a id="compare-ff319971149610f1cfedc420b851a6f9"></a>

### [`004c3e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3e30.md) → [`004c6060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6060.md) FUN_004c6060

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3e30.md#insn-004c3e7c)
- 新版 [`004c60ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6060.md#insn-004c60ac)

~~~diff
- 004c3e7c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c3e7c ["INT_ADD", "register:40f0:8", ["const:4c3e7c:8", "const:4:8"]]
- 004c3e7c ["CALLIND", null, ["register:0:8"]]
+ 004c60ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c60ac ["INT_ADD", "register:40f0:8", ["const:4c60ac:8", "const:4:8"]]
+ 004c60ac ["CALLIND", null, ["register:0:8"]]
- 004c3e7c bytes 00013fd6
+ 004c60ac bytes 00013fd6
~~~


<a id="compare-5afa92c63628bbee154974405d08c7ef"></a>

### [`004c420c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md) → [`004c643c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c643c.md) FUN_004c643c

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c3eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3eac.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004c60dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c60dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c4258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c420c.md#insn-004c4258)
- 新版 [`004c6488`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c643c.md#insn-004c6488)

~~~diff
- 004c4258 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c4258 ["INT_ADD", "register:40f0:8", ["const:4c4258:8", "const:4:8"]]
- 004c4258 ["CALLIND", null, ["register:0:8"]]
+ 004c6488 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6488 ["INT_ADD", "register:40f0:8", ["const:4c6488:8", "const:4:8"]]
+ 004c6488 ["CALLIND", null, ["register:0:8"]]
- 004c4258 bytes 00013fd6
+ 004c6488 bytes 00013fd6
~~~


<a id="compare-20d86ba7305cbb18a8afce4a0e7f7d01"></a>

### [`004c49e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md) → [`004c6c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c18.md) _ZN5Botan19StreamCipher_Filter5writeEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c4a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md#insn-004c4a2c) · [`004c4a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c4/004c49e8.md#insn-004c4a44)
- 新版 [`004c6c5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c18.md#insn-004c6c5c) · [`004c6c74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c6/004c6c18.md#insn-004c6c74)

~~~diff
- 004c4a2c ["COPY", "register:0:8", ["register:4048:8"]]
- 004c4a2c ["INT_ADD", "register:40f0:8", ["const:4c4a2c:8", "const:4:8"]]
- 004c4a2c ["CALLIND", null, ["register:0:8"]]
+ 004c6c5c ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c6c5c ["INT_ADD", "register:40f0:8", ["const:4c6c5c:8", "const:4:8"]]
+ 004c6c5c ["CALLIND", null, ["register:0:8"]]
- 004c4a2c bytes 20013fd6
+ 004c6c5c bytes 20013fd6
- 004c4a44 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c4a44 ["INT_ADD", "register:40f0:8", ["const:4c4a44:8", "const:4:8"]]
- 004c4a44 ["CALLIND", null, ["register:0:8"]]
+ 004c6c74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c6c74 ["INT_ADD", "register:40f0:8", ["const:4c6c74:8", "const:4:8"]]
+ 004c6c74 ["CALLIND", null, ["register:0:8"]]
- 004c4a44 bytes 00013fd6
+ 004c6c74 bytes 00013fd6
~~~


<a id="compare-d34ce7950f3a85f4ef5d9f5b79a297c3"></a>

### [`004c5b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md) → [`004c7d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7d30.md) _ZN5Botan15Buffered_Filter5writeEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a1e0.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5db00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db00.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c5b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5b60) · [`004c5bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5bac) · [`004c5bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c5/004c5b00.md#insn-004c5bc8)
- 新版 [`004c7d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7d30.md#insn-004c7d90) · [`004c7ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7d30.md#insn-004c7ddc) · [`004c7df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c7/004c7d30.md#insn-004c7df8)

~~~diff
- 004c5b60 ["INT_ADD", "register:40f0:8", ["const:4c5b60:8", "const:4:8"]]
- 004c5b60 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004c7d90 ["INT_ADD", "register:40f0:8", ["const:4c7d90:8", "const:4:8"]]
+ 004c7d90 ["CALL", null, ["callee:00c5cb90:8"]]
- 004c5b60 bytes c44d1e94
+ 004c7d90 bytes 80531e94
- 004c5bac ["COPY", "register:0:8", ["register:4040:8"]]
- 004c5bac ["INT_ADD", "register:40f0:8", ["const:4c5bac:8", "const:4:8"]]
- 004c5bac ["CALLIND", null, ["register:0:8"]]
+ 004c7ddc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c7ddc ["INT_ADD", "register:40f0:8", ["const:4c7ddc:8", "const:4:8"]]
+ 004c7ddc ["CALLIND", null, ["register:0:8"]]
- 004c5bac bytes 00013fd6
+ 004c7ddc bytes 00013fd6
- 004c5bc8 ["INT_ADD", "register:40f0:8", ["const:4c5bc8:8", "const:4:8"]]
- 004c5bc8 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004c7df8 ["INT_ADD", "register:40f0:8", ["const:4c7df8:8", "const:4:8"]]
+ 004c7df8 ["CALL", null, ["callee:00c5cb90:8"]]
- 004c5bc8 bytes aa4d1e94
+ 004c7df8 bytes 66531e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2b620968f663d36b45c3988c3ebd47b"></a>

### [`004c635c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md) → [`004c858c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c858c.md) _ZN5Botan18Cipher_Mode_Filter14buffered_blockEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a200.md) · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md)
- 新版 呼出元 1件 [`00c5db20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db20.md) · 呼出先 2件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00545960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00545/00545960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c638c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c638c) · [`004c63a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c63a4) · [`004c63c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c635c.md#insn-004c63c0)
- 新版 [`004c85bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c858c.md#insn-004c85bc) · [`004c85d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c858c.md#insn-004c85d4) · [`004c85f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c858c.md#insn-004c85f0)

~~~diff
- 004c638c ["INT_ADD", "register:40f0:8", ["const:4c638c:8", "const:4:8"]]
- 004c638c ["CALL", null, ["callee:00542a8c:8"]]
+ 004c85bc ["INT_ADD", "register:40f0:8", ["const:4c85bc:8", "const:4:8"]]
+ 004c85bc ["CALL", null, ["callee:00542a8c:8"]]
- 004c638c bytes 34e90194
+ 004c85bc bytes 34e90194
- 004c63a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c63a4 ["INT_ADD", "register:40f0:8", ["const:4c63a4:8", "const:4:8"]]
- 004c63a4 ["CALLIND", null, ["register:0:8"]]
+ 004c85d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c85d4 ["INT_ADD", "register:40f0:8", ["const:4c85d4:8", "const:4:8"]]
+ 004c85d4 ["CALLIND", null, ["register:0:8"]]
- 004c63a4 bytes 00013fd6
+ 004c85d4 bytes 00013fd6
- 004c63c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c63c0 ["INT_ADD", "register:40f0:8", ["const:4c63c0:8", "const:4:8"]]
- 004c63c0 ["CALLIND", null, ["register:0:8"]]
+ 004c85f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c85f0 ["INT_ADD", "register:40f0:8", ["const:4c85f0:8", "const:4:8"]]
+ 004c85f0 ["CALLIND", null, ["register:0:8"]]
- 004c63c0 bytes 00013fd6
+ 004c85f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0c4ca06a7f22e9346e6f6fdc60a6440"></a>

### [`004c6af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6af8.md) → [`004c8d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d28.md) _ZN5Botan15DataSink_StreamD0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a260.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5db80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6af8.md#insn-004c6b08)
- 新版 [`004c8d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d28.md#insn-004c8d38)

~~~diff
- 004c6b08 ["INT_ADD", "register:40f0:8", ["const:4c6b08:8", "const:4:8"]]
- 004c6b08 ["CALL", null, ["callee:00c5db80:8"]]
+ 004c8d38 ["INT_ADD", "register:40f0:8", ["const:4c8d38:8", "const:4:8"]]
+ 004c8d38 ["CALL", null, ["callee:00c5db80:8"]]
- 004c6b08 bytes d64d1e94
+ 004c8d38 bytes 92531e94
~~~


<a id="compare-4a87f8ce14214336f2ab62d476466ead"></a>

### [`004c6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md) → [`004c8d4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d4c.md) _ZN5Botan6Filter4sendEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a270.md) · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5db90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5db90.md) · 呼出先 2件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6b88) · [`004c6ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6ba4) · [`004c6bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6b1c.md#insn-004c6bf0)
- 新版 [`004c8db8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d4c.md#insn-004c8db8) · [`004c8dd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d4c.md#insn-004c8dd4) · [`004c8e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8d4c.md#insn-004c8e20)

~~~diff
- 004c6b88 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6b88 ["INT_ADD", "register:40f0:8", ["const:4c6b88:8", "const:4:8"]]
- 004c6b88 ["CALLIND", null, ["register:0:8"]]
+ 004c8db8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c8db8 ["INT_ADD", "register:40f0:8", ["const:4c8db8:8", "const:4:8"]]
+ 004c8db8 ["CALLIND", null, ["register:0:8"]]
- 004c6b88 bytes 00013fd6
+ 004c8db8 bytes 00013fd6
- 004c6ba4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6ba4 ["INT_ADD", "register:40f0:8", ["const:4c6ba4:8", "const:4:8"]]
- 004c6ba4 ["CALLIND", null, ["register:0:8"]]
+ 004c8dd4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c8dd4 ["INT_ADD", "register:40f0:8", ["const:4c8dd4:8", "const:4:8"]]
+ 004c8dd4 ["CALLIND", null, ["register:0:8"]]
- 004c6ba4 bytes 00013fd6
+ 004c8dd4 bytes 00013fd6
- 004c6bf0 ["INT_ADD", "register:40f0:8", ["const:4c6bf0:8", "const:4:8"]]
- 004c6bf0 ["CALL", null, ["callee:00542a8c:8"]]
+ 004c8e20 ["INT_ADD", "register:40f0:8", ["const:4c8e20:8", "const:4:8"]]
+ 004c8e20 ["CALL", null, ["callee:00542a8c:8"]]
- 004c6bf0 bytes 1be70194
+ 004c8e20 bytes 1be70194
~~~


<a id="compare-35eb414b4b1558710c3bff9d685fb279"></a>

### [`004c6c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md) → [`004c8e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8e84.md) _ZN5Botan6Filter7new_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a280.md) · 呼出先 1件 [`00c5a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a280.md)
- 新版 呼出元 1件 [`00c5dba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dba0.md) · 呼出先 1件 [`00c5dba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dba0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md#insn-004c6c6c) · [`004c6c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6c54.md#insn-004c6c9c)
- 新版 [`004c8e9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8e84.md#insn-004c8e9c) · [`004c8ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8e84.md#insn-004c8ecc)

~~~diff
- 004c6c6c ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6c6c ["INT_ADD", "register:40f0:8", ["const:4c6c6c:8", "const:4:8"]]
- 004c6c6c ["CALLIND", null, ["register:0:8"]]
+ 004c8e9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c8e9c ["INT_ADD", "register:40f0:8", ["const:4c8e9c:8", "const:4:8"]]
+ 004c8e9c ["CALLIND", null, ["register:0:8"]]
- 004c6c6c bytes 00013fd6
+ 004c8e9c bytes 00013fd6
- 004c6c9c ["INT_ADD", "register:40f0:8", ["const:4c6c9c:8", "const:4:8"]]
- 004c6c9c ["CALL", null, ["callee:00c5dba0:8"]]
+ 004c8ecc ["INT_ADD", "register:40f0:8", ["const:4c8ecc:8", "const:4:8"]]
+ 004c8ecc ["CALL", null, ["callee:00c5dba0:8"]]
- 004c6c9c bytes 794d1e94
+ 004c8ecc bytes 35531e94
~~~


<a id="compare-6f1f70a524e3c6a7f0a9df601fdba5bc"></a>

### [`004c6cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md) → [`004c8ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8ee4.md) _ZN5Botan6Filter10finish_msgEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a290.md) · 呼出先 1件 [`00c5a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a290.md)
- 新版 呼出元 1件 [`00c5dbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbb0.md) · 呼出先 1件 [`00c5dbb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c6ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md#insn-004c6ccc) · [`004c6cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c6/004c6cb4.md#insn-004c6cfc)
- 新版 [`004c8efc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8ee4.md#insn-004c8efc) · [`004c8f2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c8/004c8ee4.md#insn-004c8f2c)

~~~diff
- 004c6ccc ["COPY", "register:0:8", ["register:4040:8"]]
- 004c6ccc ["INT_ADD", "register:40f0:8", ["const:4c6ccc:8", "const:4:8"]]
- 004c6ccc ["CALLIND", null, ["register:0:8"]]
+ 004c8efc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c8efc ["INT_ADD", "register:40f0:8", ["const:4c8efc:8", "const:4:8"]]
+ 004c8efc ["CALLIND", null, ["register:0:8"]]
- 004c6ccc bytes 00013fd6
+ 004c8efc bytes 00013fd6
- 004c6cfc ["INT_ADD", "register:40f0:8", ["const:4c6cfc:8", "const:4:8"]]
- 004c6cfc ["CALL", null, ["callee:00c5dbb0:8"]]
+ 004c8f2c ["INT_ADD", "register:40f0:8", ["const:4c8f2c:8", "const:4:8"]]
+ 004c8f2c ["CALL", null, ["callee:00c5dbb0:8"]]
- 004c6cfc bytes 654d1e94
+ 004c8f2c bytes 21531e94
~~~


<a id="compare-a9c138743097b0ccb262bb0efd458de9"></a>

### [`004c7b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md) → [`004c9d48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9d48.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS_11OctetStringESB_NS_10Cipher_DirE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b34) · [`004c7b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b48) · [`004c7b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b18.md#insn-004c7b68)
- 新版 [`004c9d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9d48.md#insn-004c9d64) · [`004c9d78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9d48.md#insn-004c9d78) · [`004c9d98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9d48.md#insn-004c9d98)

~~~diff
- 004c7b34 ["INT_ADD", "register:40f0:8", ["const:4c7b34:8", "const:4:8"]]
- 004c7b34 ["CALL", null, ["callee:00c5dbc0:8"]]
+ 004c9d64 ["INT_ADD", "register:40f0:8", ["const:4c9d64:8", "const:4:8"]]
+ 004c9d64 ["CALL", null, ["callee:00c5dbc0:8"]]
- 004c7b34 bytes db491e94
+ 004c9d64 bytes 974f1e94
- 004c7b48 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7b48 ["INT_ADD", "register:40f0:8", ["const:4c7b48:8", "const:4:8"]]
- 004c7b48 ["CALLIND", null, ["register:0:8"]]
+ 004c9d78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c9d78 ["INT_ADD", "register:40f0:8", ["const:4c9d78:8", "const:4:8"]]
+ 004c9d78 ["CALLIND", null, ["register:0:8"]]
- 004c7b48 bytes 00013fd6
+ 004c9d78 bytes 00013fd6
- 004c7b68 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7b68 ["INT_ADD", "register:40f0:8", ["const:4c7b68:8", "const:4:8"]]
- 004c7b68 ["CALLIND", null, ["register:0:8"]]
+ 004c9d98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c9d98 ["INT_ADD", "register:40f0:8", ["const:4c9d98:8", "const:4:8"]]
+ 004c9d98 ["CALLIND", null, ["register:0:8"]]
- 004c7b68 bytes 00013fd6
+ 004c9d98 bytes 00013fd6
~~~


<a id="compare-014b2c8454576eb38ef440f1bd173775"></a>

### [`004c7b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md) → [`004c9db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9db0.md) _ZN5Botan10get_cipherERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS_11OctetStringENS_10Cipher_DirE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a2a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dbc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md#insn-004c7b94) · [`004c7ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7b80.md#insn-004c7ba8)
- 新版 [`004c9dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9db0.md#insn-004c9dc4) · [`004c9dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9db0.md#insn-004c9dd8)

~~~diff
- 004c7b94 ["INT_ADD", "register:40f0:8", ["const:4c7b94:8", "const:4:8"]]
- 004c7b94 ["CALL", null, ["callee:00c5dbc0:8"]]
+ 004c9dc4 ["INT_ADD", "register:40f0:8", ["const:4c9dc4:8", "const:4:8"]]
+ 004c9dc4 ["CALL", null, ["callee:00c5dbc0:8"]]
- 004c7b94 bytes c3491e94
+ 004c9dc4 bytes 7f4f1e94
- 004c7ba8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c7ba8 ["INT_ADD", "register:40f0:8", ["const:4c7ba8:8", "const:4:8"]]
- 004c7ba8 ["CALLIND", null, ["register:0:8"]]
+ 004c9dd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c9dd8 ["INT_ADD", "register:40f0:8", ["const:4c9dd8:8", "const:4:8"]]
+ 004c9dd8 ["CALLIND", null, ["register:0:8"]]
- 004c7ba8 bytes 00013fd6
+ 004c9dd8 bytes 00013fd6
~~~


<a id="compare-55e192939a74c1563386ae3d25b8ebf3"></a>

### [`004c7ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md) → [`004c9f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9f10.md) _ZNK5Botan11SecureQueue4peekEPhmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a330.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)
- 新版 呼出元 1件 [`00c5dc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc50.md) · 呼出先 1件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md#insn-004c7d78) · [`004c7dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7ce0.md#insn-004c7dd0)
- 新版 [`004c9fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9f10.md#insn-004c9fa8) · [`004ca000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c9/004c9f10.md#insn-004ca000)

~~~diff
- 004c7d78 ["INT_ADD", "register:40f0:8", ["const:4c7d78:8", "const:4:8"]]
- 004c7d78 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004c9fa8 ["INT_ADD", "register:40f0:8", ["const:4c9fa8:8", "const:4:8"]]
+ 004c9fa8 ["CALL", null, ["callee:00c5cb90:8"]]
- 004c7d78 bytes 3e451e94
+ 004c9fa8 bytes fa4a1e94
- 004c7dd0 ["INT_ADD", "register:40f0:8", ["const:4c7dd0:8", "const:4:8"]]
- 004c7dd0 ["CALL", null, ["callee:00c5cb90:8"]]
+ 004ca000 ["INT_ADD", "register:40f0:8", ["const:4ca000:8", "const:4:8"]]
+ 004ca000 ["CALL", null, ["callee:00c5cb90:8"]]
- 004c7dd0 bytes 28451e94
+ 004ca000 bytes e44a1e94
~~~


<a id="compare-1c6dd160ccccb62614ff1c0a44995f40"></a>

### [`004c7f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7f94.md) → [`004ca1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca1c4.md) FUN_004ca1c4

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7f94.md#insn-004c7fb0)
- 新版 [`004ca1e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca1c4.md#insn-004ca1e0)

~~~diff
- 004c7fb0 ["INT_ADD", "register:40f0:8", ["const:4c7fb0:8", "const:4:8"]]
- 004c7fb0 ["CALL", null, ["callee:00532d6c:8"]]
+ 004ca1e0 ["INT_ADD", "register:40f0:8", ["const:4ca1e0:8", "const:4:8"]]
+ 004ca1e0 ["CALL", null, ["callee:00532d6c:8"]]
- 004c7fb0 bytes e3a20194
+ 004ca1e0 bytes e3a20194
~~~


<a id="compare-65f1581a4bfaff92bd2d4c11598514fa"></a>

### [`004c7fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md) → [`004ca200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md) FUN_004ca200

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8b88.md) · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004cadb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cadb8.md) · 呼出先 2件 [`00532d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00532/00532d6c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c7ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c7ffc) · [`004c8004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c8004) · [`004c80b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c7/004c7fd0.md#insn-004c80b8)
- 新版 [`004ca22c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md#insn-004ca22c) · [`004ca234`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md#insn-004ca234) · [`004ca2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca200.md#insn-004ca2e8)

~~~diff
- 004c7ffc ["INT_ADD", "register:40f0:8", ["const:4c7ffc:8", "const:4:8"]]
- 004c7ffc ["CALL", null, ["callee:00532d6c:8"]]
+ 004ca22c ["INT_ADD", "register:40f0:8", ["const:4ca22c:8", "const:4:8"]]
+ 004ca22c ["CALL", null, ["callee:00532d6c:8"]]
- 004c7ffc bytes d0a20194
+ 004ca22c bytes d0a20194
- 004c8004 ["INT_ADD", "register:40f0:8", ["const:4c8004:8", "const:4:8"]]
- 004c8004 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ca234 ["INT_ADD", "register:40f0:8", ["const:4ca234:8", "const:4:8"]]
+ 004ca234 ["CALL", null, ["callee:00c5cb00:8"]]
- 004c8004 bytes 77441e94
+ 004ca234 bytes 334a1e94
- 004c80b8 ["INT_ADD", "register:40f0:8", ["const:4c80b8:8", "const:4:8"]]
- 004c80b8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ca2e8 ["INT_ADD", "register:40f0:8", ["const:4ca2e8:8", "const:4:8"]]
+ 004ca2e8 ["CALL", null, ["callee:00c5cb00:8"]]
- 004c80b8 bytes 4a441e94
+ 004ca2e8 bytes 064a1e94
~~~


<a id="compare-c314081b86b4e4b12113c4e3f44ffb58"></a>

### [`004c8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8480.md) → [`004ca6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6b0.md) FUN_004ca6b0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00544b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00546dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c849c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8480.md#insn-004c849c)
- 新版 [`004ca6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6b0.md#insn-004ca6cc)

~~~diff
- 004c849c ["INT_ADD", "register:40f0:8", ["const:4c849c:8", "const:4:8"]]
- 004c849c ["CALL", null, ["callee:00546dcc:8"]]
+ 004ca6cc ["INT_ADD", "register:40f0:8", ["const:4ca6cc:8", "const:4:8"]]
+ 004ca6cc ["CALL", null, ["callee:00546dcc:8"]]
- 004c849c bytes c0f10194
+ 004ca6cc bytes c0f10194
~~~


<a id="compare-1d85f89508aa165511414e30f993c213"></a>

### [`004c84bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md) → [`004ca6ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6ec.md) _ZN5Botan4PipeD2Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a360.md) · 呼出先 3件 [`00544b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)
- 新版 呼出元 1件 [`00c5dc80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc80.md) · 呼出先 3件 [`00546dcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546dcc.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c84d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md#insn-004c84d0) · [`004c84e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c84bc.md#insn-004c84e4)
- 新版 [`004ca700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6ec.md#insn-004ca700) · [`004ca714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca6ec.md#insn-004ca714)

~~~diff
- 004c84d0 ["INT_ADD", "register:40f0:8", ["const:4c84d0:8", "const:4:8"]]
- 004c84d0 ["CALL", null, ["callee:00c5dc70:8"]]
+ 004ca700 ["INT_ADD", "register:40f0:8", ["const:4ca700:8", "const:4:8"]]
+ 004ca700 ["CALL", null, ["callee:00c5dc70:8"]]
- 004c84d0 bytes a0471e94
+ 004ca700 bytes 5c4d1e94
- 004c84e4 ["INT_ADD", "register:40f0:8", ["const:4c84e4:8", "const:4:8"]]
- 004c84e4 ["CALL", null, ["callee:00546dcc:8"]]
+ 004ca714 ["INT_ADD", "register:40f0:8", ["const:4ca714:8", "const:4:8"]]
+ 004ca714 ["CALL", null, ["callee:00546dcc:8"]]
- 004c84e4 bytes aef10194
+ 004ca714 bytes aef10194
~~~


<a id="compare-4edb17b487920101ece576a70490c848"></a>

### [`004c8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8598.md) → [`004ca7c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca7c8.md) _ZN5Botan4PipeD0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a360.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5dc80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c85a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8598.md#insn-004c85a8)
- 新版 [`004ca7d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca7c8.md#insn-004ca7d8)

~~~diff
- 004c85a8 ["INT_ADD", "register:40f0:8", ["const:4c85a8:8", "const:4:8"]]
- 004c85a8 ["CALL", null, ["callee:00c5dc80:8"]]
+ 004ca7d8 ["INT_ADD", "register:40f0:8", ["const:4ca7d8:8", "const:4:8"]]
+ 004ca7d8 ["CALL", null, ["callee:00c5dc80:8"]]
- 004c85a8 bytes 6e471e94
+ 004ca7d8 bytes 2a4d1e94
~~~


<a id="compare-8ebce96d243785bf5d3f7da0e2b660d5"></a>

### [`004c85bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85bc.md) → [`004ca7ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca7ec.md) _ZN5Botan4Pipe5resetEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a350.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dc70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c85d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85bc.md#insn-004c85d0)
- 新版 [`004ca800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca7ec.md#insn-004ca800)

~~~diff
- 004c85d0 ["INT_ADD", "register:40f0:8", ["const:4c85d0:8", "const:4:8"]]
- 004c85d0 ["CALL", null, ["callee:00c5dc70:8"]]
+ 004ca800 ["INT_ADD", "register:40f0:8", ["const:4ca800:8", "const:4:8"]]
+ 004ca800 ["CALL", null, ["callee:00c5dc70:8"]]
- 004c85d0 bytes 60471e94
+ 004ca800 bytes 1c4d1e94
~~~


<a id="compare-de9d43462f03258c1c33545414ea16a1"></a>

### [`004c85e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85e8.md) → [`004ca818`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca818.md) _ZNK5Botan4Pipe11end_of_dataEv

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c85f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c85e8.md#insn-004c85f4)
- 新版 [`004ca824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004ca818.md#insn-004ca824)

~~~diff
- 004c85f4 ["INT_ADD", "register:40f0:8", ["const:4c85f4:8", "const:4:8"]]
- 004c85f4 ["CALL", null, ["callee:00c5dc90:8"]]
+ 004ca824 ["INT_ADD", "register:40f0:8", ["const:4ca824:8", "const:4:8"]]
+ 004ca824 ["CALL", null, ["callee:00c5dc90:8"]]
- 004c85f4 bytes 5f471e94
+ 004ca824 bytes 1b4d1e94
~~~


<a id="compare-c552cce0e990b7f6d157a2141a5f11f0"></a>

### [`004c889c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md) → [`004caacc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caacc.md) _ZN5Botan4Pipe11process_msgEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md) [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c88b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md#insn-004c88b8) · [`004c88c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c889c.md#insn-004c88c8)
- 新版 [`004caae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caacc.md#insn-004caae8) · [`004caaf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caacc.md#insn-004caaf8)

~~~diff
- 004c88b8 ["INT_ADD", "register:40f0:8", ["const:4c88b8:8", "const:4:8"]]
- 004c88b8 ["CALL", null, ["callee:00c5dca0:8"]]
+ 004caae8 ["INT_ADD", "register:40f0:8", ["const:4caae8:8", "const:4:8"]]
+ 004caae8 ["CALL", null, ["callee:00c5dca0:8"]]
- 004c88b8 bytes b2461e94
+ 004caae8 bytes 6e4c1e94
- 004c88c8 ["INT_ADD", "register:40f0:8", ["const:4c88c8:8", "const:4:8"]]
- 004c88c8 ["CALL", null, ["callee:00c5dcb0:8"]]
+ 004caaf8 ["INT_ADD", "register:40f0:8", ["const:4caaf8:8", "const:4:8"]]
+ 004caaf8 ["CALL", null, ["callee:00c5dcb0:8"]]
- 004c88c8 bytes b2461e94
+ 004caaf8 bytes 6e4c1e94
~~~


<a id="compare-505578e0f961430380b6d33f53ba0c8d"></a>

### [`004c8d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md) → [`004caf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf44.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk16vectorIhNS_16secure_allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md) [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md#insn-004c8d30) · [`004c8d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d14.md#insn-004c8d40)
- 新版 [`004caf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf44.md#insn-004caf60) · [`004caf70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf44.md#insn-004caf70)

~~~diff
- 004c8d30 ["INT_ADD", "register:40f0:8", ["const:4c8d30:8", "const:4:8"]]
- 004c8d30 ["CALL", null, ["callee:00c5dca0:8"]]
+ 004caf60 ["INT_ADD", "register:40f0:8", ["const:4caf60:8", "const:4:8"]]
+ 004caf60 ["CALL", null, ["callee:00c5dca0:8"]]
- 004c8d30 bytes 94451e94
+ 004caf60 bytes 504b1e94
- 004c8d40 ["INT_ADD", "register:40f0:8", ["const:4c8d40:8", "const:4:8"]]
- 004c8d40 ["CALL", null, ["callee:00c5dcb0:8"]]
+ 004caf70 ["INT_ADD", "register:40f0:8", ["const:4caf70:8", "const:4:8"]]
+ 004caf70 ["CALL", null, ["callee:00c5dcb0:8"]]
- 004c8d40 bytes 94451e94
+ 004caf70 bytes 504b1e94
~~~


<a id="compare-b7af04f75fda09ab961baab8f73aada6"></a>

### [`004c8d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md) → [`004caf88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf88.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk16vectorIhNS1_9allocatorIhEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md) [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md#insn-004c8d74) · [`004c8d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d58.md#insn-004c8d84)
- 新版 [`004cafa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf88.md#insn-004cafa4) · [`004cafb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004caf88.md#insn-004cafb4)

~~~diff
- 004c8d74 ["INT_ADD", "register:40f0:8", ["const:4c8d74:8", "const:4:8"]]
- 004c8d74 ["CALL", null, ["callee:00c5dca0:8"]]
+ 004cafa4 ["INT_ADD", "register:40f0:8", ["const:4cafa4:8", "const:4:8"]]
+ 004cafa4 ["CALL", null, ["callee:00c5dca0:8"]]
- 004c8d74 bytes 83451e94
+ 004cafa4 bytes 3f4b1e94
- 004c8d84 ["INT_ADD", "register:40f0:8", ["const:4c8d84:8", "const:4:8"]]
- 004c8d84 ["CALL", null, ["callee:00c5dcb0:8"]]
+ 004cafb4 ["INT_ADD", "register:40f0:8", ["const:4cafb4:8", "const:4:8"]]
+ 004cafb4 ["CALL", null, ["callee:00c5dcb0:8"]]
- 004c8d84 bytes 83451e94
+ 004cafb4 bytes 3f4b1e94
~~~


<a id="compare-3c9556e959c326a29d2ea67a28bdfdea"></a>

### [`004c8d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md) → [`004cafcc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cafcc.md) _ZN5Botan4Pipe11process_msgERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md) [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md#insn-004c8dc8) · [`004c8dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8d9c.md#insn-004c8dd8)
- 新版 [`004caff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cafcc.md#insn-004caff8) · [`004cb008`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ca/004cafcc.md#insn-004cb008)

~~~diff
- 004c8dc8 ["INT_ADD", "register:40f0:8", ["const:4c8dc8:8", "const:4:8"]]
- 004c8dc8 ["CALL", null, ["callee:00c5dca0:8"]]
+ 004caff8 ["INT_ADD", "register:40f0:8", ["const:4caff8:8", "const:4:8"]]
+ 004caff8 ["CALL", null, ["callee:00c5dca0:8"]]
- 004c8dc8 bytes 6e451e94
+ 004caff8 bytes 2a4b1e94
- 004c8dd8 ["INT_ADD", "register:40f0:8", ["const:4c8dd8:8", "const:4:8"]]
- 004c8dd8 ["CALL", null, ["callee:00c5dcb0:8"]]
+ 004cb008 ["INT_ADD", "register:40f0:8", ["const:4cb008:8", "const:4:8"]]
+ 004cb008 ["CALL", null, ["callee:00c5dcb0:8"]]
- 004c8dd8 bytes 6e451e94
+ 004cb008 bytes 2a4b1e94
~~~


<a id="compare-23cacd9d1a498678a464f8cacd781743"></a>

### [`004c8df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md) → [`004cb020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb020.md) _ZN5Botan4Pipe11process_msgERNS_10DataSourceE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a380.md) [`00c5a3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3a0.md) [`00c5a3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5dca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dca0.md) [`00c5dcc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcc0.md) [`00c5dcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c8e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md#insn-004c8e04) · [`004c8e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c8/004c8df0.md#insn-004c8e10)
- 新版 [`004cb034`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb020.md#insn-004cb034) · [`004cb040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cb020.md#insn-004cb040)

~~~diff
- 004c8e04 ["INT_ADD", "register:40f0:8", ["const:4c8e04:8", "const:4:8"]]
- 004c8e04 ["CALL", null, ["callee:00c5dca0:8"]]
+ 004cb034 ["INT_ADD", "register:40f0:8", ["const:4cb034:8", "const:4:8"]]
+ 004cb034 ["CALL", null, ["callee:00c5dca0:8"]]
- 004c8e04 bytes 5f451e94
+ 004cb034 bytes 1b4b1e94
- 004c8e10 ["INT_ADD", "register:40f0:8", ["const:4c8e10:8", "const:4:8"]]
- 004c8e10 ["CALL", null, ["callee:00c5dcf0:8"]]
+ 004cb040 ["INT_ADD", "register:40f0:8", ["const:4cb040:8", "const:4:8"]]
+ 004cb040 ["CALL", null, ["callee:00c5dcf0:8"]]
- 004c8e10 bytes 70451e94
+ 004cb040 bytes 2c4b1e94
~~~


<a id="compare-98ce8963a3a1b62790cb44dfa452c3eb"></a>

### [`004c9ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md) → [`004cbed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cbed0.md) _ZN5Botan4Pipe5writeEh

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a390.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5dcb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dcb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c9cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md#insn-004c9cc8) · [`004c9cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9ca0.md#insn-004c9cec)
- 新版 [`004cbef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cbed0.md#insn-004cbef8) · [`004cbf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cb/004cbed0.md#insn-004cbf1c)

~~~diff
- 004c9cc8 ["INT_ADD", "register:40f0:8", ["const:4c9cc8:8", "const:4:8"]]
- 004c9cc8 ["CALL", null, ["callee:00c5dcb0:8"]]
+ 004cbef8 ["INT_ADD", "register:40f0:8", ["const:4cbef8:8", "const:4:8"]]
+ 004cbef8 ["CALL", null, ["callee:00c5dcb0:8"]]
- 004c9cc8 bytes b2411e94
+ 004cbef8 bytes 6e471e94
- 004c9cec ["INT_ADD", "register:40f0:8", ["const:4c9cec:8", "const:4:8"]]
- 004c9cec ["CALL", null, ["callee:00c5cb30:8"]]
+ 004cbf1c ["INT_ADD", "register:40f0:8", ["const:4cbf1c:8", "const:4:8"]]
+ 004cbf1c ["CALL", null, ["callee:00c5cb30:8"]]
- 004c9cec bytes 493d1e94
+ 004cbf1c bytes 05431e94
~~~


<a id="compare-fea5a52cea89371d4e1a3e09aed41116"></a>

### [`004c9e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md) → [`004cc07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc07c.md) _ZN5Botan4Pipe8read_allEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md) [`00c5a3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a3f0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004b5aa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004b5/004b5aa8.md) [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc90.md) [`00c5dd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c9e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e74) · [`004c9e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e80) · [`004c9e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c9/004c9e4c.md#insn-004c9e94)
- 新版 [`004cc0a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc07c.md#insn-004cc0a4) · [`004cc0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc07c.md#insn-004cc0b0) · [`004cc0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc07c.md#insn-004cc0c4)

~~~diff
- 004c9e74 ["INT_ADD", "register:40f0:8", ["const:4c9e74:8", "const:4:8"]]
- 004c9e74 ["CALL", null, ["callee:00c5dc90:8"]]
+ 004cc0a4 ["INT_ADD", "register:40f0:8", ["const:4cc0a4:8", "const:4:8"]]
+ 004cc0a4 ["CALL", null, ["callee:00c5dc90:8"]]
- 004c9e74 bytes 3f411e94
+ 004cc0a4 bytes fb461e94
- 004c9e80 ["INT_ADD", "register:40f0:8", ["const:4c9e80:8", "const:4:8"]]
- 004c9e80 ["CALL", null, ["callee:004b5aa8:8"]]
+ 004cc0b0 ["INT_ADD", "register:40f0:8", ["const:4cc0b0:8", "const:4:8"]]
+ 004cc0b0 ["CALL", null, ["callee:004b5aa8:8"]]
- 004c9e80 bytes 7ea6ff97
+ 004cc0b0 bytes 7ea6ff97
- 004c9e94 ["INT_ADD", "register:40f0:8", ["const:4c9e94:8", "const:4:8"]]
- 004c9e94 ["CALL", null, ["callee:00c5dd10:8"]]
+ 004cc0c4 ["INT_ADD", "register:40f0:8", ["const:4cc0c4:8", "const:4:8"]]
+ 004cc0c4 ["CALL", null, ["callee:00c5dd10:8"]]
- 004c9e94 bytes 57411e94
+ 004cc0c4 bytes 13471e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-319f096ccc3938faf5c40fafbd332216"></a>

### [`004ca2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca2f8.md) → [`004cc528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc528.md) _ZN5Botan4Pipe15check_availableEm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ca310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca2f8.md#insn-004ca310)
- 新版 [`004cc540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc528.md#insn-004cc540)

~~~diff
- 004ca310 ["INT_ADD", "register:40f0:8", ["const:4ca310:8", "const:4:8"]]
- 004ca310 ["CALL", null, ["callee:00c5dc90:8"]]
+ 004cc540 ["INT_ADD", "register:40f0:8", ["const:4cc540:8", "const:4:8"]]
+ 004cc540 ["CALL", null, ["callee:00c5dc90:8"]]
- 004ca310 bytes 18401e94
+ 004cc540 bytes d4451e94
~~~


<a id="compare-227d19e4db00834d7b6e6b523cf1f4d9"></a>

### [`004ca328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca328.md) → [`004cc558`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc558.md) _ZN5Botan4Pipe19check_available_msgEmm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a370.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dc90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ca33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004ca328.md#insn-004ca33c)
- 新版 [`004cc56c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004cc558.md#insn-004cc56c)

~~~diff
- 004ca33c ["INT_ADD", "register:40f0:8", ["const:4ca33c:8", "const:4:8"]]
- 004ca33c ["CALL", null, ["callee:00c5dc90:8"]]
+ 004cc56c ["INT_ADD", "register:40f0:8", ["const:4cc56c:8", "const:4:8"]]
+ 004cc56c ["CALL", null, ["callee:00c5dc90:8"]]
- 004ca33c bytes 0d401e94
+ 004cc56c bytes c9451e94
~~~


<a id="compare-cc91432dfc887fb0a73b02596e598fee"></a>

### [`004caf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md) → [`004cd134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd134.md) FUN_004cd134

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5cab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cab0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004caf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf20) · [`004caf28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf28) · [`004caf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf04.md#insn-004caf30)
- 新版 [`004cd150`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd134.md#insn-004cd150) · [`004cd158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd134.md#insn-004cd158) · [`004cd160`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd134.md#insn-004cd160)

~~~diff
- 004caf20 ["INT_ADD", "register:40f0:8", ["const:4caf20:8", "const:4:8"]]
- 004caf20 ["CALL", null, ["callee:00c5cd20:8"]]
+ 004cd150 ["INT_ADD", "register:40f0:8", ["const:4cd150:8", "const:4:8"]]
+ 004cd150 ["CALL", null, ["callee:00c5cd20:8"]]
- 004caf20 bytes 38391e94
+ 004cd150 bytes f43e1e94
- 004caf28 ["INT_ADD", "register:40f0:8", ["const:4caf28:8", "const:4:8"]]
- 004caf28 ["CALL", null, ["callee:00c5cab0:8"]]
+ 004cd158 ["INT_ADD", "register:40f0:8", ["const:4cd158:8", "const:4:8"]]
+ 004cd158 ["CALL", null, ["callee:00c5cab0:8"]]
- 004caf28 bytes 9a381e94
+ 004cd158 bytes 563e1e94
- 004caf30 ["INT_ADD", "register:40f0:8", ["const:4caf30:8", "const:4:8"]]
- 004caf30 ["CALL", null, ["callee:00c5cd20:8"]]
+ 004cd160 ["INT_ADD", "register:40f0:8", ["const:4cd160:8", "const:4:8"]]
+ 004cd160 ["CALL", null, ["callee:00c5cd20:8"]]
- 004caf30 bytes 34391e94
+ 004cd160 bytes f03e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90a8bcdc5cf4c8685e496c5e1b9013a1"></a>

### [`004caf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md) → [`004cd188`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd188.md) FUN_004cd188

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cafa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafa4) · [`004cafb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafb8) · [`004cafc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004caf58.md#insn-004cafc0)
- 新版 [`004cd1d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd188.md#insn-004cd1d4) · [`004cd1e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd188.md#insn-004cd1e8) · [`004cd1f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd188.md#insn-004cd1f0)

~~~diff
- 004cafa4 ["INT_ADD", "register:40f0:8", ["const:4cafa4:8", "const:4:8"]]
- 004cafa4 ["CALL", null, ["callee:00c58950:8"]]
+ 004cd1d4 ["INT_ADD", "register:40f0:8", ["const:4cd1d4:8", "const:4:8"]]
+ 004cd1d4 ["CALL", null, ["callee:00c58950:8"]]
- 004cafa4 bytes 1f281e94
+ 004cd1d4 bytes df2d1e94
- 004cafb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cafb8 ["INT_ADD", "register:40f0:8", ["const:4cafb8:8", "const:4:8"]]
- 004cafb8 ["CALLIND", null, ["register:0:8"]]
+ 004cd1e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cd1e8 ["INT_ADD", "register:40f0:8", ["const:4cd1e8:8", "const:4:8"]]
+ 004cd1e8 ["CALLIND", null, ["register:0:8"]]
- 004cafb8 bytes 00013fd6
+ 004cd1e8 bytes 00013fd6
- 004cafc0 ["INT_ADD", "register:40f0:8", ["const:4cafc0:8", "const:4:8"]]
- 004cafc0 ["CALL", null, ["callee:00c5cad0:8"]]
+ 004cd1f0 ["INT_ADD", "register:40f0:8", ["const:4cd1f0:8", "const:4:8"]]
+ 004cd1f0 ["CALL", null, ["callee:00c5cad0:8"]]
- 004cafc0 bytes 7c381e94
+ 004cd1f0 bytes 383e1e94
~~~


<a id="compare-d1e75ef6dd7c78893038a9ef75047df3"></a>

### [`004cb2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2c4.md) → [`004cd4f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd4f4.md) _ZN5Botan13Threaded_ForkD0Ev

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a450.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5dd70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb2c4.md#insn-004cb2d4)
- 新版 [`004cd504`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd4f4.md#insn-004cd504)

~~~diff
- 004cb2d4 ["INT_ADD", "register:40f0:8", ["const:4cb2d4:8", "const:4:8"]]
- 004cb2d4 ["CALL", null, ["callee:00c5dd70:8"]]
+ 004cd504 ["INT_ADD", "register:40f0:8", ["const:4cd504:8", "const:4:8"]]
+ 004cd504 ["CALL", null, ["callee:00c5dd70:8"]]
- 004cb2d4 bytes 5f3c1e94
+ 004cd504 bytes 1b421e94
~~~


<a id="compare-94705fcd0eb4b9aabb2867355ed5210b"></a>

### [`004cb310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md) → [`004cd540`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd540.md) FUN_004cd540

採用 · 移動量 `+0x2230` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 5件 [`00544d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00544/00544d20.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`004ccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004ccf10.md) · 呼出先 5件 [`00546f50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00546/00546f50.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb354) · [`004cb3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb3a8) · [`004cb3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb310.md#insn-004cb3bc)
- 新版 [`004cd584`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd540.md#insn-004cd584) · [`004cd5d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd540.md#insn-004cd5d8) · [`004cd5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd540.md#insn-004cd5ec)

~~~diff
- 004cb354 ["INT_ADD", "register:40f0:8", ["const:4cb354:8", "const:4:8"]]
- 004cb354 ["CALL", null, ["callee:00c5cae0:8"]]
+ 004cd584 ["INT_ADD", "register:40f0:8", ["const:4cd584:8", "const:4:8"]]
+ 004cd584 ["CALL", null, ["callee:00c5cae0:8"]]
- 004cb354 bytes 9b371e94
+ 004cd584 bytes 573d1e94
- 004cb3a8 ["INT_ADD", "register:40f0:8", ["const:4cb3a8:8", "const:4:8"]]
- 004cb3a8 ["CALL", null, ["callee:00c58950:8"]]
+ 004cd5d8 ["INT_ADD", "register:40f0:8", ["const:4cd5d8:8", "const:4:8"]]
+ 004cd5d8 ["CALL", null, ["callee:00c58950:8"]]
- 004cb3a8 bytes 1e271e94
+ 004cd5d8 bytes de2c1e94
- 004cb3bc ["COPY", "register:0:8", ["register:4040:8"]]
- 004cb3bc ["INT_ADD", "register:40f0:8", ["const:4cb3bc:8", "const:4:8"]]
- 004cb3bc ["CALLIND", null, ["register:0:8"]]
+ 004cd5ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cd5ec ["INT_ADD", "register:40f0:8", ["const:4cd5ec:8", "const:4:8"]]
+ 004cd5ec ["CALLIND", null, ["register:0:8"]]
- 004cb3bc bytes 00013fd6
+ 004cd5ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee409b25e5a5c871cc7a6f9a17139fb3"></a>

### [`004cb418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md) → [`004cd648`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd648.md) _ZN5Botan13Threaded_Fork12thread_entryEPNS_6FilterE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cace0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ca/004cace0.md) · 呼出先 5件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)
- 新版 呼出元 1件 [`004ccf10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cc/004ccf10.md) · 呼出先 5件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb460) · [`004cb468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb468) · [`004cb47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb418.md#insn-004cb47c)
- 新版 [`004cd690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd648.md#insn-004cd690) · [`004cd698`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd648.md#insn-004cd698) · [`004cd6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd648.md#insn-004cd6ac)

~~~diff
- 004cb460 ["INT_ADD", "register:40f0:8", ["const:4cb460:8", "const:4:8"]]
- 004cb460 ["CALL", null, ["callee:00c5cfd0:8"]]
+ 004cd690 ["INT_ADD", "register:40f0:8", ["const:4cd690:8", "const:4:8"]]
+ 004cd690 ["CALL", null, ["callee:00c5cfd0:8"]]
- 004cb460 bytes 94381e94
+ 004cd690 bytes 503e1e94
- 004cb468 ["INT_ADD", "register:40f0:8", ["const:4cb468:8", "const:4:8"]]
- 004cb468 ["CALL", null, ["callee:00c5cd40:8"]]
+ 004cd698 ["INT_ADD", "register:40f0:8", ["const:4cd698:8", "const:4:8"]]
+ 004cd698 ["CALL", null, ["callee:00c5cd40:8"]]
- 004cb468 bytes ee371e94
+ 004cd698 bytes aa3d1e94
- 004cb47c ["INT_ADD", "register:40f0:8", ["const:4cb47c:8", "const:4:8"]]
- 004cb47c ["CALL", null, ["callee:00c5cd30:8"]]
+ 004cd6ac ["INT_ADD", "register:40f0:8", ["const:4cd6ac:8", "const:4:8"]]
+ 004cd6ac ["CALL", null, ["callee:00c5cd30:8"]]
- 004cb47c bytes e5371e94
+ 004cd6ac bytes a13d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd66dc4c60a6eb39b95880bf6fa9422d"></a>

### [`004cb670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md) → [`004cd8a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8a0.md) FUN_004cd8a0

採用 · 移動量 `+0x2230` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md#insn-004cb68c) · [`004cb6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb670.md#insn-004cb6ac)
- 新版 [`004cd8bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8a0.md#insn-004cd8bc) · [`004cd8dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8a0.md#insn-004cd8dc)

~~~diff
- 004cb68c ["INT_ADD", "register:40f0:8", ["const:4cb68c:8", "const:4:8"]]
- 004cb68c ["CALL", null, ["callee:00c58950:8"]]
+ 004cd8bc ["INT_ADD", "register:40f0:8", ["const:4cd8bc:8", "const:4:8"]]
+ 004cd8bc ["CALL", null, ["callee:00c58950:8"]]
- 004cb68c bytes 65261e94
+ 004cd8bc bytes 252c1e94
- 004cb6ac ["COPY", "register:0:8", ["register:4040:8"]]
- 004cb6ac ["INT_ADD", "register:40f0:8", ["const:4cb6ac:8", "const:4:8"]]
- 004cb6ac ["CALLIND", null, ["register:0:8"]]
+ 004cd8dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004cd8dc ["INT_ADD", "register:40f0:8", ["const:4cd8dc:8", "const:4:8"]]
+ 004cd8dc ["CALLIND", null, ["register:0:8"]]
- 004cb6ac bytes 00013fd6
+ 004cd8dc bytes 00013fd6
~~~


<a id="compare-d27aeb4c6e23420ce4e9e6c32ea2b623"></a>

### [`004cb6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md) → [`004cd8f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8f0.md) _ZN5Botan13Threaded_Fork4sendEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5a460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a460.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00542a8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00542/00542a8c.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5dd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb6f8) · [`004cb708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb708) · [`004cb8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb6c0.md#insn-004cb8d8)
- 新版 [`004cd928`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8f0.md#insn-004cd928) · [`004cd938`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8f0.md#insn-004cd938) · [`004cdb08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cd8f0.md#insn-004cdb08)

~~~diff
- 004cb6f8 ["INT_ADD", "register:40f0:8", ["const:4cb6f8:8", "const:4:8"]]
- 004cb6f8 ["CALL", null, ["callee:00c5dd80:8"]]
+ 004cd928 ["INT_ADD", "register:40f0:8", ["const:4cd928:8", "const:4:8"]]
+ 004cd928 ["CALL", null, ["callee:00c5dd80:8"]]
- 004cb6f8 bytes 5a3b1e94
+ 004cd928 bytes 16411e94
- 004cb708 ["INT_ADD", "register:40f0:8", ["const:4cb708:8", "const:4:8"]]
- 004cb708 ["CALL", null, ["callee:00c5dd80:8"]]
+ 004cd938 ["INT_ADD", "register:40f0:8", ["const:4cd938:8", "const:4:8"]]
+ 004cd938 ["CALL", null, ["callee:00c5dd80:8"]]
- 004cb708 bytes 563b1e94
+ 004cd938 bytes 12411e94
- 004cb8d8 ["INT_ADD", "register:40f0:8", ["const:4cb8d8:8", "const:4:8"]]
- 004cb8d8 ["CALL", null, ["callee:00542a8c:8"]]
+ 004cdb08 ["INT_ADD", "register:40f0:8", ["const:4cdb08:8", "const:4:8"]]
+ 004cdb08 ["CALL", null, ["callee:00542a8c:8"]]
- 004cb8d8 bytes e1d30194
+ 004cdb08 bytes e1d30194
~~~


<a id="compare-bb40687dc870efe73cb72296d8fbb744"></a>

### [`004cb930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md) → [`004cdb60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdb60.md) _ZN5Botan13Threaded_Fork20thread_delegate_workEPKhm

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a460.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)
- 新版 呼出元 1件 [`00c5dd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5dd80.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cd30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd30.md) [`00c5cd40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd40.md) [`00c5cfd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cfd0.md) [`00c5d0d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5d0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cb974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb974) · [`004cb98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb98c) · [`004cb9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cb930.md#insn-004cb9ac)
- 新版 [`004cdba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdb60.md#insn-004cdba4) · [`004cdbbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdb60.md#insn-004cdbbc) · [`004cdbdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004cd/004cdb60.md#insn-004cdbdc)

~~~diff
- 004cb974 ["INT_ADD", "register:40f0:8", ["const:4cb974:8", "const:4:8"]]
- 004cb974 ["CALL", null, ["callee:00c5cd30:8"]]
+ 004cdba4 ["INT_ADD", "register:40f0:8", ["const:4cdba4:8", "const:4:8"]]
+ 004cdba4 ["CALL", null, ["callee:00c5cd30:8"]]
- 004cb974 bytes a7361e94
+ 004cdba4 bytes 633c1e94
- 004cb98c ["INT_ADD", "register:40f0:8", ["const:4cb98c:8", "const:4:8"]]
- 004cb98c ["CALL", null, ["callee:00c5cd40:8"]]
+ 004cdbbc ["INT_ADD", "register:40f0:8", ["const:4cdbbc:8", "const:4:8"]]
+ 004cdbbc ["CALL", null, ["callee:00c5cd40:8"]]
- 004cb98c bytes a5361e94
+ 004cdbbc bytes 613c1e94
- 004cb9ac ["INT_ADD", "register:40f0:8", ["const:4cb9ac:8", "const:4:8"]]
- 004cb9ac ["CALL", null, ["callee:00c5cd40:8"]]
+ 004cdbdc ["INT_ADD", "register:40f0:8", ["const:4cdbdc:8", "const:4:8"]]
+ 004cdbdc ["CALL", null, ["callee:00c5cd40:8"]]
- 004cb9ac bytes 9d361e94
+ 004cdbdc bytes 593c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccc9a426c765355d6dfd113868ec887a"></a>

### [`004cc1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md) → [`004ce420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce420.md) _ZN5Botan12HashFunction9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x2230` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004cc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00475ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00475/00475ae0.md) [`004ce5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc280) · [`004cc290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc290) · [`004cc2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md#insn-004cc2cc)
- 新版 [`004ce4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce420.md#insn-004ce4b0) · [`004ce4c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce420.md#insn-004ce4c0) · [`004ce4fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce420.md#insn-004ce4fc)

~~~diff
- 004cc280 ["INT_ADD", "register:40f0:8", ["const:4cc280:8", "const:4:8"]]
- 004cc280 ["CALL", null, ["callee:00475ae0:8"]]
+ 004ce4b0 ["INT_ADD", "register:40f0:8", ["const:4ce4b0:8", "const:4:8"]]
+ 004ce4b0 ["CALL", null, ["callee:00475ae0:8"]]
- 004cc280 bytes 8c9dfe97
+ 004ce4b0 bytes 8c9dfe97
- 004cc290 ["INT_ADD", "register:40f0:8", ["const:4cc290:8", "const:4:8"]]
- 004cc290 ["CALL", null, ["callee:004ce5ec:8"]]
+ 004ce4c0 ["INT_ADD", "register:40f0:8", ["const:4ce4c0:8", "const:4:8"]]
+ 004ce4c0 ["CALL", null, ["callee:004ce5ec:8"]]
- 004cc290 bytes 4b000094
+ 004ce4c0 bytes 4b000094
- 004cc2cc ["INT_ADD", "register:40f0:8", ["const:4cc2cc:8", "const:4:8"]]
- 004cc2cc ["CALL", null, ["callee:00c5cb00:8"]]
+ 004ce4fc ["INT_ADD", "register:40f0:8", ["const:4ce4fc:8", "const:4:8"]]
+ 004ce4fc ["CALL", null, ["callee:00c5cb00:8"]]
- 004cc2cc bytes c5331e94
+ 004ce4fc bytes 81391e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e3a5fd9cb784a3790bfd6688f907969a"></a>

### [`004cc3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md) → [`004ce5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md) FUN_004ce5ec

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004cc1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc1f0.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md)
- 新版 呼出元 1件 [`004ce420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce420.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`0054331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00543/0054331c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5da40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5d/00c5da40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc40c) · [`004cc420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc420) · [`004cc43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc3bc.md#insn-004cc43c)
- 新版 [`004ce63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md#insn-004ce63c) · [`004ce650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md#insn-004ce650) · [`004ce66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce5ec.md#insn-004ce66c)

~~~diff
- 004cc40c ["INT_ADD", "register:40f0:8", ["const:4cc40c:8", "const:4:8"]]
- 004cc40c ["CALL", null, ["callee:0054331c:8"]]
+ 004ce63c ["INT_ADD", "register:40f0:8", ["const:4ce63c:8", "const:4:8"]]
+ 004ce63c ["CALL", null, ["callee:0054331c:8"]]
- 004cc40c bytes 38d30194
+ 004ce63c bytes 38d30194
- 004cc420 ["COPY", "register:0:8", ["register:4040:8"]]
- 004cc420 ["INT_ADD", "register:40f0:8", ["const:4cc420:8", "const:4:8"]]
- 004cc420 ["CALLIND", null, ["register:0:8"]]
+ 004ce650 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004ce650 ["INT_ADD", "register:40f0:8", ["const:4ce650:8", "const:4:8"]]
+ 004ce650 ["CALLIND", null, ["register:0:8"]]
- 004cc420 bytes 00013fd6
+ 004ce650 bytes 00013fd6
- 004cc43c ["INT_ADD", "register:40f0:8", ["const:4cc43c:8", "const:4:8"]]
- 004cc43c ["CALL", null, ["callee:00c5da40:8"]]
+ 004ce66c ["INT_ADD", "register:40f0:8", ["const:4ce66c:8", "const:4:8"]]
+ 004ce66c ["CALL", null, ["callee:00c5da40:8"]]
- 004cc43c bytes 39371e94
+ 004ce66c bytes f53c1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d57ad5a55b40f7d515ea060895ff656"></a>

### [`004cc4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md) → [`004ce72c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce72c.md) FUN_004ce72c

採用 · 移動量 `+0x2230` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c0f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0f54.md) · 呼出先 3件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`004c3184`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004c3/004c3184.md) · 呼出先 3件 [`004a19cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004a1/004a19cc.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004cc52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc52c) · [`004cc544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc544) · [`004cc560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cc/004cc4fc.md#insn-004cc560)
- 新版 [`004ce75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce72c.md#insn-004ce75c) · [`004ce774`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce72c.md#insn-004ce774) · [`004ce790`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/004ce/004ce72c.md#insn-004ce790)

~~~diff
- 004cc52c ["INT_ADD", "register:40f0:8", ["const:4cc52c:8", "const:4:8"]]
- 004cc52c ["CALL", null, ["callee:00c5cae0:8"]]
+ 004ce75c ["INT_ADD", "register:40f0:8", ["const:4ce75c:8", "const:4:8"]]
+ 004ce75c ["CALL", null, ["callee:00c5cae0:8"]]
- 004cc52c bytes 25331e94
+ 004ce75c bytes e1381e94
- 004cc544 ["INT_ADD", "register:40f0:8", ["const:4cc544:8", "const:4:8"]]
- 004cc544 ["CALL", null, ["callee:00c5cc50:8"]]
+ 004ce774 ["INT_ADD", "register:40f0:8", ["const:4ce774:8", "const:4:8"]]
+ 004ce774 ["CALL", null, ["callee:00c5cc50:8"]]
- 004cc544 bytes 7b331e94
+ 004ce774 bytes 37391e94
- 004cc560 ["INT_ADD", "register:40f0:8", ["const:4cc560:8", "const:4:8"]]
- 004cc560 ["CALL", null, ["callee:004a19cc:8"]]
+ 004ce790 ["INT_ADD", "register:40f0:8", ["const:4ce790:8", "const:4:8"]]
+ 004ce790 ["CALL", null, ["callee:004a19cc:8"]]
- 004cc560 bytes 8f4cff97
+ 004ce790 bytes 8f4cff97
~~~


