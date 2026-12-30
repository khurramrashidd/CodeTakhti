#!/bin/bash
# Builds Go's compiler, linker, gofmt and library for the app. Needed only for a new Go version.
# Linux with python3 (pip), Node.js 22.15 or newer and the npm packages of this folder. Takes about 5 minutes.
# usage: bash engines/go/build.sh [work folder]
set -e
GO=1.27.5
HERE=$(cd "$(dirname "$0")" && pwd); W=${1:-/tmp/codetakhti-go}; mkdir -p "$W"; cd "$W"
OUT=$HERE/../../../android/app/src/main/assets/www/go; mkdir -p "$OUT"

# 1. The official release for Linux. PyPI has it too, for places where go.dev is blocked.
if [ ! -d go ]; then
  if ! { curl -fsSL "https://go.dev/dl/go$GO.linux-amd64.tar.gz" -o go.tgz && tar xzf go.tgz; }; then
    rm -rf go go.tgz; pip download "go-bin==$GO" --no-deps -d wheel -q; mkdir -p unpacked; python3 -m zipfile -e wheel/go_bin*.whl unpacked
    mv "$(dirname "$(dirname "$(find unpacked -path '*bin/go' | head -1)")")" go; chmod -R u+x go/bin go/pkg/tool
  fi
fi
export GOTOOLCHAIN=local GOFLAGS= GOPATH=$W/path GOCACHE=$W/cache

# 2. A copy with our changes: only the WebAssembly part of the compiler, less memory, web servers for the preview.
rm -rf root; cp -r go root; python3 "$HERE/trim.py" root; python3 "$HERE/patch.py" root

# 3. Compiler, linker and gofmt as one WebAssembly program.
(cd root/src/cmd && GOROOT=$W/root GOOS=wasip1 GOARCH=wasm "$W/root/bin/go" build -trimpath -ldflags="-s -w" -o "$W/tools.wasm" ./takhti)

# 4. The library, built by the changed compiler on this computer.
TOOLS=$(cd root/pkg/tool/* && pwd)
for t in compile link asm; do (cd root/src/cmd && GOROOT=$W/root "$W/root/bin/go" build -trimpath -ldflags="-s -w" -o "$W/$t.new" "./$t"); done
for t in compile link asm; do rm -f "$TOOLS/$t"; mv "$W/$t.new" "$TOOLS/$t"; done
(cd root/src && GOROOT=$W/root GOCACHE=$W/cache2 GOOS=wasip1 GOARCH=wasm "$W/root/bin/go" list -tags nethttpomithttp2 -trimpath -gcflags=all=-dwarf=false -export -deps \
  -f '{{.ImportPath}} {{.Export}} {{join .Imports ","}}' $(cat "$HERE/packages.txt") > "$W/exports.txt")

# 5. Names for the suggestions in the editor, then everything packed.
GOROOT=$W/go GO111MODULE=off "$W/go/bin/go" build -o "$W/names" "$HERE/names.go"; "$W/names" exports.txt "$HERE/packages.txt" > names.txt
node "$HERE/pack.mjs" exports.txt "$HERE/packages.txt" tools.wasm names.txt "$OUT"
{ echo "Go $GO, https://go.dev, with changes by Ibtidaa Tech (webapp/engines/go in the source of CodeTakhti)."; echo; cat "$HERE/LICENSE.txt"; } > "$OUT/LICENSE.txt"
echo "go$GO" > "$OUT/release.txt"
