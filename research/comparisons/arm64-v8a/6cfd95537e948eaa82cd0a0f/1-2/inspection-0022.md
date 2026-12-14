# v16.0.4 → v16.1.0 · 要調査の変更候補 (22)

[一覧の目次](README.md)

<a id="compare-0d4f33aa86b649a171c5bec52ada7eb8"></a>

### [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) → [`009f6e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md) FUN_009f6e2c

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) [`009f3d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`009f6e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 3件 [`009f6e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md) [`009f6e78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e78.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d50) · [`009f3d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d5c) · [`009f3d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d64)
- 新版 [`009f6e4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md#insn-009f6e4c) · [`009f6e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md#insn-009f6e58) · [`009f6e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f6e2c.md#insn-009f6e60)

~~~diff
- 009f3d50 ["INT_ADD", "register:40f0:8", ["const:9f3d50:8", "const:4:8"]]
- 009f3d50 ["CALL", null, ["local:b0:8"]]
+ 009f6e4c ["INT_ADD", "register:40f0:8", ["const:9f6e4c:8", "const:4:8"]]
+ 009f6e4c ["CALL", null, ["local:b0:8"]]
- 009f3d50 bytes f8ffff97
+ 009f6e4c bytes f8ffff97
- 009f3d5c ["INT_ADD", "register:40f0:8", ["const:9f3d5c:8", "const:4:8"]]
- 009f3d5c ["CALL", null, ["local:b0:8"]]
+ 009f6e58 ["INT_ADD", "register:40f0:8", ["const:9f6e58:8", "const:4:8"]]
+ 009f6e58 ["CALL", null, ["local:b0:8"]]
- 009f3d5c bytes f5ffff97
+ 009f6e58 bytes f5ffff97
- 009f3d64 ["INT_ADD", "register:40f0:8", ["const:9f3d64:8", "const:4:8"]]
- 009f3d64 ["CALL", null, ["callee:009f6e78:8"]]
+ 009f6e60 ["INT_ADD", "register:40f0:8", ["const:9f6e60:8", "const:4:8"]]
+ 009f6e60 ["CALL", null, ["callee:009f6e78:8"]]
- 009f3d64 bytes 06000094
+ 009f6e60 bytes 06000094
~~~


<a id="compare-039b88cd4241281e51971a3d414f4d98"></a>

### [`009f4b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b1c.md) → [`009f7c18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7c18.md) FUN_009f7c18

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009f7bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7bc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b1c.md#insn-009f4b44)
- 新版 [`009f7c40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7c18.md#insn-009f7c40)

~~~diff
- 009f4b44 ["INT_ADD", "register:40f0:8", ["const:9f4b44:8", "const:4:8"]]
- 009f4b44 ["CALL", null, ["callee:009f7bc8:8"]]
+ 009f7c40 ["INT_ADD", "register:40f0:8", ["const:9f7c40:8", "const:4:8"]]
+ 009f7c40 ["CALL", null, ["callee:009f7bc8:8"]]
- 009f4b44 bytes e2ffff97
+ 009f7c40 bytes e2ffff97
~~~


<a id="compare-dc33559392d333395b1f37d25d39c655"></a>

### [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) → [`009f7cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md) FUN_009f7cf8

採用 · 移動量 `+0x30fc` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f2ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2ce0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 5件 [`009f5198`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5198.md) [`009f5ddc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f5/009f5ddc.md) [`009f62b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f6/009f62b0.md) [`009f7cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md) [`009f8fb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f8/009f8fb4.md) · 呼出先 3件 [`009f7c60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7c60.md) [`009f7cf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c1c) · [`009f4c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c28) · [`009f4c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c34)
- 新版 [`009f7d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md#insn-009f7d18) · [`009f7d24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md#insn-009f7d24) · [`009f7d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009f7/009f7cf8.md#insn-009f7d30)

~~~diff
- 009f4c1c ["INT_ADD", "register:40f0:8", ["const:9f4c1c:8", "const:4:8"]]
- 009f4c1c ["CALL", null, ["local:b0:8"]]
+ 009f7d18 ["INT_ADD", "register:40f0:8", ["const:9f7d18:8", "const:4:8"]]
+ 009f7d18 ["CALL", null, ["local:b0:8"]]
- 009f4c1c bytes f8ffff97
+ 009f7d18 bytes f8ffff97
- 009f4c28 ["INT_ADD", "register:40f0:8", ["const:9f4c28:8", "const:4:8"]]
- 009f4c28 ["CALL", null, ["local:b0:8"]]
+ 009f7d24 ["INT_ADD", "register:40f0:8", ["const:9f7d24:8", "const:4:8"]]
+ 009f7d24 ["CALL", null, ["local:b0:8"]]
- 009f4c28 bytes f5ffff97
+ 009f7d24 bytes f5ffff97
- 009f4c34 ["INT_ADD", "register:40f0:8", ["const:9f4c34:8", "const:4:8"]]
- 009f4c34 ["CALL", null, ["callee:009f7c60:8"]]
+ 009f7d30 ["INT_ADD", "register:40f0:8", ["const:9f7d30:8", "const:4:8"]]
+ 009f7d30 ["CALL", null, ["callee:009f7c60:8"]]
- 009f4c34 bytes ccffff97
+ 009f7d30 bytes ccffff97
~~~


<a id="compare-5a94d27bfbf4979d159f69abf8f776ed"></a>

### [`009fb078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md) → [`009fe180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe180.md) FUN_009fe180

採用 · 移動量 `+0x3108` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a00774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md) · 呼出先 6件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md) [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`00a038bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a038bc.md) · 呼出先 6件 [`00854db4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00854/00854db4.md) [`009e3d28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e3/009e3d28.md) [`009e73f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009e7/009e73f8.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fb0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0a4) · [`009fb0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0b4) · [`009fb0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0d0)
- 新版 [`009fe1ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe180.md#insn-009fe1ac) · [`009fe1bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe180.md#insn-009fe1bc) · [`009fe1d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe180.md#insn-009fe1d8)

~~~diff
- 009fb0a4 ["INT_ADD", "register:40f0:8", ["const:9fb0a4:8", "const:4:8"]]
- 009fb0a4 ["CALL", null, ["callee:00854db4:8"]]
+ 009fe1ac ["INT_ADD", "register:40f0:8", ["const:9fe1ac:8", "const:4:8"]]
+ 009fe1ac ["CALL", null, ["callee:00854db4:8"]]
- 009fb0a4 bytes 6c5df997
+ 009fe1ac bytes 025bf997
- 009fb0b4 ["INT_ADD", "register:40f0:8", ["const:9fb0b4:8", "const:4:8"]]
- 009fb0b4 ["CALL", null, ["callee:009e73f8:8"]]
+ 009fe1bc ["INT_ADD", "register:40f0:8", ["const:9fe1bc:8", "const:4:8"]]
+ 009fe1bc ["CALL", null, ["callee:009e73f8:8"]]
- 009fb0b4 bytes 92a4ff97
+ 009fe1bc bytes 8fa4ff97
- 009fb0d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009fb0d0 ["INT_ADD", "register:40f0:8", ["const:9fb0d0:8", "const:4:8"]]
- 009fb0d0 ["CALLIND", null, ["register:0:8"]]
+ 009fe1d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009fe1d8 ["INT_ADD", "register:40f0:8", ["const:9fe1d8:8", "const:4:8"]]
+ 009fe1d8 ["CALLIND", null, ["register:0:8"]]
- 009fb0d0 bytes 00013fd6
+ 009fe1d8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e84363bb856bb06fad3a8d6753c2593"></a>

### [`00a00724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00724.md) → [`00a0386c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a0386c.md) FUN_00a0386c

採用 · 移動量 `+0x3148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009fb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb248.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`009fe350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009fe/009fe350.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a00760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00724.md#insn-00a00760)
- 新版 [`00a038a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a03/00a0386c.md#insn-00a038a8)

~~~diff
- 00a00760 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a00760 ["INT_ADD", "register:40f0:8", ["const:a00760:8", "const:4:8"]]
- 00a00760 ["CALLIND", null, ["register:0:8"]]
+ 00a038a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a038a8 ["INT_ADD", "register:40f0:8", ["const:a038a8:8", "const:4:8"]]
+ 00a038a8 ["CALLIND", null, ["register:0:8"]]
- 00a00760 bytes 00013fd6
+ 00a038a8 bytes 00013fd6
~~~


<a id="compare-48356258ee0403bb29c94423499c2f2c"></a>

### [`00a04cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04cdc.md) → [`00a07e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07e68.md) FUN_00a07e68

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a03f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a070dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a070dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a04d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04cdc.md#insn-00a04d18)
- 新版 [`00a07ea4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a07e68.md#insn-00a07ea4)

~~~diff
- 00a04d18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a04d18 ["INT_ADD", "register:40f0:8", ["const:a04d18:8", "const:4:8"]]
- 00a04d18 ["CALLIND", null, ["register:0:8"]]
+ 00a07ea4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a07ea4 ["INT_ADD", "register:40f0:8", ["const:a07ea4:8", "const:4:8"]]
+ 00a07ea4 ["CALLIND", null, ["register:0:8"]]
- 00a04d18 bytes 00013fd6
+ 00a07ea4 bytes 00013fd6
~~~


<a id="compare-05fc5c3d2ad004888bc161409e605edb"></a>

### [`00a0501c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a0501c.md) → [`00a081a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a081a8.md) FUN_00a081a8

採用 · 移動量 `+0x318c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a03f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a070dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a07/00a070dc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a05058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a0501c.md#insn-00a05058)
- 新版 [`00a081e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a08/00a081a8.md#insn-00a081e4)

~~~diff
- 00a05058 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a05058 ["INT_ADD", "register:40f0:8", ["const:a05058:8", "const:4:8"]]
- 00a05058 ["CALLIND", null, ["register:0:8"]]
+ 00a081e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a081e4 ["INT_ADD", "register:40f0:8", ["const:a081e4:8", "const:4:8"]]
+ 00a081e4 ["CALLIND", null, ["register:0:8"]]
- 00a05058 bytes 00013fd6
+ 00a081e4 bytes 00013fd6
~~~


<a id="compare-db173499d4f31e0292698c9c80e04380"></a>

### [`00a06194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06194.md) → [`00a09320`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09320.md) FUN_00a09320

採用 · 移動量 `+0x318c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`008bab0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008bab0c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`008bd2ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008bd/008bd2ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a061b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06194.md#insn-00a061b8)
- 新版 [`00a09344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a09/00a09320.md#insn-00a09344)

~~~diff
- 00a061b8 ["INT_ADD", "register:40f0:8", ["const:a061b8:8", "const:4:8"]]
- 00a061b8 ["CALL", null, ["callee:008bd2ec:8"]]
+ 00a09344 ["INT_ADD", "register:40f0:8", ["const:a09344:8", "const:4:8"]]
+ 00a09344 ["CALL", null, ["callee:008bd2ec:8"]]
- 00a061b8 bytes 55d2fa97
+ 00a09344 bytes eacffa97
~~~


<a id="compare-2fd2a2710daf7082cb1dc8e876dfd47d"></a>

### [`00a2f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md) → [`00a32338`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32338.md) FUN_00a32338

採用 · 移動量 `+0x31ac` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 6件 [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`004832e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004832e8.md) [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md) [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f1cc) · [`00a2f1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f1e8) · [`00a2f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f220)
- 新版 [`00a32378`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32338.md#insn-00a32378) · [`00a32394`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32338.md#insn-00a32394) · [`00a323cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32338.md#insn-00a323cc)

~~~diff
- 00a2f1cc ["INT_ADD", "register:40f0:8", ["const:a2f1cc:8", "const:4:8"]]
- 00a2f1cc ["CALL", null, ["callee:00483130:8"]]
+ 00a32378 ["INT_ADD", "register:40f0:8", ["const:a32378:8", "const:4:8"]]
+ 00a32378 ["CALL", null, ["callee:00483130:8"]]
- 00a2f1cc bytes 4d47e997
+ 00a32378 bytes 6e43e997
- 00a2f1e8 ["INT_ADD", "register:40f0:8", ["const:a2f1e8:8", "const:4:8"]]
- 00a2f1e8 ["CALL", null, ["callee:00483130:8"]]
+ 00a32394 ["INT_ADD", "register:40f0:8", ["const:a32394:8", "const:4:8"]]
+ 00a32394 ["CALL", null, ["callee:00483130:8"]]
- 00a2f1e8 bytes 4647e997
+ 00a32394 bytes 6743e997
- 00a2f220 ["INT_ADD", "register:40f0:8", ["const:a2f220:8", "const:4:8"]]
- 00a2f220 ["CALL", null, ["callee:00483130:8"]]
+ 00a323cc ["INT_ADD", "register:40f0:8", ["const:a323cc:8", "const:4:8"]]
+ 00a323cc ["CALL", null, ["callee:00483130:8"]]
- 00a2f220 bytes 3847e997
+ 00a323cc bytes 5943e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea68e9b52930a0d7c3d3579763611d97"></a>

### [`00a33304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33304.md) → [`00a364b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a364b0.md) FUN_00a364b0

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0070ee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ee70.md) [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) [`00711e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00711/00711e04.md) · 呼出先 1件 [`00a33060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md)
- 新版 呼出元 3件 [`00710fe8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00710/00710fe8.md) [`00712870`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00712/00712870.md) [`00713fec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00713/00713fec.md) · 呼出先 1件 [`00a3620c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a3620c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33304.md#insn-00a33314)
- 新版 [`00a364c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a364b0.md#insn-00a364c0)

~~~diff
- 00a33314 ["INT_ADD", "register:40f0:8", ["const:a33314:8", "const:4:8"]]
- 00a33314 ["CALL", null, ["callee:00a3620c:8"]]
+ 00a364c0 ["INT_ADD", "register:40f0:8", ["const:a364c0:8", "const:4:8"]]
+ 00a364c0 ["CALL", null, ["callee:00a3620c:8"]]
- 00a33314 bytes 53ffff97
+ 00a364c0 bytes 53ffff97
~~~


<a id="compare-8cd445577acaf83ea07823a01b84bd41"></a>

### [`00a33348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33348.md) → [`00a364f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a364f4.md) FUN_00a364f4

採用 · 移動量 `+0x31ac` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482898`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482898.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33348.md#insn-00a3335c)
- 新版 [`00a36508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a364f4.md#insn-00a36508)

~~~diff
- 00a3335c ["INT_ADD", "register:40f0:8", ["const:a3335c:8", "const:4:8"]]
- 00a3335c ["CALL", null, ["callee:00482898:8"]]
+ 00a36508 ["INT_ADD", "register:40f0:8", ["const:a36508:8", "const:4:8"]]
+ 00a36508 ["CALL", null, ["callee:00482898:8"]]
- 00a3335c bytes c334e997
+ 00a36508 bytes e430e997
~~~


<a id="compare-504f6d59a010eff0daac21bc1b2dcf31"></a>

### [`00a33714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33714.md) → [`00a368c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368c0.md) FUN_00a368c0

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`005c64a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c64a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33714.md#insn-00a33730)
- 新版 [`00a368dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368c0.md#insn-00a368dc)

~~~diff
- 00a33730 ["INT_ADD", "register:40f0:8", ["const:a33730:8", "const:4:8"]]
- 00a33730 ["CALL", null, ["callee:005c64a8:8"]]
+ 00a368dc ["INT_ADD", "register:40f0:8", ["const:a368dc:8", "const:4:8"]]
+ 00a368dc ["CALL", null, ["callee:005c64a8:8"]]
- 00a33730 bytes d342ee97
+ 00a368dc bytes f33eee97
~~~


<a id="compare-255c7016466e8470f0ba0026df7dd61a"></a>

### [`00a33750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md) → [`00a368fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368fc.md) FUN_00a368fc

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0066b250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b250.md) · 呼出先 2件 [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`0066d29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0066d/0066d29c.md) · 呼出先 2件 [`0071bcf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0071b/0071bcf0.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a337b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a337b0) · [`00a337f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a337f8) · [`00a33824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a33824)
- 新版 [`00a3695c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368fc.md#insn-00a3695c) · [`00a369a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368fc.md#insn-00a369a4) · [`00a369d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a36/00a368fc.md#insn-00a369d0)

~~~diff
- 00a337b0 ["INT_ADD", "register:40f0:8", ["const:a337b0:8", "const:4:8"]]
- 00a337b0 ["CALL", null, ["callee:0071bcf0:8"]]
+ 00a3695c ["INT_ADD", "register:40f0:8", ["const:a3695c:8", "const:4:8"]]
+ 00a3695c ["CALL", null, ["callee:0071bcf0:8"]]
- 00a337b0 bytes e798f397
+ 00a3695c bytes e594f397
- 00a337f8 ["INT_ADD", "register:40f0:8", ["const:a337f8:8", "const:4:8"]]
- 00a337f8 ["CALL", null, ["callee:0071bcf0:8"]]
+ 00a369a4 ["INT_ADD", "register:40f0:8", ["const:a369a4:8", "const:4:8"]]
+ 00a369a4 ["CALL", null, ["callee:0071bcf0:8"]]
- 00a337f8 bytes d598f397
+ 00a369a4 bytes d394f397
- 00a33824 ["INT_ADD", "register:40f0:8", ["const:a33824:8", "const:4:8"]]
- 00a33824 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00a369d0 ["INT_ADD", "register:40f0:8", ["const:a369d0:8", "const:4:8"]]
+ 00a369d0 ["CALL", null, ["callee:00c5cb30:8"]]
- 00a33824 bytes 7b960894
+ 00a369d0 bytes 58980894
~~~


<a id="compare-ceeca2488ce3228070828b75b8282668"></a>

### [`00a34144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34144.md) → [`00a372f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a372f0.md) FUN_00a372f0

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md)
- 新版 呼出元 2件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 1件 [`008062d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00806/008062d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3416c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34144.md#insn-00a3416c)
- 新版 [`00a37318`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a372f0.md#insn-00a37318)

~~~diff
- 00a3416c ["INT_ADD", "register:40f0:8", ["const:a3416c:8", "const:4:8"]]
- 00a3416c ["CALL", null, ["callee:008062d4:8"]]
+ 00a37318 ["INT_ADD", "register:40f0:8", ["const:a37318:8", "const:4:8"]]
+ 00a37318 ["CALL", null, ["callee:008062d4:8"]]
- 00a3416c bytes ba3ef797
+ 00a37318 bytes ef3bf797
~~~


<a id="compare-9f82e49fb35936bce06fc2c45f5165e4"></a>

### [`00a34784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md) → [`00a37930`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37930.md) FUN_00a37930

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 11件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`004826b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/004826b8.md) [`00482778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482778.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a347b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347b0) · [`00a347bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347bc) · [`00a347c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347c8)
- 新版 [`00a3795c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37930.md#insn-00a3795c) · [`00a37968`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37930.md#insn-00a37968) · [`00a37974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a37/00a37930.md#insn-00a37974)

~~~diff
- 00a347b0 ["INT_ADD", "register:40f0:8", ["const:a347b0:8", "const:4:8"]]
- 00a347b0 ["CALL", null, ["callee:00482778:8"]]
+ 00a3795c ["INT_ADD", "register:40f0:8", ["const:a3795c:8", "const:4:8"]]
+ 00a3795c ["CALL", null, ["callee:00482778:8"]]
- 00a347b0 bytes 662fe997
+ 00a3795c bytes 872be997
- 00a347bc ["INT_ADD", "register:40f0:8", ["const:a347bc:8", "const:4:8"]]
- 00a347bc ["CALL", null, ["callee:00482ce4:8"]]
+ 00a37968 ["INT_ADD", "register:40f0:8", ["const:a37968:8", "const:4:8"]]
+ 00a37968 ["CALL", null, ["callee:00482ce4:8"]]
- 00a347bc bytes be30e997
+ 00a37968 bytes df2ce997
- 00a347c8 ["INT_ADD", "register:40f0:8", ["const:a347c8:8", "const:4:8"]]
- 00a347c8 ["CALL", null, ["callee:00482898:8"]]
+ 00a37974 ["INT_ADD", "register:40f0:8", ["const:a37974:8", "const:4:8"]]
+ 00a37974 ["CALL", null, ["callee:00482898:8"]]
- 00a347c8 bytes a82fe997
+ 00a37974 bytes c92be997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-86dfdefc47fd2d5e0f964772652fa362"></a>

### [`00a34fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md) → [`00a38178`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38178.md) FUN_00a38178

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0073310c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/0073310c.md) [`00745d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md) [`007477f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/007477f4.md) · 呼出先 3件 [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 12件 [`0062e508`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0062e/0062e508.md) [`0069c954`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0069c/0069c954.md) [`00735228`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00735/00735228.md) [`00747e58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00747/00747e58.md) [`00749908`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00749/00749908.md) · 呼出先 3件 [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a35000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35000) · [`00a35008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35008) · [`00a35030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35030)
- 新版 [`00a381ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38178.md#insn-00a381ac) · [`00a381b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38178.md#insn-00a381b4) · [`00a381dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38178.md#insn-00a381dc)

~~~diff
- 00a35000 ["INT_ADD", "register:40f0:8", ["const:a35000:8", "const:4:8"]]
- 00a35000 ["CALL", null, ["callee:00599d18:8"]]
+ 00a381ac ["INT_ADD", "register:40f0:8", ["const:a381ac:8", "const:4:8"]]
+ 00a381ac ["CALL", null, ["callee:00599d18:8"]]
- 00a35000 bytes ba8aed97
+ 00a381ac bytes db86ed97
- 00a35008 ["INT_ADD", "register:40f0:8", ["const:a35008:8", "const:4:8"]]
- 00a35008 ["CALL", null, ["callee:0059a02c:8"]]
+ 00a381b4 ["INT_ADD", "register:40f0:8", ["const:a381b4:8", "const:4:8"]]
+ 00a381b4 ["CALL", null, ["callee:0059a02c:8"]]
- 00a35008 bytes 7d8bed97
+ 00a381b4 bytes 9e87ed97
- 00a35030 ["INT_ADD", "register:40f0:8", ["const:a35030:8", "const:4:8"]]
- 00a35030 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00a381dc ["INT_ADD", "register:40f0:8", ["const:a381dc:8", "const:4:8"]]
+ 00a381dc ["CALL", null, ["callee:00c5cb30:8"]]
- 00a35030 bytes 78900894
+ 00a381dc bytes 55920894
~~~


<a id="compare-049b1dc163c7ed62e733a63b92323a89"></a>

### [`00a3505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md) → [`00a38208`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38208.md) FUN_00a38208

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) · 呼出先 2件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00a3a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md)
- 新版 呼出元 1件 [`00a384d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a384d8.md) · 呼出先 2件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md) [`00a3d21c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3d/00a3d21c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a35090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a35090) · [`00a350ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a350ac) · [`00a350dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a350dc)
- 新版 [`00a3823c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38208.md#insn-00a3823c) · [`00a38258`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38208.md#insn-00a38258) · [`00a38288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38208.md#insn-00a38288)

~~~diff
- 00a35090 ["INT_ADD", "register:40f0:8", ["const:a35090:8", "const:4:8"]]
- 00a35090 ["CALL", null, ["callee:00489edc:8"]]
+ 00a3823c ["INT_ADD", "register:40f0:8", ["const:a3823c:8", "const:4:8"]]
+ 00a3823c ["CALL", null, ["callee:00489edc:8"]]
- 00a35090 bytes 074be997
+ 00a3823c bytes 2847e997
- 00a350ac ["INT_ADD", "register:40f0:8", ["const:a350ac:8", "const:4:8"]]
- 00a350ac ["CALL", null, ["callee:00489edc:8"]]
+ 00a38258 ["INT_ADD", "register:40f0:8", ["const:a38258:8", "const:4:8"]]
+ 00a38258 ["CALL", null, ["callee:00489edc:8"]]
- 00a350ac bytes 004be997
+ 00a38258 bytes 2147e997
- 00a350dc ["INT_ADD", "register:40f0:8", ["const:a350dc:8", "const:4:8"]]
- 00a350dc ["CALL", null, ["callee:00489edc:8"]]
+ 00a38288 ["INT_ADD", "register:40f0:8", ["const:a38288:8", "const:4:8"]]
+ 00a38288 ["CALL", null, ["callee:00489edc:8"]]
- 00a350dc bytes f44ae997
+ 00a38288 bytes 1547e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c47d847ca75b6d5472f6a974540c4d87"></a>

### [`00a35a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md) → [`00a38bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38bf0.md) FUN_00a38bf0

採用 · 移動量 `+0x31ac` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00866bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866bf8.md) · 呼出先 3件 [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`008693e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00869/008693e8.md) · 呼出先 3件 [`00599d18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00599/00599d18.md) [`0059a02c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0059a/0059a02c.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a35a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35a84) · [`00a35a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35a8c) · [`00a35ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35ab8)
- 新版 [`00a38c30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38bf0.md#insn-00a38c30) · [`00a38c38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38bf0.md#insn-00a38c38) · [`00a38c64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a38/00a38bf0.md#insn-00a38c64)

~~~diff
- 00a35a84 ["INT_ADD", "register:40f0:8", ["const:a35a84:8", "const:4:8"]]
- 00a35a84 ["CALL", null, ["callee:00599d18:8"]]
+ 00a38c30 ["INT_ADD", "register:40f0:8", ["const:a38c30:8", "const:4:8"]]
+ 00a38c30 ["CALL", null, ["callee:00599d18:8"]]
- 00a35a84 bytes 1988ed97
+ 00a38c30 bytes 3a84ed97
- 00a35a8c ["INT_ADD", "register:40f0:8", ["const:a35a8c:8", "const:4:8"]]
- 00a35a8c ["CALL", null, ["callee:0059a02c:8"]]
+ 00a38c38 ["INT_ADD", "register:40f0:8", ["const:a38c38:8", "const:4:8"]]
+ 00a38c38 ["CALL", null, ["callee:0059a02c:8"]]
- 00a35a8c bytes dc88ed97
+ 00a38c38 bytes fd84ed97
- 00a35ab8 ["INT_ADD", "register:40f0:8", ["const:a35ab8:8", "const:4:8"]]
- 00a35ab8 ["CALL", null, ["callee:00599d18:8"]]
+ 00a38c64 ["INT_ADD", "register:40f0:8", ["const:a38c64:8", "const:4:8"]]
+ 00a38c64 ["CALL", null, ["callee:00599d18:8"]]
- 00a35ab8 bytes 0c88ed97
+ 00a38c64 bytes 2d84ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d2dd7be7c04b4ff8076feb4aa2a39fc"></a>

### [`00a393a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a393a8.md) → [`00a3c550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c550.md) FUN_00a3c550

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cce4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a393e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a393a8.md#insn-00a393e0)
- 新版 [`00a3c588`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c550.md#insn-00a3c588)

~~~diff
- 00a393e0 ["INT_ADD", "register:40f0:8", ["const:a393e0:8", "const:4:8"]]
- 00a393e0 ["CALL", null, ["callee:0086cce4:8"]]
+ 00a3c588 ["INT_ADD", "register:40f0:8", ["const:a3c588:8", "const:4:8"]]
+ 00a3c588 ["CALL", null, ["callee:0086cce4:8"]]
- 00a393e0 bytes 45c4f897
+ 00a3c588 bytes d7c1f897
~~~


<a id="compare-d5ba13adcdab092053d33b6dc93f7dec"></a>

### [`00a3947c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a3947c.md) → [`00a3c624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c624.md) FUN_00a3c624

採用 · 移動量 `+0x31a8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a678.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086ce68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086ce68.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a39494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a3947c.md#insn-00a39494)
- 新版 [`00a3c63c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3c/00a3c624.md#insn-00a3c63c)

~~~diff
- 00a39494 ["INT_ADD", "register:40f0:8", ["const:a39494:8", "const:4:8"]]
- 00a39494 ["CALL", null, ["callee:0086ce68:8"]]
+ 00a3c63c ["INT_ADD", "register:40f0:8", ["const:a3c63c:8", "const:4:8"]]
+ 00a3c63c ["CALL", null, ["callee:0086ce68:8"]]
- 00a39494 bytes 79c4f897
+ 00a3c63c bytes 0bc2f897
~~~


<a id="compare-3a41d8cdacf2b1aced0c7acc6231a861"></a>

### [`00a3b7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b7b8.md) → [`00a3e960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3e/00a3e960.md) FUN_00a3e960

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086cce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cce4.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3b7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b7b8.md#insn-00a3b7e0)
- 新版 [`00a3e988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a3e/00a3e960.md#insn-00a3e988)

~~~diff
- 00a3b7e0 ["INT_ADD", "register:40f0:8", ["const:a3b7e0:8", "const:4:8"]]
- 00a3b7e0 ["CALL", null, ["callee:0086cce4:8"]]
+ 00a3e988 ["INT_ADD", "register:40f0:8", ["const:a3e988:8", "const:4:8"]]
+ 00a3e988 ["CALL", null, ["callee:0086cce4:8"]]
- 00a3b7e0 bytes 45bbf897
+ 00a3e988 bytes d7b8f897
~~~


<a id="compare-917b459e817783fc60577f66adf86882"></a>

### [`00a3eda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3e/00a3eda4.md) → [`00a41f4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a41/00a41f4c.md) FUN_00a41f4c

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3e1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3e/00a3e1c8.md) · 呼出先 2件 [`008accd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ac/008accd4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a41370`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a41/00a41370.md) · 呼出先 2件 [`008af4b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008af/008af4b4.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3edc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3e/00a3eda4.md#insn-00a3edc8) · [`00a3ee00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3e/00a3eda4.md#insn-00a3ee00)
- 新版 [`00a41f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a41/00a41f4c.md#insn-00a41f70) · [`00a41fa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a41/00a41f4c.md#insn-00a41fa8)

~~~diff
- 00a3edc8 ["INT_ADD", "register:40f0:8", ["const:a3edc8:8", "const:4:8"]]
- 00a3edc8 ["CALL", null, ["callee:008af4b4:8"]]
+ 00a41f70 ["INT_ADD", "register:40f0:8", ["const:a41f70:8", "const:4:8"]]
+ 00a41f70 ["CALL", null, ["callee:008af4b4:8"]]
- 00a3edc8 bytes c3b7f997
+ 00a41f70 bytes 51b5f997
- 00a3ee00 ["INT_ADD", "register:40f0:8", ["const:a3ee00:8", "const:4:8"]]
- 00a3ee00 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00a41fa8 ["INT_ADD", "register:40f0:8", ["const:a41fa8:8", "const:4:8"]]
+ 00a41fa8 ["CALL", null, ["callee:00c5cb30:8"]]
- 00a3ee00 bytes 04690894
+ 00a41fa8 bytes e26a0894
~~~


<a id="compare-26a31db1cd4af8c3ab4b5776c75cc762"></a>

### [`00a40328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a40328.md) → [`00a434d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a434d0.md) FUN_00a434d0

採用 · 移動量 `+0x31a8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a40340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a40328.md#insn-00a40340)
- 新版 [`00a434e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a434d0.md#insn-00a434e8)

~~~diff
- 00a40340 ["INT_ADD", "register:40f0:8", ["const:a40340:8", "const:4:8"]]
- 00a40340 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00a434e8 ["INT_ADD", "register:40f0:8", ["const:a434e8:8", "const:4:8"]]
+ 00a434e8 ["CALL", null, ["callee:005c3dc8:8"]]
- 00a40340 bytes 1706ee97
+ 00a434e8 bytes 3802ee97
~~~


<a id="compare-21dbd1eddff656e55288762ff6256b70"></a>

### [`00a40358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a40358.md) → [`00a43500`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a43500.md) FUN_00a43500

採用 · 移動量 `+0x31a8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3f/00a3fd80.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a42f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a42/00a42f28.md) · 呼出先 2件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a40370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a40358.md#insn-00a40370) · [`00a4037c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a40/00a40358.md#insn-00a4037c)
- 新版 [`00a43518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a43500.md#insn-00a43518) · [`00a43524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a43/00a43500.md#insn-00a43524)

~~~diff
- 00a40370 ["INT_ADD", "register:40f0:8", ["const:a40370:8", "const:4:8"]]
- 00a40370 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00a43518 ["INT_ADD", "register:40f0:8", ["const:a43518:8", "const:4:8"]]
+ 00a43518 ["CALL", null, ["callee:005c3dc8:8"]]
- 00a40370 bytes 0b06ee97
+ 00a43518 bytes 2c02ee97
- 00a4037c ["INT_ADD", "register:40f0:8", ["const:a4037c:8", "const:4:8"]]
- 00a4037c ["CALL", null, ["callee:005c3dc8:8"]]
+ 00a43524 ["INT_ADD", "register:40f0:8", ["const:a43524:8", "const:4:8"]]
+ 00a43524 ["CALL", null, ["callee:005c3dc8:8"]]
- 00a4037c bytes 0806ee97
+ 00a43524 bytes 2902ee97
~~~


<a id="compare-9b59b833cdb689e9c35897c7ba0a93c7"></a>

### [`00a4203c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a42/00a4203c.md) → [`00a451e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a45/00a451e4.md) FUN_00a451e4

採用 · 移動量 `+0x31a8` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00a41f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a41/00a41f44.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00a450ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a45/00a450ec.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a4204c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a42/00a4203c.md#insn-00a4204c)
- 新版 [`00a451f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a45/00a451e4.md#insn-00a451f4)

~~~diff
- 00a4204c ["INT_ADD", "register:40f0:8", ["const:a4204c:8", "const:4:8"]]
- 00a4204c ["CALL", null, ["callee:00a450ec:8"]]
+ 00a451f4 ["INT_ADD", "register:40f0:8", ["const:a451f4:8", "const:4:8"]]
+ 00a451f4 ["CALL", null, ["callee:00a450ec:8"]]
- 00a4204c bytes beffff97
+ 00a451f4 bytes beffff97
~~~


<a id="compare-928b1e07d1c6fff0bc8990f0586884cf"></a>

### [`00a432b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a43/00a432b8.md) → [`00a46460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a46/00a46460.md) FUN_00a46460

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a432d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a43/00a432b8.md#insn-00a432d4)
- 新版 [`00a4647c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a46/00a46460.md#insn-00a4647c)

~~~diff
- 00a432d4 ["INT_ADD", "register:40f0:8", ["const:a432d4:8", "const:4:8"]]
- 00a432d4 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a4647c ["INT_ADD", "register:40f0:8", ["const:a4647c:8", "const:4:8"]]
+ 00a4647c ["CALL", null, ["callee:00c5cb00:8"]]
- 00a432d4 bytes c3570894
+ 00a4647c bytes a1590894
~~~


<a id="compare-81490ea312dd5c1527dbc841de68e490"></a>

### [`00a479ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a479ac.md) → [`00a4ab54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ab54.md) FUN_00a4ab54

採用 · 移動量 `+0x31a8` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007890ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00789/007890ec.md) [`007cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cbbc4.md) [`00a8b700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8b/00a8b700.md) · 呼出先 2件 [`00a47a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47a00.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`0078b344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078b/0078b344.md) [`007cea28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ce/007cea28.md) [`00a8ea7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8e/00a8ea7c.md) · 呼出先 2件 [`00a4aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4aba8.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a479d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a479ac.md#insn-00a479d0) · [`00a479fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a479ac.md#insn-00a479fc)
- 新版 [`00a4ab78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ab54.md#insn-00a4ab78) · [`00a4aba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ab54.md#insn-00a4aba4)

~~~diff
- 00a479d0 ["INT_ADD", "register:40f0:8", ["const:a479d0:8", "const:4:8"]]
- 00a479d0 ["CALL", null, ["callee:00a4aba8:8"]]
+ 00a4ab78 ["INT_ADD", "register:40f0:8", ["const:a4ab78:8", "const:4:8"]]
+ 00a4ab78 ["CALL", null, ["callee:00a4aba8:8"]]
- 00a479d0 bytes 0c000094
+ 00a4ab78 bytes 0c000094
- 00a479fc ["INT_ADD", "register:40f0:8", ["const:a479fc:8", "const:4:8"]]
- 00a479fc ["CALL", null, ["callee:00c5cb30:8"]]
+ 00a4aba4 ["INT_ADD", "register:40f0:8", ["const:a4aba4:8", "const:4:8"]]
+ 00a4aba4 ["CALL", null, ["callee:00c5cb30:8"]]
- 00a479fc bytes 05460894
+ 00a4aba4 bytes e3470894
~~~


<a id="compare-cce0fcc1326a450366aac0030b77a43e"></a>

### [`00a47b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47b34.md) → [`00a4acdc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4acdc.md) FUN_00a4acdc

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 62件 [`005c4d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c4d58.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`006068d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00a48e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48e4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 62件 [`005c6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6f84.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00608920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608920.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) · 呼出先 5件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00a4bff4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4bff4.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a47bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47b34.md#insn-00a47bbc) · [`00a47bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47b34.md#insn-00a47bf8) · [`00a47c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47b34.md#insn-00a47c0c)
- 新版 [`00a4ad64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4acdc.md#insn-00a4ad64) · [`00a4ada0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4acdc.md#insn-00a4ada0) · [`00a4adb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4acdc.md#insn-00a4adb4)

~~~diff
- 00a47bbc ["INT_ADD", "register:40f0:8", ["const:a47bbc:8", "const:4:8"]]
- 00a47bbc ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a4ad64 ["INT_ADD", "register:40f0:8", ["const:a4ad64:8", "const:4:8"]]
+ 00a4ad64 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a47bbc bytes 81450894
+ 00a4ad64 bytes 5f470894
- 00a47bf8 ["INT_ADD", "register:40f0:8", ["const:a47bf8:8", "const:4:8"]]
- 00a47bf8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a4ada0 ["INT_ADD", "register:40f0:8", ["const:a4ada0:8", "const:4:8"]]
+ 00a4ada0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00a47bf8 bytes ce450894
+ 00a4ada0 bytes ac470894
- 00a47c0c ["INT_ADD", "register:40f0:8", ["const:a47c0c:8", "const:4:8"]]
- 00a47c0c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a4adb4 ["INT_ADD", "register:40f0:8", ["const:a4adb4:8", "const:4:8"]]
+ 00a4adb4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a47c0c bytes 75450894
+ 00a4adb4 bytes 53470894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-616739af849ea74eaa099531ac2c38f0"></a>

### [`00a47cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47cac.md) → [`00a4ae54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae54.md) FUN_00a4ae54

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 75件 [`005c4d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c4d58.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`006068d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) · 呼出先 9件 [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`0048a2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2c8.md) [`0048aeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb0.md) [`0048aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb8.md) [`00a47dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47dd4.md)
- 新版 呼出元 75件 [`005c6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6f84.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00608920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608920.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) · 呼出先 9件 [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048c4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4f8.md) [`0048d0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e0.md) [`0048d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e8.md) [`00a4af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4af7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a47cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47cac.md#insn-00a47cd8) · [`00a47cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47cac.md#insn-00a47cf0) · [`00a47d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47cac.md#insn-00a47d08)
- 新版 [`00a4ae80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae54.md#insn-00a4ae80) · [`00a4ae98`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae54.md#insn-00a4ae98) · [`00a4aeb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4ae54.md#insn-00a4aeb0)

~~~diff
- 00a47cd8 ["INT_ADD", "register:40f0:8", ["const:a47cd8:8", "const:4:8"]]
- 00a47cd8 ["CALL", null, ["callee:00a4af7c:8"]]
+ 00a4ae80 ["INT_ADD", "register:40f0:8", ["const:a4ae80:8", "const:4:8"]]
+ 00a4ae80 ["CALL", null, ["callee:00a4af7c:8"]]
- 00a47cd8 bytes 3f000094
+ 00a4ae80 bytes 3f000094
- 00a47cf0 ["INT_ADD", "register:40f0:8", ["const:a47cf0:8", "const:4:8"]]
- 00a47cf0 ["CALL", null, ["callee:00c58920:8"]]
+ 00a4ae98 ["INT_ADD", "register:40f0:8", ["const:a4ae98:8", "const:4:8"]]
+ 00a4ae98 ["CALL", null, ["callee:00c58920:8"]]
- 00a47cf0 bytes c0340894
+ 00a4ae98 bytes a2360894
- 00a47d08 ["INT_ADD", "register:40f0:8", ["const:a47d08:8", "const:4:8"]]
- 00a47d08 ["CALL", null, ["callee:00c58950:8"]]
+ 00a4aeb0 ["INT_ADD", "register:40f0:8", ["const:a4aeb0:8", "const:4:8"]]
+ 00a4aeb0 ["CALL", null, ["callee:00c58950:8"]]
- 00a47d08 bytes c6340894
+ 00a4aeb0 bytes a8360894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6bbd3e0d8374c24be5dad849b91ab0fe"></a>

### [`00a47ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47ef8.md) → [`00a4b0a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b0a0.md) FUN_00a4b0a0

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00786fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/00786fe8.md) [`007c9dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007c9/007c9dec.md) [`00a8f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a8f/00a8f0a0.md) [`00a930f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a930f8.md) [`00a93ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93ae4.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 5件 [`00789240`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00789/00789240.md) [`007ccc58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007cc/007ccc58.md) [`00a92418`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a92/00a92418.md) [`00a96448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96448.md) [`00a96e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96e34.md) · 呼出先 3件 [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a47f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47ef8.md#insn-00a47f1c) · [`00a47f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47ef8.md#insn-00a47f34) · [`00a47f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47ef8.md#insn-00a47f48)
- 新版 [`00a4b0c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b0a0.md#insn-00a4b0c4) · [`00a4b0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b0a0.md#insn-00a4b0dc) · [`00a4b0f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b0a0.md#insn-00a4b0f0)

~~~diff
- 00a47f1c ["INT_ADD", "register:40f0:8", ["const:a47f1c:8", "const:4:8"]]
- 00a47f1c ["CALL", null, ["callee:00c58920:8"]]
+ 00a4b0c4 ["INT_ADD", "register:40f0:8", ["const:a4b0c4:8", "const:4:8"]]
+ 00a4b0c4 ["CALL", null, ["callee:00c58920:8"]]
- 00a47f1c bytes 35340894
+ 00a4b0c4 bytes 17360894
- 00a47f34 ["INT_ADD", "register:40f0:8", ["const:a47f34:8", "const:4:8"]]
- 00a47f34 ["CALL", null, ["callee:00c58950:8"]]
+ 00a4b0dc ["INT_ADD", "register:40f0:8", ["const:a4b0dc:8", "const:4:8"]]
+ 00a4b0dc ["CALL", null, ["callee:00c58950:8"]]
- 00a47f34 bytes 3b340894
+ 00a4b0dc bytes 1d360894
- 00a47f48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a47f48 ["INT_ADD", "register:40f0:8", ["const:a47f48:8", "const:4:8"]]
- 00a47f48 ["CALLIND", null, ["register:0:8"]]
+ 00a4b0f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a4b0f0 ["INT_ADD", "register:40f0:8", ["const:a4b0f0:8", "const:4:8"]]
+ 00a4b0f0 ["CALLIND", null, ["register:0:8"]]
- 00a47f48 bytes 00013fd6
+ 00a4b0f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b6d240db1e15eb9b7c243c660599f44"></a>

### [`00a47f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47f68.md) → [`00a4b110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md) FUN_00a4b110

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 59件 [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`005c8bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c8bc0.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`005dc5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc5e0.md) [`0061e998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061e/0061e998.md) · 呼出先 4件 [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`0048a2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2c8.md) [`0048aeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb0.md) [`0048aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb8.md)
- 新版 呼出元 59件 [`005c8fa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c8/005c8fa4.md) [`005cadec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005ca/005cadec.md) [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`005de80c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005de/005de80c.md) [`006209e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00620/006209e4.md) · 呼出先 4件 [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048c4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4f8.md) [`0048d0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e0.md) [`0048d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a47f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47f68.md#insn-00a47f88) · [`00a47f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47f68.md#insn-00a47f9c) · [`00a47fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47f68.md#insn-00a47fb4)
- 新版 [`00a4b130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md#insn-00a4b130) · [`00a4b144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md#insn-00a4b144) · [`00a4b15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b110.md#insn-00a4b15c)

~~~diff
- 00a47f88 ["INT_ADD", "register:40f0:8", ["const:a47f88:8", "const:4:8"]]
- 00a47f88 ["CALL", null, ["callee:0048c4f8:8"]]
+ 00a4b130 ["INT_ADD", "register:40f0:8", ["const:a4b130:8", "const:4:8"]]
+ 00a4b130 ["CALL", null, ["callee:0048c4f8:8"]]
- 00a47f88 bytes d008e997
+ 00a4b130 bytes f204e997
- 00a47f9c ["INT_ADD", "register:40f0:8", ["const:a47f9c:8", "const:4:8"]]
- 00a47f9c ["CALL", null, ["callee:0048c4ec:8"]]
+ 00a4b144 ["INT_ADD", "register:40f0:8", ["const:a4b144:8", "const:4:8"]]
+ 00a4b144 ["CALL", null, ["callee:0048c4ec:8"]]
- 00a47f9c bytes c808e997
+ 00a4b144 bytes ea04e997
- 00a47fb4 ["INT_ADD", "register:40f0:8", ["const:a47fb4:8", "const:4:8"]]
- 00a47fb4 ["CALL", null, ["callee:0048d0e0:8"]]
+ 00a4b15c ["INT_ADD", "register:40f0:8", ["const:a4b15c:8", "const:4:8"]]
+ 00a4b15c ["CALL", null, ["callee:0048d0e0:8"]]
- 00a47fb4 bytes bf0be997
+ 00a4b15c bytes e107e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a471d88e35bd2952126cffd1fa6c7cb5"></a>

### [`00a48078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48078.md) → [`00a4b220`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b220.md) FUN_00a4b220

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`005c4d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c4d58.md) [`007cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cbbc4.md) [`007f1670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f1/007f1670.md) · 呼出先 9件 [`0048a2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2bc.md) [`0048a2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2c8.md) [`0048aeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb0.md) [`0048aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aeb8.md) [`00a47dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47dd4.md)
- 新版 呼出元 3件 [`005c6f84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c6/005c6f84.md) [`007cea28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007ce/007cea28.md) [`007f3ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007f3/007f3ce0.md) · 呼出先 9件 [`0048c4ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4ec.md) [`0048c4f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048c/0048c4f8.md) [`0048d0e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e0.md) [`0048d0e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0048d/0048d0e8.md) [`00a4af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4af7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a480a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48078.md#insn-00a480a4) · [`00a480bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48078.md#insn-00a480bc) · [`00a480d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48078.md#insn-00a480d4)
- 新版 [`00a4b24c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b220.md#insn-00a4b24c) · [`00a4b264`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b220.md#insn-00a4b264) · [`00a4b27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b220.md#insn-00a4b27c)

~~~diff
- 00a480a4 ["INT_ADD", "register:40f0:8", ["const:a480a4:8", "const:4:8"]]
- 00a480a4 ["CALL", null, ["callee:00a4af7c:8"]]
+ 00a4b24c ["INT_ADD", "register:40f0:8", ["const:a4b24c:8", "const:4:8"]]
+ 00a4b24c ["CALL", null, ["callee:00a4af7c:8"]]
- 00a480a4 bytes 4cffff97
+ 00a4b24c bytes 4cffff97
- 00a480bc ["INT_ADD", "register:40f0:8", ["const:a480bc:8", "const:4:8"]]
- 00a480bc ["CALL", null, ["callee:00c58920:8"]]
+ 00a4b264 ["INT_ADD", "register:40f0:8", ["const:a4b264:8", "const:4:8"]]
+ 00a4b264 ["CALL", null, ["callee:00c58920:8"]]
- 00a480bc bytes cd330894
+ 00a4b264 bytes af350894
- 00a480d4 ["INT_ADD", "register:40f0:8", ["const:a480d4:8", "const:4:8"]]
- 00a480d4 ["CALL", null, ["callee:00c58950:8"]]
+ 00a4b27c ["INT_ADD", "register:40f0:8", ["const:a4b27c:8", "const:4:8"]]
+ 00a4b27c ["CALL", null, ["callee:00c58950:8"]]
- 00a480d4 bytes d3330894
+ 00a4b27c bytes b5350894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fea92826ba56ab1b76ee6754d5972210"></a>

### [`00a48288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48288.md) → [`00a4b430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b430.md) FUN_00a4b430

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0082cfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082cfb4.md) · 呼出先 5件 [`00a47dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47dd4.md) [`00a47fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47fe4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 1件 [`0082f684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0082f/0082f684.md) · 呼出先 5件 [`00a4af7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4af7c.md) [`00a4b18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b18c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a482d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48288.md#insn-00a482d0) · [`00a482e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48288.md#insn-00a482e8) · [`00a48300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a48288.md#insn-00a48300)
- 新版 [`00a4b478`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b430.md#insn-00a4b478) · [`00a4b490`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b430.md#insn-00a4b490) · [`00a4b4a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b430.md#insn-00a4b4a8)

~~~diff
- 00a482d0 ["INT_ADD", "register:40f0:8", ["const:a482d0:8", "const:4:8"]]
- 00a482d0 ["CALL", null, ["callee:00a4af7c:8"]]
+ 00a4b478 ["INT_ADD", "register:40f0:8", ["const:a4b478:8", "const:4:8"]]
+ 00a4b478 ["CALL", null, ["callee:00a4af7c:8"]]
- 00a482d0 bytes c1feff97
+ 00a4b478 bytes c1feff97
- 00a482e8 ["INT_ADD", "register:40f0:8", ["const:a482e8:8", "const:4:8"]]
- 00a482e8 ["CALL", null, ["callee:00c58920:8"]]
+ 00a4b490 ["INT_ADD", "register:40f0:8", ["const:a4b490:8", "const:4:8"]]
+ 00a4b490 ["CALL", null, ["callee:00c58920:8"]]
- 00a482e8 bytes 42330894
+ 00a4b490 bytes 24350894
- 00a48300 ["INT_ADD", "register:40f0:8", ["const:a48300:8", "const:4:8"]]
- 00a48300 ["CALL", null, ["callee:00c58950:8"]]
+ 00a4b4a8 ["INT_ADD", "register:40f0:8", ["const:a4b4a8:8", "const:4:8"]]
+ 00a4b4a8 ["CALL", null, ["callee:00c58950:8"]]
- 00a48300 bytes 48330894
+ 00a4b4a8 bytes 2a350894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c1609b6b4525ed842cc79c145d72e3d"></a>

### [`00a487a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a487a4.md) → [`00a4b94c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b94c.md) FUN_00a4b94c

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00467bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467bd0.md) [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`0046ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ad6c.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00469e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00469/00469e00.md) [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046a100`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a100.md) [`0046cf9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046c/0046cf9c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a487c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a487a4.md#insn-00a487c8) · [`00a487cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a487a4.md#insn-00a487cc) · [`00a48800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a487a4.md#insn-00a48800)
- 新版 [`00a4b970`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b94c.md#insn-00a4b970) · [`00a4b974`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b94c.md#insn-00a4b974) · [`00a4b9a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b94c.md#insn-00a4b9a8)

~~~diff
- 00a487c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a487c8 ["INT_ADD", "register:40f0:8", ["const:a487c8:8", "const:4:8"]]
- 00a487c8 ["CALLIND", null, ["register:0:8"]]
+ 00a4b970 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a4b970 ["INT_ADD", "register:40f0:8", ["const:a4b970:8", "const:4:8"]]
+ 00a4b970 ["CALLIND", null, ["register:0:8"]]
- 00a487c8 bytes 00013fd6
+ 00a4b970 bytes 00013fd6
- 00a487cc ["INT_ADD", "register:40f0:8", ["const:a487cc:8", "const:4:8"]]
- 00a487cc ["CALL", null, ["callee:00469e00:8"]]
+ 00a4b974 ["INT_ADD", "register:40f0:8", ["const:a4b974:8", "const:4:8"]]
+ 00a4b974 ["CALL", null, ["callee:00469e00:8"]]
- 00a487cc bytes 017de897
+ 00a4b974 bytes 2379e897
- 00a48800 ["INT_ADD", "register:40f0:8", ["const:a48800:8", "const:4:8"]]
- 00a48800 ["CALL", null, ["callee:0046a0cc:8"]]
+ 00a4b9a8 ["INT_ADD", "register:40f0:8", ["const:a4b9a8:8", "const:4:8"]]
+ 00a4b9a8 ["CALL", null, ["callee:0046a0cc:8"]]
- 00a48800 bytes a77de897
+ 00a4b9a8 bytes c979e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bbd85285a6334266b13f303d157805b"></a>

### [`00a488fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a488fc.md) → [`00a4baa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4baa4.md) FUN_00a4baa4

採用 · 移動量 `+0x31a8` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 25件 [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`006068d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/006068d4.md) [`0065a29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065a/0065a29c.md) [`0065c22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065c/0065c22c.md) · 呼出先 5件 [`00a47a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47a00.md) [`00a47fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a47/00a47fe4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 25件 [`005cb528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005cb/005cb528.md) [`00600cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00600/00600cc4.md) [`00608920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608920.md) [`0065c2e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065c/0065c2e8.md) [`0065e278`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0065e/0065e278.md) · 呼出先 5件 [`00a4aba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4a/00a4aba8.md) [`00a4b18c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4b18c.md) [`00c58920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58920.md) [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a48940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a488fc.md#insn-00a48940) · [`00a48958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a488fc.md#insn-00a48958) · [`00a48970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a48/00a488fc.md#insn-00a48970)
- 新版 [`00a4bae8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4baa4.md#insn-00a4bae8) · [`00a4bb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4baa4.md#insn-00a4bb00) · [`00a4bb18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a4b/00a4baa4.md#insn-00a4bb18)

~~~diff
- 00a48940 ["INT_ADD", "register:40f0:8", ["const:a48940:8", "const:4:8"]]
- 00a48940 ["CALL", null, ["callee:00a4aba8:8"]]
+ 00a4bae8 ["INT_ADD", "register:40f0:8", ["const:a4bae8:8", "const:4:8"]]
+ 00a4bae8 ["CALL", null, ["callee:00a4aba8:8"]]
- 00a48940 bytes 30fcff97
+ 00a4bae8 bytes 30fcff97
- 00a48958 ["INT_ADD", "register:40f0:8", ["const:a48958:8", "const:4:8"]]
- 00a48958 ["CALL", null, ["callee:00c58920:8"]]
+ 00a4bb00 ["INT_ADD", "register:40f0:8", ["const:a4bb00:8", "const:4:8"]]
+ 00a4bb00 ["CALL", null, ["callee:00c58920:8"]]
- 00a48958 bytes a6310894
+ 00a4bb00 bytes 88330894
- 00a48970 ["INT_ADD", "register:40f0:8", ["const:a48970:8", "const:4:8"]]
- 00a48970 ["CALL", null, ["callee:00c58950:8"]]
+ 00a4bb18 ["INT_ADD", "register:40f0:8", ["const:a4bb18:8", "const:4:8"]]
+ 00a4bb18 ["CALL", null, ["callee:00c58950:8"]]
- 00a48970 bytes ac310894
+ 00a4bb18 bytes 8e330894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be4d1095d04922a7e894ba0ebd9578a8"></a>

### [`00a5f674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f674.md) → [`00a62a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62a90.md) FUN_00a62a90

採用 · 移動量 `+0x341c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a54118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a54/00a54118.md) · 呼出先 1件 [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md)
- 新版 呼出元 1件 [`00a57298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a57/00a57298.md) · 呼出先 1件 [`00471498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/00471498.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5f688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f674.md#insn-00a5f688) · [`00a5f694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f674.md#insn-00a5f694) · [`00a5f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f674.md#insn-00a5f6a0)
- 新版 [`00a62aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62a90.md#insn-00a62aa4) · [`00a62ab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62a90.md#insn-00a62ab0) · [`00a62abc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62a90.md#insn-00a62abc)

~~~diff
- 00a5f688 ["INT_ADD", "register:40f0:8", ["const:a5f688:8", "const:4:8"]]
- 00a5f688 ["CALL", null, ["callee:00471498:8"]]
+ 00a62aa4 ["INT_ADD", "register:40f0:8", ["const:a62aa4:8", "const:4:8"]]
+ 00a62aa4 ["CALL", null, ["callee:00471498:8"]]
- 00a5f688 bytes f83ee897
+ 00a62aa4 bytes 7d3ae897
- 00a5f694 ["INT_ADD", "register:40f0:8", ["const:a5f694:8", "const:4:8"]]
- 00a5f694 ["CALL", null, ["callee:00471498:8"]]
+ 00a62ab0 ["INT_ADD", "register:40f0:8", ["const:a62ab0:8", "const:4:8"]]
+ 00a62ab0 ["CALL", null, ["callee:00471498:8"]]
- 00a5f694 bytes f53ee897
+ 00a62ab0 bytes 7a3ae897
- 00a5f6a0 ["INT_ADD", "register:40f0:8", ["const:a5f6a0:8", "const:4:8"]]
- 00a5f6a0 ["CALL", null, ["callee:00471498:8"]]
+ 00a62abc ["INT_ADD", "register:40f0:8", ["const:a62abc:8", "const:4:8"]]
+ 00a62abc ["CALL", null, ["callee:00471498:8"]]
- 00a5f6a0 bytes f23ee897
+ 00a62abc bytes 773ae897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4498cf91e5f21c6922298a6061e03295"></a>

### [`00a5f7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f7ac.md) → [`00a62bc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62bc8.md) FUN_00a62bc8

採用 · 移動量 `+0x341c` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a54118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a54/00a54118.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00781484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00781/00781484.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a57298`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a57/00a57298.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`007836d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00783/007836d8.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5f808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f7ac.md#insn-00a5f808) · [`00a5f818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f7ac.md#insn-00a5f818) · [`00a5f84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f7ac.md#insn-00a5f84c)
- 新版 [`00a62c24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62bc8.md#insn-00a62c24) · [`00a62c34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62bc8.md#insn-00a62c34) · [`00a62c68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62bc8.md#insn-00a62c68)

~~~diff
- 00a5f808 ["INT_ADD", "register:40f0:8", ["const:a5f808:8", "const:4:8"]]
- 00a5f808 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00a62c24 ["INT_ADD", "register:40f0:8", ["const:a62c24:8", "const:4:8"]]
+ 00a62c24 ["CALL", null, ["callee:0043e0c0:8"]]
- 00a5f808 bytes a271e797
+ 00a62c24 bytes 276de797
- 00a5f818 ["INT_ADD", "register:40f0:8", ["const:a5f818:8", "const:4:8"]]
- 00a5f818 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00a62c34 ["INT_ADD", "register:40f0:8", ["const:a62c34:8", "const:4:8"]]
+ 00a62c34 ["CALL", null, ["callee:0043e0c0:8"]]
- 00a5f818 bytes 9e71e797
+ 00a62c34 bytes 236de797
- 00a5f84c ["INT_ADD", "register:40f0:8", ["const:a5f84c:8", "const:4:8"]]
- 00a5f84c ["CALL", null, ["callee:007836d8:8"]]
+ 00a62c68 ["INT_ADD", "register:40f0:8", ["const:a62c68:8", "const:4:8"]]
+ 00a62c68 ["CALL", null, ["callee:007836d8:8"]]
- 00a5f84c bytes 0e87f497
+ 00a62c68 bytes 9c82f497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45ca65980ca929c4ccc75695e4e8243d"></a>

### [`00a5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f8e0.md) → [`00a62cfc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62cfc.md) FUN_00a62cfc

採用 · 移動量 `+0x341c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a5fbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fbfc.md) · 呼出先 1件 [`00682618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00682/00682618.md)
- 新版 呼出元 1件 [`00a63018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a63/00a63018.md) · 呼出先 1件 [`00684650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00684/00684650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5f8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f8e0.md#insn-00a5f8f8) · [`00a5f904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f8e0.md#insn-00a5f904) · [`00a5f910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f8e0.md#insn-00a5f910)
- 新版 [`00a62d14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62cfc.md#insn-00a62d14) · [`00a62d20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62cfc.md#insn-00a62d20) · [`00a62d2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62cfc.md#insn-00a62d2c)

~~~diff
- 00a5f8f8 ["INT_ADD", "register:40f0:8", ["const:a5f8f8:8", "const:4:8"]]
- 00a5f8f8 ["CALL", null, ["callee:00684650:8"]]
+ 00a62d14 ["INT_ADD", "register:40f0:8", ["const:a62d14:8", "const:4:8"]]
+ 00a62d14 ["CALL", null, ["callee:00684650:8"]]
- 00a5f8f8 bytes 488bf097
+ 00a62d14 bytes 4f86f097
- 00a5f904 ["INT_ADD", "register:40f0:8", ["const:a5f904:8", "const:4:8"]]
- 00a5f904 ["CALL", null, ["callee:00684650:8"]]
+ 00a62d20 ["INT_ADD", "register:40f0:8", ["const:a62d20:8", "const:4:8"]]
+ 00a62d20 ["CALL", null, ["callee:00684650:8"]]
- 00a5f904 bytes 458bf097
+ 00a62d20 bytes 4c86f097
- 00a5f910 ["INT_ADD", "register:40f0:8", ["const:a5f910:8", "const:4:8"]]
- 00a5f910 ["CALL", null, ["callee:00684650:8"]]
+ 00a62d2c ["INT_ADD", "register:40f0:8", ["const:a62d2c:8", "const:4:8"]]
+ 00a62d2c ["CALL", null, ["callee:00684650:8"]]
- 00a5f910 bytes 428bf097
+ 00a62d2c bytes 4986f097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d71ee1f31dba407286ead7ef675f17be"></a>

### [`00a5f9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f9f4.md) → [`00a62e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62e10.md) FUN_00a62e10

採用 · 移動量 `+0x341c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a5fbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fbfc.md) · 呼出先 1件 [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md)
- 新版 呼出元 1件 [`00a63018`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a63/00a63018.md) · 呼出先 1件 [`0047157c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00471/0047157c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5fa08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f9f4.md#insn-00a5fa08) · [`00a5fa10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f9f4.md#insn-00a5fa10) · [`00a5fa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5f9f4.md#insn-00a5fa18)
- 新版 [`00a62e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62e10.md#insn-00a62e24) · [`00a62e2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62e10.md#insn-00a62e2c) · [`00a62e34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62e10.md#insn-00a62e34)

~~~diff
- 00a5fa08 ["INT_ADD", "register:40f0:8", ["const:a5fa08:8", "const:4:8"]]
- 00a5fa08 ["CALL", null, ["callee:0047157c:8"]]
+ 00a62e24 ["INT_ADD", "register:40f0:8", ["const:a62e24:8", "const:4:8"]]
+ 00a62e24 ["CALL", null, ["callee:0047157c:8"]]
- 00a5fa08 bytes 513ee897
+ 00a62e24 bytes d639e897
- 00a5fa10 ["INT_ADD", "register:40f0:8", ["const:a5fa10:8", "const:4:8"]]
- 00a5fa10 ["CALL", null, ["callee:0047157c:8"]]
+ 00a62e2c ["INT_ADD", "register:40f0:8", ["const:a62e2c:8", "const:4:8"]]
+ 00a62e2c ["CALL", null, ["callee:0047157c:8"]]
- 00a5fa10 bytes 4f3ee897
+ 00a62e2c bytes d439e897
- 00a5fa18 ["INT_ADD", "register:40f0:8", ["const:a5fa18:8", "const:4:8"]]
- 00a5fa18 ["CALL", null, ["callee:0047157c:8"]]
+ 00a62e34 ["INT_ADD", "register:40f0:8", ["const:a62e34:8", "const:4:8"]]
+ 00a62e34 ["CALL", null, ["callee:0047157c:8"]]
- 00a5fa18 bytes 4d3ee897
+ 00a62e34 bytes d239e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ded36d005b4edc6f93b71953fe559e26"></a>

### [`00a5fab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fab4.md) → [`00a62ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62ed0.md) FUN_00a62ed0

採用 · 移動量 `+0x341c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5fac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fab4.md#insn-00a5fac8) · [`00a5fad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fab4.md#insn-00a5fad0)
- 新版 [`00a62ee4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62ed0.md#insn-00a62ee4) · [`00a62eec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62ed0.md#insn-00a62eec)

~~~diff
- 00a5fac8 ["INT_ADD", "register:40f0:8", ["const:a5fac8:8", "const:4:8"]]
- 00a5fac8 ["CALL", null, ["callee:00470e44:8"]]
+ 00a62ee4 ["INT_ADD", "register:40f0:8", ["const:a62ee4:8", "const:4:8"]]
+ 00a62ee4 ["CALL", null, ["callee:00470e44:8"]]
- 00a5fac8 bytes 533ce897
+ 00a62ee4 bytes d837e897
- 00a5fad0 ["INT_ADD", "register:40f0:8", ["const:a5fad0:8", "const:4:8"]]
- 00a5fad0 ["CALL", null, ["callee:00470e44:8"]]
+ 00a62eec ["INT_ADD", "register:40f0:8", ["const:a62eec:8", "const:4:8"]]
+ 00a62eec ["CALL", null, ["callee:00470e44:8"]]
- 00a5fad0 bytes 513ce897
+ 00a62eec bytes d637e897
~~~


<a id="compare-c26417942b38e654bcf5f1e26013f8ff"></a>

### [`00a5fae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fae4.md) → [`00a62f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f00.md) FUN_00a62f00

採用 · 移動量 `+0x341c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00470e44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00470/00470e44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5faf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fae4.md#insn-00a5faf8) · [`00a5fb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fae4.md#insn-00a5fb00) · [`00a5fb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fae4.md#insn-00a5fb08)
- 新版 [`00a62f14`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f00.md#insn-00a62f14) · [`00a62f1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f00.md#insn-00a62f1c) · [`00a62f24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f00.md#insn-00a62f24)

~~~diff
- 00a5faf8 ["INT_ADD", "register:40f0:8", ["const:a5faf8:8", "const:4:8"]]
- 00a5faf8 ["CALL", null, ["callee:00470e44:8"]]
+ 00a62f14 ["INT_ADD", "register:40f0:8", ["const:a62f14:8", "const:4:8"]]
+ 00a62f14 ["CALL", null, ["callee:00470e44:8"]]
- 00a5faf8 bytes 473ce897
+ 00a62f14 bytes cc37e897
- 00a5fb00 ["INT_ADD", "register:40f0:8", ["const:a5fb00:8", "const:4:8"]]
- 00a5fb00 ["CALL", null, ["callee:00470e44:8"]]
+ 00a62f1c ["INT_ADD", "register:40f0:8", ["const:a62f1c:8", "const:4:8"]]
+ 00a62f1c ["CALL", null, ["callee:00470e44:8"]]
- 00a5fb00 bytes 453ce897
+ 00a62f1c bytes ca37e897
- 00a5fb08 ["INT_ADD", "register:40f0:8", ["const:a5fb08:8", "const:4:8"]]
- 00a5fb08 ["CALL", null, ["callee:00470e44:8"]]
+ 00a62f24 ["INT_ADD", "register:40f0:8", ["const:a62f24:8", "const:4:8"]]
+ 00a62f24 ["CALL", null, ["callee:00470e44:8"]]
- 00a5fb08 bytes 433ce897
+ 00a62f24 bytes c837e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c00934ab29bf5be46cc0397f50d36f45"></a>

### [`00a5fb24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb24.md) → [`00a62f40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f40.md) FUN_00a62f40

採用 · 移動量 `+0x341c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5fb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb24.md#insn-00a5fb5c) · [`00a5fb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb24.md#insn-00a5fb70) · [`00a5fb78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb24.md#insn-00a5fb78)
- 新版 [`00a62f78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f40.md#insn-00a62f78) · [`00a62f8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f40.md#insn-00a62f8c) · [`00a62f94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62f40.md#insn-00a62f94)

~~~diff
- 00a5fb5c ["INT_ADD", "register:40f0:8", ["const:a5fb5c:8", "const:4:8"]]
- 00a5fb5c ["CALL", null, ["callee:00c58950:8"]]
+ 00a62f78 ["INT_ADD", "register:40f0:8", ["const:a62f78:8", "const:4:8"]]
+ 00a62f78 ["CALL", null, ["callee:00c58950:8"]]
- 00a5fb5c bytes 31d50794
+ 00a62f78 bytes 76d60794
- 00a5fb70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a5fb70 ["INT_ADD", "register:40f0:8", ["const:a5fb70:8", "const:4:8"]]
- 00a5fb70 ["CALLIND", null, ["register:0:8"]]
+ 00a62f8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a62f8c ["INT_ADD", "register:40f0:8", ["const:a62f8c:8", "const:4:8"]]
+ 00a62f8c ["CALLIND", null, ["register:0:8"]]
- 00a5fb70 bytes 00013fd6
+ 00a62f8c bytes 00013fd6
- 00a5fb78 ["INT_ADD", "register:40f0:8", ["const:a5fb78:8", "const:4:8"]]
- 00a5fb78 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00a62f94 ["INT_ADD", "register:40f0:8", ["const:a62f94:8", "const:4:8"]]
+ 00a62f94 ["CALL", null, ["callee:00c5cad0:8"]]
- 00a5fb78 bytes 8ee50794
+ 00a62f94 bytes cfe60794
~~~


<a id="compare-06cad9761056b3b6e73c0b271d29a092"></a>

### [`00a5fb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb90.md) → [`00a62fac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62fac.md) FUN_00a62fac

採用 · 移動量 `+0x341c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a5fbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb90.md#insn-00a5fbc8) · [`00a5fbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb90.md#insn-00a5fbdc) · [`00a5fbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a5f/00a5fb90.md#insn-00a5fbe4)
- 新版 [`00a62fe4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62fac.md#insn-00a62fe4) · [`00a62ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62fac.md#insn-00a62ff8) · [`00a63000`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a62/00a62fac.md#insn-00a63000)

~~~diff
- 00a5fbc8 ["INT_ADD", "register:40f0:8", ["const:a5fbc8:8", "const:4:8"]]
- 00a5fbc8 ["CALL", null, ["callee:00c58950:8"]]
+ 00a62fe4 ["INT_ADD", "register:40f0:8", ["const:a62fe4:8", "const:4:8"]]
+ 00a62fe4 ["CALL", null, ["callee:00c58950:8"]]
- 00a5fbc8 bytes 16d50794
+ 00a62fe4 bytes 5bd60794
- 00a5fbdc ["COPY", "register:0:8", ["register:4040:8"]]
- 00a5fbdc ["INT_ADD", "register:40f0:8", ["const:a5fbdc:8", "const:4:8"]]
- 00a5fbdc ["CALLIND", null, ["register:0:8"]]
+ 00a62ff8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a62ff8 ["INT_ADD", "register:40f0:8", ["const:a62ff8:8", "const:4:8"]]
+ 00a62ff8 ["CALLIND", null, ["register:0:8"]]
- 00a5fbdc bytes 00013fd6
+ 00a62ff8 bytes 00013fd6
- 00a5fbe4 ["INT_ADD", "register:40f0:8", ["const:a5fbe4:8", "const:4:8"]]
- 00a5fbe4 ["CALL", null, ["callee:00c5cad0:8"]]
+ 00a63000 ["INT_ADD", "register:40f0:8", ["const:a63000:8", "const:4:8"]]
+ 00a63000 ["CALL", null, ["callee:00c5cad0:8"]]
- 00a5fbe4 bytes 73e50794
+ 00a63000 bytes b4e60794
~~~


<a id="compare-25ac44540a6713d4a80849412fe6fd38"></a>

### [`00a63520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63520.md) → [`00a6696c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a66/00a6696c.md) FUN_00a6696c

採用 · 移動量 `+0x344c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a60fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a60/00a60fd0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00a636d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a636d0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a64420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a64/00a64420.md) · 呼出先 4件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`00a66b1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a66/00a66b1c.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a635a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63520.md#insn-00a635a8) · [`00a6367c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63520.md#insn-00a6367c) · [`00a6368c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63520.md#insn-00a6368c)
- 新版 [`00a669f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a66/00a6696c.md#insn-00a669f4) · [`00a66ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a66/00a6696c.md#insn-00a66ac8) · [`00a66ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a66/00a6696c.md#insn-00a66ad8)

~~~diff
- 00a635a8 ["INT_ADD", "register:40f0:8", ["const:a635a8:8", "const:4:8"]]
- 00a635a8 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a669f4 ["INT_ADD", "register:40f0:8", ["const:a669f4:8", "const:4:8"]]
+ 00a669f4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a635a8 bytes 06d70794
+ 00a669f4 bytes 3bd80794
- 00a6367c ["INT_ADD", "register:40f0:8", ["const:a6367c:8", "const:4:8"]]
- 00a6367c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a66ac8 ["INT_ADD", "register:40f0:8", ["const:a66ac8:8", "const:4:8"]]
+ 00a66ac8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a6367c bytes d9d60794
+ 00a66ac8 bytes 0ed80794
- 00a6368c ["INT_ADD", "register:40f0:8", ["const:a6368c:8", "const:4:8"]]
- 00a6368c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a66ad8 ["INT_ADD", "register:40f0:8", ["const:a66ad8:8", "const:4:8"]]
+ 00a66ad8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a6368c bytes d5d60794
+ 00a66ad8 bytes 0ad80794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6095cf133e74d0b56d2c16936d11b01d"></a>

### [`00a63d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63d00.md) → [`00a6714c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a67/00a6714c.md) FUN_00a6714c

採用 · 移動量 `+0x344c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00a63be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63be4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00a67030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a67/00a67030.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a63d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a63/00a63d00.md#insn-00a63d10)
- 新版 [`00a6715c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a67/00a6714c.md#insn-00a6715c)

~~~diff
- 00a63d10 ["INT_ADD", "register:40f0:8", ["const:a63d10:8", "const:4:8"]]
- 00a63d10 ["CALL", null, ["callee:00a67030:8"]]
+ 00a6715c ["INT_ADD", "register:40f0:8", ["const:a6715c:8", "const:4:8"]]
+ 00a6715c ["CALL", null, ["callee:00a67030:8"]]
- 00a63d10 bytes b5ffff97
+ 00a6715c bytes b5ffff97
~~~


<a id="compare-5954c2095c88ea4f02a4cf7dd62a58a2"></a>

### [`00a65654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65654.md) → [`00a68aa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68aa0.md) FUN_00a68aa0

採用 · 移動量 `+0x344c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009d7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d7/009d7060.md) · 呼出先 1件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md)
- 新版 呼出元 1件 [`009da134`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009da/009da134.md) · 呼出先 1件 [`00489edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00489/00489edc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6568c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65654.md#insn-00a6568c) · [`00a656a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65654.md#insn-00a656a0)
- 新版 [`00a68ad8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68aa0.md#insn-00a68ad8) · [`00a68aec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68aa0.md#insn-00a68aec)

~~~diff
- 00a6568c ["COPY", "register:0:8", ["register:4040:8"]]
- 00a6568c ["INT_ADD", "register:40f0:8", ["const:a6568c:8", "const:4:8"]]
- 00a6568c ["CALLIND", null, ["register:0:8"]]
+ 00a68ad8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a68ad8 ["INT_ADD", "register:40f0:8", ["const:a68ad8:8", "const:4:8"]]
+ 00a68ad8 ["CALLIND", null, ["register:0:8"]]
- 00a6568c bytes 00013fd6
+ 00a68ad8 bytes 00013fd6
- 00a656a0 ["INT_ADD", "register:40f0:8", ["const:a656a0:8", "const:4:8"]]
- 00a656a0 ["CALL", null, ["callee:00489edc:8"]]
+ 00a68aec ["INT_ADD", "register:40f0:8", ["const:a68aec:8", "const:4:8"]]
+ 00a68aec ["CALL", null, ["callee:00489edc:8"]]
- 00a656a0 bytes 8389e897
+ 00a68aec bytes fc84e897
~~~


<a id="compare-d5fcce8edaf04c80c53939fa17141f52"></a>

### [`00a656dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a656dc.md) → [`00a68b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68b28.md) FUN_00a68b28

採用 · 移動量 `+0x344c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a65708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a656dc.md#insn-00a65708) · [`00a6571c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a656dc.md#insn-00a6571c)
- 新版 [`00a68b54`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68b28.md#insn-00a68b54) · [`00a68b68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68b28.md#insn-00a68b68)

~~~diff
- 00a65708 ["INT_ADD", "register:40f0:8", ["const:a65708:8", "const:4:8"]]
- 00a65708 ["CALL", null, ["callee:00482990:8"]]
+ 00a68b54 ["INT_ADD", "register:40f0:8", ["const:a68b54:8", "const:4:8"]]
+ 00a68b54 ["CALL", null, ["callee:00482990:8"]]
- 00a65708 bytes 166ce897
+ 00a68b54 bytes 8f67e897
- 00a6571c ["INT_ADD", "register:40f0:8", ["const:a6571c:8", "const:4:8"]]
- 00a6571c ["CALL", null, ["callee:00482990:8"]]
+ 00a68b68 ["INT_ADD", "register:40f0:8", ["const:a68b68:8", "const:4:8"]]
+ 00a68b68 ["CALL", null, ["callee:00482990:8"]]
- 00a6571c bytes 116ce897
+ 00a68b68 bytes 8a67e897
~~~


<a id="compare-197e8e68dafd44188e524237925452d1"></a>

### [`00a65854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65854.md) → [`00a68ca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68ca0.md) FUN_00a68ca0

採用 · 移動量 `+0x344c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a65870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65854.md#insn-00a65870) · [`00a6587c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65854.md#insn-00a6587c) · [`00a65888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65854.md#insn-00a65888)
- 新版 [`00a68cbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68ca0.md#insn-00a68cbc) · [`00a68cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68ca0.md#insn-00a68cc8) · [`00a68cd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68ca0.md#insn-00a68cd4)

~~~diff
- 00a65870 ["INT_ADD", "register:40f0:8", ["const:a65870:8", "const:4:8"]]
- 00a65870 ["CALL", null, ["callee:004833c8:8"]]
+ 00a68cbc ["INT_ADD", "register:40f0:8", ["const:a68cbc:8", "const:4:8"]]
+ 00a68cbc ["CALL", null, ["callee:004833c8:8"]]
- 00a65870 bytes 4a6ee897
+ 00a68cbc bytes c369e897
- 00a6587c ["INT_ADD", "register:40f0:8", ["const:a6587c:8", "const:4:8"]]
- 00a6587c ["CALL", null, ["callee:004833c8:8"]]
+ 00a68cc8 ["INT_ADD", "register:40f0:8", ["const:a68cc8:8", "const:4:8"]]
+ 00a68cc8 ["CALL", null, ["callee:004833c8:8"]]
- 00a6587c bytes 476ee897
+ 00a68cc8 bytes c069e897
- 00a65888 ["INT_ADD", "register:40f0:8", ["const:a65888:8", "const:4:8"]]
- 00a65888 ["CALL", null, ["callee:004833c8:8"]]
+ 00a68cd4 ["INT_ADD", "register:40f0:8", ["const:a68cd4:8", "const:4:8"]]
+ 00a68cd4 ["CALL", null, ["callee:004833c8:8"]]
- 00a65888 bytes 446ee897
+ 00a68cd4 bytes bd69e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-acc5a9600e96624b7b17be3be8991258"></a>

### [`00a65944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65944.md) → [`00a68d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68d90.md) FUN_00a68d90

採用 · 移動量 `+0x344c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a1bab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a1b/00a1bab8.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a1ec60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a1e/00a1ec60.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a65964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65944.md#insn-00a65964) · [`00a65970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65944.md#insn-00a65970) · [`00a6598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a65944.md#insn-00a6598c)
- 新版 [`00a68db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68d90.md#insn-00a68db0) · [`00a68dbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68d90.md#insn-00a68dbc) · [`00a68dd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68d90.md#insn-00a68dd8)

~~~diff
- 00a65964 ["INT_ADD", "register:40f0:8", ["const:a65964:8", "const:4:8"]]
- 00a65964 ["CALL", null, ["callee:00482990:8"]]
+ 00a68db0 ["INT_ADD", "register:40f0:8", ["const:a68db0:8", "const:4:8"]]
+ 00a68db0 ["CALL", null, ["callee:00482990:8"]]
- 00a65964 bytes 7f6be897
+ 00a68db0 bytes f866e897
- 00a65970 ["INT_ADD", "register:40f0:8", ["const:a65970:8", "const:4:8"]]
- 00a65970 ["CALL", null, ["callee:00482990:8"]]
+ 00a68dbc ["INT_ADD", "register:40f0:8", ["const:a68dbc:8", "const:4:8"]]
+ 00a68dbc ["CALL", null, ["callee:00482990:8"]]
- 00a65970 bytes 7c6be897
+ 00a68dbc bytes f566e897
- 00a6598c ["INT_ADD", "register:40f0:8", ["const:a6598c:8", "const:4:8"]]
- 00a6598c ["CALL", null, ["callee:00482990:8"]]
+ 00a68dd8 ["INT_ADD", "register:40f0:8", ["const:a68dd8:8", "const:4:8"]]
+ 00a68dd8 ["CALL", null, ["callee:00482990:8"]]
- 00a6598c bytes 756be897
+ 00a68dd8 bytes ee66e897
~~~


<a id="compare-5e387d7410137ce7736fb0b0da3f9875"></a>

### [`00a659ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a659ac.md) → [`00a68df8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68df8.md) FUN_00a68df8

採用 · 移動量 `+0x344c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a23738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a23/00a23738.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a268e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a26/00a268e0.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a659cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a659ac.md#insn-00a659cc) · [`00a659d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a65/00a659ac.md#insn-00a659d8)
- 新版 [`00a68e18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68df8.md#insn-00a68e18) · [`00a68e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a68/00a68df8.md#insn-00a68e24)

~~~diff
- 00a659cc ["INT_ADD", "register:40f0:8", ["const:a659cc:8", "const:4:8"]]
- 00a659cc ["CALL", null, ["callee:004833c8:8"]]
+ 00a68e18 ["INT_ADD", "register:40f0:8", ["const:a68e18:8", "const:4:8"]]
+ 00a68e18 ["CALL", null, ["callee:004833c8:8"]]
- 00a659cc bytes f36de897
+ 00a68e18 bytes 6c69e897
- 00a659d8 ["INT_ADD", "register:40f0:8", ["const:a659d8:8", "const:4:8"]]
- 00a659d8 ["CALL", null, ["callee:004833c8:8"]]
+ 00a68e24 ["INT_ADD", "register:40f0:8", ["const:a68e24:8", "const:4:8"]]
+ 00a68e24 ["CALL", null, ["callee:004833c8:8"]]
- 00a659d8 bytes f06de897
+ 00a68e24 bytes 6969e897
~~~


<a id="compare-5eb8504ccd93edfabadca258194f34bf"></a>

### [`00a676c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a676c8.md) → [`00a6ab18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6ab18.md) FUN_00a6ab18

採用 · 移動量 `+0x3450` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a670d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a670d4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00a6a520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6a520.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a67730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a676c8.md#insn-00a67730) · [`00a67774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a67/00a676c8.md#insn-00a67774)
- 新版 [`00a6ab80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6ab18.md#insn-00a6ab80) · [`00a6abc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6a/00a6ab18.md#insn-00a6abc4)

~~~diff
- 00a67730 ["INT_ADD", "register:40f0:8", ["const:a67730:8", "const:4:8"]]
- 00a67730 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a6ab80 ["INT_ADD", "register:40f0:8", ["const:a6ab80:8", "const:4:8"]]
+ 00a6ab80 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a67730 bytes a4c60794
+ 00a6ab80 bytes d8c70794
- 00a67774 ["INT_ADD", "register:40f0:8", ["const:a67774:8", "const:4:8"]]
- 00a67774 ["CALL", null, ["callee:0043e144:8"]]
+ 00a6abc4 ["INT_ADD", "register:40f0:8", ["const:a6abc4:8", "const:4:8"]]
+ 00a6abc4 ["CALL", null, ["callee:0043e144:8"]]
- 00a67774 bytes e851e797
+ 00a6abc4 bytes 604de797
~~~


<a id="compare-419c7a724a61021eb9656ab9a1e9a175"></a>

### [`00a68f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f1c.md) → [`00a6c28c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c28c.md) FUN_00a6c28c

採用 · 移動量 `+0x3370` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a6967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a6967c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a6c9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c9ec.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a68f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f1c.md#insn-00a68f48)
- 新版 [`00a6c2b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c28c.md#insn-00a6c2b8)

~~~diff
- 00a68f48 ["INT_ADD", "register:40f0:8", ["const:a68f48:8", "const:4:8"]]
- 00a68f48 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a6c2b8 ["INT_ADD", "register:40f0:8", ["const:a6c2b8:8", "const:4:8"]]
+ 00a6c2b8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a68f48 bytes a6c00794
+ 00a6c2b8 bytes 12c20794
~~~


<a id="compare-74f0fbfb58882c0048682483104ff137"></a>

### [`00a68f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f68.md) → [`00a6c2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c2d8.md) FUN_00a6c2d8

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a66220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a66/00a66220.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0086a4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4a4.md) [`00a69354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a69354.md) [`00a6967c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a6967c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a6966c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a69/00a6966c.md) · 呼出先 5件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`0086cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cc94.md) [`00a6c6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c6c4.md) [`00a6c9ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c9ec.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a69068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f68.md#insn-00a69068) · [`00a690d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f68.md#insn-00a690d8) · [`00a691a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f68.md#insn-00a691a8)
- 新版 [`00a6c3d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c2d8.md#insn-00a6c3d8) · [`00a6c448`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c2d8.md#insn-00a6c448) · [`00a6c518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c2d8.md#insn-00a6c518)

~~~diff
- 00a69068 ["INT_ADD", "register:40f0:8", ["const:a69068:8", "const:4:8"]]
- 00a69068 ["CALL", null, ["callee:00a6c6c4:8"]]
+ 00a6c3d8 ["INT_ADD", "register:40f0:8", ["const:a6c3d8:8", "const:4:8"]]
+ 00a6c3d8 ["CALL", null, ["callee:00a6c6c4:8"]]
- 00a69068 bytes bb000094
+ 00a6c3d8 bytes bb000094
- 00a690d8 ["INT_ADD", "register:40f0:8", ["const:a690d8:8", "const:4:8"]]
- 00a690d8 ["CALL", null, ["callee:0043e144:8"]]
+ 00a6c448 ["INT_ADD", "register:40f0:8", ["const:a6c448:8", "const:4:8"]]
+ 00a6c448 ["CALL", null, ["callee:0043e144:8"]]
- 00a690d8 bytes 8f4be797
+ 00a6c448 bytes 3f47e797
- 00a691a8 ["INT_ADD", "register:40f0:8", ["const:a691a8:8", "const:4:8"]]
- 00a691a8 ["CALL", null, ["callee:0086cc94:8"]]
+ 00a6c518 ["INT_ADD", "register:40f0:8", ["const:a6c518:8", "const:4:8"]]
+ 00a6c518 ["CALL", null, ["callee:0086cc94:8"]]
- 00a691a8 bytes bf04f897
+ 00a6c518 bytes df01f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-586927fecc07107b7b1e121929208a1f"></a>

### [`00a692fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a692fc.md) → [`00a6c66c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c66c.md) FUN_00a6c66c

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0086a4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0086cc94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086c/0086cc94.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a69314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a692fc.md#insn-00a69314)
- 新版 [`00a6c684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c66c.md#insn-00a6c684)

~~~diff
- 00a69314 ["INT_ADD", "register:40f0:8", ["const:a69314:8", "const:4:8"]]
- 00a69314 ["CALL", null, ["callee:0086cc94:8"]]
+ 00a6c684 ["INT_ADD", "register:40f0:8", ["const:a6c684:8", "const:4:8"]]
+ 00a6c684 ["CALL", null, ["callee:0086cc94:8"]]
- 00a69314 bytes 6404f897
+ 00a6c684 bytes 8401f897
~~~


<a id="compare-261fca7700f09c54d43a277315a2a0ed"></a>

### [`00a69354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a69354.md) → [`00a6c6c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c6c4.md) FUN_00a6c6c4

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a68f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a68/00a68f68.md) · 呼出先 4件 [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00a6c2d8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c2d8.md) · 呼出先 4件 [`006bb094`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/006bb/006bb094.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a69398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a69354.md#insn-00a69398) · [`00a693e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a69354.md#insn-00a693e0) · [`00a69418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a69/00a69354.md#insn-00a69418)
- 新版 [`00a6c708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c6c4.md#insn-00a6c708) · [`00a6c750`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c6c4.md#insn-00a6c750) · [`00a6c788`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6c/00a6c6c4.md#insn-00a6c788)

~~~diff
- 00a69398 ["INT_ADD", "register:40f0:8", ["const:a69398:8", "const:4:8"]]
- 00a69398 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a6c708 ["INT_ADD", "register:40f0:8", ["const:a6c708:8", "const:4:8"]]
+ 00a6c708 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a69398 bytes 92bf0794
+ 00a6c708 bytes fec00794
- 00a693e0 ["INT_ADD", "register:40f0:8", ["const:a693e0:8", "const:4:8"]]
- 00a693e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a6c750 ["INT_ADD", "register:40f0:8", ["const:a6c750:8", "const:4:8"]]
+ 00a6c750 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a693e0 bytes 78bf0794
+ 00a6c750 bytes e4c00794
- 00a69418 ["INT_ADD", "register:40f0:8", ["const:a69418:8", "const:4:8"]]
- 00a69418 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a6c788 ["INT_ADD", "register:40f0:8", ["const:a6c788:8", "const:4:8"]]
+ 00a6c788 ["CALL", null, ["callee:00c5cc50:8"]]
- 00a69418 bytes c6bf0794
+ 00a6c788 bytes 32c10794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00d28035f8f8676247ec06dce9f2db8a"></a>

### [`00a6a23c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a23c.md) → [`00a6d5ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5ac.md) FUN_00a6d5ac

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md) [`00618600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00618/00618600.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) · 呼出先 2件 [`00a6d3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d3c4.md) [`00a6d770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d770.md)
- 新版 呼出元 7件 [`006076a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00607/006076a0.md) [`00608f30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00608/00608f30.md) [`00610fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00610/00610fa0.md) [`0061a64c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0061a/0061a64c.md) [`00702fd4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00702/00702fd4.md) · 呼出先 2件 [`00a70734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70734.md) [`00a70ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70ae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a23c.md#insn-00a6a258) · [`00a6a25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a23c.md#insn-00a6a25c)
- 新版 [`00a6d5c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5ac.md#insn-00a6d5c8) · [`00a6d5cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5ac.md#insn-00a6d5cc)

~~~diff
- 00a6a258 ["INT_ADD", "register:40f0:8", ["const:a6a258:8", "const:4:8"]]
- 00a6a258 ["CALL", null, ["callee:00a70ae0:8"]]
+ 00a6d5c8 ["INT_ADD", "register:40f0:8", ["const:a6d5c8:8", "const:4:8"]]
+ 00a6d5c8 ["CALL", null, ["callee:00a70ae0:8"]]
- 00a6a258 bytes 460d0094
+ 00a6d5c8 bytes 460d0094
- 00a6a25c ["INT_ADD", "register:40f0:8", ["const:a6a25c:8", "const:4:8"]]
- 00a6a25c ["CALL", null, ["callee:00a70734:8"]]
+ 00a6d5cc ["INT_ADD", "register:40f0:8", ["const:a6d5cc:8", "const:4:8"]]
+ 00a6d5cc ["CALL", null, ["callee:00a70734:8"]]
- 00a6a25c bytes 5a0c0094
+ 00a6d5cc bytes 5a0c0094
~~~


<a id="compare-e08ea3fe531dba5be89ba7bf0252f2a0"></a>

### [`00a6a270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a270.md) → [`00a6d5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5e0.md) FUN_00a6d5e0

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`00a6d3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d3c4.md) [`00a6d770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d770.md)
- 新版 呼出元 1件 [`007e2848`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007e2/007e2848.md) · 呼出先 2件 [`00a70734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70734.md) [`00a70ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70ae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a270.md#insn-00a6a288) · [`00a6a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a270.md#insn-00a6a28c)
- 新版 [`00a6d5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5e0.md#insn-00a6d5f8) · [`00a6d5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d5e0.md#insn-00a6d5fc)

~~~diff
- 00a6a288 ["INT_ADD", "register:40f0:8", ["const:a6a288:8", "const:4:8"]]
- 00a6a288 ["CALL", null, ["callee:00a70ae0:8"]]
+ 00a6d5f8 ["INT_ADD", "register:40f0:8", ["const:a6d5f8:8", "const:4:8"]]
+ 00a6d5f8 ["CALL", null, ["callee:00a70ae0:8"]]
- 00a6a288 bytes 3a0d0094
+ 00a6d5f8 bytes 3a0d0094
- 00a6a28c ["INT_ADD", "register:40f0:8", ["const:a6a28c:8", "const:4:8"]]
- 00a6a28c ["CALL", null, ["callee:00a70734:8"]]
+ 00a6d5fc ["INT_ADD", "register:40f0:8", ["const:a6d5fc:8", "const:4:8"]]
+ 00a6d5fc ["CALL", null, ["callee:00a70734:8"]]
- 00a6a28c bytes 4e0c0094
+ 00a6d5fc bytes 4e0c0094
~~~


<a id="compare-5e9764e315980384a399d50880ab1fd8"></a>

### [`00a6a3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a3ec.md) → [`00a6d75c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d75c.md) FUN_00a6d75c

採用 · 移動量 `+0x3370` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a3ec.md#insn-00a6a408) · [`00a6a428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a3ec.md#insn-00a6a428)
- 新版 [`00a6d778`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d75c.md#insn-00a6d778) · [`00a6d798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d75c.md#insn-00a6d798)

~~~diff
- 00a6a408 ["INT_ADD", "register:40f0:8", ["const:a6a408:8", "const:4:8"]]
- 00a6a408 ["CALL", null, ["callee:00c58950:8"]]
+ 00a6d778 ["INT_ADD", "register:40f0:8", ["const:a6d778:8", "const:4:8"]]
+ 00a6d778 ["CALL", null, ["callee:00c58950:8"]]
- 00a6a408 bytes 06ab0794
+ 00a6d778 bytes 76ac0794
- 00a6a428 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a6a428 ["INT_ADD", "register:40f0:8", ["const:a6a428:8", "const:4:8"]]
- 00a6a428 ["CALLIND", null, ["register:0:8"]]
+ 00a6d798 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a6d798 ["INT_ADD", "register:40f0:8", ["const:a6d798:8", "const:4:8"]]
+ 00a6d798 ["CALLIND", null, ["register:0:8"]]
- 00a6a428 bytes 00013fd6
+ 00a6d798 bytes 00013fd6
~~~


<a id="compare-74521cf2d4b659f6ebf4e9befa48deda"></a>

### [`00a6a68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a68c.md) → [`00a6d9fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d9fc.md) FUN_00a6d9fc

採用 · 移動量 `+0x3370` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c58950`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58950.md) [`00c5cad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cad0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a68c.md#insn-00a6a6a8) · [`00a6a6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a68c.md#insn-00a6a6c8)
- 新版 [`00a6da18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d9fc.md#insn-00a6da18) · [`00a6da38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6d9fc.md#insn-00a6da38)

~~~diff
- 00a6a6a8 ["INT_ADD", "register:40f0:8", ["const:a6a6a8:8", "const:4:8"]]
- 00a6a6a8 ["CALL", null, ["callee:00c58950:8"]]
+ 00a6da18 ["INT_ADD", "register:40f0:8", ["const:a6da18:8", "const:4:8"]]
+ 00a6da18 ["CALL", null, ["callee:00c58950:8"]]
- 00a6a6a8 bytes 5eaa0794
+ 00a6da18 bytes ceab0794
- 00a6a6c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a6a6c8 ["INT_ADD", "register:40f0:8", ["const:a6a6c8:8", "const:4:8"]]
- 00a6a6c8 ["CALLIND", null, ["register:0:8"]]
+ 00a6da38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a6da38 ["INT_ADD", "register:40f0:8", ["const:a6da38:8", "const:4:8"]]
+ 00a6da38 ["CALLIND", null, ["register:0:8"]]
- 00a6a6c8 bytes 00013fd6
+ 00a6da38 bytes 00013fd6
~~~


<a id="compare-ca56be865f1463c34d4991fedd0315dc"></a>

### [`00a6a6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a6dc.md) → [`00a6da4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da4c.md) FUN_00a6da4c

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f918.md) · 呼出先 1件 [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md)
- 新版 呼出元 1件 [`00a32ac4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a32ac4.md) · 呼出先 1件 [`004833c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/004833c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a6dc.md#insn-00a6a6fc) · [`00a6a708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a6dc.md#insn-00a6a708)
- 新版 [`00a6da6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da4c.md#insn-00a6da6c) · [`00a6da78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da4c.md#insn-00a6da78)

~~~diff
- 00a6a6fc ["INT_ADD", "register:40f0:8", ["const:a6a6fc:8", "const:4:8"]]
- 00a6a6fc ["CALL", null, ["callee:004833c8:8"]]
+ 00a6da6c ["INT_ADD", "register:40f0:8", ["const:a6da6c:8", "const:4:8"]]
+ 00a6da6c ["CALL", null, ["callee:004833c8:8"]]
- 00a6a6fc bytes a75ae897
+ 00a6da6c bytes 5756e897
- 00a6a708 ["INT_ADD", "register:40f0:8", ["const:a6a708:8", "const:4:8"]]
- 00a6a708 ["CALL", null, ["callee:004833c8:8"]]
+ 00a6da78 ["INT_ADD", "register:40f0:8", ["const:a6da78:8", "const:4:8"]]
+ 00a6da78 ["CALL", null, ["callee:004833c8:8"]]
- 00a6a708 bytes a45ae897
+ 00a6da78 bytes 5456e897
~~~


<a id="compare-9218c543469dda3ebe5796c9d288b3c9"></a>

### [`00a6a720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a720.md) → [`00a6da90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da90.md) FUN_00a6da90

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f414.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a325c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a32/00a325c0.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a720.md#insn-00a6a738) · [`00a6a744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a720.md#insn-00a6a744) · [`00a6a750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a720.md#insn-00a6a750)
- 新版 [`00a6daa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da90.md#insn-00a6daa8) · [`00a6dab4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da90.md#insn-00a6dab4) · [`00a6dac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6da90.md#insn-00a6dac0)

~~~diff
- 00a6a738 ["INT_ADD", "register:40f0:8", ["const:a6a738:8", "const:4:8"]]
- 00a6a738 ["CALL", null, ["callee:00482990:8"]]
+ 00a6daa8 ["INT_ADD", "register:40f0:8", ["const:a6daa8:8", "const:4:8"]]
+ 00a6daa8 ["CALL", null, ["callee:00482990:8"]]
- 00a6a738 bytes 0a58e897
+ 00a6daa8 bytes ba53e897
- 00a6a744 ["INT_ADD", "register:40f0:8", ["const:a6a744:8", "const:4:8"]]
- 00a6a744 ["CALL", null, ["callee:00482990:8"]]
+ 00a6dab4 ["INT_ADD", "register:40f0:8", ["const:a6dab4:8", "const:4:8"]]
+ 00a6dab4 ["CALL", null, ["callee:00482990:8"]]
- 00a6a744 bytes 0758e897
+ 00a6dab4 bytes b753e897
- 00a6a750 ["INT_ADD", "register:40f0:8", ["const:a6a750:8", "const:4:8"]]
- 00a6a750 ["CALL", null, ["callee:00482990:8"]]
+ 00a6dac0 ["INT_ADD", "register:40f0:8", ["const:a6dac0:8", "const:4:8"]]
+ 00a6dac0 ["CALL", null, ["callee:00482990:8"]]
- 00a6a750 bytes 0458e897
+ 00a6dac0 bytes b453e897
~~~


<a id="compare-97b534898c3e9d87c460f776c6fc8529"></a>

### [`00a6a764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a764.md) → [`00a6dad4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6dad4.md) FUN_00a6dad4

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`0086d124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d124.md)
- 新版 呼出元 1件 [`00851e40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00851/00851e40.md) · 呼出先 1件 [`0086f914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f914.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6a77c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a764.md#insn-00a6a77c)
- 新版 [`00a6daec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6d/00a6dad4.md#insn-00a6daec)

~~~diff
- 00a6a77c ["INT_ADD", "register:40f0:8", ["const:a6a77c:8", "const:4:8"]]
- 00a6a77c ["CALL", null, ["callee:0086f914:8"]]
+ 00a6daec ["INT_ADD", "register:40f0:8", ["const:a6daec:8", "const:4:8"]]
+ 00a6daec ["CALL", null, ["callee:0086f914:8"]]
- 00a6a77c bytes 6a0af897
+ 00a6daec bytes 8a07f897
~~~


<a id="compare-be966178f47b4e45b0c0383bba03c438"></a>

### [`00a6b094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b094.md) → [`00a6e404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6e404.md) FUN_00a6e404

採用 · 移動量 `+0x3370` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 2件 [`00a6b0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b0b8.md) [`00a6b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b588.md)
- 新版 呼出元 1件 [`00b2dba4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b2d/00b2dba4.md) · 呼出先 2件 [`00a6e428`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6e428.md) [`00a6e8f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6e8f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6b0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b094.md#insn-00a6b0a4)
- 新版 [`00a6e414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6e404.md#insn-00a6e414)

~~~diff
- 00a6b0a4 ["INT_ADD", "register:40f0:8", ["const:a6b0a4:8", "const:4:8"]]
- 00a6b0a4 ["CALL", null, ["callee:00a6e428:8"]]
+ 00a6e414 ["INT_ADD", "register:40f0:8", ["const:a6e414:8", "const:4:8"]]
+ 00a6e414 ["CALL", null, ["callee:00a6e428:8"]]
- 00a6b0a4 bytes 05000094
+ 00a6e414 bytes 05000094
~~~


<a id="compare-065e3d1e2bd21f9ce464c5e5a24c9343"></a>

### [`00a6b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b948.md) → [`00a6ecb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ecb8.md) FUN_00a6ecb8

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086cf64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cf64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086f754`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f754.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6b968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b948.md#insn-00a6b968)
- 新版 [`00a6ecd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ecb8.md#insn-00a6ecd8)

~~~diff
- 00a6b968 ["INT_ADD", "register:40f0:8", ["const:a6b968:8", "const:4:8"]]
- 00a6b968 ["CALL", null, ["callee:0086f754:8"]]
+ 00a6ecd8 ["INT_ADD", "register:40f0:8", ["const:a6ecd8:8", "const:4:8"]]
+ 00a6ecd8 ["CALL", null, ["callee:0086f754:8"]]
- 00a6b968 bytes 7f05f897
+ 00a6ecd8 bytes 9f02f897
~~~


<a id="compare-1296989af053ce23868511966be42ca1"></a>

### [`00a6b9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9c0.md) → [`00a6ed30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed30.md) FUN_00a6ed30

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0075ec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ec84.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 1件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md)
- 新版 呼出元 2件 [`00760d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00760/00760d6c.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) · 呼出先 1件 [`005c3dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/005c3/005c3dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6b9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9c0.md#insn-00a6b9d8)
- 新版 [`00a6ed48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed30.md#insn-00a6ed48)

~~~diff
- 00a6b9d8 ["INT_ADD", "register:40f0:8", ["const:a6b9d8:8", "const:4:8"]]
- 00a6b9d8 ["CALL", null, ["callee:005c3dc8:8"]]
+ 00a6ed48 ["INT_ADD", "register:40f0:8", ["const:a6ed48:8", "const:4:8"]]
+ 00a6ed48 ["CALL", null, ["callee:005c3dc8:8"]]
- 00a6b9d8 bytes 7158ed97
+ 00a6ed48 bytes 2054ed97
~~~


<a id="compare-255b851cb09954e61e4b42647dcd3a19"></a>

### [`00a6b9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9f0.md) → [`00a6ed60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed60.md) FUN_00a6ed60

採用 · 移動量 `+0x3370` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0075ec84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ec84.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`009d8ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d8/009d8ee4.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 3件 [`00760d6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00760/00760d6c.md) [`00761080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00761/00761080.md) [`009dbfbc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/009db/009dbfbc.md) · 呼出先 6件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6ba70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9f0.md#insn-00a6ba70) · [`00a6ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9f0.md#insn-00a6ba80) · [`00a6baac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6b9f0.md#insn-00a6baac)
- 新版 [`00a6ede0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed60.md#insn-00a6ede0) · [`00a6edf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed60.md#insn-00a6edf0) · [`00a6ee1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6e/00a6ed60.md#insn-00a6ee1c)

~~~diff
- 00a6ba70 ["INT_ADD", "register:40f0:8", ["const:a6ba70:8", "const:4:8"]]
- 00a6ba70 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a6ede0 ["INT_ADD", "register:40f0:8", ["const:a6ede0:8", "const:4:8"]]
+ 00a6ede0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a6ba70 bytes d4b50794
+ 00a6ede0 bytes 40b70794
- 00a6ba80 ["INT_ADD", "register:40f0:8", ["const:a6ba80:8", "const:4:8"]]
- 00a6ba80 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a6edf0 ["INT_ADD", "register:40f0:8", ["const:a6edf0:8", "const:4:8"]]
+ 00a6edf0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00a6ba80 bytes 2cb60794
+ 00a6edf0 bytes 98b70794
- 00a6baac ["INT_ADD", "register:40f0:8", ["const:a6baac:8", "const:4:8"]]
- 00a6baac ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a6ee1c ["INT_ADD", "register:40f0:8", ["const:a6ee1c:8", "const:4:8"]]
+ 00a6ee1c ["CALL", null, ["callee:00c5cb00:8"]]
- 00a6baac bytes cdb50794
+ 00a6ee1c bytes 39b70794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5de8255b9fa58d76799b6d81f863cc3"></a>

### [`00a6c898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6c898.md) → [`00a6fc08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fc08.md) FUN_00a6fc08

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a6caf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6caf0.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)
- 新版 呼出元 1件 [`00a6fe60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fe60.md) · 呼出先 2件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6c898.md#insn-00a6c8d0) · [`00a6c8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6c898.md#insn-00a6c8f8) · [`00a6c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6c898.md#insn-00a6c934)
- 新版 [`00a6fc40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fc08.md#insn-00a6fc40) · [`00a6fc68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fc08.md#insn-00a6fc68) · [`00a6fca4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fc08.md#insn-00a6fca4)

~~~diff
- 00a6c8d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a6c8d0 ["INT_ADD", "register:40f0:8", ["const:a6c8d0:8", "const:4:8"]]
- 00a6c8d0 ["CALLIND", null, ["register:0:8"]]
+ 00a6fc40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a6fc40 ["INT_ADD", "register:40f0:8", ["const:a6fc40:8", "const:4:8"]]
+ 00a6fc40 ["CALLIND", null, ["register:0:8"]]
- 00a6c8d0 bytes 00013fd6
+ 00a6fc40 bytes 00013fd6
- 00a6c8f8 ["INT_ADD", "register:40f0:8", ["const:a6c8f8:8", "const:4:8"]]
- 00a6c8f8 ["CALL", null, ["callee:0043e144:8"]]
+ 00a6fc68 ["INT_ADD", "register:40f0:8", ["const:a6fc68:8", "const:4:8"]]
+ 00a6fc68 ["CALL", null, ["callee:0043e144:8"]]
- 00a6c8f8 bytes 873de797
+ 00a6fc68 bytes 3739e797
- 00a6c934 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a6c934 ["INT_ADD", "register:40f0:8", ["const:a6c934:8", "const:4:8"]]
- 00a6c934 ["CALLIND", null, ["register:0:8"]]
+ 00a6fca4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a6fca4 ["INT_ADD", "register:40f0:8", ["const:a6fca4:8", "const:4:8"]]
+ 00a6fca4 ["CALLIND", null, ["register:0:8"]]
- 00a6c934 bytes 00013fd6
+ 00a6fca4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a14d5925c8cda944c9260274ace8e406"></a>

### [`00a6caa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6caa0.md) → [`00a6fe10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fe10.md) FUN_00a6fe10

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 1件 [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)
- 新版 呼出元 1件 [`00940798`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00940/00940798.md) · 呼出先 1件 [`00693c50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00693/00693c50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6cac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6c/00a6caa0.md#insn-00a6cac8)
- 新版 [`00a6fe38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6fe10.md#insn-00a6fe38)

~~~diff
- 00a6cac8 ["INT_ADD", "register:40f0:8", ["const:a6cac8:8", "const:4:8"]]
- 00a6cac8 ["CALL", null, ["callee:00693c50:8"]]
+ 00a6fe38 ["INT_ADD", "register:40f0:8", ["const:a6fe38:8", "const:4:8"]]
+ 00a6fe38 ["CALL", null, ["callee:00693c50:8"]]
- 00a6cac8 bytes 5494f097
+ 00a6fe38 bytes 868ff097
~~~


<a id="compare-6817f9199928cb820cf91fefa07632e7"></a>

### [`00a6d448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d448.md) → [`00a707b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a707b8.md) FUN_00a707b8

採用 · 移動量 `+0x3370` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a6bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6b/00a6bdb4.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00a6f124`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a6f/00a6f124.md) · 呼出先 3件 [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6d478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d448.md#insn-00a6d478) · [`00a6d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d448.md#insn-00a6d490) · [`00a6d4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d448.md#insn-00a6d4ac)
- 新版 [`00a707e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a707b8.md#insn-00a707e8) · [`00a70800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a707b8.md#insn-00a70800) · [`00a7081c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a707b8.md#insn-00a7081c)

~~~diff
- 00a6d478 ["INT_ADD", "register:40f0:8", ["const:a6d478:8", "const:4:8"]]
- 00a6d478 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a707e8 ["INT_ADD", "register:40f0:8", ["const:a707e8:8", "const:4:8"]]
+ 00a707e8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a6d478 bytes 52af0794
+ 00a707e8 bytes beb00794
- 00a6d490 ["INT_ADD", "register:40f0:8", ["const:a6d490:8", "const:4:8"]]
- 00a6d490 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a70800 ["INT_ADD", "register:40f0:8", ["const:a70800:8", "const:4:8"]]
+ 00a70800 ["CALL", null, ["callee:00c5cc50:8"]]
- 00a6d490 bytes a8af0794
+ 00a70800 bytes 14b10794
- 00a6d4ac ["INT_ADD", "register:40f0:8", ["const:a6d4ac:8", "const:4:8"]]
- 00a6d4ac ["CALL", null, ["callee:00472de0:8"]]
+ 00a7081c ["INT_ADD", "register:40f0:8", ["const:a7081c:8", "const:4:8"]]
+ 00a7081c ["CALL", null, ["callee:00472de0:8"]]
- 00a6d4ac bytes c10de897
+ 00a7081c bytes 7109e897
~~~


<a id="compare-28bed8f3d550fe1950d095088ba97042"></a>

### [`00a6d734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d734.md) → [`00a70aa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70aa4.md) FUN_00a70aa4

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086cfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086cfc0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086f7b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0086f/0086f7b0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6d750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d734.md#insn-00a6d750)
- 新版 [`00a70ac0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70aa4.md#insn-00a70ac0)

~~~diff
- 00a6d750 ["INT_ADD", "register:40f0:8", ["const:a6d750:8", "const:4:8"]]
- 00a6d750 ["CALL", null, ["callee:0086f7b0:8"]]
+ 00a70ac0 ["INT_ADD", "register:40f0:8", ["const:a70ac0:8", "const:4:8"]]
+ 00a70ac0 ["CALL", null, ["callee:0086f7b0:8"]]
- 00a6d750 bytes 1cfef797
+ 00a70ac0 bytes 3cfbf797
~~~


<a id="compare-21f78a6794ddd060cf2677289e38323f"></a>

### [`00a6d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d838.md) → [`00a70ba8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70ba8.md) FUN_00a70ba8

採用 · 移動量 `+0x3370` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5caf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5caf0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a6d848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6d/00a6d838.md#insn-00a6d848)
- 新版 [`00a70bb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a70/00a70ba8.md#insn-00a70bb8)

~~~diff
- 00a6d848 ["INT_ADD", "register:40f0:8", ["const:a6d848:8", "const:4:8"]]
- 00a6d848 ["CALL", null, ["callee:00c5caf0:8"]]
+ 00a70bb8 ["INT_ADD", "register:40f0:8", ["const:a70bb8:8", "const:4:8"]]
+ 00a70bb8 ["CALL", null, ["callee:00c5caf0:8"]]
- 00a6d848 bytes 62ae0794
+ 00a70bb8 bytes ceaf0794
~~~


<a id="compare-29ec0867adb0ac88f0723dfdba1ade39"></a>

### [`00a7fcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7f/00a7fcc4.md) → [`00a8301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a83/00a8301c.md) FUN_00a8301c

採用 · 移動量 `+0x3358` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00a77094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a77/00a77094.md) [`00a7fcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7f/00a7fcc4.md) · 呼出先 2件 [`00a7fcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7f/00a7fcc4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 2件 [`00a7a3ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a7a/00a7a3ec.md) [`00a8301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a83/00a8301c.md) · 呼出先 2件 [`00a8301c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a83/00a8301c.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a7fce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7f/00a7fcc4.md#insn-00a7fce4) · [`00a7fcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a7f/00a7fcc4.md#insn-00a7fcf0)
- 新版 [`00a8303c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a83/00a8301c.md#insn-00a8303c) · [`00a83048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a83/00a8301c.md#insn-00a83048)

~~~diff
- 00a7fce4 ["INT_ADD", "register:40f0:8", ["const:a7fce4:8", "const:4:8"]]
- 00a7fce4 ["CALL", null, ["local:b0:8"]]
+ 00a8303c ["INT_ADD", "register:40f0:8", ["const:a8303c:8", "const:4:8"]]
+ 00a8303c ["CALL", null, ["local:b0:8"]]
- 00a7fce4 bytes f8ffff97
+ 00a8303c bytes f8ffff97
- 00a7fcf0 ["INT_ADD", "register:40f0:8", ["const:a7fcf0:8", "const:4:8"]]
- 00a7fcf0 ["CALL", null, ["local:b0:8"]]
+ 00a83048 ["INT_ADD", "register:40f0:8", ["const:a83048:8", "const:4:8"]]
+ 00a83048 ["CALL", null, ["local:b0:8"]]
- 00a7fcf0 bytes f5ffff97
+ 00a83048 bytes f5ffff97
~~~


<a id="compare-fc6708f3a90686f1056688b91bd0bdbd"></a>

### [`00a87c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c30.md) → [`00a8af88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8af88.md) FUN_00a8af88

採用 · 移動量 `+0x3358` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 1件 [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a1929c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a19/00a1929c.md) · 呼出先 1件 [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c30.md#insn-00a87c4c) · [`00a87c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c30.md#insn-00a87c58) · [`00a87c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c30.md#insn-00a87c68)
- 新版 [`00a8afa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8af88.md#insn-00a8afa4) · [`00a8afb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8af88.md#insn-00a8afb0) · [`00a8afc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8af88.md#insn-00a8afc0)

~~~diff
- 00a87c4c ["INT_ADD", "register:40f0:8", ["const:a87c4c:8", "const:4:8"]]
- 00a87c4c ["CALL", null, ["callee:00483638:8"]]
+ 00a8afa4 ["INT_ADD", "register:40f0:8", ["const:a8afa4:8", "const:4:8"]]
+ 00a8afa4 ["CALL", null, ["callee:00483638:8"]]
- 00a87c4c bytes efe5e797
+ 00a8afa4 bytes a5e1e797
- 00a87c58 ["INT_ADD", "register:40f0:8", ["const:a87c58:8", "const:4:8"]]
- 00a87c58 ["CALL", null, ["callee:00483638:8"]]
+ 00a8afb0 ["INT_ADD", "register:40f0:8", ["const:a8afb0:8", "const:4:8"]]
+ 00a8afb0 ["CALL", null, ["callee:00483638:8"]]
- 00a87c58 bytes ece5e797
+ 00a8afb0 bytes a2e1e797
- 00a87c68 ["INT_ADD", "register:40f0:8", ["const:a87c68:8", "const:4:8"]]
- 00a87c68 ["CALL", null, ["callee:00483638:8"]]
+ 00a8afc0 ["INT_ADD", "register:40f0:8", ["const:a8afc0:8", "const:4:8"]]
+ 00a8afc0 ["CALL", null, ["callee:00483638:8"]]
- 00a87c68 bytes e8e5e797
+ 00a8afc0 bytes 9ee1e797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5788f2ac63ab4ba047e62b0539916b1f"></a>

### [`00a87c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c94.md) → [`00a8afec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8afec.md) FUN_00a8afec

採用 · 移動量 `+0x3358` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c94.md#insn-00a87cac) · [`00a87cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c94.md#insn-00a87cb8) · [`00a87cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87c94.md#insn-00a87cc4)
- 新版 [`00a8b004`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8afec.md#insn-00a8b004) · [`00a8b010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8afec.md#insn-00a8b010) · [`00a8b01c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8a/00a8afec.md#insn-00a8b01c)

~~~diff
- 00a87cac ["INT_ADD", "register:40f0:8", ["const:a87cac:8", "const:4:8"]]
- 00a87cac ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b004 ["INT_ADD", "register:40f0:8", ["const:a8b004:8", "const:4:8"]]
+ 00a8b004 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87cac bytes 82e3e797
+ 00a8b004 bytes 38dfe797
- 00a87cb8 ["INT_ADD", "register:40f0:8", ["const:a87cb8:8", "const:4:8"]]
- 00a87cb8 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b010 ["INT_ADD", "register:40f0:8", ["const:a8b010:8", "const:4:8"]]
+ 00a8b010 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87cb8 bytes 7fe3e797
+ 00a8b010 bytes 35dfe797
- 00a87cc4 ["INT_ADD", "register:40f0:8", ["const:a87cc4:8", "const:4:8"]]
- 00a87cc4 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b01c ["INT_ADD", "register:40f0:8", ["const:a8b01c:8", "const:4:8"]]
+ 00a8b01c ["CALL", null, ["callee:00482ce4:8"]]
- 00a87cc4 bytes 7ce3e797
+ 00a8b01c bytes 32dfe797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b0b7f04e6d242045a955d387484ffbe"></a>

### [`00a87d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87d24.md) → [`00a8b07c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b07c.md) FUN_00a8b07c

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87d24.md#insn-00a87d38)
- 新版 [`00a8b090`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b07c.md#insn-00a8b090)

~~~diff
- 00a87d38 ["INT_ADD", "register:40f0:8", ["const:a87d38:8", "const:4:8"]]
- 00a87d38 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b090 ["INT_ADD", "register:40f0:8", ["const:a8b090:8", "const:4:8"]]
+ 00a8b090 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87d38 bytes 5fe3e797
+ 00a8b090 bytes 15dfe797
~~~


<a id="compare-3075ff3f660a50e371d683d234952635"></a>

### [`00a87d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87d70.md) → [`00a8b0c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b0c8.md) FUN_00a8b0c8

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87d70.md#insn-00a87d84)
- 新版 [`00a8b0dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b0c8.md#insn-00a8b0dc)

~~~diff
- 00a87d84 ["INT_ADD", "register:40f0:8", ["const:a87d84:8", "const:4:8"]]
- 00a87d84 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b0dc ["INT_ADD", "register:40f0:8", ["const:a8b0dc:8", "const:4:8"]]
+ 00a8b0dc ["CALL", null, ["callee:00482ce4:8"]]
- 00a87d84 bytes 4ce3e797
+ 00a8b0dc bytes 02dfe797
~~~


<a id="compare-01716b1b0de495512da933ff19b9216f"></a>

### [`00a87db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87db4.md) → [`00a8b10c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b10c.md) FUN_00a8b10c

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87db4.md#insn-00a87dc8)
- 新版 [`00a8b120`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b10c.md#insn-00a8b120)

~~~diff
- 00a87dc8 ["INT_ADD", "register:40f0:8", ["const:a87dc8:8", "const:4:8"]]
- 00a87dc8 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b120 ["INT_ADD", "register:40f0:8", ["const:a8b120:8", "const:4:8"]]
+ 00a8b120 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87dc8 bytes 3be3e797
+ 00a8b120 bytes f1dee797
~~~


<a id="compare-cebe7edb13ae252afe0cd878e0e58ccd"></a>

### [`00a87df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87df0.md) → [`00a8b148`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b148.md) FUN_00a8b148

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a0b29c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a0b/00a0b29c.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87df0.md#insn-00a87e04)
- 新版 [`00a8b15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b148.md#insn-00a8b15c)

~~~diff
- 00a87e04 ["INT_ADD", "register:40f0:8", ["const:a87e04:8", "const:4:8"]]
- 00a87e04 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b15c ["INT_ADD", "register:40f0:8", ["const:a8b15c:8", "const:4:8"]]
+ 00a8b15c ["CALL", null, ["callee:00482ce4:8"]]
- 00a87e04 bytes 2ce3e797
+ 00a8b15c bytes e2dee797
~~~


<a id="compare-06cc1962598cc5e615258d64480c209a"></a>

### [`00a87e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87e28.md) → [`00a8b180`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b180.md) FUN_00a8b180

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 1件 [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87e28.md#insn-00a87e4c)
- 新版 [`00a8b1a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b180.md#insn-00a8b1a4)

~~~diff
- 00a87e4c ["INT_ADD", "register:40f0:8", ["const:a87e4c:8", "const:4:8"]]
- 00a87e4c ["CALL", null, ["callee:00483638:8"]]
+ 00a8b1a4 ["INT_ADD", "register:40f0:8", ["const:a8b1a4:8", "const:4:8"]]
+ 00a8b1a4 ["CALL", null, ["callee:00483638:8"]]
- 00a87e4c bytes 6fe5e797
+ 00a8b1a4 bytes 25e1e797
~~~


<a id="compare-403c382da8dbfc95d14f6ee95c7aafb5"></a>

### [`00a87e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87e6c.md) → [`00a8b1c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b1c4.md) FUN_00a8b1c4

採用 · 移動量 `+0x3358` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87e6c.md#insn-00a87e84) · [`00a87ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87e6c.md#insn-00a87ea0)
- 新版 [`00a8b1dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b1c4.md#insn-00a8b1dc) · [`00a8b1f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b1c4.md#insn-00a8b1f8)

~~~diff
- 00a87e84 ["INT_ADD", "register:40f0:8", ["const:a87e84:8", "const:4:8"]]
- 00a87e84 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b1dc ["INT_ADD", "register:40f0:8", ["const:a8b1dc:8", "const:4:8"]]
+ 00a8b1dc ["CALL", null, ["callee:00482ce4:8"]]
- 00a87e84 bytes 0ce3e797
+ 00a8b1dc bytes c2dee797
- 00a87ea0 ["INT_ADD", "register:40f0:8", ["const:a87ea0:8", "const:4:8"]]
- 00a87ea0 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b1f8 ["INT_ADD", "register:40f0:8", ["const:a8b1f8:8", "const:4:8"]]
+ 00a8b1f8 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87ea0 bytes 05e3e797
+ 00a8b1f8 bytes bbdee797
~~~


<a id="compare-5650911a50009e0f1a54622d7ef9ebba"></a>

### [`00a87ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87ed8.md) → [`00a8b230`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b230.md) FUN_00a8b230

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87ed8.md#insn-00a87eec)
- 新版 [`00a8b244`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b230.md#insn-00a8b244)

~~~diff
- 00a87eec ["INT_ADD", "register:40f0:8", ["const:a87eec:8", "const:4:8"]]
- 00a87eec ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b244 ["INT_ADD", "register:40f0:8", ["const:a8b244:8", "const:4:8"]]
+ 00a8b244 ["CALL", null, ["callee:00482ce4:8"]]
- 00a87eec bytes f2e2e797
+ 00a8b244 bytes a8dee797
~~~


<a id="compare-9dfa470e4a528e6513a37481cc66aca6"></a>

### [`00a87f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87f10.md) → [`00a8b268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b268.md) FUN_00a8b268

採用 · 移動量 `+0x3358` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)
- 新版 呼出元 1件 [`00a2f824`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2f/00a2f824.md) · 呼出先 2件 [`00483130`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483130.md) [`00483638`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00483/00483638.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a87f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87f10.md#insn-00a87f38) · [`00a87f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87f10.md#insn-00a87f78) · [`00a87f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a87/00a87f10.md#insn-00a87f88)
- 新版 [`00a8b290`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b268.md#insn-00a8b290) · [`00a8b2d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b268.md#insn-00a8b2d0) · [`00a8b2e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b268.md#insn-00a8b2e0)

~~~diff
- 00a87f38 ["INT_ADD", "register:40f0:8", ["const:a87f38:8", "const:4:8"]]
- 00a87f38 ["CALL", null, ["callee:00483130:8"]]
+ 00a8b290 ["INT_ADD", "register:40f0:8", ["const:a8b290:8", "const:4:8"]]
+ 00a8b290 ["CALL", null, ["callee:00483130:8"]]
- 00a87f38 bytes f2e3e797
+ 00a8b290 bytes a8dfe797
- 00a87f78 ["INT_ADD", "register:40f0:8", ["const:a87f78:8", "const:4:8"]]
- 00a87f78 ["CALL", null, ["callee:00483130:8"]]
+ 00a8b2d0 ["INT_ADD", "register:40f0:8", ["const:a8b2d0:8", "const:4:8"]]
+ 00a8b2d0 ["CALL", null, ["callee:00483130:8"]]
- 00a87f78 bytes e2e3e797
+ 00a8b2d0 bytes 98dfe797
- 00a87f88 ["INT_ADD", "register:40f0:8", ["const:a87f88:8", "const:4:8"]]
- 00a87f88 ["CALL", null, ["callee:00483638:8"]]
+ 00a8b2e0 ["INT_ADD", "register:40f0:8", ["const:a8b2e0:8", "const:4:8"]]
+ 00a8b2e0 ["CALL", null, ["callee:00483638:8"]]
- 00a87f88 bytes 20e5e797
+ 00a8b2e0 bytes d6e0e797
~~~


<a id="compare-974438b0cd725e293aea243894c6259a"></a>

### [`00a88100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88100.md) → [`00a8b458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b458.md) FUN_00a8b458

採用 · 移動量 `+0x3358` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482ce4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482ce4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a88114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88100.md#insn-00a88114)
- 新版 [`00a8b46c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b458.md#insn-00a8b46c)

~~~diff
- 00a88114 ["INT_ADD", "register:40f0:8", ["const:a88114:8", "const:4:8"]]
- 00a88114 ["CALL", null, ["callee:00482ce4:8"]]
+ 00a8b46c ["INT_ADD", "register:40f0:8", ["const:a8b46c:8", "const:4:8"]]
+ 00a8b46c ["CALL", null, ["callee:00482ce4:8"]]
- 00a88114 bytes 68e2e797
+ 00a8b46c bytes 1edee797
~~~


<a id="compare-d7791c74399a95b885174e91745621bb"></a>

### [`00a88460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88460.md) → [`00a8b7b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7b8.md) FUN_00a8b7b8

採用 · 移動量 `+0x3358` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 1件 [`00a86190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a86/00a86190.md)
- 新版 呼出元 1件 [`007c19e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/007c1/007c19e0.md) · 呼出先 1件 [`00a894e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a89/00a894e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a8847c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88460.md#insn-00a8847c)
- 新版 [`00a8b7d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7b8.md#insn-00a8b7d4)

~~~diff
- 00a8847c ["INT_ADD", "register:40f0:8", ["const:a8847c:8", "const:4:8"]]
- 00a8847c ["CALL", null, ["callee:00a894e8:8"]]
+ 00a8b7d4 ["INT_ADD", "register:40f0:8", ["const:a8b7d4:8", "const:4:8"]]
+ 00a8b7d4 ["CALL", null, ["callee:00a894e8:8"]]
- 00a8847c bytes 45f7ff97
+ 00a8b7d4 bytes 45f7ff97
~~~


<a id="compare-5d83e2649d7bcd201c5a9c3a46866ae6"></a>

### [`00a884a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a884a0.md) → [`00a8b7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7f8.md) FUN_00a8b7f8

採用 · 移動量 `+0x3358` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00a86190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a86/00a86190.md) [`00a8657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a86/00a8657c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00a885bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a885bc.md) [`00a88764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00a894e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a89/00a894e8.md) [`00a898d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a89/00a898d4.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00a8b914`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b914.md) [`00a8babc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a884fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a884a0.md#insn-00a884fc) · [`00a88524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a884a0.md#insn-00a88524) · [`00a88550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a884a0.md#insn-00a88550)
- 新版 [`00a8b854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7f8.md#insn-00a8b854) · [`00a8b87c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7f8.md#insn-00a8b87c) · [`00a8b8a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7f8.md#insn-00a8b8a8)

~~~diff
- 00a884fc ["INT_ADD", "register:40f0:8", ["const:a884fc:8", "const:4:8"]]
- 00a884fc ["CALL", null, ["callee:00a8b914:8"]]
+ 00a8b854 ["INT_ADD", "register:40f0:8", ["const:a8b854:8", "const:4:8"]]
+ 00a8b854 ["CALL", null, ["callee:00a8b914:8"]]
- 00a884fc bytes 30000094
+ 00a8b854 bytes 30000094
- 00a88524 ["INT_ADD", "register:40f0:8", ["const:a88524:8", "const:4:8"]]
- 00a88524 ["CALL", null, ["callee:00a8babc:8"]]
+ 00a8b87c ["INT_ADD", "register:40f0:8", ["const:a8b87c:8", "const:4:8"]]
+ 00a8b87c ["CALL", null, ["callee:00a8babc:8"]]
- 00a88524 bytes 90000094
+ 00a8b87c bytes 90000094
- 00a88550 ["INT_ADD", "register:40f0:8", ["const:a88550:8", "const:4:8"]]
- 00a88550 ["CALL", null, ["callee:0043e144:8"]]
+ 00a8b8a8 ["INT_ADD", "register:40f0:8", ["const:a8b8a8:8", "const:4:8"]]
+ 00a8b8a8 ["CALL", null, ["callee:0043e144:8"]]
- 00a88550 bytes 71cee697
+ 00a8b8a8 bytes 27cae697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60d08f253612a5de270bc794a243e1e0"></a>

### [`00a88764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md) → [`00a8babc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md) FUN_00a8babc

採用 · 移動量 `+0x3358` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a884a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a884a0.md) · 呼出先 6件 [`00676ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676ea4.md) [`00a88854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88854.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a8b7f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8b7f8.md) · 呼出先 6件 [`00678ee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00678/00678ee8.md) [`00a8bbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8bbac.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a88788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md#insn-00a88788) · [`00a887e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md#insn-00a887e0) · [`00a887f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md#insn-00a887f8)
- 新版 [`00a8bae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md#insn-00a8bae0) · [`00a8bb38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md#insn-00a8bb38) · [`00a8bb50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md#insn-00a8bb50)

~~~diff
- 00a88788 ["INT_ADD", "register:40f0:8", ["const:a88788:8", "const:4:8"]]
- 00a88788 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a8bae0 ["INT_ADD", "register:40f0:8", ["const:a8bae0:8", "const:4:8"]]
+ 00a8bae0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a88788 bytes 8e420794
+ 00a8bae0 bytes 00440794
- 00a887e0 ["INT_ADD", "register:40f0:8", ["const:a887e0:8", "const:4:8"]]
- 00a887e0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00a8bb38 ["INT_ADD", "register:40f0:8", ["const:a8bb38:8", "const:4:8"]]
+ 00a8bb38 ["CALL", null, ["callee:00c5cae0:8"]]
- 00a887e0 bytes 78420794
+ 00a8bb38 bytes ea430794
- 00a887f8 ["INT_ADD", "register:40f0:8", ["const:a887f8:8", "const:4:8"]]
- 00a887f8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00a8bb50 ["INT_ADD", "register:40f0:8", ["const:a8bb50:8", "const:4:8"]]
+ 00a8bb50 ["CALL", null, ["callee:00c5cc50:8"]]
- 00a887f8 bytes ce420794
+ 00a8bb50 bytes 40440794
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8f39a273ec7e68343474eb6adba26de"></a>

### [`00a88854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88854.md) → [`00a8bbac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8bbac.md) FUN_00a8bbac

採用 · 移動量 `+0x3358` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a88764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88764.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00a8babc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8babc.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a88880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88854.md#insn-00a88880)
- 新版 [`00a8bbd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a8b/00a8bbac.md#insn-00a8bbd8)

~~~diff
- 00a88880 ["INT_ADD", "register:40f0:8", ["const:a88880:8", "const:4:8"]]
- 00a88880 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00a8bbd8 ["INT_ADD", "register:40f0:8", ["const:a8bbd8:8", "const:4:8"]]
+ 00a8bbd8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a88880 bytes 58420794
+ 00a8bbd8 bytes ca430794
~~~


<a id="compare-d587a01b83992dd0c67fc2b079625071"></a>

### [`00a93c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93c98.md) → [`00a96fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96fe0.md) FUN_00a96fe0

採用 · 移動量 `+0x3348` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a93e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93e20.md) · 呼出先 2件 [`00467e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467e9c.md) [`00468b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00468/00468b74.md)
- 新版 呼出元 1件 [`00a97168`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a97/00a97168.md) · 呼出先 2件 [`0046a0cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046a0cc.md) [`0046ada4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046a/0046ada4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a93ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93c98.md#insn-00a93ce0) · [`00a93d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93c98.md#insn-00a93d00) · [`00a93d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a93/00a93c98.md#insn-00a93d18)
- 新版 [`00a97028`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96fe0.md#insn-00a97028) · [`00a97048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96fe0.md#insn-00a97048) · [`00a97060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a96/00a96fe0.md#insn-00a97060)

~~~diff
- 00a93ce0 ["INT_ADD", "register:40f0:8", ["const:a93ce0:8", "const:4:8"]]
- 00a93ce0 ["CALL", null, ["callee:0046a0cc:8"]]
+ 00a97028 ["INT_ADD", "register:40f0:8", ["const:a97028:8", "const:4:8"]]
+ 00a97028 ["CALL", null, ["callee:0046a0cc:8"]]
- 00a93ce0 bytes 6f50e797
+ 00a97028 bytes 294ce797
- 00a93d00 ["INT_ADD", "register:40f0:8", ["const:a93d00:8", "const:4:8"]]
- 00a93d00 ["CALL", null, ["callee:0046ada4:8"]]
+ 00a97048 ["INT_ADD", "register:40f0:8", ["const:a97048:8", "const:4:8"]]
+ 00a97048 ["CALL", null, ["callee:0046ada4:8"]]
- 00a93d00 bytes 9d53e797
+ 00a97048 bytes 574fe797
- 00a93d18 ["INT_ADD", "register:40f0:8", ["const:a93d18:8", "const:4:8"]]
- 00a93d18 ["CALL", null, ["callee:0046ada4:8"]]
+ 00a97060 ["INT_ADD", "register:40f0:8", ["const:a97060:8", "const:4:8"]]
+ 00a97060 ["CALL", null, ["callee:0046ada4:8"]]
- 00a93d18 bytes 9753e797
+ 00a97060 bytes 514fe797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15c636516b2961eb9ecdb8e046136dd8"></a>

### [`00a9940c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a9940c.md) → [`00a9c758`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9c758.md) FUN_00a9c758

採用 · 移動量 `+0x334c` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a972e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a97/00a972e4.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`008b6f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b6/008b6f68.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00a9a630`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9a/00a9a630.md) · 呼出先 4件 [`0043e0c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e0c0.md) [`008b9748`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/008b9/008b9748.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a99460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a9940c.md#insn-00a99460) · [`00a99474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a9940c.md#insn-00a99474) · [`00a994a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a9940c.md#insn-00a994a4)
- 新版 [`00a9c7ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9c758.md#insn-00a9c7ac) · [`00a9c7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9c758.md#insn-00a9c7c0) · [`00a9c7f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9c758.md#insn-00a9c7f0)

~~~diff
- 00a99460 ["INT_ADD", "register:40f0:8", ["const:a99460:8", "const:4:8"]]
- 00a99460 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00a9c7ac ["INT_ADD", "register:40f0:8", ["const:a9c7ac:8", "const:4:8"]]
+ 00a9c7ac ["CALL", null, ["callee:0043e0c0:8"]]
- 00a99460 bytes 8c8ae697
+ 00a9c7ac bytes 4586e697
- 00a99474 ["INT_ADD", "register:40f0:8", ["const:a99474:8", "const:4:8"]]
- 00a99474 ["CALL", null, ["callee:0043e0c0:8"]]
+ 00a9c7c0 ["INT_ADD", "register:40f0:8", ["const:a9c7c0:8", "const:4:8"]]
+ 00a9c7c0 ["CALL", null, ["callee:0043e0c0:8"]]
- 00a99474 bytes 878ae697
+ 00a9c7c0 bytes 4086e697
- 00a994a4 ["INT_ADD", "register:40f0:8", ["const:a994a4:8", "const:4:8"]]
- 00a994a4 ["CALL", null, ["callee:008b9748:8"]]
+ 00a9c7f0 ["INT_ADD", "register:40f0:8", ["const:a9c7f0:8", "const:4:8"]]
+ 00a9c7f0 ["CALL", null, ["callee:008b9748:8"]]
- 00a994a4 bytes b176f897
+ 00a9c7f0 bytes d673f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-784ea796c49cbad7be601a11051b5afc"></a>

### [`00a996fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a996fc.md) → [`00a9ca48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9ca48.md) FUN_00a9ca48

採用 · 移動量 `+0x334c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00a99534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a99534.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00a9c880`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9c880.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a9970c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a99/00a996fc.md#insn-00a9970c)
- 新版 [`00a9ca58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9c/00a9ca48.md#insn-00a9ca58)

~~~diff
- 00a9970c ["INT_ADD", "register:40f0:8", ["const:a9970c:8", "const:4:8"]]
- 00a9970c ["CALL", null, ["callee:00a9c880:8"]]
+ 00a9ca58 ["INT_ADD", "register:40f0:8", ["const:a9ca58:8", "const:4:8"]]
+ 00a9ca58 ["CALL", null, ["callee:00a9c880:8"]]
- 00a9970c bytes 8affff97
+ 00a9ca58 bytes 8affff97
~~~


<a id="compare-b742ebc86106b3adf98cf9841229f6a0"></a>

### [`00a9d994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d994.md) → [`00aa0cd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0cd8.md) FUN_00aa0cd8

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a9d9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9d/00a9d994.md#insn-00a9d9b0)
- 新版 [`00aa0cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa0/00aa0cd8.md#insn-00aa0cf4)

~~~diff
- 00a9d9b0 ["INT_ADD", "register:40f0:8", ["const:a9d9b0:8", "const:4:8"]]
- 00a9d9b0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00aa0cf4 ["INT_ADD", "register:40f0:8", ["const:aa0cf4:8", "const:4:8"]]
+ 00aa0cf4 ["CALL", null, ["callee:00c5cb00:8"]]
- 00a9d9b0 bytes 0cee0694
+ 00aa0cf4 bytes 83ef0694
~~~


<a id="compare-57be13269594633e2e9825c914d45504"></a>

### [`00aa0480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0480.md) → [`00aa37c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa37c4.md) FUN_00aa37c4

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00764198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00764/00764198.md) [`0078c65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078c/0078c65c.md) [`00a9cae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9c/00a9cae4.md) [`00aa0d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0d0c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 4件 [`00766248`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00766/00766248.md) [`0078e8b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0078e/0078e8b4.md) [`00a9fe30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a9f/00a9fe30.md) [`00aa4050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa4/00aa4050.md) · 呼出先 7件 [`00443460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00443/00443460.md) [`0046fd50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fd50.md) [`00472de0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00472/00472de0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aa0574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0480.md#insn-00aa0574) · [`00aa059c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0480.md#insn-00aa059c) · [`00aa05a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa0480.md#insn-00aa05a8)
- 新版 [`00aa38b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa37c4.md#insn-00aa38b8) · [`00aa38e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa37c4.md#insn-00aa38e0) · [`00aa38ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa3/00aa37c4.md#insn-00aa38ec)

~~~diff
- 00aa0574 ["INT_ADD", "register:40f0:8", ["const:aa0574:8", "const:4:8"]]
- 00aa0574 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00aa38b8 ["INT_ADD", "register:40f0:8", ["const:aa38b8:8", "const:4:8"]]
+ 00aa38b8 ["CALL", null, ["callee:00c5cae0:8"]]
- 00aa0574 bytes 13e30694
+ 00aa38b8 bytes 8ae40694
- 00aa059c ["INT_ADD", "register:40f0:8", ["const:aa059c:8", "const:4:8"]]
- 00aa059c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00aa38e0 ["INT_ADD", "register:40f0:8", ["const:aa38e0:8", "const:4:8"]]
+ 00aa38e0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00aa059c bytes 65e30694
+ 00aa38e0 bytes dce40694
- 00aa05a8 ["INT_ADD", "register:40f0:8", ["const:aa05a8:8", "const:4:8"]]
- 00aa05a8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00aa38ec ["INT_ADD", "register:40f0:8", ["const:aa38ec:8", "const:4:8"]]
+ 00aa38ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00aa05a8 bytes 0ee30694
+ 00aa38ec bytes 85e40694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a29bb5ffa272df75ba58d0c2c945214"></a>

### [`00aa2ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2ff8.md) → [`00aa633c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa633c.md) FUN_00aa633c

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aa3024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa2/00aa2ff8.md#insn-00aa3024)
- 新版 [`00aa6368`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa6/00aa633c.md#insn-00aa6368)

~~~diff
- 00aa3024 ["INT_ADD", "register:40f0:8", ["const:aa3024:8", "const:4:8"]]
- 00aa3024 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00aa6368 ["INT_ADD", "register:40f0:8", ["const:aa6368:8", "const:4:8"]]
+ 00aa6368 ["CALL", null, ["callee:00c5cb00:8"]]
- 00aa3024 bytes 6fd80694
+ 00aa6368 bytes e6d90694
~~~


<a id="compare-9a8b1f5fab12b95fe32054e376e21cc6"></a>

### [`00aa4700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4700.md) → [`00aa7a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7a44.md) FUN_00aa7a44

採用 · 移動量 `+0x3344` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00aaf82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf82c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00ab2b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b70.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aa4730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa4/00aa4700.md#insn-00aa4730)
- 新版 [`00aa7a74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aa7/00aa7a44.md#insn-00aa7a74)

~~~diff
- 00aa4730 ["INT_ADD", "register:40f0:8", ["const:aa4730:8", "const:4:8"]]
- 00aa4730 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00aa7a74 ["INT_ADD", "register:40f0:8", ["const:aa7a74:8", "const:4:8"]]
+ 00aa7a74 ["CALL", null, ["callee:00c5cb00:8"]]
- 00aa4730 bytes acd20694
+ 00aa7a74 bytes 23d40694
~~~


<a id="compare-c65ce4729a28d000088a7648e63084c8"></a>

### [`00aaf7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md) → [`00ab2b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md) FUN_00ab2b20

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00aa8bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa8/00aa8bc8.md) [`00aa978c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa9/00aa978c.md) [`00aaf7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md) · 呼出先 2件 [`00aaf7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 3件 [`00aabf0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aab/00aabf0c.md) [`00aacad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00aac/00aacad0.md) [`00ab2b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md) · 呼出先 2件 [`00ab2b20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00aaf7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md#insn-00aaf7f8) · [`00aaf804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md#insn-00aaf804) · [`00aaf814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aaf/00aaf7dc.md#insn-00aaf814)
- 新版 [`00ab2b3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md#insn-00ab2b3c) · [`00ab2b48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md#insn-00ab2b48) · [`00ab2b58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab2/00ab2b20.md#insn-00ab2b58)

~~~diff
- 00aaf7f8 ["INT_ADD", "register:40f0:8", ["const:aaf7f8:8", "const:4:8"]]
- 00aaf7f8 ["CALL", null, ["local:b0:8"]]
+ 00ab2b3c ["INT_ADD", "register:40f0:8", ["const:ab2b3c:8", "const:4:8"]]
+ 00ab2b3c ["CALL", null, ["local:b0:8"]]
- 00aaf7f8 bytes f9ffff97
+ 00ab2b3c bytes f9ffff97
- 00aaf804 ["INT_ADD", "register:40f0:8", ["const:aaf804:8", "const:4:8"]]
- 00aaf804 ["CALL", null, ["local:b0:8"]]
+ 00ab2b48 ["INT_ADD", "register:40f0:8", ["const:ab2b48:8", "const:4:8"]]
+ 00ab2b48 ["CALL", null, ["local:b0:8"]]
- 00aaf804 bytes f6ffff97
+ 00ab2b48 bytes f6ffff97
- 00aaf814 ["INT_ADD", "register:40f0:8", ["const:aaf814:8", "const:4:8"]]
- 00aaf814 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00ab2b58 ["INT_ADD", "register:40f0:8", ["const:ab2b58:8", "const:4:8"]]
+ 00ab2b58 ["CALL", null, ["callee:00c5cb00:8"]]
- 00aaf814 bytes 73a60694
+ 00ab2b58 bytes eaa70694
~~~


<a id="compare-1012abad5a0227849b885a36fc437a2b"></a>

### [`00ab2a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a20.md) → [`00ab5d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5d64.md) FUN_00ab5d64

採用 · 移動量 `+0x3344` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ab2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00ab6088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ab2a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a20.md#insn-00ab2a4c)
- 新版 [`00ab5d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5d64.md#insn-00ab5d90)

~~~diff
- 00ab2a4c ["INT_ADD", "register:40f0:8", ["const:ab2a4c:8", "const:4:8"]]
- 00ab2a4c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00ab5d90 ["INT_ADD", "register:40f0:8", ["const:ab5d90:8", "const:4:8"]]
+ 00ab5d90 ["CALL", null, ["callee:00c5cb00:8"]]
- 00ab2a4c bytes e5990694
+ 00ab5d90 bytes 5c9b0694
~~~


<a id="compare-f4247ef5ed3ba43e823f4cc18876321f"></a>

### [`00ab2a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md) → [`00ab5dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md) FUN_00ab5dc4

採用 · 移動量 `+0x3344` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00ab1cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1cdc.md) [`00ab1ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab1ed0.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00ab2b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2b9c.md) [`00ab2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 2件 [`00ab5020`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5020.md) [`00ab5214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5214.md) · 呼出先 4件 [`0043e144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0043e/0043e144.md) [`00ab5ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5ee0.md) [`00ab6088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ab2adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md#insn-00ab2adc) · [`00ab2b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md#insn-00ab2b04) · [`00ab2b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md#insn-00ab2b30)
- 新版 [`00ab5e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md#insn-00ab5e20) · [`00ab5e48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md#insn-00ab5e48) · [`00ab5e74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md#insn-00ab5e74)

~~~diff
- 00ab2adc ["INT_ADD", "register:40f0:8", ["const:ab2adc:8", "const:4:8"]]
- 00ab2adc ["CALL", null, ["callee:00ab5ee0:8"]]
+ 00ab5e20 ["INT_ADD", "register:40f0:8", ["const:ab5e20:8", "const:4:8"]]
+ 00ab5e20 ["CALL", null, ["callee:00ab5ee0:8"]]
- 00ab2adc bytes 30000094
+ 00ab5e20 bytes 30000094
- 00ab2b04 ["INT_ADD", "register:40f0:8", ["const:ab2b04:8", "const:4:8"]]
- 00ab2b04 ["CALL", null, ["callee:00ab6088:8"]]
+ 00ab5e48 ["INT_ADD", "register:40f0:8", ["const:ab5e48:8", "const:4:8"]]
+ 00ab5e48 ["CALL", null, ["callee:00ab6088:8"]]
- 00ab2b04 bytes 90000094
+ 00ab5e48 bytes 90000094
- 00ab2b30 ["INT_ADD", "register:40f0:8", ["const:ab2b30:8", "const:4:8"]]
- 00ab2b30 ["CALL", null, ["callee:0043e144:8"]]
+ 00ab5e74 ["INT_ADD", "register:40f0:8", ["const:ab5e74:8", "const:4:8"]]
+ 00ab5e74 ["CALL", null, ["callee:0043e144:8"]]
- 00ab2b30 bytes f924e697
+ 00ab5e74 bytes b420e697
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88b9166df3e3f1b6b799d44fe5632abc"></a>

### [`00ab2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md) → [`00ab6088`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md) FUN_00ab6088

採用 · 移動量 `+0x3344` · 根拠 `relaxed_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ab2a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a80.md) · 呼出先 6件 [`00ab2a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a20.md) [`00ab2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2a6c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00ab5dc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5dc4.md) · 呼出先 6件 [`00ab5d64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5d64.md) [`00ab5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab5/00ab5db0.md) [`00c58bac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c58/00c58bac.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ab2d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md#insn-00ab2d68) · [`00ab2da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md#insn-00ab2da0) · [`00ab2db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab2/00ab2d44.md#insn-00ab2db8)
- 新版 [`00ab60ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md#insn-00ab60ac) · [`00ab60e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md#insn-00ab60e4) · [`00ab60fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ab6/00ab6088.md#insn-00ab60fc)

~~~diff
- 00ab2d68 ["INT_ADD", "register:40f0:8", ["const:ab2d68:8", "const:4:8"]]
- 00ab2d68 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00ab60ac ["INT_ADD", "register:40f0:8", ["const:ab60ac:8", "const:4:8"]]
+ 00ab60ac ["CALL", null, ["callee:00c5cae0:8"]]
- 00ab2d68 bytes 16990694
+ 00ab60ac bytes 8d9a0694
- 00ab2da0 ["INT_ADD", "register:40f0:8", ["const:ab2da0:8", "const:4:8"]]
- 00ab2da0 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00ab60e4 ["INT_ADD", "register:40f0:8", ["const:ab60e4:8", "const:4:8"]]
+ 00ab60e4 ["CALL", null, ["callee:00c5cae0:8"]]
- 00ab2da0 bytes 08990694
+ 00ab60e4 bytes 7f9a0694
- 00ab2db8 ["INT_ADD", "register:40f0:8", ["const:ab2db8:8", "const:4:8"]]
- 00ab2db8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00ab60fc ["INT_ADD", "register:40f0:8", ["const:ab60fc:8", "const:4:8"]]
+ 00ab60fc ["CALL", null, ["callee:00c5cc50:8"]]
- 00ab2db8 bytes 5e990694
+ 00ab60fc bytes d59a0694
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-918560d11a772168a282171aeedc8c35"></a>

### [`00abaa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa44.md) → [`00abdd80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd80.md) FUN_00abdd80

採用 · 移動量 `+0x333c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00abaa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aba/00abaa44.md#insn-00abaa84)
- 新版 [`00abddc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abd/00abdd80.md#insn-00abddc0)

~~~diff
- 00abaa84 ["INT_ADD", "register:40f0:8", ["const:abaa84:8", "const:4:8"]]
- 00abaa84 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00abddc0 ["INT_ADD", "register:40f0:8", ["const:abddc0:8", "const:4:8"]]
+ 00abddc0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00abaa84 bytes d7790694
+ 00abddc0 bytes 507b0694
~~~


<a id="compare-f1d26377741d9513ac1cad5ec1f5c005"></a>

### [`00abba48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba48.md) → [`00abed84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abed84.md) FUN_00abed84

採用 · 移動量 `+0x333c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md)
- 新版 呼出元 1件 [`00a2a6cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00a2a/00a2a6cc.md) · 呼出先 1件 [`00482990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00482/00482990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00abba60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba48.md#insn-00abba60) · [`00abba6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00abb/00abba48.md#insn-00abba6c)
- 新版 [`00abed9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abed84.md#insn-00abed9c) · [`00abeda8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00abe/00abed84.md#insn-00abeda8)

~~~diff
- 00abba60 ["INT_ADD", "register:40f0:8", ["const:abba60:8", "const:4:8"]]
- 00abba60 ["CALL", null, ["callee:00482990:8"]]
+ 00abed9c ["INT_ADD", "register:40f0:8", ["const:abed9c:8", "const:4:8"]]
+ 00abed9c ["CALL", null, ["callee:00482990:8"]]
- 00abba60 bytes 4013e797
+ 00abed9c bytes fd0ee797
- 00abba6c ["INT_ADD", "register:40f0:8", ["const:abba6c:8", "const:4:8"]]
- 00abba6c ["CALL", null, ["callee:00482990:8"]]
+ 00abeda8 ["INT_ADD", "register:40f0:8", ["const:abeda8:8", "const:4:8"]]
+ 00abeda8 ["CALL", null, ["callee:00482990:8"]]
- 00abba6c bytes 3d13e797
+ 00abeda8 bytes fa0ee797
~~~


