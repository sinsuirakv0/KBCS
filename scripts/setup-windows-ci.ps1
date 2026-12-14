param([string]$Destination = (Join-Path $env:RUNNER_TEMP 'kbcs-llvm'))
$ErrorActionPreference = 'Stop'
# ローカルの検証済みビルドと同じコンパイラを固定し、配布元のSHAも照合する。
$version = '20260922'
$name = "llvm-mingw-$version-ucrt-x86_64.zip"
$sha = 'e3ad77d117a4bea19a7a3b333341824d79a5a371004a10e25b8504e7b3047666'
New-Item -ItemType Directory -Force -Path $Destination | Out-Null
$archive = Join-Path $Destination $name
# 一時的な通信障害だけに再試行を限定。404・権限不足・SHA不一致はそのまま失敗させる。
curl.exe --fail --location --show-error --silent --retry 3 --retry-connrefused --connect-timeout 20 --max-time 180 --output $archive "https://github.com/mstorsjo/llvm-mingw/releases/download/$version/$name"
if ($LASTEXITCODE -ne 0) {
    throw "LLVM-MinGWの取得に失敗しました (curl: $LASTEXITCODE)。"
}
if ((Get-FileHash -LiteralPath $archive -Algorithm SHA256).Hash.ToLowerInvariant() -ne $sha) {
    throw 'LLVM-MinGWのSHA-256が一致しません。'
}
Expand-Archive -LiteralPath $archive -DestinationPath $Destination -Force
$compiler = Join-Path $Destination "llvm-mingw-$version-ucrt-x86_64/bin"
$compiler | Out-File -FilePath $env:GITHUB_PATH -Append -Encoding utf8
@("KBCS_LLVM_BIN=$compiler", 'CC=clang', 'CXX=clang++', 'AR=llvm-ar') |
    Out-File -FilePath $env:GITHUB_ENV -Append -Encoding utf8
