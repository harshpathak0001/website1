#!/usr/bin/env bash
set -euo pipefail

if curl -sf http://127.0.0.1:8000/ >/dev/null 2>&1; then
  exit 0
fi

nohup python3 -m http.server 8000 --bind 0.0.0.0 >/tmp/http-server.log 2>&1 &

for _ in $(seq 1 15); do
  if curl -sf http://127.0.0.1:8000/ >/dev/null 2>&1; then
    exit 0
  fi
  sleep 1
done

echo "HTTP server failed to start on port 8000" >&2
exit 1
