#!/usr/bin/env bash
# gate + ship + commit one key; refuses to ship if gate.js reports any FAIL.
# usage: tools/wip/round11/gship.sh <key> "<title phrase>"
cd "$(dirname "$0")/../../.."
OUT=$(node tools/wip/round11/gate.js "$1")
if echo "$OUT" | grep -q "^FAIL\|[0-9] FAIL"; then echo "$OUT" | grep FAIL; echo "NOT SHIPPED: $1"; exit 1; fi
tools/wip/round11/ship.sh "$1" 2>&1 | grep -E "Tests pass|FAIL" | head -1
tools/wip/round11/commit.sh "$1" "$2" 2>&1 | head -1
