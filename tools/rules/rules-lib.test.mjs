// Tests for the rules splicer (no emulator needed): node --test tools/rules/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splice, parseRules, BEGIN, END } from './rules-lib.mjs';

const live = `{
  // shared rules
  "rules": {
    "mactalk": { ".read": "auth != null" }, // trailing comment
    "bp_rooms": {
      "$room": { ".write": "auth != null" }
    }
  }
}
`;

test('inserts our block and leaves every other byte alone', () => {
  const m = splice(live);
  assert.ok(m.includes(BEGIN) && m.includes(END));
  assert.deepEqual(Object.keys(parseRules(m).rules), ['kv_ch', 'kv_grp', 'mactalk', 'bp_rooms']);
  const outside = m.slice(0, m.indexOf('    ' + BEGIN)) + m.slice(m.indexOf(END) + END.length).replace(/^,/, '');
  assert.equal(outside.replace(/\n/g, ''), live.replace(/\n/g, ''));
});

test('a second merge replaces the block in place (no duplicate)', () => {
  const once = splice(live), twice = splice(once);
  assert.equal(twice, once);
  assert.equal(twice.split(BEGIN).length, 2);
});

test('works when Kalvi is the only app (no trailing comma)', () => {
  assert.deepEqual(Object.keys(parseRules(splice('{ "rules": { } }')).rules), ['kv_ch', 'kv_grp']);
});

test('an old block is swapped for the new one', () => {
  const old = live.replace('"rules": {', `"rules": {\n    ${BEGIN}\n    "kv_ch": { ".read": true },\n    ${END}`);
  const m = splice(old);
  assert.equal(parseRules(m).rules.kv_ch['.read'], undefined);
  assert.ok(parseRules(m).rules.kv_grp);
  assert.deepEqual(parseRules(m).rules.mactalk, parseRules(live).rules.mactalk);
});

test('refuses a base without a rules object', () => {
  assert.throws(() => splice('{ "nope": {} }'));
});
