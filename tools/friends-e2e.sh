#!/bin/sh
# Play with friends end to end in Chrome against the auth + database emulators (demo project, never live).
#   sh tools/friends-e2e.sh [outDir]     Needs Java 21 (JAVA_HOME, default ~/.local/jdk-21/Contents/Home) and Playwright.
set -e
cd "$(dirname "$0")/.."
if [ -z "$JAVA_HOME" ] && [ -d "$HOME/.local/jdk-21/Contents/Home" ]; then
  export JAVA_HOME="$HOME/.local/jdk-21/Contents/Home"
fi
[ -n "$JAVA_HOME" ] && export PATH="$JAVA_HOME/bin:$PATH"
node tools/rules/build-test-rules.mjs
npx -y firebase-tools@15 emulators:exec --config firebase/firebase.e2e.json --only auth,database --project demo-kalvi \
  "node tools/friends-e2e.mjs ${1:-.work/shots/friends}"
