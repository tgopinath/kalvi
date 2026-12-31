#!/bin/sh
# Realtime Database rules tests on the emulator (demo project, never live).
# Needs Node 20+ and Java 21 (JAVA_HOME, default ~/.local/jdk-21/Contents/Home).
# KALVI_RULES=<file> tests a merged file (for example the live merge) instead of stand-in + our block.
set -e
cd "$(dirname "$0")/../.."
if [ -z "$JAVA_HOME" ] && [ -d "$HOME/.local/jdk-21/Contents/Home" ]; then
  export JAVA_HOME="$HOME/.local/jdk-21/Contents/Home"
fi
[ -n "$JAVA_HOME" ] && export PATH="$JAVA_HOME/bin:$PATH"
node tools/rules/build-test-rules.mjs
if [ -n "$KALVI_RULES" ]; then cp "$KALVI_RULES" firebase/.build/database.rules.json; fi
node --test tools/rules/rules-lib.test.mjs
npx -y firebase-tools@15 emulators:exec --config firebase/firebase.json --only database --project demo-kalvi \
  "node --test firebase/test/rules.test.mjs"
