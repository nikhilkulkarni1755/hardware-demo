#!/usr/bin/env bash
# Deploy a commit to a local web server, and go back to the last release if it fails.
#   scripts/deploy.sh [git-ref]   deploy (default: HEAD)
#   scripts/deploy.sh stop        stop the server this script started
set -euo pipefail

REPO="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="${DEPLOY_ROOT:-$HOME/.hardware-demo}"
PORT="${DEPLOY_PORT:-8090}"
URL="http://127.0.0.1:$PORT"
PID_FILE="$ROOT/server.pid"

server_running() {
  [ -f "$PID_FILE" ] && ps -p "$(cat "$PID_FILE")" -o command= 2>/dev/null | grep -qF "$ROOT/current"
}

# rename() swaps the link in one step, so no request sees a missing site.
point_to() {
  ln -sfn "$1" "$ROOT/next"
  python3 -c 'import os, sys; os.replace(sys.argv[1], sys.argv[2])' "$ROOT/next" "$ROOT/current"
}

if [ "${1:-}" = stop ]; then
  if server_running; then kill "$(cat "$PID_FILE")"; rm -f "$PID_FILE"; echo "Stopped"; else echo "Not running"; fi
  exit 0
fi

SHA="$(git -C "$REPO" rev-parse --verify "${1:-HEAD}^{commit}")"
RELEASE="$ROOT/releases/$SHA"
PREVIOUS="$(readlink "$ROOT/current" 2>/dev/null || true)"

mkdir -p "$RELEASE"
git -C "$REPO" archive "$SHA" -- '*.html' css js | tar -x -C "$RELEASE"
echo "$SHA" > "$RELEASE/version.txt"
point_to "$RELEASE"

if ! server_running; then
  nohup python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT/current" \
    >"$ROOT/server.log" 2>&1 </dev/null &
  echo $! > "$PID_FILE"
fi

for _ in $(seq 1 20); do
  if [ "$(curl -fs -m 2 "$URL/version.txt" || true)" = "$SHA" ] && curl -fs -m 2 -o /dev/null "$URL/index.html"; then
    echo "Deployed ${SHA:0:7} to $URL"
    exit 0
  fi
  sleep 0.5
done

echo "Health check failed for ${SHA:0:7}" >&2
if [ -n "$PREVIOUS" ]; then point_to "$PREVIOUS"; echo "Rolled back to $(basename "$PREVIOUS")" >&2; fi
exit 1
