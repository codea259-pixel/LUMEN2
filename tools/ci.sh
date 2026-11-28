#!/usr/bin/env bash
# Every check the site has, in one run: the content build, lesson coverage, the content audit, the server's browser
# tests (accounts, parent permission, download and delete, classes, games, assessments) and the accessibility check.
# GitHub Actions runs it weekly and on every push (.github/workflows/checks.yml); you can run it yourself too.
# Needs Node 22.5+, Python 3, Playwright installed globally (npm i -g playwright) with Chromium, and axe-core
# (npm i --no-save axe-core@4.10.2). The Firebase rules tests need the emulator: see the top of tools/e2e-firebase.cjs.
set -euo pipefail
cd "$(dirname "$0")/.."

step() { echo; echo "== $1"; }
SRV=""
stop() { # stop the server this script started, and wait until the port is really free
  if [ -n "$SRV" ]; then kill "$SRV" 2>/dev/null || true; wait "$SRV" 2>/dev/null || true; SRV=""; fi
  for _ in $(seq 60); do curl -s -o /dev/null localhost:3922/ || return 0; sleep 0.5; done
  echo "port 3922 is still in use by another program"; return 1
}
serve() { # a fresh test server with an empty database for each suite
  stop
  local d; d=$(mktemp -d)
  PORT=3922 OWNER_USERNAME=owner OWNER_PASSWORD=ownerpass1234 DATA_DIR="$d" \
    node --disable-warning=ExperimentalWarning server/server.js >"$d/server.log" 2>&1 &
  SRV=$!
  for _ in $(seq 60); do
    kill -0 "$SRV" 2>/dev/null || { echo "the test server stopped:"; cat "$d/server.log"; return 1; }
    curl -s -o /dev/null localhost:3922/ && return 0; sleep 0.5
  done
  echo "the test server did not start"; cat "$d/server.log"; return 1
}
trap 'stop >/dev/null 2>&1 || true' EXIT

step "build (checks every lesson, question and test)"; python3 tools/build.py
step "every Learn skill has at least 5 lessons";         python3 tools/coverage.py
step "content audit";        serve; BASE=http://localhost:3922 node tools/audit.cjs
step "accounts, parent permission, privacy, community"; serve; node tools/e2e.cjs
step "games and membership"; serve; node tools/e2e-game.cjs
step "assessments";          serve; node tools/e2e-assess.cjs
step "accessibility (WCAG 2.2 AA rules)"; serve; node tools/a11y.cjs
echo; echo "all checks passed"
