#!/bin/sh
# GUIとCargoキャッシュを経由せず、現行の純粋C ABIと標準Rustだけをビルドする。
set -eu
if [ "$#" -ne 1 ]; then
    printf '%s\n' '使い方: sh scripts/tests/native-suite/build.sh <出力ディレクトリ>' >&2
    exit 2
fi

here=$(CDPATH='' cd -- "$(dirname -- "$0")" && pwd)
native=$(CDPATH='' cd -- "$here/../../../native/kbcs-core" && pwd)
mkdir -p -- "$1"
dest=$(CDPATH='' cd -- "$1" && pwd)
temp=$(mktemp -d "$dest/.native-test-build-XXXXXX")
cleanup() {
    rm -f -- "$temp/core.o" "$temp/random.o" "$temp/libkbcs_native_test_core.a" "$temp/kbcs-native-tests"
    rmdir -- "$temp"
}
trap cleanup 0
trap 'exit 130' 2
trap 'exit 143' 15

"${CXX:-c++}" -std=c++20 -O2 -fPIC -I "$native/include" -c "$native/src/core.cpp" -o "$temp/core.o"
"${CXX:-c++}" -std=c++20 -O2 -fPIC -I "$native/include" -c "$native/src/random.cpp" -o "$temp/random.o"
"${AR:-ar}" rcs "$temp/libkbcs_native_test_core.a" "$temp/core.o" "$temp/random.o"
"${RUSTC:-rustc}" --edition 2024 -D warnings -O -C strip=symbols "$here/runner.rs" \
    -L "native=$temp" -l static=kbcs_native_test_core -o "$temp/kbcs-native-tests"
mv -f -- "$temp/kbcs-native-tests" "$dest/kbcs-native-tests"
printf '%s\n' "$dest/kbcs-native-tests"
