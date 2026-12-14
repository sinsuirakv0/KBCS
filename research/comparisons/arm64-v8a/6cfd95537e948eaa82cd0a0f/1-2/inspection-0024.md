# v16.0.4 → v16.1.0 · 要調査の変更候補 (24)

[一覧の目次](README.md)

<a id="compare-36cb6e55a626c1899a2965955ebf70de"></a>

### [`00b6ede8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md) → [`00b72724`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72724.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdb0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdb0.md)
- 新版 呼出元 1件 [`00c606d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606d0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c606d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6ee04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee04) · [`00b6ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee10) · [`00b6ee20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ede8.md#insn-00b6ee20)
- 新版 [`00b72740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72724.md#insn-00b72740) · [`00b7274c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72724.md#insn-00b7274c) · [`00b7275c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72724.md#insn-00b7275c)

~~~diff
- 00b6ee04 ["INT_ADD", "register:40f0:8", ["const:b6ee04:8", "const:4:8"]]
- 00b6ee04 ["CALL", null, ["callee:00c606d0:8"]]
+ 00b72740 ["INT_ADD", "register:40f0:8", ["const:b72740:8", "const:4:8"]]
+ 00b72740 ["CALL", null, ["callee:00c606d0:8"]]
- 00b6ee04 bytes ebb70394
+ 00b72740 bytes e4b70394
- 00b6ee10 ["INT_ADD", "register:40f0:8", ["const:b6ee10:8", "const:4:8"]]
- 00b6ee10 ["CALL", null, ["callee:00c606d0:8"]]
+ 00b7274c ["INT_ADD", "register:40f0:8", ["const:b7274c:8", "const:4:8"]]
+ 00b7274c ["CALL", null, ["callee:00c606d0:8"]]
- 00b6ee10 bytes e8b70394
+ 00b7274c bytes e1b70394
- 00b6ee20 ["INT_ADD", "register:40f0:8", ["const:b6ee20:8", "const:4:8"]]
- 00b6ee20 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b7275c ["INT_ADD", "register:40f0:8", ["const:b7275c:8", "const:4:8"]]
+ 00b7275c ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6ee20 bytes f0a80394
+ 00b7275c bytes e9a80394
~~~


<a id="compare-46bbf37f278abcc46a1fe247e26ee822"></a>

### [`00b6ee88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md) → [`00b727c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b727c4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_val

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd60.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd60.md)
- 新版 呼出元 1件 [`00c60680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60680.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60680.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6eea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eea4) · [`00b6eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eeb0) · [`00b6eec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6e/00b6ee88.md#insn-00b6eec0)
- 新版 [`00b727e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b727c4.md#insn-00b727e0) · [`00b727ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b727c4.md#insn-00b727ec) · [`00b727fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b727c4.md#insn-00b727fc)

~~~diff
- 00b6eea4 ["INT_ADD", "register:40f0:8", ["const:b6eea4:8", "const:4:8"]]
- 00b6eea4 ["CALL", null, ["callee:00c60680:8"]]
+ 00b727e0 ["INT_ADD", "register:40f0:8", ["const:b727e0:8", "const:4:8"]]
+ 00b727e0 ["CALL", null, ["callee:00c60680:8"]]
- 00b6eea4 bytes afb70394
+ 00b727e0 bytes a8b70394
- 00b6eeb0 ["INT_ADD", "register:40f0:8", ["const:b6eeb0:8", "const:4:8"]]
- 00b6eeb0 ["CALL", null, ["callee:00c60680:8"]]
+ 00b727ec ["INT_ADD", "register:40f0:8", ["const:b727ec:8", "const:4:8"]]
+ 00b727ec ["CALL", null, ["callee:00c60680:8"]]
- 00b6eeb0 bytes acb70394
+ 00b727ec bytes a5b70394
- 00b6eec0 ["INT_ADD", "register:40f0:8", ["const:b6eec0:8", "const:4:8"]]
- 00b6eec0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b727fc ["INT_ADD", "register:40f0:8", ["const:b727fc:8", "const:4:8"]]
+ 00b727fc ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6eec0 bytes c8a80394
+ 00b727fc bytes c1a80394
~~~


<a id="compare-e90269855a9773eeaa737056a369c7d5"></a>

### [`00b6f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md) → [`00b72960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72960.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md)
- 新版 呼出元 1件 [`00c606b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606b0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c606b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f040) · [`00b6f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f04c) · [`00b6f05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f024.md#insn-00b6f05c)
- 新版 [`00b7297c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72960.md#insn-00b7297c) · [`00b72988`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72960.md#insn-00b72988) · [`00b72998`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72960.md#insn-00b72998)

~~~diff
- 00b6f040 ["INT_ADD", "register:40f0:8", ["const:b6f040:8", "const:4:8"]]
- 00b6f040 ["CALL", null, ["callee:00c606b0:8"]]
+ 00b7297c ["INT_ADD", "register:40f0:8", ["const:b7297c:8", "const:4:8"]]
+ 00b7297c ["CALL", null, ["callee:00c606b0:8"]]
- 00b6f040 bytes 54b70394
+ 00b7297c bytes 4db70394
- 00b6f04c ["INT_ADD", "register:40f0:8", ["const:b6f04c:8", "const:4:8"]]
- 00b6f04c ["CALL", null, ["callee:00c606b0:8"]]
+ 00b72988 ["INT_ADD", "register:40f0:8", ["const:b72988:8", "const:4:8"]]
+ 00b72988 ["CALL", null, ["callee:00c606b0:8"]]
- 00b6f04c bytes 51b70394
+ 00b72988 bytes 4ab70394
- 00b6f05c ["INT_ADD", "register:40f0:8", ["const:b6f05c:8", "const:4:8"]]
- 00b6f05c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72998 ["INT_ADD", "register:40f0:8", ["const:b72998:8", "const:4:8"]]
+ 00b72998 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f05c bytes 61a80394
+ 00b72998 bytes 5aa80394
~~~


<a id="compare-a3c94370695610bc5b0f843361925c9c"></a>

### [`00b6f074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md) → [`00b729b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b729b0.md) _ZN11flatbuffers11SymbolTableINS_8FieldDefEED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc00.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cba0.md) [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md)
- 新版 呼出元 1件 [`00c60520`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60520.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c604c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604c0.md) [`00c606e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0a0) · [`00b6f0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0c0) · [`00b6f0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f074.md#insn-00b6f0c8)
- 新版 [`00b729dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b729b0.md#insn-00b729dc) · [`00b729fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b729b0.md#insn-00b729fc) · [`00b72a04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b729b0.md#insn-00b72a04)

~~~diff
- 00b6f0a0 ["INT_ADD", "register:40f0:8", ["const:b6f0a0:8", "const:4:8"]]
- 00b6f0a0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b729dc ["INT_ADD", "register:40f0:8", ["const:b729dc:8", "const:4:8"]]
+ 00b729dc ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f0a0 bytes 50a80394
+ 00b729dc bytes 49a80394
- 00b6f0c0 ["INT_ADD", "register:40f0:8", ["const:b6f0c0:8", "const:4:8"]]
- 00b6f0c0 ["CALL", null, ["callee:00c604c0:8"]]
+ 00b729fc ["INT_ADD", "register:40f0:8", ["const:b729fc:8", "const:4:8"]]
+ 00b729fc ["CALL", null, ["callee:00c604c0:8"]]
- 00b6f0c0 bytes b8b60394
+ 00b729fc bytes b1b60394
- 00b6f0c8 ["INT_ADD", "register:40f0:8", ["const:b6f0c8:8", "const:4:8"]]
- 00b6f0c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72a04 ["INT_ADD", "register:40f0:8", ["const:b72a04:8", "const:4:8"]]
+ 00b72a04 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f0c8 bytes 46a80394
+ 00b72a04 bytes 3fa80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b18217600d3467a91997a151c4c8fb3e"></a>

### [`00b6f104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md) → [`00b72a40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a40.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdc0.md)
- 新版 呼出元 1件 [`00c606e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606e0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c606e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f120) · [`00b6f12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f12c) · [`00b6f13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f104.md#insn-00b6f13c)
- 新版 [`00b72a5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a40.md#insn-00b72a5c) · [`00b72a68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a40.md#insn-00b72a68) · [`00b72a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a40.md#insn-00b72a78)

~~~diff
- 00b6f120 ["INT_ADD", "register:40f0:8", ["const:b6f120:8", "const:4:8"]]
- 00b6f120 ["CALL", null, ["callee:00c606e0:8"]]
+ 00b72a5c ["INT_ADD", "register:40f0:8", ["const:b72a5c:8", "const:4:8"]]
+ 00b72a5c ["CALL", null, ["callee:00c606e0:8"]]
- 00b6f120 bytes 28b70394
+ 00b72a5c bytes 21b70394
- 00b6f12c ["INT_ADD", "register:40f0:8", ["const:b6f12c:8", "const:4:8"]]
- 00b6f12c ["CALL", null, ["callee:00c606e0:8"]]
+ 00b72a68 ["INT_ADD", "register:40f0:8", ["const:b72a68:8", "const:4:8"]]
+ 00b72a68 ["CALL", null, ["callee:00c606e0:8"]]
- 00b6f12c bytes 25b70394
+ 00b72a68 bytes 1eb70394
- 00b6f13c ["INT_ADD", "register:40f0:8", ["const:b6f13c:8", "const:4:8"]]
- 00b6f13c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72a78 ["INT_ADD", "register:40f0:8", ["const:b72a78:8", "const:4:8"]]
+ 00b72a78 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f13c bytes 29a80394
+ 00b72a78 bytes 22a80394
~~~


<a id="compare-364ee76a83f18bbc6f309a428b1eb834"></a>

### [`00b6f154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md) → [`00b72a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a90.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdd0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cdd0.md)
- 新版 呼出元 1件 [`00c606f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606f0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c606f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c606f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f170) · [`00b6f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f17c) · [`00b6f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f154.md#insn-00b6f18c)
- 新版 [`00b72aac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a90.md#insn-00b72aac) · [`00b72ab8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a90.md#insn-00b72ab8) · [`00b72ac8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72a90.md#insn-00b72ac8)

~~~diff
- 00b6f170 ["INT_ADD", "register:40f0:8", ["const:b6f170:8", "const:4:8"]]
- 00b6f170 ["CALL", null, ["callee:00c606f0:8"]]
+ 00b72aac ["INT_ADD", "register:40f0:8", ["const:b72aac:8", "const:4:8"]]
+ 00b72aac ["CALL", null, ["callee:00c606f0:8"]]
- 00b6f170 bytes 18b70394
+ 00b72aac bytes 11b70394
- 00b6f17c ["INT_ADD", "register:40f0:8", ["const:b6f17c:8", "const:4:8"]]
- 00b6f17c ["CALL", null, ["callee:00c606f0:8"]]
+ 00b72ab8 ["INT_ADD", "register:40f0:8", ["const:b72ab8:8", "const:4:8"]]
+ 00b72ab8 ["CALL", null, ["callee:00c606f0:8"]]
- 00b6f17c bytes 15b70394
+ 00b72ab8 bytes 0eb70394
- 00b6f18c ["INT_ADD", "register:40f0:8", ["const:b6f18c:8", "const:4:8"]]
- 00b6f18c ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72ac8 ["INT_ADD", "register:40f0:8", ["const:b72ac8:8", "const:4:8"]]
+ 00b72ac8 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f18c bytes 15a80394
+ 00b72ac8 bytes 0ea80394
~~~


<a id="compare-fede3b5989dc2c456c5998cbb990c5ec"></a>

### [`00b6f1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md) → [`00b72ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72ae0.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd70.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5cd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd70.md)
- 新版 呼出元 1件 [`00c60690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60690.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c60690`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1c0) · [`00b6f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1cc) · [`00b6f1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f1a4.md#insn-00b6f1dc)
- 新版 [`00b72afc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72ae0.md#insn-00b72afc) · [`00b72b08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72ae0.md#insn-00b72b08) · [`00b72b18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b72/00b72ae0.md#insn-00b72b18)

~~~diff
- 00b6f1c0 ["INT_ADD", "register:40f0:8", ["const:b6f1c0:8", "const:4:8"]]
- 00b6f1c0 ["CALL", null, ["callee:00c60690:8"]]
+ 00b72afc ["INT_ADD", "register:40f0:8", ["const:b72afc:8", "const:4:8"]]
+ 00b72afc ["CALL", null, ["callee:00c60690:8"]]
- 00b6f1c0 bytes ecb60394
+ 00b72afc bytes e5b60394
- 00b6f1cc ["INT_ADD", "register:40f0:8", ["const:b6f1cc:8", "const:4:8"]]
- 00b6f1cc ["CALL", null, ["callee:00c60690:8"]]
+ 00b72b08 ["INT_ADD", "register:40f0:8", ["const:b72b08:8", "const:4:8"]]
+ 00b72b08 ["CALL", null, ["callee:00c60690:8"]]
- 00b6f1cc bytes e9b60394
+ 00b72b08 bytes e2b60394
- 00b6f1dc ["INT_ADD", "register:40f0:8", ["const:b6f1dc:8", "const:4:8"]]
- 00b6f1dc ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b72b18 ["INT_ADD", "register:40f0:8", ["const:b72b18:8", "const:4:8"]]
+ 00b72b18 ["CALL", null, ["callee:00c5cb00:8"]]
- 00b6f1dc bytes 01a80394
+ 00b72b18 bytes faa70394
~~~


<a id="compare-8465cbb593617541b9596809a2812442"></a>

### [`00b6f948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md) → [`00b73284`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73284.md) _ZN7_JNIEnv23CallStaticBooleanMethodEP7_jclassP10_jmethodIDz

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5d270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d270.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)
- 新版 呼出元 1件 [`00c60b90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60b90.md) · 呼出先 1件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b6f9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md#insn-00b6f9bc) · [`00b6f9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b6f/00b6f948.md#insn-00b6f9e0)
- 新版 [`00b732f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73284.md#insn-00b732f8) · [`00b7331c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73284.md#insn-00b7331c)

~~~diff
- 00b6f9bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b6f9bc ["INT_ADD", "register:40f0:8", ["const:b6f9bc:8", "const:4:8"]]
- 00b6f9bc ["CALLIND", null, ["register:0:8"]]
+ 00b732f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b732f8 ["INT_ADD", "register:40f0:8", ["const:b732f8:8", "const:4:8"]]
+ 00b732f8 ["CALLIND", null, ["register:0:8"]]
- 00b6f9bc bytes 00013fd6
+ 00b732f8 bytes 00013fd6
- 00b6f9e0 ["INT_ADD", "register:40f0:8", ["const:b6f9e0:8", "const:4:8"]]
- 00b6f9e0 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b7331c ["INT_ADD", "register:40f0:8", ["const:b7331c:8", "const:4:8"]]
+ 00b7331c ["CALL", null, ["callee:00c5cb30:8"]]
- 00b6f9e0 bytes 0ca60394
+ 00b7331c bytes 05a60394
~~~


<a id="compare-6335a7d43d6fce9b93a96b9b7ca5f340"></a>

### [`00b702e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md) → [`00b73c1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73c1c.md) _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c5cd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cd00.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b7030c) · [`00b70360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b70360) · [`00b70388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b70/00b702e0.md#insn-00b70388)
- 新版 [`00b73c48`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73c1c.md#insn-00b73c48) · [`00b73c9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73c1c.md#insn-00b73c9c) · [`00b73cc4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b73/00b73c1c.md#insn-00b73cc4)

~~~diff
- 00b7030c ["INT_ADD", "register:40f0:8", ["const:b7030c:8", "const:4:8"]]
- 00b7030c ["CALL", null, ["callee:00c5cc30:8"]]
+ 00b73c48 ["INT_ADD", "register:40f0:8", ["const:b73c48:8", "const:4:8"]]
+ 00b73c48 ["CALL", null, ["callee:00c5cc30:8"]]
- 00b7030c bytes 01a40394
+ 00b73c48 bytes faa30394
- 00b70360 ["INT_ADD", "register:40f0:8", ["const:b70360:8", "const:4:8"]]
- 00b70360 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b73c9c ["INT_ADD", "register:40f0:8", ["const:b73c9c:8", "const:4:8"]]
+ 00b73c9c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b70360 bytes 98a30394
+ 00b73c9c bytes 91a30394
- 00b70388 ["INT_ADD", "register:40f0:8", ["const:b70388:8", "const:4:8"]]
- 00b70388 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b73cc4 ["INT_ADD", "register:40f0:8", ["const:b73cc4:8", "const:4:8"]]
+ 00b73cc4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b70388 bytes eaa30394
+ 00b73cc4 bytes e3a30394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-676bdead12e2766a035471a095494db5"></a>

### [`00b72c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c14.md) → [`00b76550`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b76/00b76550.md) _ZNK11flatbuffers6Parser12LookupStructERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dde0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c61700`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61700.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b72c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c14.md#insn-00b72c28)
- 新版 [`00b76564`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b76/00b76550.md#insn-00b76564)

~~~diff
- 00b72c28 ["INT_ADD", "register:40f0:8", ["const:b72c28:8", "const:4:8"]]
- 00b72c28 ["CALL", null, ["callee:00c61700:8"]]
+ 00b76564 ["INT_ADD", "register:40f0:8", ["const:b76564:8", "const:4:8"]]
+ 00b76564 ["CALL", null, ["callee:00c61700:8"]]
- 00b72c28 bytes 6eac0394
+ 00b76564 bytes 67ac0394
~~~


<a id="compare-247d280d62ee163ce005edbc9f3c23de"></a>

### [`00b77d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md) → [`00b7b68c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b68c.md) _ZNK11flatbuffers7EnumDef11FindByValueERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd20.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4e0.md) [`00c5d4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4f0.md)
- 新版 呼出元 1件 [`00c61640`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61640.md) · 呼出先 3件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c60e00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e00.md) [`00c60e10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b77da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77da0) · [`00b77df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77df4) · [`00b77e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77e84)
- 新版 [`00b7b6dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b68c.md#insn-00b7b6dc) · [`00b7b730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b68c.md#insn-00b7b730) · [`00b7b7c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b68c.md#insn-00b7b7c0)

~~~diff
- 00b77da0 ["INT_ADD", "register:40f0:8", ["const:b77da0:8", "const:4:8"]]
- 00b77da0 ["CALL", null, ["callee:00c60e10:8"]]
+ 00b7b6dc ["INT_ADD", "register:40f0:8", ["const:b7b6dc:8", "const:4:8"]]
+ 00b7b6dc ["CALL", null, ["callee:00c60e10:8"]]
- 00b77da0 bytes d4950394
+ 00b7b6dc bytes cd950394
- 00b77df4 ["INT_ADD", "register:40f0:8", ["const:b77df4:8", "const:4:8"]]
- 00b77df4 ["CALL", null, ["callee:00c60e00:8"]]
+ 00b7b730 ["INT_ADD", "register:40f0:8", ["const:b7b730:8", "const:4:8"]]
+ 00b7b730 ["CALL", null, ["callee:00c60e00:8"]]
- 00b77df4 bytes bb950394
+ 00b7b730 bytes b4950394
- 00b77e84 ["INT_ADD", "register:40f0:8", ["const:b77e84:8", "const:4:8"]]
- 00b77e84 ["CALL", null, ["callee:00c5cb30:8"]]
+ 00b7b7c0 ["INT_ADD", "register:40f0:8", ["const:b7b7c0:8", "const:4:8"]]
+ 00b7b7c0 ["CALL", null, ["callee:00c5cb30:8"]]
- 00b77e84 bytes e3840394
+ 00b7b7c0 bytes dc840394
~~~


<a id="compare-7816692609fffdde13d8e54915ff3907"></a>

### [`00b77e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md) → [`00b7b7c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b7c4.md) _ZN11flatbuffers11SymbolTableINS_5ValueEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d390.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60cb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60cb0.md) · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b77f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f18) · [`00b77f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f24) · [`00b77f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f4c)
- 新版 [`00b7b854`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b7c4.md#insn-00b7b854) · [`00b7b860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b7c4.md#insn-00b7b860) · [`00b7b888`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7b/00b7b7c4.md#insn-00b7b888)

~~~diff
- 00b77f18 ["INT_ADD", "register:40f0:8", ["const:b77f18:8", "const:4:8"]]
- 00b77f18 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00b7b854 ["INT_ADD", "register:40f0:8", ["const:b7b854:8", "const:4:8"]]
+ 00b7b854 ["CALL", null, ["callee:00c5fd90:8"]]
- 00b77f18 bytes 56910394
+ 00b7b854 bytes 4f910394
- 00b77f24 ["INT_ADD", "register:40f0:8", ["const:b77f24:8", "const:4:8"]]
- 00b77f24 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b7b860 ["INT_ADD", "register:40f0:8", ["const:b7b860:8", "const:4:8"]]
+ 00b7b860 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b77f24 bytes a7840394
+ 00b7b860 bytes a0840394
- 00b77f4c ["INT_ADD", "register:40f0:8", ["const:b77f4c:8", "const:4:8"]]
- 00b77f4c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b7b888 ["INT_ADD", "register:40f0:8", ["const:b7b888:8", "const:4:8"]]
+ 00b7b888 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b77f4c bytes f9840394
+ 00b7b888 bytes f2840394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-180c0831d7d940d16fe709f2199b3c3d"></a>

### [`00b787fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b787fc.md) → [`00b7c138`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7c/00b7c138.md) _ZN11flatbuffers6Parser10ParseCommaEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c613a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c613a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7881c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b787fc.md#insn-00b7881c)
- 新版 [`00b7c158`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7c/00b7c138.md#insn-00b7c158)

~~~diff
- 00b7881c ["INT_ADD", "register:40f0:8", ["const:b7881c:8", "const:4:8"]]
- 00b7881c ["CALL", null, ["callee:00c613a0:8"]]
+ 00b7c158 ["INT_ADD", "register:40f0:8", ["const:b7c158:8", "const:4:8"]]
+ 00b7c158 ["CALL", null, ["callee:00c613a0:8"]]
- 00b7881c bytes 99940394
+ 00b7c158 bytes 92940394
~~~


<a id="compare-2c7da7ef3e69e3381a59b24228c368ff"></a>

### [`00b7ef24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md) → [`00b82860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82860.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementItEEvtT_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d530.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60e50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e50.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7ef7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7ef7c) · [`00b7efb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7efb4) · [`00b7efe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7efe8)
- 新版 [`00b828b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82860.md#insn-00b828b8) · [`00b828f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82860.md#insn-00b828f0) · [`00b82924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82860.md#insn-00b82924)

~~~diff
- 00b7ef7c ["INT_ADD", "register:40f0:8", ["const:b7ef7c:8", "const:4:8"]]
- 00b7ef7c ["CALL", null, ["callee:00c60df0:8"]]
+ 00b828b8 ["INT_ADD", "register:40f0:8", ["const:b828b8:8", "const:4:8"]]
+ 00b828b8 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7ef7c bytes 55790394
+ 00b828b8 bytes 4e790394
- 00b7efb4 ["INT_ADD", "register:40f0:8", ["const:b7efb4:8", "const:4:8"]]
- 00b7efb4 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b828f0 ["INT_ADD", "register:40f0:8", ["const:b828f0:8", "const:4:8"]]
+ 00b828f0 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7efb4 bytes 47790394
+ 00b828f0 bytes 40790394
- 00b7efe8 ["INT_ADD", "register:40f0:8", ["const:b7efe8:8", "const:4:8"]]
- 00b7efe8 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b82924 ["INT_ADD", "register:40f0:8", ["const:b82924:8", "const:4:8"]]
+ 00b82924 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7efe8 bytes 3a790394
+ 00b82924 bytes 33790394
~~~


<a id="compare-54f1e2bce85f61df09fb2198e1450e22"></a>

### [`00b7f6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md) → [`00b82ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82ff8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7f714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md#insn-00b7f714) · [`00b7f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md#insn-00b7f770)
- 新版 [`00b83050`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82ff8.md#insn-00b83050) · [`00b830ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b82/00b82ff8.md#insn-00b830ac)

~~~diff
- 00b7f714 ["INT_ADD", "register:40f0:8", ["const:b7f714:8", "const:4:8"]]
- 00b7f714 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83050 ["INT_ADD", "register:40f0:8", ["const:b83050:8", "const:4:8"]]
+ 00b83050 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7f714 bytes 6f770394
+ 00b83050 bytes 68770394
- 00b7f770 ["INT_ADD", "register:40f0:8", ["const:b7f770:8", "const:4:8"]]
- 00b7f770 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b830ac ["INT_ADD", "register:40f0:8", ["const:b830ac:8", "const:4:8"]]
+ 00b830ac ["CALL", null, ["callee:00c60df0:8"]]
- 00b7f770 bytes 58770394
+ 00b830ac bytes 51770394
~~~


<a id="compare-031c5ccc426c2f649145b0955dfae625"></a>

### [`00b7fb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md) → [`00b834c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b834c0.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIljEET0_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d590.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60eb0.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7fbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md#insn-00b7fbdc) · [`00b7fc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md#insn-00b7fc38)
- 新版 [`00b83518`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b834c0.md#insn-00b83518) · [`00b83574`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b834c0.md#insn-00b83574)

~~~diff
- 00b7fbdc ["INT_ADD", "register:40f0:8", ["const:b7fbdc:8", "const:4:8"]]
- 00b7fbdc ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83518 ["INT_ADD", "register:40f0:8", ["const:b83518:8", "const:4:8"]]
+ 00b83518 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7fbdc bytes 3d760394
+ 00b83518 bytes 36760394
- 00b7fc38 ["INT_ADD", "register:40f0:8", ["const:b7fc38:8", "const:4:8"]]
- 00b7fc38 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83574 ["INT_ADD", "register:40f0:8", ["const:b83574:8", "const:4:8"]]
+ 00b83574 ["CALL", null, ["callee:00c60df0:8"]]
- 00b7fc38 bytes 26760394
+ 00b83574 bytes 1f760394
~~~


<a id="compare-3dcab13b464ab0a3f9bc5762dfe0c75c"></a>

### [`00b80098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md) → [`00b839d4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b839d4.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementImjEET0_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5a0.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ec0.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b800f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md#insn-00b800f0) · [`00b8014c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md#insn-00b8014c)
- 新版 [`00b83a2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b839d4.md#insn-00b83a2c) · [`00b83a88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b839d4.md#insn-00b83a88)

~~~diff
- 00b800f0 ["INT_ADD", "register:40f0:8", ["const:b800f0:8", "const:4:8"]]
- 00b800f0 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83a2c ["INT_ADD", "register:40f0:8", ["const:b83a2c:8", "const:4:8"]]
+ 00b83a2c ["CALL", null, ["callee:00c60df0:8"]]
- 00b800f0 bytes f8740394
+ 00b83a2c bytes f1740394
- 00b8014c ["INT_ADD", "register:40f0:8", ["const:b8014c:8", "const:4:8"]]
- 00b8014c ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83a88 ["INT_ADD", "register:40f0:8", ["const:b83a88:8", "const:4:8"]]
+ 00b83a88 ["CALL", null, ["callee:00c60df0:8"]]
- 00b8014c bytes e1740394
+ 00b83a88 bytes da740394
~~~


<a id="compare-0d41f02432b0c5f25385b38d2c2eea69"></a>

### [`00b80378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md) → [`00b83cb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83cb4.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIfjEET0_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d560.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60e80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e80.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b803d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md#insn-00b803d0) · [`00b8042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md#insn-00b8042c)
- 新版 [`00b83d0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83cb4.md#insn-00b83d0c) · [`00b83d68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83cb4.md#insn-00b83d68)

~~~diff
- 00b803d0 ["INT_ADD", "register:40f0:8", ["const:b803d0:8", "const:4:8"]]
- 00b803d0 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83d0c ["INT_ADD", "register:40f0:8", ["const:b83d0c:8", "const:4:8"]]
+ 00b83d0c ["CALL", null, ["callee:00c60df0:8"]]
- 00b803d0 bytes 40740394
+ 00b83d0c bytes 39740394
- 00b8042c ["INT_ADD", "register:40f0:8", ["const:b8042c:8", "const:4:8"]]
- 00b8042c ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83d68 ["INT_ADD", "register:40f0:8", ["const:b83d68:8", "const:4:8"]]
+ 00b83d68 ["CALL", null, ["callee:00c60df0:8"]]
- 00b8042c bytes 29740394
+ 00b83d68 bytes 22740394
~~~


<a id="compare-3083c9ae2d900717c678087a50fd132b"></a>

### [`00b80664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md) → [`00b83fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83fa0.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIdjEET0_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d550.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60e70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e70.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b806bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md#insn-00b806bc) · [`00b80718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md#insn-00b80718)
- 新版 [`00b83ff8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83fa0.md#insn-00b83ff8) · [`00b84054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b83/00b83fa0.md#insn-00b84054)

~~~diff
- 00b806bc ["INT_ADD", "register:40f0:8", ["const:b806bc:8", "const:4:8"]]
- 00b806bc ["CALL", null, ["callee:00c60df0:8"]]
+ 00b83ff8 ["INT_ADD", "register:40f0:8", ["const:b83ff8:8", "const:4:8"]]
+ 00b83ff8 ["CALL", null, ["callee:00c60df0:8"]]
- 00b806bc bytes 85730394
+ 00b83ff8 bytes 7e730394
- 00b80718 ["INT_ADD", "register:40f0:8", ["const:b80718:8", "const:4:8"]]
- 00b80718 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84054 ["INT_ADD", "register:40f0:8", ["const:b84054:8", "const:4:8"]]
+ 00b84054 ["CALL", null, ["callee:00c60df0:8"]]
- 00b80718 bytes 6e730394
+ 00b84054 bytes 67730394
~~~


<a id="compare-84ffc86665fb7c91113cdb2f412b21fd"></a>

### [`00b80748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md) → [`00b84084`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84084.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIvEEvtNS_8Offset64IT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d750.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5a0.md)
- 新版 呼出元 1件 [`00c61070`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61070.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ec0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b807a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b807a8) · [`00b80804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b80804) · [`00b80828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b80828)
- 新版 [`00b840e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84084.md#insn-00b840e4) · [`00b84140`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84084.md#insn-00b84140) · [`00b84164`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84084.md#insn-00b84164)

~~~diff
- 00b807a8 ["INT_ADD", "register:40f0:8", ["const:b807a8:8", "const:4:8"]]
- 00b807a8 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b840e4 ["INT_ADD", "register:40f0:8", ["const:b840e4:8", "const:4:8"]]
+ 00b840e4 ["CALL", null, ["callee:00c60df0:8"]]
- 00b807a8 bytes 4a730394
+ 00b840e4 bytes 43730394
- 00b80804 ["INT_ADD", "register:40f0:8", ["const:b80804:8", "const:4:8"]]
- 00b80804 ["CALL", null, ["callee:00c60ec0:8"]]
+ 00b84140 ["INT_ADD", "register:40f0:8", ["const:b84140:8", "const:4:8"]]
+ 00b84140 ["CALL", null, ["callee:00c60ec0:8"]]
- 00b80804 bytes 67730394
+ 00b84140 bytes 60730394
- 00b80828 ["INT_ADD", "register:40f0:8", ["const:b80828:8", "const:4:8"]]
- 00b80828 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84164 ["INT_ADD", "register:40f0:8", ["const:b84164:8", "const:4:8"]]
+ 00b84164 ["CALL", null, ["callee:00c60df0:8"]]
- 00b80828 bytes 2a730394
+ 00b84164 bytes 23730394
~~~


<a id="compare-b19201bcf182f660b8cb4ef18148c407"></a>

### [`00b80878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md) → [`00b841b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b841b4.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIvEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d740.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c61060`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61060.md) · 呼出先 2件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b808d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b808d8) · [`00b80934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b80934) · [`00b80958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b80958)
- 新版 [`00b84214`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b841b4.md#insn-00b84214) · [`00b84270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b841b4.md#insn-00b84270) · [`00b84294`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b841b4.md#insn-00b84294)

~~~diff
- 00b808d8 ["INT_ADD", "register:40f0:8", ["const:b808d8:8", "const:4:8"]]
- 00b808d8 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84214 ["INT_ADD", "register:40f0:8", ["const:b84214:8", "const:4:8"]]
+ 00b84214 ["CALL", null, ["callee:00c60df0:8"]]
- 00b808d8 bytes fe720394
+ 00b84214 bytes f7720394
- 00b80934 ["INT_ADD", "register:40f0:8", ["const:b80934:8", "const:4:8"]]
- 00b80934 ["CALL", null, ["callee:00c60ea0:8"]]
+ 00b84270 ["INT_ADD", "register:40f0:8", ["const:b84270:8", "const:4:8"]]
+ 00b84270 ["CALL", null, ["callee:00c60ea0:8"]]
- 00b80934 bytes 13730394
+ 00b84270 bytes 0c730394
- 00b80958 ["INT_ADD", "register:40f0:8", ["const:b80958:8", "const:4:8"]]
- 00b80958 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84294 ["INT_ADD", "register:40f0:8", ["const:b84294:8", "const:4:8"]]
+ 00b84294 ["CALL", null, ["callee:00c60df0:8"]]
- 00b80958 bytes de720394
+ 00b84294 bytes d7720394
~~~


<a id="compare-0012be6c5e5a7b072659d7cfb8e9a691"></a>

### [`00b809a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md) → [`00b842e4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b842e4.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE8EndTableEj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md)
- 新版 呼出元 1件 [`00c60f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60f90.md) · 呼出先 4件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b809d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b809d0) · [`00b80a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b80a14) · [`00b80a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b80a38)
- 新版 [`00b8430c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b842e4.md#insn-00b8430c) · [`00b84350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b842e4.md#insn-00b84350) · [`00b84374`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b842e4.md#insn-00b84374)

~~~diff
- 00b809d0 ["INT_ADD", "register:40f0:8", ["const:b809d0:8", "const:4:8"]]
- 00b809d0 ["CALL", null, ["callee:00c60e90:8"]]
+ 00b8430c ["INT_ADD", "register:40f0:8", ["const:b8430c:8", "const:4:8"]]
+ 00b8430c ["CALL", null, ["callee:00c60e90:8"]]
- 00b809d0 bytes e8720394
+ 00b8430c bytes e1720394
- 00b80a14 ["INT_ADD", "register:40f0:8", ["const:b80a14:8", "const:4:8"]]
- 00b80a14 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84350 ["INT_ADD", "register:40f0:8", ["const:b84350:8", "const:4:8"]]
+ 00b84350 ["CALL", null, ["callee:00c60df0:8"]]
- 00b80a14 bytes af720394
+ 00b84350 bytes a8720394
- 00b80a38 ["INT_ADD", "register:40f0:8", ["const:b80a38:8", "const:4:8"]]
- 00b80a38 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b84374 ["INT_ADD", "register:40f0:8", ["const:b84374:8", "const:4:8"]]
+ 00b84374 ["CALL", null, ["callee:00c5cce0:8"]]
- 00b80a38 bytes 62620394
+ 00b84374 bytes 5b620394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90ee6ef6c6bb6fe4410b4cf6738ab838"></a>

### [`00b81010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md) → [`00b8494c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b8494c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11StartVectorINS_6OffsetEjEEvmmm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5b0.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)
- 新版 呼出元 1件 [`00c60ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ed0.md) · 呼出先 1件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md#insn-00b8107c) · [`00b81100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md#insn-00b81100)
- 新版 [`00b849b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b8494c.md#insn-00b849b8) · [`00b84a3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b8494c.md#insn-00b84a3c)

~~~diff
- 00b8107c ["INT_ADD", "register:40f0:8", ["const:b8107c:8", "const:4:8"]]
- 00b8107c ["CALL", null, ["callee:00c60df0:8"]]
+ 00b849b8 ["INT_ADD", "register:40f0:8", ["const:b849b8:8", "const:4:8"]]
+ 00b849b8 ["CALL", null, ["callee:00c60df0:8"]]
- 00b8107c bytes 15710394
+ 00b849b8 bytes 0e710394
- 00b81100 ["INT_ADD", "register:40f0:8", ["const:b81100:8", "const:4:8"]]
- 00b81100 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b84a3c ["INT_ADD", "register:40f0:8", ["const:b84a3c:8", "const:4:8"]]
+ 00b84a3c ["CALL", null, ["callee:00c60df0:8"]]
- 00b81100 bytes f4700394
+ 00b84a3c bytes ed700394
~~~


<a id="compare-b821bc5daa8e719ce69f5b78b5e2377c"></a>

### [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) → [`00b84cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84cc8.md) FUN_00b84cc8

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) · 呼出先 2件 [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 2件 [`00b7fec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7f/00b7fec8.md) [`00b84cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84cc8.md) · 呼出先 2件 [`00b84cc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84cc8.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b813fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md#insn-00b813fc) · [`00b814b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md#insn-00b814b4)
- 新版 [`00b84d38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84cc8.md#insn-00b84d38) · [`00b84df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84cc8.md#insn-00b84df0)

~~~diff
- 00b813fc ["INT_ADD", "register:40f0:8", ["const:b813fc:8", "const:4:8"]]
- 00b813fc ["CALL", null, ["local:b0:8"]]
+ 00b84d38 ["INT_ADD", "register:40f0:8", ["const:b84d38:8", "const:4:8"]]
+ 00b84d38 ["CALL", null, ["local:b0:8"]]
- 00b813fc bytes e4ffff97
+ 00b84d38 bytes e4ffff97
- 00b814b4 ["INT_ADD", "register:40f0:8", ["const:b814b4:8", "const:4:8"]]
- 00b814b4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00b84df0 ["INT_ADD", "register:40f0:8", ["const:b84df0:8", "const:4:8"]]
+ 00b84df0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b814b4 bytes b35f0394
+ 00b84df0 bytes ac5f0394
~~~


<a id="compare-d495e9784126d3cd6f03f4f9bff1371a"></a>

### [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) → [`00b84e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md) FUN_00b84e68

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) · 呼出先 2件 [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) [`00bac220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md)
- 新版 呼出元 2件 [`00b7fec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b7f/00b7fec8.md) [`00b84e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md) · 呼出先 2件 [`00b84e68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md) [`00bafb5c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00baf/00bafb5c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md#insn-00b81590) · [`00b8162c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md#insn-00b8162c)
- 新版 [`00b84ecc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md#insn-00b84ecc) · [`00b84f68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b84/00b84e68.md#insn-00b84f68)

~~~diff
- 00b81590 ["INT_ADD", "register:40f0:8", ["const:b81590:8", "const:4:8"]]
- 00b81590 ["CALL", null, ["local:b0:8"]]
+ 00b84ecc ["INT_ADD", "register:40f0:8", ["const:b84ecc:8", "const:4:8"]]
+ 00b84ecc ["CALL", null, ["local:b0:8"]]
- 00b81590 bytes e7ffff97
+ 00b84ecc bytes e7ffff97
- 00b8162c ["INT_ADD", "register:40f0:8", ["const:b8162c:8", "const:4:8"]]
- 00b8162c ["CALL", null, ["callee:00bafb5c:8"]]
+ 00b84f68 ["INT_ADD", "register:40f0:8", ["const:b84f68:8", "const:4:8"]]
+ 00b84f68 ["CALL", null, ["callee:00bafb5c:8"]]
- 00b8162c bytes fdaa0094
+ 00b84f68 bytes fdaa0094
~~~


<a id="compare-fb09b1fd4b35314c6fd3813a0e979fb3"></a>

### [`00b81ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md) → [`00b85414`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b85414.md) _ZN11flatbuffers10IDLOptionsaSERKS0_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2d0.md) · 呼出先 2件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)
- 新版 呼出元 1件 [`00c60bf0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60bf0.md) · 呼出先 2件 [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md) [`00c61c80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b24) · [`00b81b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b48) · [`00b81b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b7c)
- 新版 [`00b85460`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b85414.md#insn-00b85460) · [`00b85484`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b85414.md#insn-00b85484) · [`00b854b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b85414.md#insn-00b854b8)

~~~diff
- 00b81b24 ["INT_ADD", "register:40f0:8", ["const:b81b24:8", "const:4:8"]]
- 00b81b24 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00b85460 ["INT_ADD", "register:40f0:8", ["const:b85460:8", "const:4:8"]]
+ 00b85460 ["CALL", null, ["callee:00c5fd00:8"]]
- 00b81b24 bytes 2f6a0394
+ 00b85460 bytes 286a0394
- 00b81b48 ["INT_ADD", "register:40f0:8", ["const:b81b48:8", "const:4:8"]]
- 00b81b48 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00b85484 ["INT_ADD", "register:40f0:8", ["const:b85484:8", "const:4:8"]]
+ 00b85484 ["CALL", null, ["callee:00c5fd00:8"]]
- 00b81b48 bytes 266a0394
+ 00b85484 bytes 1f6a0394
- 00b81b7c ["INT_ADD", "register:40f0:8", ["const:b81b7c:8", "const:4:8"]]
- 00b81b7c ["CALL", null, ["callee:00c5fd00:8"]]
+ 00b854b8 ["INT_ADD", "register:40f0:8", ["const:b854b8:8", "const:4:8"]]
+ 00b854b8 ["CALL", null, ["callee:00c5fd00:8"]]
- 00b81b7c bytes 196a0394
+ 00b854b8 bytes 126a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf927872b272f84f5587ba7c32d23d24"></a>

### [`00b81fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md) → [`00b858f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b858f8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE12CreateVectorIhNS_6OffsetENS_6VectorEEET0_IJT1_IJT_EEEEPKS7_m

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5c0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60ee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ee0.md) · 呼出先 3件 [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b82028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b82028) · [`00b82094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b82094) · [`00b820b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b820b8)
- 新版 [`00b85964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b858f8.md#insn-00b85964) · [`00b859d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b858f8.md#insn-00b859d0) · [`00b859f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b85/00b858f8.md#insn-00b859f4)

~~~diff
- 00b82028 ["INT_ADD", "register:40f0:8", ["const:b82028:8", "const:4:8"]]
- 00b82028 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b85964 ["INT_ADD", "register:40f0:8", ["const:b85964:8", "const:4:8"]]
+ 00b85964 ["CALL", null, ["callee:00c60df0:8"]]
- 00b82028 bytes 2a6d0394
+ 00b85964 bytes 236d0394
- 00b82094 ["INT_ADD", "register:40f0:8", ["const:b82094:8", "const:4:8"]]
- 00b82094 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b859d0 ["INT_ADD", "register:40f0:8", ["const:b859d0:8", "const:4:8"]]
+ 00b859d0 ["CALL", null, ["callee:00c60df0:8"]]
- 00b82094 bytes 0f6d0394
+ 00b859d0 bytes 086d0394
- 00b820b8 ["INT_ADD", "register:40f0:8", ["const:b820b8:8", "const:4:8"]]
- 00b820b8 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b859f4 ["INT_ADD", "register:40f0:8", ["const:b859f4:8", "const:4:8"]]
+ 00b859f4 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b820b8 bytes 9e5c0394
+ 00b859f4 bytes 975c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b4eb1b9e77334a5babbf56214499cefe"></a>

### [`00b83a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md) → [`00b873cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b873cc.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmmc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5de10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de10.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c61730`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61730.md) · 呼出先 4件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cce0.md) [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b83b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b1c) · [`00b83b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b50) · [`00b83b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b60)
- 新版 [`00b87458`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b873cc.md#insn-00b87458) · [`00b8748c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b873cc.md#insn-00b8748c) · [`00b8749c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b873cc.md#insn-00b8749c)

~~~diff
- 00b83b1c ["INT_ADD", "register:40f0:8", ["const:b83b1c:8", "const:4:8"]]
- 00b83b1c ["CALL", null, ["callee:00c5f530:8"]]
+ 00b87458 ["INT_ADD", "register:40f0:8", ["const:b87458:8", "const:4:8"]]
+ 00b87458 ["CALL", null, ["callee:00c5f530:8"]]
- 00b83b1c bytes 3d600394
+ 00b87458 bytes 36600394
- 00b83b50 ["INT_ADD", "register:40f0:8", ["const:b83b50:8", "const:4:8"]]
- 00b83b50 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00b8748c ["INT_ADD", "register:40f0:8", ["const:b8748c:8", "const:4:8"]]
+ 00b8748c ["CALL", null, ["callee:00c5cb90:8"]]
- 00b83b50 bytes c8550394
+ 00b8748c bytes c1550394
- 00b83b60 ["INT_ADD", "register:40f0:8", ["const:b83b60:8", "const:4:8"]]
- 00b83b60 ["CALL", null, ["callee:00c5cce0:8"]]
+ 00b8749c ["INT_ADD", "register:40f0:8", ["const:b8749c:8", "const:4:8"]]
+ 00b8749c ["CALL", null, ["callee:00c5cce0:8"]]
- 00b83b60 bytes 18560394
+ 00b8749c bytes 11560394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a45c962af9065cbc49676f0148f7539"></a>

### [`00b83ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md) → [`00b874dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b874dc.md) _ZN11flatbuffers11SymbolTableINS_9StructDefEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3e0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 1件 [`00c60d00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60d00.md) · 呼出先 9件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b83c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c30) · [`00b83c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c3c) · [`00b83c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c64)
- 新版 [`00b8756c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b874dc.md#insn-00b8756c) · [`00b87578`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b874dc.md#insn-00b87578) · [`00b875a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b87/00b874dc.md#insn-00b875a0)

~~~diff
- 00b83c30 ["INT_ADD", "register:40f0:8", ["const:b83c30:8", "const:4:8"]]
- 00b83c30 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00b8756c ["INT_ADD", "register:40f0:8", ["const:b8756c:8", "const:4:8"]]
+ 00b8756c ["CALL", null, ["callee:00c5fd90:8"]]
- 00b83c30 bytes 10620394
+ 00b8756c bytes 09620394
- 00b83c3c ["INT_ADD", "register:40f0:8", ["const:b83c3c:8", "const:4:8"]]
- 00b83c3c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b87578 ["INT_ADD", "register:40f0:8", ["const:b87578:8", "const:4:8"]]
+ 00b87578 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b83c3c bytes 61550394
+ 00b87578 bytes 5a550394
- 00b83c64 ["INT_ADD", "register:40f0:8", ["const:b83c64:8", "const:4:8"]]
- 00b83c64 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b875a0 ["INT_ADD", "register:40f0:8", ["const:b875a0:8", "const:4:8"]]
+ 00b875a0 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b83c64 bytes b3550394
+ 00b875a0 bytes ac550394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b04e123ad123032d0c1dffd03a1224b"></a>

### [`00b85850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md) → [`00b8918c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b89/00b8918c.md) _ZN11flatbuffers6Parser16ParseProtoOptionEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d950.md) · 呼出先 3件 [`00c5d890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d890.md) [`00c5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da20.md) [`00c5da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da80.md)
- 新版 呼出元 1件 [`00c61270`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61270.md) · 呼出先 3件 [`00c611b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c611b0.md) [`00c61340`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61340.md) [`00c613a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c613a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b85868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b85868) · [`00b85884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b85884) · [`00b858a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b858a0)
- 新版 [`00b891a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b89/00b8918c.md#insn-00b891a4) · [`00b891c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b89/00b8918c.md#insn-00b891c0) · [`00b891dc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b89/00b8918c.md#insn-00b891dc)

~~~diff
- 00b85868 ["INT_ADD", "register:40f0:8", ["const:b85868:8", "const:4:8"]]
- 00b85868 ["CALL", null, ["callee:00c61340:8"]]
+ 00b891a4 ["INT_ADD", "register:40f0:8", ["const:b891a4:8", "const:4:8"]]
+ 00b891a4 ["CALL", null, ["callee:00c61340:8"]]
- 00b85868 bytes 6e600394
+ 00b891a4 bytes 67600394
- 00b85884 ["INT_ADD", "register:40f0:8", ["const:b85884:8", "const:4:8"]]
- 00b85884 ["CALL", null, ["callee:00c611b0:8"]]
+ 00b891c0 ["INT_ADD", "register:40f0:8", ["const:b891c0:8", "const:4:8"]]
+ 00b891c0 ["CALL", null, ["callee:00c611b0:8"]]
- 00b85884 bytes 03600394
+ 00b891c0 bytes fc5f0394
- 00b858a0 ["INT_ADD", "register:40f0:8", ["const:b858a0:8", "const:4:8"]]
- 00b858a0 ["CALL", null, ["callee:00c613a0:8"]]
+ 00b891dc ["INT_ADD", "register:40f0:8", ["const:b891dc:8", "const:4:8"]]
+ 00b891dc ["CALL", null, ["callee:00c613a0:8"]]
- 00b858a0 bytes 78600394
+ 00b891dc bytes 71600394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b36e90f8ab94ad8f46a6be6f95f7716"></a>

### [`00b93cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md) → [`00b97614`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b97/00b97614.md) _ZN11flatbuffers7EnumVal11DeserializeERNS_6ParserEPKN10reflection7EnumValE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db50.md) · 呼出先 7件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00c61470`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61470.md) · 呼出先 7件 [`00b97da0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b97/00b97da0.md) [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b93d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93d60) · [`00b93d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93d80) · [`00b93db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93db0)
- 新版 [`00b9769c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b97/00b97614.md#insn-00b9769c) · [`00b976bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b97/00b97614.md#insn-00b976bc) · [`00b976ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b97/00b97614.md#insn-00b976ec)

~~~diff
- 00b93d60 ["INT_ADD", "register:40f0:8", ["const:b93d60:8", "const:4:8"]]
- 00b93d60 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b9769c ["INT_ADD", "register:40f0:8", ["const:b9769c:8", "const:4:8"]]
+ 00b9769c ["CALL", null, ["callee:00c5cae0:8"]]
- 00b93d60 bytes 18150394
+ 00b9769c bytes 11150394
- 00b93d80 ["INT_ADD", "register:40f0:8", ["const:b93d80:8", "const:4:8"]]
- 00b93d80 ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b976bc ["INT_ADD", "register:40f0:8", ["const:b976bc:8", "const:4:8"]]
+ 00b976bc ["CALL", null, ["callee:00c5cc50:8"]]
- 00b93d80 bytes 6c150394
+ 00b976bc bytes 65150394
- 00b93db0 ["INT_ADD", "register:40f0:8", ["const:b93db0:8", "const:4:8"]]
- 00b93db0 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00b976ec ["INT_ADD", "register:40f0:8", ["const:b976ec:8", "const:4:8"]]
+ 00b976ec ["CALL", null, ["callee:00c5cb00:8"]]
- 00b93db0 bytes 0c150394
+ 00b976ec bytes 05150394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a41f7c859a970acf2dcd6c05f13e79d"></a>

### [`00b94818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md) → [`00b98154`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b98154.md) _ZN10reflection13CreateEnumValERN11flatbuffers21FlatBufferBuilderImplILb0EEENS0_6OffsetINS0_6StringEEElNS4_INS_4TypeEEENS4_INS0_6VectorIS6_j

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2c0.md) · 呼出先 7件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d590.md) [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) [`00c5d680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d680.md) [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md)
- 新版 呼出元 1件 [`00c60be0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60be0.md) · 呼出先 7件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60eb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60eb0.md) [`00c60f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60f90.md) [`00c60fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60fa0.md) [`00c60fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60fc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b94864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b94864) · [`00b94888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b94888) · [`00b948d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b948d4)
- 新版 [`00b981a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b98154.md#insn-00b981a0) · [`00b981c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b98154.md#insn-00b981c4) · [`00b98210`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b98154.md#insn-00b98210)

~~~diff
- 00b94864 ["INT_ADD", "register:40f0:8", ["const:b94864:8", "const:4:8"]]
- 00b94864 ["CALL", null, ["callee:00c60eb0:8"]]
+ 00b981a0 ["INT_ADD", "register:40f0:8", ["const:b981a0:8", "const:4:8"]]
+ 00b981a0 ["CALL", null, ["callee:00c60eb0:8"]]
- 00b94864 bytes 4b230394
+ 00b981a0 bytes 44230394
- 00b94888 ["INT_ADD", "register:40f0:8", ["const:b94888:8", "const:4:8"]]
- 00b94888 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b981c4 ["INT_ADD", "register:40f0:8", ["const:b981c4:8", "const:4:8"]]
+ 00b981c4 ["CALL", null, ["callee:00c60df0:8"]]
- 00b94888 bytes 12230394
+ 00b981c4 bytes 0b230394
- 00b948d4 ["INT_ADD", "register:40f0:8", ["const:b948d4:8", "const:4:8"]]
- 00b948d4 ["CALL", null, ["callee:00c61040:8"]]
+ 00b98210 ["INT_ADD", "register:40f0:8", ["const:b98210:8", "const:4:8"]]
+ 00b98210 ["CALL", null, ["callee:00c61040:8"]]
- 00b948d4 bytes 93230394
+ 00b98210 bytes 8c230394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fb20b0b66203c1f1ac2e017d631c208"></a>

### [`00b94930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md) → [`00b9826c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b9826c.md) _ZN10reflection10CreateTypeERN11flatbuffers21FlatBufferBuilderImplILb0EEENS_8BaseTypeES4_itjj

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d280.md) · 呼出先 6件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d500.md) [`00c5d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d540.md) [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)
- 新版 呼出元 1件 [`00c60ba0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ba0.md) · 呼出先 6件 [`00c60df0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60df0.md) [`00c60e20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e20.md) [`00c60e60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e60.md) [`00c60e90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60e90.md) [`00c60ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60ea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b94980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b94980) · [`00b949a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b949a4) · [`00b94a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b94a08)
- 新版 [`00b982bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b9826c.md#insn-00b982bc) · [`00b982e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b9826c.md#insn-00b982e0) · [`00b98344`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b9826c.md#insn-00b98344)

~~~diff
- 00b94980 ["INT_ADD", "register:40f0:8", ["const:b94980:8", "const:4:8"]]
- 00b94980 ["CALL", null, ["callee:00c60ea0:8"]]
+ 00b982bc ["INT_ADD", "register:40f0:8", ["const:b982bc:8", "const:4:8"]]
+ 00b982bc ["CALL", null, ["callee:00c60ea0:8"]]
- 00b94980 bytes 00230394
+ 00b982bc bytes f9220394
- 00b949a4 ["INT_ADD", "register:40f0:8", ["const:b949a4:8", "const:4:8"]]
- 00b949a4 ["CALL", null, ["callee:00c60df0:8"]]
+ 00b982e0 ["INT_ADD", "register:40f0:8", ["const:b982e0:8", "const:4:8"]]
+ 00b982e0 ["CALL", null, ["callee:00c60df0:8"]]
- 00b949a4 bytes cb220394
+ 00b982e0 bytes c4220394
- 00b94a08 ["INT_ADD", "register:40f0:8", ["const:b94a08:8", "const:4:8"]]
- 00b94a08 ["CALL", null, ["callee:00c60ea0:8"]]
+ 00b98344 ["INT_ADD", "register:40f0:8", ["const:b98344:8", "const:4:8"]]
+ 00b98344 ["CALL", null, ["callee:00c60ea0:8"]]
- 00b94a08 bytes de220394
+ 00b98344 bytes d7220394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78c77c431400083e30714a393828eb27"></a>

### [`00b96054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md) → [`00b99990`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b99/00b99990.md) FUN_00b99990

採用 · 移動量 `+0x393c` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b94d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`00b986b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b98/00b986b4.md) · 呼出先 11件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5cc20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc20.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9611c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b9611c) · [`00b9613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b9613c) · [`00b961a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b961a4)
- 新版 [`00b99a58`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b99/00b99990.md#insn-00b99a58) · [`00b99a78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b99/00b99990.md#insn-00b99a78) · [`00b99ae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b99/00b99990.md#insn-00b99ae0)

~~~diff
- 00b9611c ["INT_ADD", "register:40f0:8", ["const:b9611c:8", "const:4:8"]]
- 00b9611c ["CALL", null, ["callee:00c61bb0:8"]]
+ 00b99a58 ["INT_ADD", "register:40f0:8", ["const:b99a58:8", "const:4:8"]]
+ 00b99a58 ["CALL", null, ["callee:00c61bb0:8"]]
- 00b9611c bytes 5d200394
+ 00b99a58 bytes 56200394
- 00b9613c ["INT_ADD", "register:40f0:8", ["const:b9613c:8", "const:4:8"]]
- 00b9613c ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b99a78 ["INT_ADD", "register:40f0:8", ["const:b99a78:8", "const:4:8"]]
+ 00b99a78 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b9613c bytes 210c0394
+ 00b99a78 bytes 1a0c0394
- 00b961a4 ["INT_ADD", "register:40f0:8", ["const:b961a4:8", "const:4:8"]]
- 00b961a4 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00b99ae0 ["INT_ADD", "register:40f0:8", ["const:b99ae0:8", "const:4:8"]]
+ 00b99ae0 ["CALL", null, ["callee:00c5cae0:8"]]
- 00b961a4 bytes 070c0394
+ 00b99ae0 bytes 000c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80454df641c53ee283cf9d5571fe7342"></a>

### [`00b99f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f1c.md) → [`00b9d858`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9d858.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b99f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f1c.md#insn-00b99f30)
- 新版 [`00b9d86c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9d858.md#insn-00b9d86c)

~~~diff
- 00b99f30 ["INT_ADD", "register:40f0:8", ["const:b99f30:8", "const:4:8"]]
- 00b99f30 ["CALL", null, ["callee:00c61d30:8"]]
+ 00b9d86c ["INT_ADD", "register:40f0:8", ["const:b9d86c:8", "const:4:8"]]
+ 00b9d86c ["CALL", null, ["callee:00c61d30:8"]]
- 00b99f30 bytes 38110394
+ 00b9d86c bytes 31110394
~~~


<a id="compare-972d1ea5e3f14d030283135b4f15f436"></a>

### [`00b99f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f58.md) → [`00b9d894`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9d894.md) _ZTv0_n24_NSt6__ndk113basic_istreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b99f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f58.md#insn-00b99f74)
- 新版 [`00b9d8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9d894.md#insn-00b9d8b0)

~~~diff
- 00b99f74 ["INT_ADD", "register:40f0:8", ["const:b99f74:8", "const:4:8"]]
- 00b99f74 ["CALL", null, ["callee:00c61d30:8"]]
+ 00b9d8b0 ["INT_ADD", "register:40f0:8", ["const:b9d8b0:8", "const:4:8"]]
+ 00b9d8b0 ["CALL", null, ["callee:00c61d30:8"]]
- 00b99f74 bytes 27110394
+ 00b9d8b0 bytes 20110394
~~~


<a id="compare-f83d5fe58589fb3ed23fde4e5ffc2fbc"></a>

### [`00b9a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a4f0.md) → [`00b9de2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9de2c.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE5uflowEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a4f0.md#insn-00b9a508)
- 新版 [`00b9de44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9d/00b9de2c.md#insn-00b9de44)

~~~diff
- 00b9a508 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a508 ["INT_ADD", "register:40f0:8", ["const:b9a508:8", "const:4:8"]]
- 00b9a508 ["CALLIND", null, ["register:0:8"]]
+ 00b9de44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9de44 ["INT_ADD", "register:40f0:8", ["const:b9de44:8", "const:4:8"]]
+ 00b9de44 ["CALLIND", null, ["register:0:8"]]
- 00b9a508 bytes 00013fd6
+ 00b9de44 bytes 00013fd6
~~~


<a id="compare-4333083c03c3b1c39560e0212883f95b"></a>

### [`00b9bce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md) → [`00b9f624`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f624.md) _ZNSt6__ndk118__insertion_sort_3IRZN11flexbuffers7Builder6EndMapEmEUlRKZNS2_6EndMapEmE8TwoValueS5_E_PS3_EEvT0_S9_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df40.md) · 呼出先 2件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3c0.md)
- 新版 呼出元 1件 [`00c61860`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61860.md) · 呼出先 2件 [`00c604a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c604a0.md) [`00c61ce0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bd20) · [`00b9bd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bd70) · [`00b9bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bdb4)
- 新版 [`00b9f65c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f624.md#insn-00b9f65c) · [`00b9f6ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f624.md#insn-00b9f6ac) · [`00b9f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b9f/00b9f624.md#insn-00b9f6f0)

~~~diff
- 00b9bd20 ["INT_ADD", "register:40f0:8", ["const:b9bd20:8", "const:4:8"]]
- 00b9bd20 ["CALL", null, ["callee:00c61ce0:8"]]
+ 00b9f65c ["INT_ADD", "register:40f0:8", ["const:b9f65c:8", "const:4:8"]]
+ 00b9f65c ["CALL", null, ["callee:00c61ce0:8"]]
- 00b9bd20 bytes a8090394
+ 00b9f65c bytes a1090394
- 00b9bd70 ["INT_ADD", "register:40f0:8", ["const:b9bd70:8", "const:4:8"]]
- 00b9bd70 ["CALL", null, ["callee:00c604a0:8"]]
+ 00b9f6ac ["INT_ADD", "register:40f0:8", ["const:b9f6ac:8", "const:4:8"]]
+ 00b9f6ac ["CALL", null, ["callee:00c604a0:8"]]
- 00b9bd70 bytes 84030394
+ 00b9f6ac bytes 7d030394
- 00b9bdb4 ["INT_ADD", "register:40f0:8", ["const:b9bdb4:8", "const:4:8"]]
- 00b9bdb4 ["CALL", null, ["callee:00c604a0:8"]]
+ 00b9f6f0 ["INT_ADD", "register:40f0:8", ["const:b9f6f0:8", "const:4:8"]]
+ 00b9f6f0 ["CALL", null, ["callee:00c604a0:8"]]
- 00b9bdb4 bytes 73030394
+ 00b9f6f0 bytes 6c030394
~~~


<a id="compare-7f9c0edce12433a77a744c991000cc2b"></a>

### [`00b9dca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md) → [`00ba15e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba15e0.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessI

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddf0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61710`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61710.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9dd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md#insn-00b9dd3c) · [`00b9dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md#insn-00b9dd84)
- 新版 [`00ba1678`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba15e0.md#insn-00ba1678) · [`00ba16c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba1/00ba15e0.md#insn-00ba16c0)

~~~diff
- 00b9dd3c ["INT_ADD", "register:40f0:8", ["const:b9dd3c:8", "const:4:8"]]
- 00b9dd3c ["CALL", null, ["callee:00c5cca0:8"]]
+ 00ba1678 ["INT_ADD", "register:40f0:8", ["const:ba1678:8", "const:4:8"]]
+ 00ba1678 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b9dd3c bytes 91ed0294
+ 00ba1678 bytes 8aed0294
- 00b9dd84 ["INT_ADD", "register:40f0:8", ["const:b9dd84:8", "const:4:8"]]
- 00b9dd84 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00ba16c0 ["INT_ADD", "register:40f0:8", ["const:ba16c0:8", "const:4:8"]]
+ 00ba16c0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00b9dd84 bytes 7fed0294
+ 00ba16c0 bytes 78ed0294
~~~


<a id="compare-7e752aff2b84c1804ee79eeba6539fac"></a>

### [`00b9eeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9eeec.md) → [`00ba2828`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba2/00ba2828.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e000.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61920.md) · 呼出先 2件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9eeec.md#insn-00b9efb0)
- 新版 [`00ba28ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00ba2/00ba2828.md#insn-00ba28ec)

~~~diff
- 00b9efb0 ["INT_ADD", "register:40f0:8", ["const:b9efb0:8", "const:4:8"]]
- 00b9efb0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00ba28ec ["INT_ADD", "register:40f0:8", ["const:ba28ec:8", "const:4:8"]]
+ 00ba28ec ["CALL", null, ["callee:00c5cca0:8"]]
- 00b9efb0 bytes f4e80294
+ 00ba28ec bytes ede80294
~~~


<a id="compare-97343d78cb165d0f14569e6f7bd92d01"></a>

### [`00bafb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md) → [`00bb34bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb34bc.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e240.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b60.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md#insn-00bafc18) · [`00bafc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md#insn-00bafc60)
- 新版 [`00bb3554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb34bc.md#insn-00bb3554) · [`00bb359c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb34bc.md#insn-00bb359c)

~~~diff
- 00bafc18 ["INT_ADD", "register:40f0:8", ["const:bafc18:8", "const:4:8"]]
- 00bafc18 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb3554 ["INT_ADD", "register:40f0:8", ["const:bb3554:8", "const:4:8"]]
+ 00bb3554 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bafc18 bytes daa50294
+ 00bb3554 bytes d3a50294
- 00bafc60 ["INT_ADD", "register:40f0:8", ["const:bafc60:8", "const:4:8"]]
- 00bafc60 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb359c ["INT_ADD", "register:40f0:8", ["const:bb359c:8", "const:4:8"]]
+ 00bb359c ["CALL", null, ["callee:00c5cca0:8"]]
- 00bafc60 bytes c8a50294
+ 00bb359c bytes c1a50294
~~~


<a id="compare-4e9e428bf7ce0048092872039e69d44f"></a>

### [`00bafc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md) → [`00bb35d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb35d0.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e230.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b50.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md#insn-00bafd30) · [`00bafd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md#insn-00bafd70)
- 新版 [`00bb366c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb35d0.md#insn-00bb366c) · [`00bb36ac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb35d0.md#insn-00bb36ac)

~~~diff
- 00bafd30 ["INT_ADD", "register:40f0:8", ["const:bafd30:8", "const:4:8"]]
- 00bafd30 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb366c ["INT_ADD", "register:40f0:8", ["const:bb366c:8", "const:4:8"]]
+ 00bb366c ["CALL", null, ["callee:00c5cca0:8"]]
- 00bafd30 bytes 94a50294
+ 00bb366c bytes 8da50294
- 00bafd70 ["INT_ADD", "register:40f0:8", ["const:bafd70:8", "const:4:8"]]
- 00bafd70 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb36ac ["INT_ADD", "register:40f0:8", ["const:bb36ac:8", "const:4:8"]]
+ 00bb36ac ["CALL", null, ["callee:00c5cca0:8"]]
- 00bafd70 bytes 84a50294
+ 00bb36ac bytes 7da50294
~~~


<a id="compare-2ced86c57ddccbe75752571ed8dc36c8"></a>

### [`00bafdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md) → [`00bb36f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb36f0.md) _ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2e0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2e0.md)
- 新版 呼出元 1件 [`00c61c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c00.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61c00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md#insn-00bafdd0) · [`00bafddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md#insn-00bafddc)
- 新版 [`00bb370c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb36f0.md#insn-00bb370c) · [`00bb3718`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb36f0.md#insn-00bb3718)

~~~diff
- 00bafdd0 ["INT_ADD", "register:40f0:8", ["const:bafdd0:8", "const:4:8"]]
- 00bafdd0 ["CALL", null, ["callee:00c61c00:8"]]
+ 00bb370c ["INT_ADD", "register:40f0:8", ["const:bb370c:8", "const:4:8"]]
+ 00bb370c ["CALL", null, ["callee:00c61c00:8"]]
- 00bafdd0 bytes 44b90294
+ 00bb370c bytes 3db90294
- 00bafddc ["INT_ADD", "register:40f0:8", ["const:bafddc:8", "const:4:8"]]
- 00bafddc ["CALL", null, ["callee:00c61c00:8"]]
+ 00bb3718 ["INT_ADD", "register:40f0:8", ["const:bb3718:8", "const:4:8"]]
+ 00bb3718 ["CALL", null, ["callee:00c61c00:8"]]
- 00bafddc bytes 41b90294
+ 00bb3718 bytes 3ab90294
~~~


<a id="compare-c2bebd3d29fc9337b48f902f0c2b42a7"></a>

### [`00baff08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md) → [`00bb3844`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3844.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1b0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61ad0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61ad0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baffa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md#insn-00baffa4) · [`00baffe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md#insn-00baffe4)
- 新版 [`00bb38e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3844.md#insn-00bb38e0) · [`00bb3920`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3844.md#insn-00bb3920)

~~~diff
- 00baffa4 ["INT_ADD", "register:40f0:8", ["const:baffa4:8", "const:4:8"]]
- 00baffa4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb38e0 ["INT_ADD", "register:40f0:8", ["const:bb38e0:8", "const:4:8"]]
+ 00bb38e0 ["CALL", null, ["callee:00c5cca0:8"]]
- 00baffa4 bytes f7a40294
+ 00bb38e0 bytes f0a40294
- 00baffe4 ["INT_ADD", "register:40f0:8", ["const:baffe4:8", "const:4:8"]]
- 00baffe4 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb3920 ["INT_ADD", "register:40f0:8", ["const:bb3920:8", "const:4:8"]]
+ 00bb3920 ["CALL", null, ["callee:00c5cca0:8"]]
- 00baffe4 bytes e7a40294
+ 00bb3920 bytes e0a40294
~~~


<a id="compare-1c2fd47593d64de7b5676e9d76e44b07"></a>

### [`00bb0028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md) → [`00bb3964`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3964.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4le

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd90.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c616b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c616b0.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb00c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md#insn-00bb00c0) · [`00bb0108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md#insn-00bb0108)
- 新版 [`00bb39fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3964.md#insn-00bb39fc) · [`00bb3a44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb3/00bb3964.md#insn-00bb3a44)

~~~diff
- 00bb00c0 ["INT_ADD", "register:40f0:8", ["const:bb00c0:8", "const:4:8"]]
- 00bb00c0 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb39fc ["INT_ADD", "register:40f0:8", ["const:bb39fc:8", "const:4:8"]]
+ 00bb39fc ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb00c0 bytes b0a40294
+ 00bb39fc bytes a9a40294
- 00bb0108 ["INT_ADD", "register:40f0:8", ["const:bb0108:8", "const:4:8"]]
- 00bb0108 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb3a44 ["INT_ADD", "register:40f0:8", ["const:bb3a44:8", "const:4:8"]]
+ 00bb3a44 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb0108 bytes 9ea40294
+ 00bb3a44 bytes 97a40294
~~~


<a id="compare-df3792a38d33ce77653bb4c652892438"></a>

### [`00bb08e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md) → [`00bb421c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb421c.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5df20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df20.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61840`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61840.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb0910) · [`00bb092c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb092c) · [`00bb0968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb0968)
- 新版 [`00bb424c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb421c.md#insn-00bb424c) · [`00bb4268`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb421c.md#insn-00bb4268) · [`00bb42a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb421c.md#insn-00bb42a4)

~~~diff
- 00bb0910 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb0910 ["INT_ADD", "register:40f0:8", ["const:bb0910:8", "const:4:8"]]
- 00bb0910 ["CALLIND", null, ["register:0:8"]]
+ 00bb424c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb424c ["INT_ADD", "register:40f0:8", ["const:bb424c:8", "const:4:8"]]
+ 00bb424c ["CALLIND", null, ["register:0:8"]]
- 00bb0910 bytes 20013fd6
+ 00bb424c bytes 20013fd6
- 00bb092c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb092c ["INT_ADD", "register:40f0:8", ["const:bb092c:8", "const:4:8"]]
- 00bb092c ["CALLIND", null, ["register:0:8"]]
+ 00bb4268 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb4268 ["INT_ADD", "register:40f0:8", ["const:bb4268:8", "const:4:8"]]
+ 00bb4268 ["CALLIND", null, ["register:0:8"]]
- 00bb092c bytes 20013fd6
+ 00bb4268 bytes 20013fd6
- 00bb0968 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb0968 ["INT_ADD", "register:40f0:8", ["const:bb0968:8", "const:4:8"]]
- 00bb0968 ["CALLIND", null, ["register:0:8"]]
+ 00bb42a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb42a4 ["INT_ADD", "register:40f0:8", ["const:bb42a4:8", "const:4:8"]]
+ 00bb42a4 ["CALLIND", null, ["register:0:8"]]
- 00bb0968 bytes 00013fd6
+ 00bb42a4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6688bb3467622529f16e8e96d5fa4971"></a>

### [`00bb0f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md) → [`00bb485c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb485c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e260.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b80.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md#insn-00bb0fb8) · [`00bb1000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md#insn-00bb1000)
- 新版 [`00bb48f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb485c.md#insn-00bb48f4) · [`00bb493c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb485c.md#insn-00bb493c)

~~~diff
- 00bb0fb8 ["INT_ADD", "register:40f0:8", ["const:bb0fb8:8", "const:4:8"]]
- 00bb0fb8 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb48f4 ["INT_ADD", "register:40f0:8", ["const:bb48f4:8", "const:4:8"]]
+ 00bb48f4 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb0fb8 bytes f2a00294
+ 00bb48f4 bytes eba00294
- 00bb1000 ["INT_ADD", "register:40f0:8", ["const:bb1000:8", "const:4:8"]]
- 00bb1000 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb493c ["INT_ADD", "register:40f0:8", ["const:bb493c:8", "const:4:8"]]
+ 00bb493c ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb1000 bytes e0a00294
+ 00bb493c bytes d9a00294
~~~


<a id="compare-c71c4ffe28539ed02cf0060a0ae5811d"></a>

### [`00bb1154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md) → [`00bb4a90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4a90.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e220.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)
- 新版 呼出元 1件 [`00c61b40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61b40.md) · 呼出先 1件 [`00c5cca0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb11ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md#insn-00bb11ec) · [`00bb1234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md#insn-00bb1234)
- 新版 [`00bb4b28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4a90.md#insn-00bb4b28) · [`00bb4b70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb4/00bb4a90.md#insn-00bb4b70)

~~~diff
- 00bb11ec ["INT_ADD", "register:40f0:8", ["const:bb11ec:8", "const:4:8"]]
- 00bb11ec ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb4b28 ["INT_ADD", "register:40f0:8", ["const:bb4b28:8", "const:4:8"]]
+ 00bb4b28 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb11ec bytes 65a00294
+ 00bb4b28 bytes 5ea00294
- 00bb1234 ["INT_ADD", "register:40f0:8", ["const:bb1234:8", "const:4:8"]]
- 00bb1234 ["CALL", null, ["callee:00c5cca0:8"]]
+ 00bb4b70 ["INT_ADD", "register:40f0:8", ["const:bb4b70:8", "const:4:8"]]
+ 00bb4b70 ["CALL", null, ["callee:00c5cca0:8"]]
- 00bb1234 bytes 53a00294
+ 00bb4b70 bytes 4ca00294
~~~


<a id="compare-eef197b3f115fab6cc84218d3926cf81"></a>

### [`00bb22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md) → [`00bb5bf8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5bf8.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d10.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb22f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb22f0) · [`00bb2308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb2308) · [`00bb234c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb234c)
- 新版 [`00bb5c2c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5bf8.md#insn-00bb5c2c) · [`00bb5c44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5bf8.md#insn-00bb5c44) · [`00bb5c88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5bf8.md#insn-00bb5c88)

~~~diff
- 00bb22f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb22f0 ["INT_ADD", "register:40f0:8", ["const:bb22f0:8", "const:4:8"]]
- 00bb22f0 ["CALLIND", null, ["register:0:8"]]
+ 00bb5c2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb5c2c ["INT_ADD", "register:40f0:8", ["const:bb5c2c:8", "const:4:8"]]
+ 00bb5c2c ["CALLIND", null, ["register:0:8"]]
- 00bb22f0 bytes 00013fd6
+ 00bb5c2c bytes 00013fd6
- 00bb2308 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2308 ["INT_ADD", "register:40f0:8", ["const:bb2308:8", "const:4:8"]]
- 00bb2308 ["CALLIND", null, ["register:0:8"]]
+ 00bb5c44 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb5c44 ["INT_ADD", "register:40f0:8", ["const:bb5c44:8", "const:4:8"]]
+ 00bb5c44 ["CALLIND", null, ["register:0:8"]]
- 00bb2308 bytes 20013fd6
+ 00bb5c44 bytes 20013fd6
- 00bb234c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb234c ["INT_ADD", "register:40f0:8", ["const:bb234c:8", "const:4:8"]]
- 00bb234c ["CALLIND", null, ["register:0:8"]]
+ 00bb5c88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb5c88 ["INT_ADD", "register:40f0:8", ["const:bb5c88:8", "const:4:8"]]
+ 00bb5c88 ["CALLIND", null, ["register:0:8"]]
- 00bb234c bytes 00013fd6
+ 00bb5c88 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00847fa3bd6ced5d6cdee80acafaa629"></a>

### [`00bb2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md) → [`00bb5d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md) FUN_00bb5d7c

採用 · 移動量 `+0x393c` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bb1da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md) [`00bb26a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md) · 呼出先 1件 [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md)
- 新版 呼出元 2件 [`00bb56e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb56e0.md) [`00bb5fe0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5fe0.md) · 呼出先 1件 [`00c61d10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb2474) · [`00bb248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb248c) · [`00bb24b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb24b0)
- 新版 [`00bb5db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md#insn-00bb5db0) · [`00bb5dc8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md#insn-00bb5dc8) · [`00bb5dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5d7c.md#insn-00bb5dec)

~~~diff
- 00bb2474 ["INT_ADD", "register:40f0:8", ["const:bb2474:8", "const:4:8"]]
- 00bb2474 ["CALL", null, ["callee:00c61d10:8"]]
+ 00bb5db0 ["INT_ADD", "register:40f0:8", ["const:bb5db0:8", "const:4:8"]]
+ 00bb5db0 ["CALL", null, ["callee:00c61d10:8"]]
- 00bb2474 bytes dfaf0294
+ 00bb5db0 bytes d8af0294
- 00bb248c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb248c ["INT_ADD", "register:40f0:8", ["const:bb248c:8", "const:4:8"]]
- 00bb248c ["CALLIND", null, ["register:0:8"]]
+ 00bb5dc8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb5dc8 ["INT_ADD", "register:40f0:8", ["const:bb5dc8:8", "const:4:8"]]
+ 00bb5dc8 ["CALLIND", null, ["register:0:8"]]
- 00bb248c bytes 20013fd6
+ 00bb5dc8 bytes 20013fd6
- 00bb24b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb24b0 ["INT_ADD", "register:40f0:8", ["const:bb24b0:8", "const:4:8"]]
- 00bb24b0 ["CALLIND", null, ["register:0:8"]]
+ 00bb5dec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb5dec ["INT_ADD", "register:40f0:8", ["const:bb5dec:8", "const:4:8"]]
+ 00bb5dec ["CALLIND", null, ["register:0:8"]]
- 00bb24b0 bytes 00013fd6
+ 00bb5dec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-868b5ac860f44c283a4802698ea57870"></a>

### [`00bb2548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md) → [`00bb5e84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5e84.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5df30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df30.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c61850`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61850.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb2578) · [`00bb2594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb2594) · [`00bb25d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb25d0)
- 新版 [`00bb5eb4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5e84.md#insn-00bb5eb4) · [`00bb5ed0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5e84.md#insn-00bb5ed0) · [`00bb5f0c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb5/00bb5e84.md#insn-00bb5f0c)

~~~diff
- 00bb2578 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2578 ["INT_ADD", "register:40f0:8", ["const:bb2578:8", "const:4:8"]]
- 00bb2578 ["CALLIND", null, ["register:0:8"]]
+ 00bb5eb4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb5eb4 ["INT_ADD", "register:40f0:8", ["const:bb5eb4:8", "const:4:8"]]
+ 00bb5eb4 ["CALLIND", null, ["register:0:8"]]
- 00bb2578 bytes 20013fd6
+ 00bb5eb4 bytes 20013fd6
- 00bb2594 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2594 ["INT_ADD", "register:40f0:8", ["const:bb2594:8", "const:4:8"]]
- 00bb2594 ["CALLIND", null, ["register:0:8"]]
+ 00bb5ed0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb5ed0 ["INT_ADD", "register:40f0:8", ["const:bb5ed0:8", "const:4:8"]]
+ 00bb5ed0 ["CALLIND", null, ["register:0:8"]]
- 00bb2594 bytes 20013fd6
+ 00bb5ed0 bytes 20013fd6
- 00bb25d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb25d0 ["INT_ADD", "register:40f0:8", ["const:bb25d0:8", "const:4:8"]]
- 00bb25d0 ["CALLIND", null, ["register:0:8"]]
+ 00bb5f0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb5f0c ["INT_ADD", "register:40f0:8", ["const:bb5f0c:8", "const:4:8"]]
+ 00bb5f0c ["CALLIND", null, ["register:0:8"]]
- 00bb25d0 bytes 00013fd6
+ 00bb5f0c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc5a0b11b4a7380bf24b77dc96e35ad7"></a>

### [`00bb396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md) → [`00bb72a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb72a8.md) _ZNSt6__ndk16__treeIPN11flatbuffers8FieldDefENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e300.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e300.md)
- 新版 呼出元 1件 [`00c61c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c20.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61c20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61c20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb3988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md#insn-00bb3988) · [`00bb3994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md#insn-00bb3994)
- 新版 [`00bb72c4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb72a8.md#insn-00bb72c4) · [`00bb72d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb72a8.md#insn-00bb72d0)

~~~diff
- 00bb3988 ["INT_ADD", "register:40f0:8", ["const:bb3988:8", "const:4:8"]]
- 00bb3988 ["CALL", null, ["callee:00c61c20:8"]]
+ 00bb72c4 ["INT_ADD", "register:40f0:8", ["const:bb72c4:8", "const:4:8"]]
+ 00bb72c4 ["CALL", null, ["callee:00c61c20:8"]]
- 00bb3988 bytes 5eaa0294
+ 00bb72c4 bytes 57aa0294
- 00bb3994 ["INT_ADD", "register:40f0:8", ["const:bb3994:8", "const:4:8"]]
- 00bb3994 ["CALL", null, ["callee:00c61c20:8"]]
+ 00bb72d0 ["INT_ADD", "register:40f0:8", ["const:bb72d0:8", "const:4:8"]]
+ 00bb72d0 ["CALL", null, ["callee:00c61c20:8"]]
- 00bb3994 bytes 5baa0294
+ 00bb72d0 bytes 54aa0294
~~~


<a id="compare-f0037748ae92cbea27c03ee991ae7ef0"></a>

### [`00bb39c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39c8.md) → [`00bb7304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7304.md) _ZN11flatbuffers9DirExistsEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e4b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5e/00c5e4b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb39d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39c8.md#insn-00bb39d8)
- 新版 [`00bb7314`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7304.md#insn-00bb7314)

~~~diff
- 00bb39d8 ["INT_ADD", "register:40f0:8", ["const:bb39d8:8", "const:4:8"]]
- 00bb39d8 ["CALL", null, ["callee:00c5e4b0:8"]]
+ 00bb7314 ["INT_ADD", "register:40f0:8", ["const:bb7314:8", "const:4:8"]]
+ 00bb7314 ["CALL", null, ["callee:00c5e4b0:8"]]
- 00bb39d8 bytes 6e9c0294
+ 00bb7314 bytes 679c0294
~~~


<a id="compare-f3b25ffcb10921450c504c488de28241"></a>

### [`00bb44c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md) → [`00bb7e04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7e04.md) _ZN11flatbuffers18ConCatPathFileNameERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da70.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)
- 新版 呼出元 1件 [`00c61390`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61390.md) · 呼出先 4件 [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cbd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cbd0.md) [`00c5f530`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f530.md) [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb44e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb44e8) · [`00bb457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb457c) · [`00bb45cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb45cc)
- 新版 [`00bb7e24`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7e04.md#insn-00bb7e24) · [`00bb7eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7e04.md#insn-00bb7eb8) · [`00bb7f08`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bb7/00bb7e04.md#insn-00bb7f08)

~~~diff
- 00bb44e8 ["INT_ADD", "register:40f0:8", ["const:bb44e8:8", "const:4:8"]]
- 00bb44e8 ["CALL", null, ["callee:00c60200:8"]]
+ 00bb7e24 ["INT_ADD", "register:40f0:8", ["const:bb7e24:8", "const:4:8"]]
+ 00bb7e24 ["CALL", null, ["callee:00c60200:8"]]
- 00bb44e8 bytes fea00294
+ 00bb7e24 bytes f7a00294
- 00bb457c ["INT_ADD", "register:40f0:8", ["const:bb457c:8", "const:4:8"]]
- 00bb457c ["CALL", null, ["callee:00c5f530:8"]]
+ 00bb7eb8 ["INT_ADD", "register:40f0:8", ["const:bb7eb8:8", "const:4:8"]]
+ 00bb7eb8 ["CALL", null, ["callee:00c5f530:8"]]
- 00bb457c bytes a59d0294
+ 00bb7eb8 bytes 9e9d0294
- 00bb45cc ["INT_ADD", "register:40f0:8", ["const:bb45cc:8", "const:4:8"]]
- 00bb45cc ["CALL", null, ["callee:00c5cbd0:8"]]
+ 00bb7f08 ["INT_ADD", "register:40f0:8", ["const:bb7f08:8", "const:4:8"]]
+ 00bb7f08 ["CALL", null, ["callee:00c5cbd0:8"]]
- 00bb45cc bytes 39930294
+ 00bb7f08 bytes 32930294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a78966763e524a0fef1f13391e4fcb9e"></a>

### [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) → [`00bbaf3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf3c.md) FUN_00bbaf3c

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00bb6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md) [`00bb6efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md) [`00bb70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md) [`00bb73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md) · 呼出先 1件 [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)
- 新版 呼出元 4件 [`00bba708`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba708.md) [`00bba838`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bba838.md) [`00bbaa28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaa28.md) [`00bbad04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbad04.md) · 呼出先 1件 [`00c5fd90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md#insn-00bb7608)
- 新版 [`00bbaf44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf3c.md#insn-00bbaf44)

~~~diff
- 00bb7608 ["INT_ADD", "register:40f0:8", ["const:bb7608:8", "const:4:8"]]
- 00bb7608 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00bbaf44 ["INT_ADD", "register:40f0:8", ["const:bbaf44:8", "const:4:8"]]
+ 00bbaf44 ["CALL", null, ["callee:00c5fd90:8"]]
- 00bb7608 bytes 9a930294
+ 00bbaf44 bytes 93930294
~~~


<a id="compare-2013ba8bc20db09b979d8331f81a9220"></a>

### [`00bb7614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7614.md) → [`00bbaf50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf50.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7614.md#insn-00bb7628)
- 新版 [`00bbaf64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf50.md#insn-00bbaf64)

~~~diff
- 00bb7628 ["INT_ADD", "register:40f0:8", ["const:bb7628:8", "const:4:8"]]
- 00bb7628 ["CALL", null, ["callee:00c61d30:8"]]
+ 00bbaf64 ["INT_ADD", "register:40f0:8", ["const:bbaf64:8", "const:4:8"]]
+ 00bbaf64 ["CALL", null, ["callee:00c61d30:8"]]
- 00bb7628 bytes 7a9b0294
+ 00bbaf64 bytes 739b0294
~~~


<a id="compare-8dc2164f7fe038f8a50bbb8ff0982de6"></a>

### [`00bb7650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7650.md) → [`00bbaf8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf8c.md) _ZTv0_n24_NSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61d30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7650.md#insn-00bb766c)
- 新版 [`00bbafa8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bba/00bbaf8c.md#insn-00bbafa8)

~~~diff
- 00bb766c ["INT_ADD", "register:40f0:8", ["const:bb766c:8", "const:4:8"]]
- 00bb766c ["CALL", null, ["callee:00c61d30:8"]]
+ 00bbafa8 ["INT_ADD", "register:40f0:8", ["const:bbafa8:8", "const:4:8"]]
+ 00bbafa8 ["CALL", null, ["callee:00c61d30:8"]]
- 00bb766c bytes 699b0294
+ 00bbafa8 bytes 629b0294
~~~


<a id="compare-83c4ea8e928c57ab0faea13acfac3c35"></a>

### [`00bb79b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md) → [`00bbb2f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb2f4.md) FUN_00bbb2f4

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md) · 呼出先 2件 [`00c5be00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be00.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md)
- 新版 呼出元 1件 [`00bbd82c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbd/00bbd82c.md) · 呼出先 2件 [`00c5f720`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f720.md) [`00c5f8b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb79c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md#insn-00bb79c8)
- 新版 [`00bbb304`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbb2f4.md#insn-00bbb304)

~~~diff
- 00bb79c8 ["INT_ADD", "register:40f0:8", ["const:bb79c8:8", "const:4:8"]]
- 00bb79c8 ["CALL", null, ["callee:00c5f8b0:8"]]
+ 00bbb304 ["INT_ADD", "register:40f0:8", ["const:bbb304:8", "const:4:8"]]
+ 00bbb304 ["CALL", null, ["callee:00c5f8b0:8"]]
- 00bb79c8 bytes 72910294
+ 00bbb304 bytes 6b910294
~~~


<a id="compare-aa7e10afe37f13f4f2dd76d3c2b4fd27"></a>

### [`00bb8110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md) → [`00bbba4c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbba4c.md) _ZN8firebase9messaging20PollableListenerImplD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6b0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5e790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e790.md)
- 新版 呼出元 1件 [`00c61fd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61fd0.md) · 呼出先 3件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f6f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6f0.md) [`00c620b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c620b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb812c) · [`00bb8140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb8140) · [`00bb8174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb8174)
- 新版 [`00bbba68`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbba4c.md#insn-00bbba68) · [`00bbba7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbba4c.md#insn-00bbba7c) · [`00bbbab0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbba4c.md#insn-00bbbab0)

~~~diff
- 00bb812c ["INT_ADD", "register:40f0:8", ["const:bb812c:8", "const:4:8"]]
- 00bb812c ["CALL", null, ["callee:00c620b0:8"]]
+ 00bbba68 ["INT_ADD", "register:40f0:8", ["const:bbba68:8", "const:4:8"]]
+ 00bbba68 ["CALL", null, ["callee:00c620b0:8"]]
- 00bb812c bytes 99990294
+ 00bbba68 bytes 92990294
- 00bb8140 ["INT_ADD", "register:40f0:8", ["const:bb8140:8", "const:4:8"]]
- 00bb8140 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbba7c ["INT_ADD", "register:40f0:8", ["const:bbba7c:8", "const:4:8"]]
+ 00bbba7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8140 bytes 28840294
+ 00bbba7c bytes 21840294
- 00bb8174 ["INT_ADD", "register:40f0:8", ["const:bb8174:8", "const:4:8"]]
- 00bb8174 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbbab0 ["INT_ADD", "register:40f0:8", ["const:bbbab0:8", "const:4:8"]]
+ 00bbbab0 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8174 bytes 1b840294
+ 00bbbab0 bytes 14840294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7146be77d08ebac2ab2a6975debbebb8"></a>

### [`00bb8228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md) → [`00bbbb64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbb64.md) _ZN8firebase9messaging20PollableListenerImpl9OnMessageERKNS0_7MessageE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6a0.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e710.md) [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md)
- 新版 呼出元 1件 [`00c61fc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61fc0.md) · 呼出先 6件 [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c62030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62030.md) [`00c62040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8250) · [`00bb8258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8258) · [`00bb8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8284)
- 新版 [`00bbbb8c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbb64.md#insn-00bbbb8c) · [`00bbbb94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbb64.md#insn-00bbbb94) · [`00bbbbc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbb64.md#insn-00bbbbc0)

~~~diff
- 00bb8250 ["INT_ADD", "register:40f0:8", ["const:bb8250:8", "const:4:8"]]
- 00bb8250 ["CALL", null, ["callee:00c62030:8"]]
+ 00bbbb8c ["INT_ADD", "register:40f0:8", ["const:bbbb8c:8", "const:4:8"]]
+ 00bbbb8c ["CALL", null, ["callee:00c62030:8"]]
- 00bb8250 bytes 30990294
+ 00bbbb8c bytes 29990294
- 00bb8258 ["INT_ADD", "register:40f0:8", ["const:bb8258:8", "const:4:8"]]
- 00bb8258 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbbb94 ["INT_ADD", "register:40f0:8", ["const:bbbb94:8", "const:4:8"]]
+ 00bbbb94 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb8258 bytes b68e0294
+ 00bbbb94 bytes af8e0294
- 00bb8284 ["INT_ADD", "register:40f0:8", ["const:bb8284:8", "const:4:8"]]
- 00bb8284 ["CALL", null, ["callee:00c62100:8"]]
+ 00bbbbc0 ["INT_ADD", "register:40f0:8", ["const:bbbbc0:8", "const:4:8"]]
+ 00bbbbc0 ["CALL", null, ["callee:00c62100:8"]]
- 00bb8284 bytes 57990294
+ 00bbbbc0 bytes 50990294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03e182aefebb64d2409741fc370852f3"></a>

### [`00bb833c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md) → [`00bbbc78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbc78.md) _ZN8firebase9messaging20PollableListenerImpl15OnTokenReceivedEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e640.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61f60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f60.md) · 呼出先 4件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8354) · [`00bb8360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8360) · [`00bb8370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8370)
- 新版 [`00bbbc90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbc78.md#insn-00bbbc90) · [`00bbbc9c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbc78.md#insn-00bbbc9c) · [`00bbbcac`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbc78.md#insn-00bbbcac)

~~~diff
- 00bb8354 ["INT_ADD", "register:40f0:8", ["const:bb8354:8", "const:4:8"]]
- 00bb8354 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbbc90 ["INT_ADD", "register:40f0:8", ["const:bbbc90:8", "const:4:8"]]
+ 00bbbc90 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb8354 bytes 778e0294
+ 00bbbc90 bytes 708e0294
- 00bb8360 ["INT_ADD", "register:40f0:8", ["const:bb8360:8", "const:4:8"]]
- 00bb8360 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bbbc9c ["INT_ADD", "register:40f0:8", ["const:bbbc9c:8", "const:4:8"]]
+ 00bbbc9c ["CALL", null, ["callee:00c5cc30:8"]]
- 00bb8360 bytes ec830294
+ 00bbbc9c bytes e5830294
- 00bb8370 ["INT_ADD", "register:40f0:8", ["const:bb8370:8", "const:4:8"]]
- 00bb8370 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbbcac ["INT_ADD", "register:40f0:8", ["const:bbbcac:8", "const:4:8"]]
+ 00bbbcac ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb8370 bytes 1c900294
+ 00bbbcac bytes 15900294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e838398d482672ac265fc3dd4c9b6360"></a>

### [`00bb83b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md) → [`00bbbcec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbcec.md) _ZN8firebase9messaging20PollableListenerImpl22OnRegistrationReceivedEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e680.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61fa0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61fa0.md) · 呼出先 4件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb83c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83c8) · [`00bb83d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83d4) · [`00bb83e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83e4)
- 新版 [`00bbbd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbcec.md#insn-00bbbd04) · [`00bbbd10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbcec.md#insn-00bbbd10) · [`00bbbd20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbcec.md#insn-00bbbd20)

~~~diff
- 00bb83c8 ["INT_ADD", "register:40f0:8", ["const:bb83c8:8", "const:4:8"]]
- 00bb83c8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbbd04 ["INT_ADD", "register:40f0:8", ["const:bbbd04:8", "const:4:8"]]
+ 00bbbd04 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb83c8 bytes 5a8e0294
+ 00bbbd04 bytes 538e0294
- 00bb83d4 ["INT_ADD", "register:40f0:8", ["const:bb83d4:8", "const:4:8"]]
- 00bb83d4 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bbbd10 ["INT_ADD", "register:40f0:8", ["const:bbbd10:8", "const:4:8"]]
+ 00bbbd10 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bb83d4 bytes cf830294
+ 00bbbd10 bytes c8830294
- 00bb83e4 ["INT_ADD", "register:40f0:8", ["const:bb83e4:8", "const:4:8"]]
- 00bb83e4 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbbd20 ["INT_ADD", "register:40f0:8", ["const:bbbd20:8", "const:4:8"]]
+ 00bbbd20 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb83e4 bytes ff8f0294
+ 00bbbd20 bytes f88f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76dab6b5231b5f0e03701c27644a1657"></a>

### [`00bb8424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md) → [`00bbbd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbd60.md) _ZN8firebase9messaging20PollableListenerImpl24OnUnregistrationReceivedEPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e690.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61fb0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61fb0.md) · 呼出先 4件 [`00c5cc30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc30.md) [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb843c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb843c) · [`00bb8448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb8448) · [`00bb8458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb8458)
- 新版 [`00bbbd78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbd60.md#insn-00bbbd78) · [`00bbbd84`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbd60.md#insn-00bbbd84) · [`00bbbd94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbd60.md#insn-00bbbd94)

~~~diff
- 00bb843c ["INT_ADD", "register:40f0:8", ["const:bb843c:8", "const:4:8"]]
- 00bb843c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbbd78 ["INT_ADD", "register:40f0:8", ["const:bbbd78:8", "const:4:8"]]
+ 00bbbd78 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb843c bytes 3d8e0294
+ 00bbbd78 bytes 368e0294
- 00bb8448 ["INT_ADD", "register:40f0:8", ["const:bb8448:8", "const:4:8"]]
- 00bb8448 ["CALL", null, ["callee:00c5cc30:8"]]
+ 00bbbd84 ["INT_ADD", "register:40f0:8", ["const:bbbd84:8", "const:4:8"]]
+ 00bbbd84 ["CALL", null, ["callee:00c5cc30:8"]]
- 00bb8448 bytes b2830294
+ 00bbbd84 bytes ab830294
- 00bb8458 ["INT_ADD", "register:40f0:8", ["const:bb8458:8", "const:4:8"]]
- 00bb8458 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbbd94 ["INT_ADD", "register:40f0:8", ["const:bbbd94:8", "const:4:8"]]
+ 00bbbd94 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb8458 bytes e28f0294
+ 00bbbd94 bytes db8f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50967d0ccc5978f27bfb93de1094bc53"></a>

### [`00bb8588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8588.md) → [`00bbbec4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbec4.md) _ZN8firebase9messaging16PollableListener21PollRegistrationTokenEPb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e670.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c61f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb85ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8588.md#insn-00bb85ac)
- 新版 [`00bbbee8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbec4.md#insn-00bbbee8)

~~~diff
- 00bb85ac ["INT_ADD", "register:40f0:8", ["const:bb85ac:8", "const:4:8"]]
- 00bb85ac ["CALL", null, ["callee:00c61f90:8"]]
+ 00bbbee8 ["INT_ADD", "register:40f0:8", ["const:bbbee8:8", "const:4:8"]]
+ 00bbbee8 ["CALL", null, ["callee:00c61f90:8"]]
- 00bb85ac bytes 31980294
+ 00bbbee8 bytes 2a980294
~~~


<a id="compare-8b0225f20f65d6d85926800eab9e8b9a"></a>

### [`00bb85e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md) → [`00bbbf1c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbf1c.md) _ZN8firebase9messaging20PollableListenerImpl21PollRegistrationTokenEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e670.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61f90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f90.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb85f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb85f8) · [`00bb8630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb8630) · [`00bb8668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb8668)
- 新版 [`00bbbf34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbf1c.md#insn-00bbbf34) · [`00bbbf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbf1c.md#insn-00bbbf6c) · [`00bbbfa4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbf1c.md#insn-00bbbfa4)

~~~diff
- 00bb85f8 ["INT_ADD", "register:40f0:8", ["const:bb85f8:8", "const:4:8"]]
- 00bb85f8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbbf34 ["INT_ADD", "register:40f0:8", ["const:bbbf34:8", "const:4:8"]]
+ 00bbbf34 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb85f8 bytes ce8d0294
+ 00bbbf34 bytes c78d0294
- 00bb8630 ["INT_ADD", "register:40f0:8", ["const:bb8630:8", "const:4:8"]]
- 00bb8630 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbbf6c ["INT_ADD", "register:40f0:8", ["const:bbbf6c:8", "const:4:8"]]
+ 00bbbf6c ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb8630 bytes 6c8f0294
+ 00bbbf6c bytes 658f0294
- 00bb8668 ["INT_ADD", "register:40f0:8", ["const:bb8668:8", "const:4:8"]]
- 00bb8668 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bbbfa4 ["INT_ADD", "register:40f0:8", ["const:bbbfa4:8", "const:4:8"]]
+ 00bbbfa4 ["CALL", null, ["callee:00c5f660:8"]]
- 00bb8668 bytes b68d0294
+ 00bbbfa4 bytes af8d0294
~~~


<a id="compare-702dde7356ca9a0f71e3d279df0a7f38"></a>

### [`00bb869c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb869c.md) → [`00bbbfd8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbfd8.md) _ZN8firebase9messaging16PollableListener16PollRegistrationEPb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e650.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c61f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb86c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb869c.md#insn-00bb86c0)
- 新版 [`00bbbffc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbb/00bbbfd8.md#insn-00bbbffc)

~~~diff
- 00bb86c0 ["INT_ADD", "register:40f0:8", ["const:bb86c0:8", "const:4:8"]]
- 00bb86c0 ["CALL", null, ["callee:00c61f70:8"]]
+ 00bbbffc ["INT_ADD", "register:40f0:8", ["const:bbbffc:8", "const:4:8"]]
+ 00bbbffc ["CALL", null, ["callee:00c61f70:8"]]
- 00bb86c0 bytes e4970294
+ 00bbbffc bytes dd970294
~~~


<a id="compare-38b3d357cbcce3f259ae427f88fcc073"></a>

### [`00bb86f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md) → [`00bbc030`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc030.md) _ZN8firebase9messaging20PollableListenerImpl16PollRegistrationEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e650.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61f70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f70.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb870c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb870c) · [`00bb8744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb8744) · [`00bb877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb877c)
- 新版 [`00bbc048`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc030.md#insn-00bbc048) · [`00bbc080`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc030.md#insn-00bbc080) · [`00bbc0b8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc030.md#insn-00bbc0b8)

~~~diff
- 00bb870c ["INT_ADD", "register:40f0:8", ["const:bb870c:8", "const:4:8"]]
- 00bb870c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbc048 ["INT_ADD", "register:40f0:8", ["const:bbc048:8", "const:4:8"]]
+ 00bbc048 ["CALL", null, ["callee:00c5f650:8"]]
- 00bb870c bytes 898d0294
+ 00bbc048 bytes 828d0294
- 00bb8744 ["INT_ADD", "register:40f0:8", ["const:bb8744:8", "const:4:8"]]
- 00bb8744 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbc080 ["INT_ADD", "register:40f0:8", ["const:bbc080:8", "const:4:8"]]
+ 00bbc080 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb8744 bytes 278f0294
+ 00bbc080 bytes 208f0294
- 00bb877c ["INT_ADD", "register:40f0:8", ["const:bb877c:8", "const:4:8"]]
- 00bb877c ["CALL", null, ["callee:00c5f660:8"]]
+ 00bbc0b8 ["INT_ADD", "register:40f0:8", ["const:bbc0b8:8", "const:4:8"]]
+ 00bbc0b8 ["CALL", null, ["callee:00c5f660:8"]]
- 00bb877c bytes 718d0294
+ 00bbc0b8 bytes 6a8d0294
~~~


<a id="compare-afe4fd3a8409f65b6190d48c0905bdab"></a>

### [`00bb87b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb87b0.md) → [`00bbc0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc0ec.md) _ZN8firebase9messaging16PollableListener18PollUnregistrationEPb

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e660.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c61f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb87d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb87b0.md#insn-00bb87d4)
- 新版 [`00bbc110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc0ec.md#insn-00bbc110)

~~~diff
- 00bb87d4 ["INT_ADD", "register:40f0:8", ["const:bb87d4:8", "const:4:8"]]
- 00bb87d4 ["CALL", null, ["callee:00c61f80:8"]]
+ 00bbc110 ["INT_ADD", "register:40f0:8", ["const:bbc110:8", "const:4:8"]]
+ 00bbc110 ["CALL", null, ["callee:00c61f80:8"]]
- 00bb87d4 bytes a3970294
+ 00bbc110 bytes 9c970294
~~~


<a id="compare-e16bbcfd205a0b61d532e0a2067ef7b4"></a>

### [`00bb8808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md) → [`00bbc144`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc144.md) _ZN8firebase9messaging20PollableListenerImpl18PollUnregistrationEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e660.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)
- 新版 呼出元 1件 [`00c61f80`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f80.md) · 呼出先 3件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5fd00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8820) · [`00bb8858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8858) · [`00bb8890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8890)
- 新版 [`00bbc15c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc144.md#insn-00bbc15c) · [`00bbc194`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc144.md#insn-00bbc194) · [`00bbc1cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc144.md#insn-00bbc1cc)

~~~diff
- 00bb8820 ["INT_ADD", "register:40f0:8", ["const:bb8820:8", "const:4:8"]]
- 00bb8820 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bbc15c ["INT_ADD", "register:40f0:8", ["const:bbc15c:8", "const:4:8"]]
+ 00bbc15c ["CALL", null, ["callee:00c5f650:8"]]
- 00bb8820 bytes 448d0294
+ 00bbc15c bytes 3d8d0294
- 00bb8858 ["INT_ADD", "register:40f0:8", ["const:bb8858:8", "const:4:8"]]
- 00bb8858 ["CALL", null, ["callee:00c5fd00:8"]]
+ 00bbc194 ["INT_ADD", "register:40f0:8", ["const:bbc194:8", "const:4:8"]]
+ 00bbc194 ["CALL", null, ["callee:00c5fd00:8"]]
- 00bb8858 bytes e28e0294
+ 00bbc194 bytes db8e0294
- 00bb8890 ["INT_ADD", "register:40f0:8", ["const:bb8890:8", "const:4:8"]]
- 00bb8890 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bbc1cc ["INT_ADD", "register:40f0:8", ["const:bbc1cc:8", "const:4:8"]]
+ 00bbc1cc ["CALL", null, ["callee:00c5f660:8"]]
- 00bb8890 bytes 2c8d0294
+ 00bbc1cc bytes 258d0294
~~~


<a id="compare-c83ac5ba07a6077bc001ff571a0cbe2a"></a>

### [`00bb898c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md) → [`00bbc2c8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc2c8.md) _ZNSt6__ndk112__deque_baseIN8firebase9messaging7MessageENS_9allocatorIS3_EEE5clearEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e790.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md)
- 新版 呼出元 1件 [`00c620b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c620b0.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c62040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md#insn-00bb8a0c) · [`00bb8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md#insn-00bb8a50)
- 新版 [`00bbc348`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc2c8.md#insn-00bbc348) · [`00bbc38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc2c8.md#insn-00bbc38c)

~~~diff
- 00bb8a0c ["INT_ADD", "register:40f0:8", ["const:bb8a0c:8", "const:4:8"]]
- 00bb8a0c ["CALL", null, ["callee:00c62040:8"]]
+ 00bbc348 ["INT_ADD", "register:40f0:8", ["const:bbc348:8", "const:4:8"]]
+ 00bbc348 ["CALL", null, ["callee:00c62040:8"]]
- 00bb8a0c bytes 45970294
+ 00bbc348 bytes 3e970294
- 00bb8a50 ["INT_ADD", "register:40f0:8", ["const:bb8a50:8", "const:4:8"]]
- 00bb8a50 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc38c ["INT_ADD", "register:40f0:8", ["const:bbc38c:8", "const:4:8"]]
+ 00bbc38c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8a50 bytes e4810294
+ 00bbc38c bytes dd810294
~~~


<a id="compare-6baabe057002cdde763c47a43b52ed38"></a>

### [`00bb8aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md) → [`00bbc3e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc3e0.md) _ZN8firebase9messaging7MessageD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md) · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e600.md)
- 新版 呼出元 1件 [`00c62040`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62040.md) · 呼出先 3件 [`0046fa30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/0046f/0046fa30.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c61f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8ac0) · [`00bb8ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8ac8) · [`00bb8b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8b10)
- 新版 [`00bbc3fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc3e0.md#insn-00bbc3fc) · [`00bbc404`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc3e0.md#insn-00bbc404) · [`00bbc44c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc3e0.md#insn-00bbc44c)

~~~diff
- 00bb8ac0 ["INT_ADD", "register:40f0:8", ["const:bb8ac0:8", "const:4:8"]]
- 00bb8ac0 ["CALL", null, ["callee:00c61f20:8"]]
+ 00bbc3fc ["INT_ADD", "register:40f0:8", ["const:bbc3fc:8", "const:4:8"]]
+ 00bbc3fc ["CALL", null, ["callee:00c61f20:8"]]
- 00bb8ac0 bytes d0960294
+ 00bbc3fc bytes c9960294
- 00bb8ac8 ["INT_ADD", "register:40f0:8", ["const:bb8ac8:8", "const:4:8"]]
- 00bb8ac8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc404 ["INT_ADD", "register:40f0:8", ["const:bbc404:8", "const:4:8"]]
+ 00bbc404 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8ac8 bytes c6810294
+ 00bbc404 bytes bf810294
- 00bb8b10 ["INT_ADD", "register:40f0:8", ["const:bb8b10:8", "const:4:8"]]
- 00bb8b10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc44c ["INT_ADD", "register:40f0:8", ["const:bbc44c:8", "const:4:8"]]
+ 00bbc44c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8b10 bytes b4810294
+ 00bbc44c bytes ad810294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a50a7b452971ec643bf1b7e7e2c7b294"></a>

### [`00bb8be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md) → [`00bbc524`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc524.md) _ZN8firebase9messaging12NotificationD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e600.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)
- 新版 呼出元 1件 [`00c61f20`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c61/00c61f20.md) · 呼出先 1件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c10) · [`00bb8c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c18) · [`00bb8c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c54)
- 新版 [`00bbc54c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc524.md#insn-00bbc54c) · [`00bbc554`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc524.md#insn-00bbc554) · [`00bbc590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbc524.md#insn-00bbc590)

~~~diff
- 00bb8c10 ["INT_ADD", "register:40f0:8", ["const:bb8c10:8", "const:4:8"]]
- 00bb8c10 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc54c ["INT_ADD", "register:40f0:8", ["const:bbc54c:8", "const:4:8"]]
+ 00bbc54c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8c10 bytes 74810294
+ 00bbc54c bytes 6d810294
- 00bb8c18 ["INT_ADD", "register:40f0:8", ["const:bb8c18:8", "const:4:8"]]
- 00bb8c18 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc554 ["INT_ADD", "register:40f0:8", ["const:bbc554:8", "const:4:8"]]
+ 00bbc554 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8c18 bytes 72810294
+ 00bbc554 bytes 6b810294
- 00bb8c54 ["INT_ADD", "register:40f0:8", ["const:bb8c54:8", "const:4:8"]]
- 00bb8c54 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbc590 ["INT_ADD", "register:40f0:8", ["const:bbc590:8", "const:4:8"]]
+ 00bbc590 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb8c54 bytes 63810294
+ 00bbc590 bytes 5c810294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0d68066da976bb074ef1c68983ab694"></a>

### [`00bb9384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md) → [`00bbccc0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbccc0.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIPhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7f0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)
- 新版 呼出元 1件 [`00c62110`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62110.md) · 呼出先 5件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb90.md) [`00c5cc50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cc50.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb93c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb93c8) · [`00bb9424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb9424) · [`00bb944c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb944c)
- 新版 [`00bbcd04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbccc0.md#insn-00bbcd04) · [`00bbcd60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbccc0.md#insn-00bbcd60) · [`00bbcd88`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbc/00bbccc0.md#insn-00bbcd88)

~~~diff
- 00bb93c8 ["INT_ADD", "register:40f0:8", ["const:bb93c8:8", "const:4:8"]]
- 00bb93c8 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bbcd04 ["INT_ADD", "register:40f0:8", ["const:bbcd04:8", "const:4:8"]]
+ 00bbcd04 ["CALL", null, ["callee:00c5cb00:8"]]
- 00bb93c8 bytes 867f0294
+ 00bbcd04 bytes 7f7f0294
- 00bb9424 ["INT_ADD", "register:40f0:8", ["const:bb9424:8", "const:4:8"]]
- 00bb9424 ["CALL", null, ["callee:00c5cb90:8"]]
+ 00bbcd60 ["INT_ADD", "register:40f0:8", ["const:bbcd60:8", "const:4:8"]]
+ 00bbcd60 ["CALL", null, ["callee:00c5cb90:8"]]
- 00bb9424 bytes 937f0294
+ 00bbcd60 bytes 8c7f0294
- 00bb944c ["INT_ADD", "register:40f0:8", ["const:bb944c:8", "const:4:8"]]
- 00bb944c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00bbcd88 ["INT_ADD", "register:40f0:8", ["const:bbcd88:8", "const:4:8"]]
+ 00bbcd88 ["CALL", null, ["callee:00c5cc50:8"]]
- 00bb944c bytes b97f0294
+ 00bbcd88 bytes b27f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5bf13a9f69cbb311a66fdba2f264046"></a>

### [`00bba94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba94c.md) → [`00bbe288`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe288.md) _ZN8firebase9messaging10FileLockerC2EPKc

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8b0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c621d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bba96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba94c.md#insn-00bba96c)
- 新版 [`00bbe2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bbe/00bbe288.md#insn-00bbe2a8)

~~~diff
- 00bba96c ["INT_ADD", "register:40f0:8", ["const:bba96c:8", "const:4:8"]]
- 00bba96c ["CALL", null, ["callee:00c621d0:8"]]
+ 00bbe2a8 ["INT_ADD", "register:40f0:8", ["const:bbe2a8:8", "const:4:8"]]
+ 00bbe2a8 ["CALL", null, ["callee:00c621d0:8"]]
- 00bba96c bytes d18f0294
+ 00bbe2a8 bytes ca8f0294
~~~


<a id="compare-b7019bbb0b8feffceab918d19048cb45"></a>

### [`00bc23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md) → [`00bc5cf4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5cf4.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE8__appendEm

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e890.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)
- 新版 呼出元 1件 [`00c621b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c621b0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc2454) · [`00bc2540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc2540) · [`00bc257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc257c)
- 新版 [`00bc5d90`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5cf4.md#insn-00bc5d90) · [`00bc5e7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5cf4.md#insn-00bc5e7c) · [`00bc5eb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc5/00bc5cf4.md#insn-00bc5eb8)

~~~diff
- 00bc2454 ["INT_ADD", "register:40f0:8", ["const:bc2454:8", "const:4:8"]]
- 00bc2454 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bc5d90 ["INT_ADD", "register:40f0:8", ["const:bc5d90:8", "const:4:8"]]
+ 00bc5d90 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bc2454 bytes 5b5b0294
+ 00bc5d90 bytes 545b0294
- 00bc2540 ["INT_ADD", "register:40f0:8", ["const:bc2540:8", "const:4:8"]]
- 00bc2540 ["CALL", null, ["callee:00c5cb00:8"]]
+ 00bc5e7c ["INT_ADD", "register:40f0:8", ["const:bc5e7c:8", "const:4:8"]]
+ 00bc5e7c ["CALL", null, ["callee:00c5cb00:8"]]
- 00bc2540 bytes 285b0294
+ 00bc5e7c bytes 215b0294
- 00bc257c ["INT_ADD", "register:40f0:8", ["const:bc257c:8", "const:4:8"]]
- 00bc257c ["CALL", null, ["callee:00c5f960:8"]]
+ 00bc5eb8 ["INT_ADD", "register:40f0:8", ["const:bc5eb8:8", "const:4:8"]]
+ 00bc5eb8 ["CALL", null, ["callee:00c5f960:8"]]
- 00bc257c bytes b1660294
+ 00bc5eb8 bytes aa660294
~~~


<a id="compare-9d96c46eb50307383e91ed461eb607b0"></a>

### [`00bc2afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2afc.md) → [`00bc6438`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6438.md) _ZN8firebase13remote_config12RemoteConfigD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62300`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2afc.md#insn-00bc2b04)
- 新版 [`00bc6440`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6438.md#insn-00bc6440)

~~~diff
- 00bc2b04 ["INT_ADD", "register:40f0:8", ["const:bc2b04:8", "const:4:8"]]
- 00bc2b04 ["CALL", null, ["callee:00c62300:8"]]
+ 00bc6440 ["INT_ADD", "register:40f0:8", ["const:bc6440:8", "const:4:8"]]
+ 00bc6440 ["CALL", null, ["callee:00c62300:8"]]
- 00bc2b04 bytes b76f0294
+ 00bc6440 bytes b06f0294
~~~


<a id="compare-4118d6a48f35d9a0b5bbfb5950a9420d"></a>

### [`00bc2b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2b44.md) → [`00bc6480`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6480.md) _ZN8firebase13remote_config12RemoteConfig5FetchEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5ea80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea80.md) [`00c5eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c623a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623a0.md) [`00c62430`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2b44.md#insn-00bc2b5c)
- 新版 [`00bc6498`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc6/00bc6480.md#insn-00bc6498)

~~~diff
- 00bc2b5c ["INT_ADD", "register:40f0:8", ["const:bc2b5c:8", "const:4:8"]]
- 00bc2b5c ["CALL", null, ["callee:00c623a0:8"]]
+ 00bc6498 ["INT_ADD", "register:40f0:8", ["const:bc6498:8", "const:4:8"]]
+ 00bc6498 ["CALL", null, ["callee:00c623a0:8"]]
- 00bc2b5c bytes c96f0294
+ 00bc6498 bytes c26f0294
~~~


<a id="compare-f4e5dc4bc73f778b8974346df60474ed"></a>

### [`00bc5bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md) → [`00bc9528`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9528.md) _ZN8firebase8internal18ReferenceCountLockINS0_14ReferenceCountEED2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec60.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c62580`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62580.md) · 呼出先 2件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c0c) · [`00bc5c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c24) · [`00bc5c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c2c)
- 新版 [`00bc9548`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9528.md#insn-00bc9548) · [`00bc9560`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9528.md#insn-00bc9560) · [`00bc9568`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9528.md#insn-00bc9568)

~~~diff
- 00bc5c0c ["INT_ADD", "register:40f0:8", ["const:bc5c0c:8", "const:4:8"]]
- 00bc5c0c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bc9548 ["INT_ADD", "register:40f0:8", ["const:bc9548:8", "const:4:8"]]
+ 00bc9548 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc5c0c bytes 49580294
+ 00bc9548 bytes 42580294
- 00bc5c24 ["INT_ADD", "register:40f0:8", ["const:bc5c24:8", "const:4:8"]]
- 00bc5c24 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bc9560 ["INT_ADD", "register:40f0:8", ["const:bc9560:8", "const:4:8"]]
+ 00bc9560 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc5c24 bytes 47580294
+ 00bc9560 bytes 40580294
- 00bc5c2c ["INT_ADD", "register:40f0:8", ["const:bc5c2c:8", "const:4:8"]]
- 00bc5c2c ["CALL", null, ["callee:00c5f660:8"]]
+ 00bc9568 ["INT_ADD", "register:40f0:8", ["const:bc9568:8", "const:4:8"]]
+ 00bc9568 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc5c2c bytes 45580294
+ 00bc9568 bytes 3e580294
~~~


<a id="compare-ada73af6eec869c198777ea93099303f"></a>

### [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) → [`00bc9d70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md) _ZN8firebase13remote_config8internal18BoolResultCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bc6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md) [`00bc7040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5c610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c610.md)
- 新版 呼出元 2件 [`00bca650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca650.md) [`00bca97c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca97c.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md) [`00c5ff30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5ff30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc6474) · [`00bc6494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc6494) · [`00bc64b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc64b0)
- 新版 [`00bc9db0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md#insn-00bc9db0) · [`00bc9dd0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md#insn-00bc9dd0) · [`00bc9dec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9d70.md#insn-00bc9dec)

~~~diff
- 00bc6474 ["INT_ADD", "register:40f0:8", ["const:bc6474:8", "const:4:8"]]
- 00bc6474 ["CALL", null, ["callee:00c5ff30:8"]]
+ 00bc9db0 ["INT_ADD", "register:40f0:8", ["const:bc9db0:8", "const:4:8"]]
+ 00bc9db0 ["CALL", null, ["callee:00c5ff30:8"]]
- 00bc6474 bytes 67580294
+ 00bc9db0 bytes 60580294
- 00bc6494 ["INT_ADD", "register:40f0:8", ["const:bc6494:8", "const:4:8"]]
- 00bc6494 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bc9dd0 ["INT_ADD", "register:40f0:8", ["const:bc9dd0:8", "const:4:8"]]
+ 00bc9dd0 ["CALL", null, ["callee:00c5fa50:8"]]
- 00bc6494 bytes 27570294
+ 00bc9dd0 bytes 20570294
- 00bc64b0 ["INT_ADD", "register:40f0:8", ["const:bc64b0:8", "const:4:8"]]
- 00bc64b0 ["CALL", null, ["callee:00c62530:8"]]
+ 00bc9dec ["INT_ADD", "register:40f0:8", ["const:bc9dec:8", "const:4:8"]]
+ 00bc9dec ["CALL", null, ["callee:00c62530:8"]]
- 00bc64b0 bytes d8610294
+ 00bc9dec bytes d1610294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-56dd876783fc9ad8c8f1403b8b7fb312"></a>

### [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) → [`00bc9ea0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md) _ZN8firebase13remote_config8internal20CompleteVoidCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bc85fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md) [`00bc8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md) [`00c5ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebf0.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)
- 新版 呼出元 3件 [`00bcbf38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbf38.md) [`00bcc38c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc38c.md) [`00c62510`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62510.md) · 呼出先 5件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5f9f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9f0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65a0) · [`00bc65bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65bc) · [`00bc65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65c4)
- 新版 [`00bc9edc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md#insn-00bc9edc) · [`00bc9ef8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md#insn-00bc9ef8) · [`00bc9f00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bc9/00bc9ea0.md#insn-00bc9f00)

~~~diff
- 00bc65a0 ["INT_ADD", "register:40f0:8", ["const:bc65a0:8", "const:4:8"]]
- 00bc65a0 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bc9edc ["INT_ADD", "register:40f0:8", ["const:bc9edc:8", "const:4:8"]]
+ 00bc9edc ["CALL", null, ["callee:00c5fa50:8"]]
- 00bc65a0 bytes e4560294
+ 00bc9edc bytes dd560294
- 00bc65bc ["INT_ADD", "register:40f0:8", ["const:bc65bc:8", "const:4:8"]]
- 00bc65bc ["CALL", null, ["callee:00c5f9f0:8"]]
+ 00bc9ef8 ["INT_ADD", "register:40f0:8", ["const:bc9ef8:8", "const:4:8"]]
+ 00bc9ef8 ["CALL", null, ["callee:00c5f9f0:8"]]
- 00bc65bc bytes c5560294
+ 00bc9ef8 bytes be560294
- 00bc65c4 ["INT_ADD", "register:40f0:8", ["const:bc65c4:8", "const:4:8"]]
- 00bc65c4 ["CALL", null, ["callee:00c5f6e0:8"]]
+ 00bc9f00 ["INT_ADD", "register:40f0:8", ["const:bc9f00:8", "const:4:8"]]
+ 00bc9f00 ["CALL", null, ["callee:00c5f6e0:8"]]
- 00bc65c4 bytes ff550294
+ 00bc9f00 bytes f8550294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-055d6906baa4aa4ba0e9d92e3b34f45e"></a>

### [`00bc68c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md) → [`00bca200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca200.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2ERKS8_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ecb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecb0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)
- 新版 呼出元 1件 [`00c625d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c625d0.md) · 呼出先 3件 [`00c5cae0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cae0.md) [`00c5f960`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f960.md) [`00c60200`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c60/00c60200.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc6914) · [`00bc6940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc6940) · [`00bc696c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc696c)
- 新版 [`00bca250`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca200.md#insn-00bca250) · [`00bca27c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca200.md#insn-00bca27c) · [`00bca2a8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca200.md#insn-00bca2a8)

~~~diff
- 00bc6914 ["INT_ADD", "register:40f0:8", ["const:bc6914:8", "const:4:8"]]
- 00bc6914 ["CALL", null, ["callee:00c5cae0:8"]]
+ 00bca250 ["INT_ADD", "register:40f0:8", ["const:bca250:8", "const:4:8"]]
+ 00bca250 ["CALL", null, ["callee:00c5cae0:8"]]
- 00bc6914 bytes 2b4a0294
+ 00bca250 bytes 244a0294
- 00bc6940 ["INT_ADD", "register:40f0:8", ["const:bc6940:8", "const:4:8"]]
- 00bc6940 ["CALL", null, ["callee:00c60200:8"]]
+ 00bca27c ["INT_ADD", "register:40f0:8", ["const:bca27c:8", "const:4:8"]]
+ 00bca27c ["CALL", null, ["callee:00c60200:8"]]
- 00bc6940 bytes e8570294
+ 00bca27c bytes e1570294
- 00bc696c ["INT_ADD", "register:40f0:8", ["const:bc696c:8", "const:4:8"]]
- 00bc696c ["CALL", null, ["callee:00c5f960:8"]]
+ 00bca2a8 ["INT_ADD", "register:40f0:8", ["const:bca2a8:8", "const:4:8"]]
+ 00bca2a8 ["CALL", null, ["callee:00c5f960:8"]]
- 00bc696c bytes b5550294
+ 00bca2a8 bytes ae550294
~~~


<a id="compare-ffdb24306a16374c8a1b2675feba30fe"></a>

### [`00bc6c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md) → [`00bca5c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca5c0.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal27EnsureInitializedLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eaf0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c62410`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62410.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6ca4) · [`00bc6cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6cb0) · [`00bc6cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6cbc)
- 新版 [`00bca5e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca5c0.md#insn-00bca5e0) · [`00bca5ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca5c0.md#insn-00bca5ec) · [`00bca5f8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca5c0.md#insn-00bca5f8)

~~~diff
- 00bc6ca4 ["INT_ADD", "register:40f0:8", ["const:bc6ca4:8", "const:4:8"]]
- 00bc6ca4 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bca5e0 ["INT_ADD", "register:40f0:8", ["const:bca5e0:8", "const:4:8"]]
+ 00bca5e0 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc6ca4 bytes 23540294
+ 00bca5e0 bytes 1c540294
- 00bc6cb0 ["INT_ADD", "register:40f0:8", ["const:bc6cb0:8", "const:4:8"]]
- 00bc6cb0 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bca5ec ["INT_ADD", "register:40f0:8", ["const:bca5ec:8", "const:4:8"]]
+ 00bca5ec ["CALL", null, ["callee:00c5f660:8"]]
- 00bc6cb0 bytes 24540294
+ 00bca5ec bytes 1d540294
- 00bc6cbc ["INT_ADD", "register:40f0:8", ["const:bc6cbc:8", "const:4:8"]]
- 00bc6cbc ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bca5f8 ["INT_ADD", "register:40f0:8", ["const:bca5f8:8", "const:4:8"]]
+ 00bca5f8 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc6cbc bytes b9540294
+ 00bca5f8 bytes b2540294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42b9fb84f50c127762c978581df650d1"></a>

### [`00bc6fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md) → [`00bca8ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca8ec.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal18ActivateLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eaa0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c623c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623c0.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fd0) · [`00bc6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fdc) · [`00bc6fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fe8)
- 新版 [`00bca90c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca8ec.md#insn-00bca90c) · [`00bca918`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca8ec.md#insn-00bca918) · [`00bca924`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bca8ec.md#insn-00bca924)

~~~diff
- 00bc6fd0 ["INT_ADD", "register:40f0:8", ["const:bc6fd0:8", "const:4:8"]]
- 00bc6fd0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bca90c ["INT_ADD", "register:40f0:8", ["const:bca90c:8", "const:4:8"]]
+ 00bca90c ["CALL", null, ["callee:00c5f650:8"]]
- 00bc6fd0 bytes 58530294
+ 00bca90c bytes 51530294
- 00bc6fdc ["INT_ADD", "register:40f0:8", ["const:bc6fdc:8", "const:4:8"]]
- 00bc6fdc ["CALL", null, ["callee:00c5f660:8"]]
+ 00bca918 ["INT_ADD", "register:40f0:8", ["const:bca918:8", "const:4:8"]]
+ 00bca918 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc6fdc bytes 59530294
+ 00bca918 bytes 52530294
- 00bc6fe8 ["INT_ADD", "register:40f0:8", ["const:bc6fe8:8", "const:4:8"]]
- 00bc6fe8 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bca924 ["INT_ADD", "register:40f0:8", ["const:bca924:8", "const:4:8"]]
+ 00bca924 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc6fe8 bytes ee530294
+ 00bca924 bytes e7530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f6f56763c397d67bce5f258ff2e8240"></a>

### [`00bc72dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md) → [`00bcac18`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcac18.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal26FetchAndActivateLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ead0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ead0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c623f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623f0.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc72fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc72fc) · [`00bc7308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc7308) · [`00bc7314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc7314)
- 新版 [`00bcac38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcac18.md#insn-00bcac38) · [`00bcac44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcac18.md#insn-00bcac44) · [`00bcac50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcac18.md#insn-00bcac50)

~~~diff
- 00bc72fc ["INT_ADD", "register:40f0:8", ["const:bc72fc:8", "const:4:8"]]
- 00bc72fc ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcac38 ["INT_ADD", "register:40f0:8", ["const:bcac38:8", "const:4:8"]]
+ 00bcac38 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc72fc bytes 8d520294
+ 00bcac38 bytes 86520294
- 00bc7308 ["INT_ADD", "register:40f0:8", ["const:bc7308:8", "const:4:8"]]
- 00bc7308 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcac44 ["INT_ADD", "register:40f0:8", ["const:bcac44:8", "const:4:8"]]
+ 00bcac44 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc7308 bytes 8e520294
+ 00bcac44 bytes 87520294
- 00bc7314 ["INT_ADD", "register:40f0:8", ["const:bc7314:8", "const:4:8"]]
- 00bc7314 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bcac50 ["INT_ADD", "register:40f0:8", ["const:bcac50:8", "const:4:8"]]
+ 00bcac50 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc7314 bytes 23530294
+ 00bcac50 bytes 1c530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ac272558b5e1b13d3e19e4e5e3431a1"></a>

### [`00bc7604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md) → [`00bcaf40`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaf40.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal15FetchLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ea30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea30.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c62350`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62350.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc7624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc7624) · [`00bc7630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc7630) · [`00bc763c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc763c)
- 新版 [`00bcaf60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaf40.md#insn-00bcaf60) · [`00bcaf6c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaf40.md#insn-00bcaf6c) · [`00bcaf78`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bca/00bcaf40.md#insn-00bcaf78)

~~~diff
- 00bc7624 ["INT_ADD", "register:40f0:8", ["const:bc7624:8", "const:4:8"]]
- 00bc7624 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcaf60 ["INT_ADD", "register:40f0:8", ["const:bcaf60:8", "const:4:8"]]
+ 00bcaf60 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc7624 bytes c3510294
+ 00bcaf60 bytes bc510294
- 00bc7630 ["INT_ADD", "register:40f0:8", ["const:bc7630:8", "const:4:8"]]
- 00bc7630 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcaf6c ["INT_ADD", "register:40f0:8", ["const:bcaf6c:8", "const:4:8"]]
+ 00bcaf6c ["CALL", null, ["callee:00c5f660:8"]]
- 00bc7630 bytes c4510294
+ 00bcaf6c bytes bd510294
- 00bc763c ["INT_ADD", "register:40f0:8", ["const:bc763c:8", "const:4:8"]]
- 00bc763c ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bcaf78 ["INT_ADD", "register:40f0:8", ["const:bcaf78:8", "const:4:8"]]
+ 00bcaf78 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc763c bytes 59520294
+ 00bcaf78 bytes 52520294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b07f3b42ea5835edf5124bc21ff21e9"></a>

### [`00bc856c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md) → [`00bcbea8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbea8.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal21SetDefaultsLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eab0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c623d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c623d0.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc858c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc858c) · [`00bc8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc8598) · [`00bc85a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc85a4)
- 新版 [`00bcbec8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbea8.md#insn-00bcbec8) · [`00bcbed4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbea8.md#insn-00bcbed4) · [`00bcbee0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcb/00bcbea8.md#insn-00bcbee0)

~~~diff
- 00bc858c ["INT_ADD", "register:40f0:8", ["const:bc858c:8", "const:4:8"]]
- 00bc858c ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcbec8 ["INT_ADD", "register:40f0:8", ["const:bcbec8:8", "const:4:8"]]
+ 00bcbec8 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc858c bytes e94d0294
+ 00bcbec8 bytes e24d0294
- 00bc8598 ["INT_ADD", "register:40f0:8", ["const:bc8598:8", "const:4:8"]]
- 00bc8598 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcbed4 ["INT_ADD", "register:40f0:8", ["const:bcbed4:8", "const:4:8"]]
+ 00bcbed4 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc8598 bytes ea4d0294
+ 00bcbed4 bytes e34d0294
- 00bc85a4 ["INT_ADD", "register:40f0:8", ["const:bc85a4:8", "const:4:8"]]
- 00bc85a4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bcbee0 ["INT_ADD", "register:40f0:8", ["const:bcbee0:8", "const:4:8"]]
+ 00bcbee0 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc85a4 bytes 7f4e0294
+ 00bcbee0 bytes 784e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-103033ca688bd68eff42783973faf078"></a>

### [`00bc89c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md) → [`00bcc2fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc2fc.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal27SetConfigSettingsLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb00.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c62420`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62420.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89e0) · [`00bc89ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89ec) · [`00bc89f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89f8)
- 新版 [`00bcc31c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc2fc.md#insn-00bcc31c) · [`00bcc328`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc2fc.md#insn-00bcc328) · [`00bcc334`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcc2fc.md#insn-00bcc334)

~~~diff
- 00bc89e0 ["INT_ADD", "register:40f0:8", ["const:bc89e0:8", "const:4:8"]]
- 00bc89e0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcc31c ["INT_ADD", "register:40f0:8", ["const:bcc31c:8", "const:4:8"]]
+ 00bcc31c ["CALL", null, ["callee:00c5f650:8"]]
- 00bc89e0 bytes d44c0294
+ 00bcc31c bytes cd4c0294
- 00bc89ec ["INT_ADD", "register:40f0:8", ["const:bc89ec:8", "const:4:8"]]
- 00bc89ec ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcc328 ["INT_ADD", "register:40f0:8", ["const:bcc328:8", "const:4:8"]]
+ 00bcc328 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc89ec bytes d54c0294
+ 00bcc328 bytes ce4c0294
- 00bc89f8 ["INT_ADD", "register:40f0:8", ["const:bc89f8:8", "const:4:8"]]
- 00bc89f8 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bcc334 ["INT_ADD", "register:40f0:8", ["const:bcc334:8", "const:4:8"]]
+ 00bcc334 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc89f8 bytes 6a4d0294
+ 00bcc334 bytes 634d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d4dc18431cc5cc4d20c170ff20f87fd"></a>

### [`00bc9108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md) → [`00bcca44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcca44.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal26SetCustomSignalsLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eae0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c62400`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62400.md) · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc9128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9128) · [`00bc9134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9134) · [`00bc9140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9140)
- 新版 [`00bcca64`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcca44.md#insn-00bcca64) · [`00bcca70`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcca44.md#insn-00bcca70) · [`00bcca7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcc/00bcca44.md#insn-00bcca7c)

~~~diff
- 00bc9128 ["INT_ADD", "register:40f0:8", ["const:bc9128:8", "const:4:8"]]
- 00bc9128 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bcca64 ["INT_ADD", "register:40f0:8", ["const:bcca64:8", "const:4:8"]]
+ 00bcca64 ["CALL", null, ["callee:00c5f650:8"]]
- 00bc9128 bytes 024b0294
+ 00bcca64 bytes fb4a0294
- 00bc9134 ["INT_ADD", "register:40f0:8", ["const:bc9134:8", "const:4:8"]]
- 00bc9134 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcca70 ["INT_ADD", "register:40f0:8", ["const:bcca70:8", "const:4:8"]]
+ 00bcca70 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc9134 bytes 034b0294
+ 00bcca70 bytes fc4a0294
- 00bc9140 ["INT_ADD", "register:40f0:8", ["const:bc9140:8", "const:4:8"]]
- 00bc9140 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bcca7c ["INT_ADD", "register:40f0:8", ["const:bcca7c:8", "const:4:8"]]
+ 00bcca7c ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bc9140 bytes 984b0294
+ 00bcca7c bytes 914b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7329d9ac112f1077ba497b42f195fd39"></a>

### [`00bc9cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cc8.md) → [`00bcd604`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd604.md) _ZN8firebase9MutexLockD2Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec70.md) · 呼出先 1件 [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)
- 新版 呼出元 1件 [`00c62590`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62590.md) · 呼出先 1件 [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc9cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cc8.md#insn-00bc9cd4)
- 新版 [`00bcd610`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcd604.md#insn-00bcd610)

~~~diff
- 00bc9cd4 ["INT_ADD", "register:40f0:8", ["const:bc9cd4:8", "const:4:8"]]
- 00bc9cd4 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bcd610 ["INT_ADD", "register:40f0:8", ["const:bcd610:8", "const:4:8"]]
+ 00bcd610 ["CALL", null, ["callee:00c5f660:8"]]
- 00bc9cd4 bytes 1b480294
+ 00bcd610 bytes 14480294
~~~


<a id="compare-300ab2a322ffb73b89a6bf3f2dcc3222"></a>

### [`00bcacac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md) → [`00bce5e8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce5e8.md) FUN_00bce5e8

採用 · 移動量 `+0x393c` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bca508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9c0.md)
- 新版 呼出元 1件 [`00bcde44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcd/00bcde44.md) · 呼出先 2件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c622e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcacc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md#insn-00bcacc0)
- 新版 [`00bce5fc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bce5e8.md#insn-00bce5fc)

~~~diff
- 00bcacc0 ["INT_ADD", "register:40f0:8", ["const:bcacc0:8", "const:4:8"]]
- 00bcacc0 ["CALL", null, ["callee:00c622e0:8"]]
+ 00bce5fc ["INT_ADD", "register:40f0:8", ["const:bce5fc:8", "const:4:8"]]
+ 00bce5fc ["CALL", null, ["callee:00c622e0:8"]]
- 00bcacc0 bytes 404f0294
+ 00bce5fc bytes 394f0294
~~~


<a id="compare-3f0eb21871af27fc35bdc12df4044f71"></a>

### [`00bcb638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb638.md) → [`00bcef74`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcef74.md) _ZN8firebase13remote_config32ConfigUpdateListenerRegistration6RemoveEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c622c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb638.md#insn-00bcb658)
- 新版 [`00bcef94`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcef74.md#insn-00bcef94)

~~~diff
- 00bcb658 ["INT_ADD", "register:40f0:8", ["const:bcb658:8", "const:4:8"]]
- 00bcb658 ["CALL", null, ["callee:00c622c0:8"]]
+ 00bcef94 ["INT_ADD", "register:40f0:8", ["const:bcef94:8", "const:4:8"]]
+ 00bcef94 ["CALL", null, ["callee:00c622c0:8"]]
- 00bcb658 bytes d24c0294
+ 00bcef94 bytes cb4c0294
~~~


<a id="compare-e4a7e67cc98572baa51a8c7cd83d7a17"></a>

### [`00bcb67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md) → [`00bcefb8`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcefb8.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalC2EPNS1_20RemoteConfigInternalENSt6__ndk18functionIFvvEEE

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9b0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c622d0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622d0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md#insn-00bcb6b0) · [`00bcb6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md#insn-00bcb6d4)
- 新版 [`00bcefec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcefb8.md#insn-00bcefec) · [`00bcf010`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bce/00bcefb8.md#insn-00bcf010)

~~~diff
- 00bcb6b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb6b0 ["INT_ADD", "register:40f0:8", ["const:bcb6b0:8", "const:4:8"]]
- 00bcb6b0 ["CALLIND", null, ["register:0:8"]]
+ 00bcefec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcefec ["INT_ADD", "register:40f0:8", ["const:bcefec:8", "const:4:8"]]
+ 00bcefec ["CALLIND", null, ["register:0:8"]]
- 00bcb6b0 bytes 00013fd6
+ 00bcefec bytes 00013fd6
- 00bcb6d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb6d4 ["INT_ADD", "register:40f0:8", ["const:bcb6d4:8", "const:4:8"]]
- 00bcb6d4 ["CALLIND", null, ["register:0:8"]]
+ 00bcf010 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcf010 ["INT_ADD", "register:40f0:8", ["const:bcf010:8", "const:4:8"]]
+ 00bcf010 ["CALLIND", null, ["register:0:8"]]
- 00bcb6d4 bytes 00013fd6
+ 00bcf010 bytes 00013fd6
~~~


<a id="compare-9b823c9174323f5b3eed3fe4a5ce3f1a"></a>

### [`00bcb6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md) → [`00bcf024`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf024.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9c0.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)
- 新版 呼出元 1件 [`00c622e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622e0.md) · 呼出先 1件 [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md#insn-00bcb718) · [`00bcb75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md#insn-00bcb75c)
- 新版 [`00bcf054`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf024.md#insn-00bcf054) · [`00bcf098`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf024.md#insn-00bcf098)

~~~diff
- 00bcb718 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb718 ["INT_ADD", "register:40f0:8", ["const:bcb718:8", "const:4:8"]]
- 00bcb718 ["CALLIND", null, ["register:0:8"]]
+ 00bcf054 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcf054 ["INT_ADD", "register:40f0:8", ["const:bcf054:8", "const:4:8"]]
+ 00bcf054 ["CALLIND", null, ["register:0:8"]]
- 00bcb718 bytes 00013fd6
+ 00bcf054 bytes 00013fd6
- 00bcb75c ["INT_ADD", "register:40f0:8", ["const:bcb75c:8", "const:4:8"]]
- 00bcb75c ["CALL", null, ["callee:00b65d7c:8"]]
+ 00bcf098 ["INT_ADD", "register:40f0:8", ["const:bcf098:8", "const:4:8"]]
+ 00bcf098 ["CALL", null, ["callee:00b65d7c:8"]]
- 00bcb75c bytes 395bfe97
+ 00bcf098 bytes 395bfe97
~~~


<a id="compare-da74a90c1bbf94f0e7814bd6d2fabccc"></a>

### [`00bcb774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb774.md) → [`00bcf0b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf0b0.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternal6RemoveEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9a0.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)
- 新版 呼出元 1件 [`00c622c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c622c0.md) · 呼出先 1件 [`00b65d7c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00b65/00b65d7c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb774.md#insn-00bcb7b0)
- 新版 [`00bcf0ec`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcf0b0.md#insn-00bcf0ec)

~~~diff
- 00bcb7b0 ["INT_ADD", "register:40f0:8", ["const:bcb7b0:8", "const:4:8"]]
- 00bcb7b0 ["CALL", null, ["callee:00b65d7c:8"]]
+ 00bcf0ec ["INT_ADD", "register:40f0:8", ["const:bcf0ec:8", "const:4:8"]]
+ 00bcf0ec ["CALL", null, ["callee:00b65d7c:8"]]
- 00bcb7b0 bytes 245bfe97
+ 00bcf0ec bytes 245bfe97
~~~


<a id="compare-541a979497c3025f03920a9ef91e723f"></a>

### [`00bcc0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc0f8.md) → [`00bcfa34`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa34.md) _ZN8firebase4auth4AuthD1Ev

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c62680`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c62680.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcc100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc0f8.md#insn-00bcc100)
- 新版 [`00bcfa3c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bcf/00bcfa34.md#insn-00bcfa3c)

~~~diff
- 00bcc100 ["INT_ADD", "register:40f0:8", ["const:bcc100:8", "const:4:8"]]
- 00bcc100 ["CALL", null, ["callee:00c62680:8"]]
+ 00bcfa3c ["INT_ADD", "register:40f0:8", ["const:bcfa3c:8", "const:4:8"]]
+ 00bcfa3c ["CALL", null, ["callee:00c62680:8"]]
- 00bcc100 bytes 184b0294
+ 00bcfa3c bytes 114b0294
~~~


<a id="compare-3d303a66bd9c538436ce7c6f7a80e6a7"></a>

### [`00bccd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md) → [`00bd0684`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0684.md) _ZNK8firebase4auth4Auth32SendPasswordResetEmailLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd68) · [`00bccd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd74) · [`00bccd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd80)
- 新版 [`00bd06a4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0684.md#insn-00bd06a4) · [`00bd06b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0684.md#insn-00bd06b0) · [`00bd06bc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0684.md#insn-00bd06bc)

~~~diff
- 00bccd68 ["INT_ADD", "register:40f0:8", ["const:bccd68:8", "const:4:8"]]
- 00bccd68 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd06a4 ["INT_ADD", "register:40f0:8", ["const:bd06a4:8", "const:4:8"]]
+ 00bd06a4 ["CALL", null, ["callee:00c5f650:8"]]
- 00bccd68 bytes f23b0294
+ 00bd06a4 bytes eb3b0294
- 00bccd74 ["INT_ADD", "register:40f0:8", ["const:bccd74:8", "const:4:8"]]
- 00bccd74 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bd06b0 ["INT_ADD", "register:40f0:8", ["const:bd06b0:8", "const:4:8"]]
+ 00bd06b0 ["CALL", null, ["callee:00c5f660:8"]]
- 00bccd74 bytes f33b0294
+ 00bd06b0 bytes ec3b0294
- 00bccd80 ["INT_ADD", "register:40f0:8", ["const:bccd80:8", "const:4:8"]]
- 00bccd80 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bd06bc ["INT_ADD", "register:40f0:8", ["const:bd06bc:8", "const:4:8"]]
+ 00bd06bc ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bccd80 bytes 883c0294
+ 00bd06bc bytes 813c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9586395c14700a385880b513be75a485"></a>

### [`00bccdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md) → [`00bd0714`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0714.md) _ZNK8firebase4auth4Auth31SignInWithCustomTokenLastResultEv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5f650`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f650.md) [`00c5f660`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f660.md) [`00c5f8c0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f8c0.md) [`00c5f9a0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f9a0.md) [`00c5fa60`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bccdf8) · [`00bcce04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bcce04) · [`00bcce10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bcce10)
- 新版 [`00bd0734`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0714.md#insn-00bd0734) · [`00bd0740`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0714.md#insn-00bd0740) · [`00bd074c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0714.md#insn-00bd074c)

~~~diff
- 00bccdf8 ["INT_ADD", "register:40f0:8", ["const:bccdf8:8", "const:4:8"]]
- 00bccdf8 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bd0734 ["INT_ADD", "register:40f0:8", ["const:bd0734:8", "const:4:8"]]
+ 00bd0734 ["CALL", null, ["callee:00c5f650:8"]]
- 00bccdf8 bytes ce3b0294
+ 00bd0734 bytes c73b0294
- 00bcce04 ["INT_ADD", "register:40f0:8", ["const:bcce04:8", "const:4:8"]]
- 00bcce04 ["CALL", null, ["callee:00c5f660:8"]]
+ 00bd0740 ["INT_ADD", "register:40f0:8", ["const:bd0740:8", "const:4:8"]]
+ 00bd0740 ["CALL", null, ["callee:00c5f660:8"]]
- 00bcce04 bytes cf3b0294
+ 00bd0740 bytes c83b0294
- 00bcce10 ["INT_ADD", "register:40f0:8", ["const:bcce10:8", "const:4:8"]]
- 00bcce10 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00bd074c ["INT_ADD", "register:40f0:8", ["const:bd074c:8", "const:4:8"]]
+ 00bd074c ["CALL", null, ["callee:00c5f8c0:8"]]
- 00bcce10 bytes 643c0294
+ 00bd074c bytes 5d3c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5f30c17da7d1e5c7781dd7d5d0c385e"></a>

### [`00bcd5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md) → [`00bd0ef4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0ef4.md) _ZNK8firebase4auth4UsereqERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcd5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md#insn-00bcd5c8) · [`00bcd5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md#insn-00bcd5d4)
- 新版 [`00bd0f04`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0ef4.md#insn-00bd0f04) · [`00bd0f10`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0ef4.md#insn-00bd0f10)

~~~diff
- 00bcd5c8 ["INT_ADD", "register:40f0:8", ["const:bcd5c8:8", "const:4:8"]]
- 00bcd5c8 ["CALL", null, ["callee:00c5f6b0:8"]]
+ 00bd0f04 ["INT_ADD", "register:40f0:8", ["const:bd0f04:8", "const:4:8"]]
+ 00bd0f04 ["CALL", null, ["callee:00c5f6b0:8"]]
- 00bcd5c8 bytes f2390294
+ 00bd0f04 bytes eb390294
- 00bcd5d4 ["INT_ADD", "register:40f0:8", ["const:bcd5d4:8", "const:4:8"]]
- 00bcd5d4 ["CALL", null, ["callee:00c5f6b0:8"]]
+ 00bd0f10 ["INT_ADD", "register:40f0:8", ["const:bd0f10:8", "const:4:8"]]
+ 00bd0f10 ["CALL", null, ["callee:00c5f6b0:8"]]
- 00bcd5d4 bytes ef390294
+ 00bd0f10 bytes e8390294
~~~


<a id="compare-69051562e462950dd6af551701ac301d"></a>

### [`00bcd5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md) → [`00bd0f28`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0f28.md) _ZNK8firebase4auth4UserneERKS1_

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f6b0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcd5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md#insn-00bcd5fc) · [`00bcd608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md#insn-00bcd608)
- 新版 [`00bd0f38`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0f28.md#insn-00bd0f38) · [`00bd0f44`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd0/00bd0f28.md#insn-00bd0f44)

~~~diff
- 00bcd5fc ["INT_ADD", "register:40f0:8", ["const:bcd5fc:8", "const:4:8"]]
- 00bcd5fc ["CALL", null, ["callee:00c5f6b0:8"]]
+ 00bd0f38 ["INT_ADD", "register:40f0:8", ["const:bd0f38:8", "const:4:8"]]
+ 00bd0f38 ["CALL", null, ["callee:00c5f6b0:8"]]
- 00bcd5fc bytes e5390294
+ 00bd0f38 bytes de390294
- 00bcd608 ["INT_ADD", "register:40f0:8", ["const:bcd608:8", "const:4:8"]]
- 00bcd608 ["CALL", null, ["callee:00c5f6b0:8"]]
+ 00bd0f44 ["INT_ADD", "register:40f0:8", ["const:bd0f44:8", "const:4:8"]]
+ 00bd0f44 ["CALL", null, ["callee:00c5f6b0:8"]]
- 00bcd608 bytes e2390294
+ 00bd0f44 bytes db390294
~~~


<a id="compare-efb0a1c7260377150b59d6143c7a3d74"></a>

### [`00bd0d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md) → [`00bd467c`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd467c.md) _ZN8firebase4auth14FutureCallbackINS0_4Auth20FetchProvidersResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x393c` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bceec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceec4.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eed0.md)
- 新版 呼出元 1件 [`00bd2800`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd2/00bd2800.md) · 呼出先 6件 [`00c5cb00`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb00.md) [`00c5cb30`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5c/00c5cb30.md) [`00c5f6e0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5f6e0.md) [`00c5fa50`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c5f/00c5fa50.md) [`00c627f0`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00c62/00c627f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0d78) · [`00bd0d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0d90) · [`00bd0db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0db8)
- 新版 [`00bd46b4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd467c.md#insn-00bd46b4) · [`00bd46cc`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd467c.md#insn-00bd46cc) · [`00bd46f4`](../../../../reference/16.1.0/arm64-v8a/ad69fba760e310f06936986bda51213b8b7bfa0498c951c461baad75fe2e02cd/functions/00bd4/00bd467c.md#insn-00bd46f4)

~~~diff
- 00bd0d78 ["INT_ADD", "register:40f0:8", ["const:bd0d78:8", "const:4:8"]]
- 00bd0d78 ["CALL", null, ["callee:00c62970:8"]]
+ 00bd46b4 ["INT_ADD", "register:40f0:8", ["const:bd46b4:8", "const:4:8"]]
+ 00bd46b4 ["CALL", null, ["callee:00c62970:8"]]
- 00bd0d78 bytes b6380294
+ 00bd46b4 bytes af380294
- 00bd0d90 ["INT_ADD", "register:40f0:8", ["const:bd0d90:8", "const:4:8"]]
- 00bd0d90 ["CALL", null, ["callee:00c5fa50:8"]]
+ 00bd46cc ["INT_ADD", "register:40f0:8", ["const:bd46cc:8", "const:4:8"]]
+ 00bd46cc ["CALL", null, ["callee:00c5fa50:8"]]
- 00bd0d90 bytes e82c0294
+ 00bd46cc bytes e12c0294
- 00bd0db8 ["INT_ADD", "register:40f0:8", ["const:bd0db8:8", "const:4:8"]]
- 00bd0db8 ["CALL", null, ["callee:00c627f0:8"]]
+ 00bd46f4 ["INT_ADD", "register:40f0:8", ["const:bd46f4:8", "const:4:8"]]
+ 00bd46f4 ["CALL", null, ["callee:00c627f0:8"]]
- 00bd0db8 bytes 46380294
+ 00bd46f4 bytes 3f380294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

