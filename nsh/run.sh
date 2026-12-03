#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
if [[ -d .runtime/usr/lib64 ]]; then
  export LD_LIBRARY_PATH="$PWD/.runtime/usr/lib64${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
fi

exec nsh run "$@" .
