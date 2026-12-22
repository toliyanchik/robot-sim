#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p src/wasm
clang --target=wasm32 -nostdlib -O3 -fno-builtin \
  -Wl,--no-entry -Wl,--export-memory -Wl,--allow-undefined \
  -o src/wasm/robot_core.wasm wasm/robot_core.c
echo "Built src/wasm/robot_core.wasm ($(wc -c < src/wasm/robot_core.wasm) bytes)"
