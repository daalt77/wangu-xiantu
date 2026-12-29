#!/usr/bin/env bash
# Use a directory containing the local emulators and installed Firebase + esbuild SDKs.
set -euo pipefail
cd "$(dirname "$0")/.."
sdk=${PARTY_TOOLS:-/tmp/p0}
tmp=$(mktemp -d)
export PARTY_SDK="$tmp/sdk.js"
NODE_PATH="$sdk/node_modules" "$sdk/node_modules/.bin/esbuild" tests/party-emulator.js --bundle --outfile="$PARTY_SDK"
java -jar "$sdk/fs.jar" --host 127.0.0.1 --port 8808 --project_id demo-party --rules tests/party-firestore.rules >"$tmp/fs.log" 2>&1 &
fs_pid=$!
java -jar "$sdk/rtdb.jar" --host 127.0.0.1 --port 9900 >"$tmp/rt.log" 2>&1 &
rt_pid=$!
trap 'kill "$fs_pid" "$rt_pid" 2>/dev/null || true' EXIT
for attempt in {1..100}; do
 if grep -q 'API endpoint' "$tmp/fs.log" && grep -q 'Listening at' "$tmp/rt.log"; then break; fi
 sleep 0.25
done
grep -q 'API endpoint' "$tmp/fs.log" && grep -q 'Listening at' "$tmp/rt.log" && kill -0 "$rt_pid" "$fs_pid" || { tail -n 5 "$tmp"/*.log; exit 1; }
curl --retry 6 --retry-connrefused --fail-with-body -sS -X PUT -H "Authorization: Bearer owner" --data-binary @tests/party-rtdb.rules.json 'http://127.0.0.1:9900/.settings/rules.json?ns=demo-party-default-rtdb'
python -u tests/party-sync.py
