// Realtime Database rules tests for Kalvi's block (kv_ch, kv_grp), run on the emulator against the stand-in shared
// rules + our block:   sh tools/rules/test-rules.sh       Plain node:test + fetch, no npm packages.
import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

const HOST = process.env.FIREBASE_DATABASE_EMULATOR_HOST || '127.0.0.1:9000';
const NS = 'demo-kalvi-default-rtdb';
const SV = { '.sv': 'timestamp' };
const DAY = 864e5;

function token(uid) {
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  return b64({ alg: 'none', typ: 'JWT' }) + '.' + b64({ sub: uid, user_id: uid, iat: now, exp: now + 3600, aud: 'demo-kalvi', iss: 'https://securetoken.google.com/demo-kalvi', firebase: { sign_in_provider: 'anonymous', identities: {} } }) + '.';
}
async function call(who, method, path, body) {
  const url = `http://${HOST}/${path}.json?ns=${NS}` + (who && who !== 'owner' ? `&auth=${token(who)}` : '');
  const headers = { 'Content-Type': 'application/json' };
  if (who === 'owner') headers.Authorization = 'Bearer owner';
  const r = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text();
  return { status: r.status, body: text ? JSON.parse(text) : null };
}
const ok = async p => { const r = await p; assert.equal(r.status, 200, JSON.stringify(r.body)); return r.body; };
const denied = async p => { const r = await p; assert.notEqual(r.status, 200, 'expected the rules to refuse this'); };

const A = 'kidA1', B = 'kidB2', C = 'kidC3', T = 'teacher9';
const CODE = 'ABCDEF', CH = `kv_ch/${CODE}`;
const Q = 'm.add10:2:123;m.make10:2:456;m.add2d:3:789;m.add10:2:11;m.make10:2:12;m.add2d:3:13;m.add10:2:14;m.make10:2:15;m.add2d:3:16;m.add10:2:17;';
const meta = (by, over = {}) => ({ by, a: 3, b: 7, s: 'maths', tp: 'add', age: 7, n: 10, q: Q, seed: 4242, created: SV, expires: Date.now() + 7 * DAY, ...over });
const res = (sc, st, over = {}) => ({ a: 1, b: 2, sc, st, lang: 'ta', at: SV, ...over });
const GC = 'ABCDEFG', G = `kv_grp/${GC}`;
const gmeta = (owner, over = {}) => ({ owner, k: 'class', b: 4, goal: 500, created: SV, ...over });
const weekNo = (ms = Date.now()) => Math.floor((ms + 3 * DAY) / (7 * DAY));
const mem = (over = {}) => ({ a: 5, b: 9, w: weekNo(), n: 20, at: SV, ...over });

beforeEach(async () => { await ok(call('owner', 'PUT', '', null)); });

// ---------------------------------------------------------------- challenges
test('signed-out visitors can do nothing', async () => {
  await denied(call(null, 'PUT', CH, { meta: meta('x') }));
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  await denied(call(null, 'GET', CH));
  await denied(call(null, 'PUT', `${CH}/res/x/0`, res(5, 1)));
});

test('a child makes a challenge; anyone signed in with the code reads it; nobody can list them', async () => {
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  const got = await ok(call(B, 'GET', CH));
  assert.equal(got.meta.q, Q); assert.equal(got.meta.by, A); assert.ok(Math.abs(got.meta.created - Date.now()) < 60000);
  await denied(call(B, 'GET', 'kv_ch'));
  await denied(call(B, 'GET', ''));
});

test('a challenge must be well formed', async () => {
  await denied(call(A, 'PUT', CH, { meta: meta(B) }));                                     // made in someone else's name
  await denied(call(A, 'PUT', 'kv_ch/ABCDEI', { meta: meta(A) }));                          // I is not in the alphabet
  await denied(call(A, 'PUT', 'kv_ch/ABCDE', { meta: meta(A) }));                           // 5 letters
  await denied(call(A, 'PUT', CH, { meta: meta(A), res: { [A]: { 0: res(10, 3) } } }));    // results at birth
  await denied(call(A, 'PUT', CH, { meta: meta(A, { n: 50 }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { q: Q.replace(/;$/, '') }) }));         // 9½ items
  await denied(call(A, 'PUT', CH, { meta: meta(A, { q: 'hello' }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { a: 24 }) }));                           // nickname word out of the list
  await denied(call(A, 'PUT', CH, { meta: meta(A, { b: 1.5 }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { s: 'english' }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { age: 11 }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { expires: Date.now() + 8 * DAY }) }));  // longer than 7 days
  await denied(call(A, 'PUT', CH, { meta: meta(A, { expires: Date.now() - 1000 }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { created: Date.now() - 99999 }) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { name: 'Anu' }) }));                    // no free text
  await denied(call(A, 'PUT', CH, { meta: meta(A), chat: 'hi' }));
});

test('a live challenge cannot be overwritten or changed, even by its maker', async () => {
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  await denied(call(B, 'PUT', CH, { meta: meta(B) }));
  await denied(call(A, 'PUT', CH, { meta: meta(A, { seed: 1 }) }));
  await denied(call(A, 'PUT', `${CH}/meta/expires`, Date.now() + 7 * DAY));
  await denied(call(A, 'PATCH', `${CH}/meta`, { seed: 7 }));
});

test('one result per player per challenge, score capped, stars from the score', async () => {
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  await ok(call(B, 'PUT', `${CH}/res/${B}/0`, res(10, 3)));
  await denied(call(B, 'PUT', `${CH}/res/${B}/0`, res(10, 3)));       // second go
  await denied(call(B, 'DELETE', `${CH}/res/${B}/0`));
  await ok(call(B, 'PUT', `${CH}/res/${B}/1`, res(7, 2)));             // a second child on the same device
  await denied(call(B, 'PUT', `${CH}/res/${B}/6`, res(7, 2)));         // only 6 children per device
  await denied(call(C, 'PUT', `${CH}/res/${B}/2`, res(7, 2)));         // in someone else's name
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(11, 3)));        // more than the questions
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(-1, 1)));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(9, 3)));         // 3 stars need 10/10
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(10, 2)));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(6, 2)));         // 2 stars need 7+
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(7, 1)));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(5, 0)));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(5, 1, { lang: 'fr' })));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(5, 1, { at: 123 })));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(5, 1, { msg: 'hello' })));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(5, 1, { a: 30 })));
  await ok(call(C, 'PUT', `${CH}/res/${C}/0`, res(6, 1)));
  const got = await ok(call(A, 'GET', CH));
  assert.deepEqual(Object.keys(got.res).sort(), [B, C].sort());
});

test('an ended challenge is closed: no reads, no results; anyone may delete it or reuse the code', async () => {
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  await ok(call(B, 'PUT', `${CH}/res/${B}/0`, res(8, 2)));
  await denied(call(C, 'DELETE', CH));                                // still live: only its maker may delete
  await ok(call('owner', 'PUT', `${CH}/meta/expires`, Date.now() - 1000));
  await denied(call(B, 'GET', CH));
  await denied(call(C, 'PUT', `${CH}/res/${C}/0`, res(8, 2)));
  await ok(call(C, 'PUT', CH, { meta: meta(C) }));                    // code reused once ended
  assert.equal((await ok(call(B, 'GET', CH))).res, undefined);
  await ok(call('owner', 'PUT', `${CH}/meta/expires`, Date.now() - 1000));
  await ok(call(A, 'DELETE', CH));
});

test('its maker may delete a live challenge', async () => {
  await ok(call(A, 'PUT', CH, { meta: meta(A) }));
  await denied(call(B, 'DELETE', CH));
  await ok(call(A, 'DELETE', CH));
});

// ---------------------------------------------------------------- groups
test('a grown-up makes a group; only members and the owner read it, anyone signed in reads its name', async () => {
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await ok(call(T, 'GET', G));
  await denied(call(A, 'GET', G));
  await denied(call(null, 'GET', `${G}/meta`));
  const m = await ok(call(A, 'GET', `${G}/meta`));
  assert.equal(m.goal, 500);
  await denied(call(A, 'GET', 'kv_grp'));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem()));
  const g = await ok(call(A, 'GET', G));
  assert.ok(g.mem[A][0]);
});

test('a group must be well formed and cannot be taken over', async () => {
  await denied(call(T, 'PUT', G, { meta: gmeta(A) }));
  await denied(call(T, 'PUT', 'kv_grp/ABCDEF', { meta: gmeta(T) }));             // group codes have 7 letters
  await denied(call(T, 'PUT', G, { meta: gmeta(T, { k: 'school' }) }));
  await denied(call(T, 'PUT', G, { meta: gmeta(T, { goal: 999 }) }));
  await denied(call(T, 'PUT', G, { meta: gmeta(T, { b: 24 }) }));
  await denied(call(T, 'PUT', G, { meta: gmeta(T, { name: 'Room 4B' }) }));
  await denied(call(T, 'PUT', G, { meta: gmeta(T), mem: { [A]: { 0: mem() } } }));
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await denied(call(A, 'PUT', G, { meta: gmeta(A) }));
  await denied(call(T, 'PUT', G, { meta: gmeta(T, { goal: 100 }) }));            // no overwrite, even by its owner
  await denied(call(T, 'PUT', `${G}/meta/k`, 'family'));
  await denied(call(T, 'PUT', `${G}/meta/owner`, A));
});

test('children join with a nickname from the word lists only', async () => {
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await denied(call(A, 'PUT', `${G}/mem/${B}/0`, mem()));                         // for someone else
  await denied(call(A, 'PUT', `${G}/mem/${A}/6`, mem()));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ a: 24 })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ nick: 'Anu' })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 301 })));               // at most 300 at a time
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ w: weekNo() + 1 })));      // not next week
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ w: weekNo() - 1 })));      // nor last week
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ at: 5 })));
  await denied(call(A, 'PUT', `kv_grp/BCDEFGH/mem/${A}/0`, mem()));               // no such group
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem()));
  await ok(call(A, 'PUT', `${G}/mem/${A}/1`, mem({ a: 0, b: 0, n: 0 })));         // a brother on the same device
});

test('weekly counts only grow, by at most 300 a write, up to 5000', async () => {
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 20 })));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 320 })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 621 })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 100 })));               // going down
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 320, b: 11 })));             // a new nickname, same count
  await ok(call('owner', 'PUT', `${G}/mem/${A}/0`, mem({ n: 4900, at: Date.now() })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 5001 })));
  // a new week starts from zero (at most 300), and the week cannot go back
  await ok(call('owner', 'PUT', `${G}/mem/${A}/0`, mem({ w: weekNo() - 1, n: 900, at: Date.now() })));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 901 })));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 40 })));
  await ok(call('owner', 'PUT', `${G}/mem/${A}/0/w`, weekNo() + 1));
  await denied(call(A, 'PUT', `${G}/mem/${A}/0`, mem({ n: 50 })));
});

test('the owner sets the goal and removes members; children only leave themselves', async () => {
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem()));
  await ok(call(B, 'PUT', `${G}/mem/${B}/0`, mem()));
  await ok(call(T, 'PUT', `${G}/meta/goal`, 1000));
  await denied(call(T, 'PUT', `${G}/meta/goal`, 750));
  await denied(call(A, 'PUT', `${G}/meta/goal`, 100));
  await denied(call(A, 'DELETE', `${G}/mem/${B}/0`));
  await ok(call(T, 'DELETE', `${G}/mem/${B}/0`));
  await denied(call(B, 'GET', G));                                                // removed: no longer reads it
  await denied(call(T, 'PUT', `${G}/mem/${B}/0`, mem()));                         // the owner cannot add children
  await ok(call(A, 'DELETE', `${G}/mem/${A}/0`));
  await denied(call(A, 'DELETE', G));
  await ok(call(T, 'DELETE', G));
});

test('members share their own challenges with the group', async () => {
  await ok(call(T, 'PUT', G, { meta: gmeta(T) }));
  await ok(call(A, 'PUT', `${G}/mem/${A}/0`, mem()));
  await ok(call(B, 'PUT', `${G}/mem/${B}/0`, mem()));
  const m = meta(A); await ok(call(A, 'PUT', CH, { meta: m }));
  const ex = (await ok(call(A, 'GET', `${CH}/meta/expires`)));
  const ref = { a: 3, b: 7, s: 'maths', tp: 'add', age: 7, ex };
  await denied(call(B, 'PUT', `${G}/ch/${CODE}`, ref));                           // not B's challenge
  await denied(call(C, 'PUT', `${G}/ch/${CODE}`, ref));                           // not a member
  await denied(call(A, 'PUT', `${G}/ch/${CODE}`, { ...ref, ex: ex + 1 }));         // expiry must match
  await denied(call(A, 'PUT', `${G}/ch/${CODE}`, { ...ref, note: 'hi' }));
  await ok(call(A, 'PUT', `${G}/ch/${CODE}`, ref));
  await denied(call(A, 'PUT', `${G}/ch/${CODE}`, ref));                           // written once
  await denied(call(B, 'DELETE', `${G}/ch/${CODE}`));
  await ok(call('owner', 'PUT', `${G}/ch/${CODE}/ex`, Date.now() - 1000));
  await ok(call(B, 'DELETE', `${G}/ch/${CODE}`));                                  // ended: any member tidies up
  await ok(call('owner', 'PUT', `${G}/ch/${CODE}`, { ...ref }));
  await ok(call(T, 'DELETE', `${G}/ch/${CODE}`));                                  // the owner removes one
});

test('other apps in the shared rules are untouched', async () => {
  await ok(call(A, 'PUT', 'otherApp/x', { owner: A }));
  await denied(call(A, 'PUT', 'anotherApp/x', 1));
  await denied(call(A, 'PUT', 'kv_other/x', 1));
});
