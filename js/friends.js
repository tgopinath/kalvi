// Quests and play with friends: friend challenges and class or family groups. Kid-safe by design:
// - off until a grown-up turns it on (Grown-ups, or the sum gate on the Friends page); every online step that makes or
//   joins something asks the sum gate again;
// - no chat, no free text, no names and no photos ever leave the device: a child is a made-up nickname (two numbers that
//   point into the fixed word lists below), plus stars and question counts;
// - async: a challenge is 10 seeded questions (skill, level, seed), so every friend gets the same questions in their own
//   language, any time within 7 days. No live server.
// Transport: Firebase Realtime Database REST of gopinath-apps (kv_ch, kv_grp) with an anonymous Identity Toolkit
// sign-in, plain fetch, no SDK. Rules: firebase/kv.rules.jsonc. One GET opens a challenge with its board, one PUT saves a
// result, one GET opens a group with its board; Firestore is never used.
// Strings: English and Tamil below; the seven other languages are in js/i18n-<code>.js. Every non-English string for
// this module (Tamil included) was machine-written in December 2026 and awaits review by a native speaker.
(function () {
  I18N.add({ fr: {
    title: ['Play with friends', 'நண்பர்களுடன் விளையாடு'], eyebrow: ['Quests and play with friends', 'பணிகளும் நண்பர்களுடன் விளையாட்டும்'],
    lede: ['Friend challenges and class or family groups. No chat, no photos and no real names: everyone plays with a made-up nickname.', 'நண்பர் சவால்களும் வகுப்பு அல்லது குடும்பக் குழுக்களும். அரட்டை இல்லை, படங்கள் இல்லை, உண்மைப் பெயர்கள் இல்லை: எல்லோரும் ஒரு புனைப்பெயருடன் விளையாடுகிறார்கள்.'],
    offTitle: ['Playing online is off', 'இணைய விளையாட்டு அணைக்கப்பட்டுள்ளது'],
    offBody: ['A grown-up can turn it on. Then Kalvi shares only a made-up nickname, stars and how many questions were solved. Never a name, a photo or a message.', 'பெரியவர் இதை இயக்கலாம். அப்போது கல்வி ஒரு புனைப்பெயர், நட்சத்திரங்கள், தீர்த்த கேள்விகளின் எண்ணிக்கை மட்டுமே பகிரும். பெயர், படம், செய்தி ஒருபோதும் இல்லை.'],
    ask: ['Ask a grown-up', 'பெரியவரிடம் கேள்'], turnOn: ['Turn on', 'இயக்கு'], turnOff: ['Turn off', 'அணை'],
    gate: ['A grown-up, please', 'பெரியவர் உதவி தேவை'], gateBody: ['Solve this to go on.', 'தொடர இதைத் தீர்க்கவும்.'],
    nickLabel: ['Your nickname', 'உன் புனைப்பெயர்'], nickNew: ['Another nickname', 'வேறு புனைப்பெயர்'],
    codeLabel: ['Have a code?', 'குறியீடு இருக்கிறதா?'], codeHelp: ['6 letters open a challenge. 7 letters join a group.', '6 எழுத்துகள் ஒரு சவாலைத் திறக்கும். 7 எழுத்துகள் ஒரு குழுவில் சேர்க்கும்.'],
    badCode: ['That code did not work. Check it, or the challenge may have ended.', 'அந்தக் குறியீடு வேலை செய்யவில்லை. சரிபார், அல்லது சவால் முடிந்திருக்கலாம்.'],
    chTitle: ['Friend challenges', 'நண்பர் சவால்கள்'],
    chBody: ['Ten questions from one topic. Every friend gets the same questions, each in their own language, and can play any time in the next 7 days.', 'ஒரு தலைப்பிலிருந்து பத்து கேள்விகள். ஒவ்வொரு நண்பருக்கும் அதே கேள்விகள், அவரவர் மொழியில். அடுத்த 7 நாட்களில் எப்போது வேண்டுமானாலும் விளையாடலாம்.'],
    make: ['Make a challenge', 'சவால் உருவாக்கு'], mine: ['Your challenges', 'உன் சவால்கள்'], played: ['Challenges you played', 'நீ விளையாடிய சவால்கள்'], none: ['Nothing here yet.', 'இங்கே இன்னும் எதுவும் இல்லை.'],
    subject: ['Subject', 'பாடம்'], topic: ['Topic', 'தலைப்பு'], cls: ['Class', 'வகுப்பு'], forGroup: ['Share with a group', 'ஒரு குழுவுடன் பகிர்'], noGroup: ['No group', 'குழு இல்லை'], create: ['Make it', 'உருவாக்கு'],
    from: ['From {who}', '{who} அனுப்பியது'], daysLeft: ['Days left: {n}', 'மீதமுள்ள நாட்கள்: {n}'], ended: ['This challenge has ended.', 'இந்தச் சவால் முடிந்துவிட்டது.'],
    play: ['Play the challenge', 'சவாலை விளையாடு'], youScored: ['You got {a} of {b} right.', '{b}-இல் {a} சரி.'],
    board: ['Results', 'முடிவுகள்'], boardNone: ['No one has played yet. Share the code with a friend.', 'இன்னும் யாரும் விளையாடவில்லை. குறியீட்டை ஒரு நண்பருடன் பகிர்.'],
    share: ['Share', 'பகிர்'], copy: ['Copy link', 'இணைப்பை நகலெடு'], copied: ['Link copied', 'இணைப்பு நகலெடுக்கப்பட்டது'], code: ['Code', 'குறியீடு'],
    shareText: ['Try my Kalvi challenge. Code: {code}', 'என் கல்வி சவாலை முயன்று பார். குறியீடு: {code}'], qr: ['QR code for {code}', '{code}-க்கான QR குறியீடு'],
    saved: ['Your stars are on the board.', 'உன் நட்சத்திரங்கள் பலகையில் உள்ளன.'], offline: ['Could not reach the internet. Try again later.', 'இணையத்தை அடைய முடியவில்லை. பிறகு மீண்டும் முயல்.'],
    old: ['This challenge needs a newer Kalvi. Update the app and try again.', 'இந்தச் சவாலுக்குப் புதிய கல்வி தேவை. செயலியைப் புதுப்பித்து மீண்டும் முயல்.'],
    grpTitle: ['Groups', 'குழுக்கள்'], grpBody: ['A class or family group shares one weekly goal. Everyone helps fill the bar.', 'ஒரு வகுப்பு அல்லது குடும்பக் குழு ஒரு வாராந்திர இலக்கைப் பகிர்கிறது. எல்லோரும் சேர்ந்து பட்டையை நிரப்புகிறார்கள்.'],
    join: ['Join a group', 'குழுவில் சேர்'], joinAs: ['Join {g} as {who}?', '{g}-இல் {who} ஆகச் சேரவா?'], joined: ['You joined {g}.', 'நீ {g}-இல் சேர்ந்தாய்.'], leave: ['Leave group', 'குழுவிலிருந்து விலகு'],
    kclass: ['{w} Class', '{w} வகுப்பு'], kfamily: ['{w} Family', '{w} குடும்பம்'], kindClass: ['Class', 'வகுப்பு'], kindFamily: ['Family', 'குடும்பம்'], kind: ['Group type', 'குழு வகை'],
    goal: ['Together, solve {n} questions this week', 'இந்த வாரம் சேர்ந்து {n} கேள்விகளைத் தீர்ப்போம்'], goalOf: ['{a} of {b} questions', '{b}-இல் {a} கேள்விகள்'],
    goalDone: ['Goal reached. Well done, everyone!', 'இலக்கை அடைந்தோம். எல்லோருக்கும் பாராட்டுகள்!'], goalPick: ['Weekly goal', 'வாராந்திர இலக்கு'],
    week: ['This week', 'இந்த வாரம்'], grpCh: ['Group challenges', 'குழுச் சவால்கள்'], members: ['Children: {n}', 'குழந்தைகள்: {n}'],
    makeGrp: ['Make a group', 'குழு உருவாக்கு'], makeGrpBody: ['For a parent or teacher. Children join with the code and a made-up nickname.', 'பெற்றோர் அல்லது ஆசிரியருக்கு. குழந்தைகள் குறியீடு மற்றும் ஒரு புனைப்பெயருடன் சேருவார்கள்.'],
    nameNew: ['Another name', 'வேறு பெயர்'], grpMade: ['Group made. Share the code with the children.', 'குழு உருவானது. குறியீட்டைக் குழந்தைகளுடன் பகிருங்கள்.'],
    owner: ['Grown-up view', 'பெரியவர் பார்வை'], remove: ['Remove', 'நீக்கு'], delGrp: ['Delete group', 'குழுவை நீக்கு'], delGrpBody: ['The group and its board are removed for everyone.', 'குழுவும் அதன் பலகையும் எல்லோருக்கும் நீக்கப்படும்.'],
    setGoal: ['Change goal', 'இலக்கை மாற்று'], notMember: ['This group is only for its members.', 'இந்தக் குழு அதன் உறுப்பினர்களுக்கு மட்டும்.'],
    parentCard: ['Play with friends online', 'இணையத்தில் நண்பர்களுடன் விளையாடு'],
    parentHelp: ['Friend challenges and class or family groups. Off by default. Only a made-up nickname, stars and question counts leave this device. No names, photos or messages.', 'நண்பர் சவால்களும் வகுப்பு அல்லது குடும்பக் குழுக்களும். இயல்பாக அணைந்திருக்கும். புனைப்பெயர், நட்சத்திரங்கள், கேள்வி எண்ணிக்கை மட்டுமே இந்தச் சாதனத்தை விட்டு வெளியேறும். பெயர், படம், செய்தி இல்லை.'],
    yourGroups: ['Groups made on this device', 'இந்தச் சாதனத்தில் உருவான குழுக்கள்'], open: ['Open', 'திற'],
    questLink: ['Challenges and groups, with made-up nicknames', 'சவால்களும் குழுக்களும், புனைப்பெயர்களுடன்'],
    err: ['Something went wrong. Try again.', 'ஏதோ தவறு நடந்தது. மீண்டும் முயல்.'],
    na: [['Brave', 'துணிச்சலான'], ['Bright', 'ஒளிரும்'], ['Calm', 'அமைதியான'], ['Clever', 'புத்திசாலி'], ['Gentle', 'மென்மையான'], ['Happy', 'மகிழ்ச்சியான'], ['Jolly', 'குதூகலமான'], ['Kind', 'அன்பான'],
      ['Lucky', 'அதிர்ஷ்டமான'], ['Merry', 'உற்சாகமான'], ['Quick', 'விரைவான'], ['Quiet', 'மௌனமான'], ['Sunny', 'சூரிய'], ['Swift', 'வேகமான'], ['Wise', 'அறிவான'], ['Cheerful', 'சிரிக்கும்'],
      ['Curious', 'ஆர்வமான'], ['Daring', 'தைரியமான'], ['Eager', 'துடிப்பான'], ['Friendly', 'நட்பான'], ['Mighty', 'வலிமையான'], ['Patient', 'பொறுமையான'], ['Playful', 'விளையாட்டான'], ['Shiny', 'மின்னும்']],
    nb: [['Peacock', 'மயில்'], ['Elephant', 'யானை'], ['Tiger', 'புலி'], ['Parrot', 'கிளி'], ['Dolphin', 'டால்பின்'], ['Rabbit', 'முயல்'], ['Squirrel', 'அணில்'], ['Owl', 'ஆந்தை'],
      ['Deer', 'மான்'], ['Turtle', 'ஆமை'], ['Koel', 'குயில்'], ['Myna', 'மைனா'], ['Lotus', 'தாமரை'], ['Mango', 'மாம்பழம்'], ['Banyan', 'ஆலமரம்'], ['Panda', 'பாண்டா'],
      ['Otter', 'நீர்நாய்'], ['Lion', 'சிங்கம்'], ['Fox', 'நரி'], ['Bear', 'கரடி'], ['Butterfly', 'பட்டாம்பூச்சி'], ['Sparrow', 'சிட்டுக்குருவி'], ['Firefly', 'மின்மினி'], ['Camel', 'ஒட்டகம்']],
  } });

  // ---------------- pure logic (tested by tools/test-friends.mjs) ----------------
  const NA = 24, NB = 24, N = 10, DAY = 864e5, WEEK = 7 * DAY, LIFE = 7 * DAY, GOALS = [100, 200, 300, 500, 1000];
  const SUBJECTS = ['maths', 'science'], LANGS = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu'];
  const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ';      // no I or O, so codes are easy to read aloud
  const topicsOf = s => (s === 'maths' ? window.MATHS?.TOPICS : s === 'science' ? window.SCIENCE?.TOPICS : null) || [];
  // skills a challenge can use for a topic and class age (sorted, so the list is the same on every device)
  function skillsFor(s, tp, age) {
    const topic = topicsOf(s).find(x => x.id === tp), as = { age };
    if (!topic || AGE.topicMin(s, tp) > age) return [];
    return topic.skills.filter(id => Engine.SK[id] && id !== 'e.bee' && AGE.allowSkill(as, id)).sort();
  }
  // the 10 items of a challenge: every skill in turn (shuffled by the seed), level from the class, one seed each
  function plan({ s, tp, age, seed, n = N }) {
    const ids = skillsFor(s, tp, age); if (!ids.length) return [];
    const r = Engine.rng(seed), as = { age }, order = [];
    while (order.length < n) order.push(...r.shuffle(ids));
    return order.slice(0, n).map(id => { const sk = Engine.SK[id], [lo, hi] = AGE.range(as, sk); return { skill: id, lvl: Math.max(1, Math.min(9, Math.min(hi, Math.max(lo, AGE.startLevel(as, sk))))), seed: 1 + Math.floor(r() * 2147483646) }; });
  }
  const qStr = items => items.map(i => `${i.skill}:${i.lvl}:${i.seed};`).join('');
  const parseQ = q => (String(q || '').match(/[^;]+/g) || []).map(x => { const [skill, lvl, seed] = x.split(':'); return { skill, lvl: +lvl, seed: +seed }; });
  // stars on the board: all right 3, at least 70% 2, finishing 1 (the rules check the same sums)
  const starsFor = (sc, n) => (sc >= n ? 3 : sc * 10 >= n * 7 ? 2 : 1);
  const weekNo = (ms = Date.now()) => Math.floor((ms + 3 * DAY) / WEEK);    // weeks start Monday 00:00 UTC
  const weekCount = (p, w = weekNo()) => (p?.sessions || []).filter(x => x.at && weekNo(x.at) === w).reduce((a, x) => a + (x.n || 0), 0);
  const newCode = (len, rnd = Math.random) => Array.from({ length: len }, () => ABC[Math.floor(rnd() * ABC.length)]).join('');
  const isCode = (c, len) => new RegExp(`^[${ABC}]{${len}}$`).test(c || '');
  const nick = (a, b) => `${t('fr.na.' + a)} ${t('fr.nb.' + b)}`;
  const grpName = m => t(m.k === 'family' ? 'fr.kfamily' : 'fr.kclass', { w: t('fr.nb.' + m.b) });
  // the board, best first, then whoever played first
  function boardOf(res) {
    const rows = []; for (const [uid, slots] of Object.entries(res || {})) for (const [s, r] of Object.entries(slots || {})) rows.push({ uid, slot: +s, ...r });
    return rows.sort((x, y) => (y.st - x.st) || (y.sc - x.sc) || ((x.at || 0) - (y.at || 0)));
  }
  function weekBoard(mem, w = weekNo()) {
    const rows = []; for (const [uid, slots] of Object.entries(mem || {})) for (const [s, r] of Object.entries(slots || {})) rows.push({ uid, slot: +s, a: r.a, b: r.b, n: r.w === w ? r.n : 0 });
    return rows.sort((x, y) => y.n - x.n || x.a - y.a);
  }
  const groupTotal = (mem, w) => weekBoard(mem, w).reduce((a, r) => a + r.n, 0);

  // ---------------- device state ----------------
  const KEY = 'kalvi.online';
  const blank = () => ({ on: false, kids: {}, groups: [], mine: [], played: {}, owned: [] });
  let S = (() => { try { return { ...blank(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return blank(); } })();
  const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
  const rand = n => Math.floor(Math.random() * n);
  // a child's online identity on this device: slot 0–5 (one per child) and a nickname
  function kid(p) {
    let k = S.kids[p.id]; if (k) return k;
    const used = new Set(Object.values(S.kids).map(x => x.s)); let s = 0; while (used.has(s) && s < 5) s++;
    k = S.kids[p.id] = { s, a: rand(NA), b: rand(NB) }; persist(); return k;
  }

  // ---------------- transport: Identity Toolkit + Realtime Database REST ----------------
  const API_KEY = 'AIzaSyAAfa2HyBS5G2Jduael4xCK-Dx2QNncWms';    // public web key of gopinath-apps (same as Kolam Auth)
  const LIVE = { auth: 'https://identitytoolkit.googleapis.com/v1', token: 'https://securetoken.googleapis.com/v1', db: 'https://gopinath-apps-default-rtdb.asia-southeast1.firebasedatabase.app', ns: '' };
  // local testing only: ?emu=1 on localhost talks to the Firebase emulators (auth 9099, database 9000);
  // ?emu=<auth port>,<database port> picks other ports
  function cfg() {
    const q = new URLSearchParams(location.search), e = q.get('emu');
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && e) {
      const [ap, dp] = /^\d+,\d+$/.test(e) ? e.split(',') : ['9099', '9000'], h = 'http://127.0.0.1';
      return { auth: `${h}:${ap}/identitytoolkit.googleapis.com/v1`, token: `${h}:${ap}/securetoken.googleapis.com/v1`, db: `${h}:${dp}`, ns: q.get('ns') || 'demo-kalvi-default-rtdb' };
    }
    return LIVE;
  }
  const SV = { '.sv': 'timestamp' };
  const fail = (msg, extra) => Object.assign(new Error(msg), extra);
  async function post(url, body, form) {
    let r; try { r = await fetch(url, { method: 'POST', headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' }, body: form ? body : JSON.stringify(body) }); } catch { throw fail('offline', { offline: true }); }
    return r.ok ? r.json() : null;
  }
  let signing = null, closing = false;
  async function token() {
    if (!S.on && !closing) throw fail('off', { off: true });
    if (S.id && S.exp > Date.now() + 60000) return S.id;
    return signing ??= (async () => {
      const c = cfg();
      let j = S.rt ? await post(`${c.token}/token?key=${API_KEY}`, 'grant_type=refresh_token&refresh_token=' + encodeURIComponent(S.rt), true) : null;
      if (j) Object.assign(S, { id: j.id_token, rt: j.refresh_token, uid: j.user_id, exp: Date.now() + (+j.expires_in) * 1000 });
      else {
        j = await post(`${c.auth}/accounts:signUp?key=${API_KEY}`, { returnSecureToken: true });
        if (!j) throw fail('auth');
        if (S.uid && S.uid !== j.localId) { S.groups = []; S.mine = []; }   // a new anonymous account cannot reach the old one's data
        Object.assign(S, { id: j.idToken, rt: j.refreshToken, uid: j.localId, exp: Date.now() + (+j.expiresIn) * 1000 });
      }
      persist(); return S.id;
    })().finally(() => { signing = null; });
  }
  async function db(method, path, body) {
    const c = cfg(), tok = await token();
    let r; try { r = await fetch(`${c.db}/${path}.json?auth=${encodeURIComponent(tok)}${c.ns ? '&ns=' + c.ns : ''}`, { method, headers: body === undefined ? {} : { 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) }); }
    catch { throw fail('offline', { offline: true }); }
    if (r.status === 401 || r.status === 403) throw fail('denied', { denied: true });
    if (!r.ok) throw fail('http ' + r.status);
    return r.json();
  }
  const me = async () => { await token(); return S.uid; };

  // ---------------- actions ----------------
  async function createChallenge(p, { s, tp, age, grp }) {
    const k = kid(p), uid = await me(), seed = 1 + rand(2147483646), items = plan({ s, tp, age, seed });
    if (items.length !== N) throw fail('plan');
    const meta = { by: uid, a: k.a, b: k.b, s, tp, age, n: N, q: qStr(items), seed, created: SV, expires: Date.now() + LIFE };
    for (let i = 0; i < 4; i++) {
      const code = newCode(6);
      try { await db('PUT', `kv_ch/${code}`, { meta }); } catch (e) { if (e.denied && i < 3) continue; throw e; }   // denied: that code is taken
      S.mine.unshift({ code, pid: p.id, s, tp, age, ex: meta.expires }); S.mine = S.mine.slice(0, 30); persist();
      if (grp) await db('PUT', `kv_grp/${grp}/ch/${code}`, { a: k.a, b: k.b, s, tp, age, ex: meta.expires }).catch(() => {});
      return code;
    }
  }
  const getChallenge = code => db('GET', `kv_ch/${code}`);
  async function saveResult(p, code, sc, n) {
    const k = kid(p), uid = await me(), st = starsFor(sc, n);
    S.played[code + '|' + p.id] = { sc, n, st, at: Date.now(), sent: false }; persist();
    try { await db('PUT', `kv_ch/${code}/res/${uid}/${k.s}`, { a: k.a, b: k.b, sc, st, lang: LANGS.includes(I18N.lang) ? I18N.lang : 'en', at: SV }); }
    catch (e) { if (!e.denied) throw e; }    // denied: a result is already there (one per player)
    S.played[code + '|' + p.id].sent = true; persist(); schedulePush(0);
  }
  async function createGroup({ k, b, goal }) {
    const uid = await me();
    for (let i = 0; i < 4; i++) {
      const code = newCode(7);
      try { await db('PUT', `kv_grp/${code}`, { meta: { owner: uid, k, b, goal, created: SV } }); } catch (e) { if (e.denied && i < 3) continue; throw e; }
      S.owned.unshift({ code, k, b }); persist(); return code;
    }
  }
  const groupMeta = code => db('GET', `kv_grp/${code}/meta`);
  const getGroup = code => db('GET', `kv_grp/${code}`);
  async function joinGroup(p, code) {
    const k = kid(p), uid = await me(), w = weekNo(), n = Math.min(300, weekCount(p, w));
    await db('PUT', `kv_grp/${code}/mem/${uid}/${k.s}`, { a: k.a, b: k.b, w, n, at: SV });
    S.groups = S.groups.filter(g => !(g.code === code && g.pid === p.id)); S.groups.push({ code, pid: p.id, last: { w, n, a: k.a, b: k.b } }); persist();
  }
  async function leaveGroup(p, code) {
    const k = kid(p), uid = await me();
    await db('DELETE', `kv_grp/${code}/mem/${uid}/${k.s}`).catch(e => { if (!e.denied) throw e; });
    S.groups = S.groups.filter(g => !(g.code === code && g.pid === p.id)); persist();
  }
  // this week's solved questions for each group a child is in: only goes up within a week, at most 300 more per write
  let pushT = null, pushing = false;
  function schedulePush(ms = 4000) { if (!S.on || !S.groups.length) return; clearTimeout(pushT); pushT = setTimeout(pushAll, ms); }
  async function pushAll() {
    if (pushing) return schedulePush(); pushing = true;
    try {
      const uid = await me(), w = weekNo();
      for (const g of S.groups) {
        const p = Store.db.profiles.find(x => x.id === g.pid); if (!p) continue;
        const k = kid(p), path = `kv_grp/${g.code}/mem/${uid}/${k.s}`;
        if (!g.last) { const cur = await db('GET', path).catch(() => null); g.last = cur ? { w: cur.w, n: cur.n, a: cur.a, b: cur.b } : null; }
        const L = g.last, same = L && L.w === w, want = Math.max(weekCount(p, w), same ? L.n : 0), n = same ? Math.min(want, L.n + 300) : Math.min(want, 300);
        if (same && L.n === n && L.a === k.a && L.b === k.b) continue;
        try { await db('PUT', path, { a: k.a, b: k.b, w, n, at: SV }); g.last = { w, n, a: k.a, b: k.b }; }
        catch (e) { if (e.denied) g.last = null; else throw e; }
      }
      persist();
    } catch {} finally { pushing = false; }
  }
  if (window.Store) Store.on(() => schedulePush());

  // ---------------- UI ----------------
  const esc = s => Engine.esc(s), $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const icon = (k, cls = '') => `<img class="${cls}" src="img/icons/${k}.webp" alt="" loading="lazy" draggable="false">`;
  const NICK_ICON = { 1: 'elephant', 7: 'owl', 12: 'leaf', 13: 'mango', 14: 'seedling', 22: 'glowstar' };
  const nickIcon = b => NICK_ICON[b] || 'star';
  const back = (href, label) => `<a class="backlink" href="${href}"><svg class="k-icon"><use href="#i-back"/></svg>${label}</a>`;
  const subjTitle = s => t('subj.' + s + '.title'), topicTitle = (s, tp) => { const x = topicsOf(s).find(o => o.id === tp); return x ? t(x.title) : tp; };
  const daysLeft = ex => Math.max(0, Math.ceil((ex - Date.now()) / DAY));
  const shareBase = () => (/^https?:$/.test(location.protocol) && !window.Capacitor?.isNativePlatform?.() ? location.origin + location.pathname + location.search : 'https://kalvi-learn.vercel.app/');
  const linkFor = (kind, code) => `${shareBase()}#/friends/${kind}/${code}`;
  const loading = el => { el.innerHTML = `<p class="muted small fr-wait" aria-busy="true">…</p>`; };
  const errText = e => (e?.offline ? t('fr.offline') : e?.denied ? t('fr.badCode') : t('fr.err'));
  const meter = (a, b, label) => `<div class="mbar fr-bar" role="img" aria-label="${label}"><i style="width:${Math.max(2, Math.min(100, Math.round(a / Math.max(1, b) * 100)))}%"></i></div>`;

  let gateAt = 0;
  function gate(then) {
    if (Date.now() - Math.max(gateAt, App.parentOpen || 0) < 5 * 60 * 1000) return then();
    const a = 12 + rand(30), b = 11 + rand(30);
    App.dialog(`<h2 class="k-dialog-title">${t('fr.gate')}</h2><p class="k-dialog-body">${t('fr.gateBody')}</p><form id="frGate"><p class="fr-sum" aria-hidden="true">${a} + ${b} = ?</p><input class="k-input" id="frGateIn" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="${a} + ${b}"><p class="k-error" id="frGateErr" hidden>${t('parent.gateWrong')}</p><div class="k-dialog-actions"><button class="k-btn k-btn-outline" type="button" data-close>${t('common.cancel')}</button><button class="k-btn k-btn-primary">${t('common.open')}</button></div></form>`, d => {
      $('#frGate', d).onsubmit = e => { e.preventDefault(); if (+$('#frGateIn', d).value === a + b) { gateAt = Date.now(); App.closeDialog(); then(); } else { $('#frGateErr', d).hidden = false; $('#frGateIn', d).value = ''; } };
    });
  }
  function setOn(on) {
    if (on) { S.on = true; persist(); schedulePush(500); return; }
    const p = Store.db.profiles, gs = S.groups.slice();
    // leave every group this device is in (best effort), then forget the session; local stars stay
    closing = true; S.on = false; persist(); clearTimeout(pushT);
    Promise.all(gs.map(g => { const pr = p.find(x => x.id === g.pid); return pr ? leaveGroup(pr, g.code).catch(() => {}) : null; })).finally(() => { closing = false; S = { ...blank(), kids: S.kids, played: S.played }; persist(); });
  }

  function offPage(main) {
    main.innerHTML = `<section class="page friends">${back('#/quests', t('quests.title'))}
      <p class="eyebrow">${t('fr.eyebrow')}</p><h1>${t('fr.title')}</h1><p class="lede">${t('fr.lede')}</p>
      <article class="k-card fr-off">${icon('compass', 'fr-ic')}<div><h2>${t('fr.offTitle')}</h2><p class="muted">${t('fr.offBody')}</p><button class="k-btn k-btn-primary" id="frOn">${t('fr.ask')}</button></div></article></section>`;
    $('#frOn').onclick = () => gate(() => { setOn(true); App.route(); });
  }
  function nickCard(p) {
    const k = kid(p);
    return `<article class="k-card fr-nick">${icon(nickIcon(k.b), 'fr-ic')}<div><p class="eyebrow">${t('fr.nickLabel')}</p><p class="fr-nickname">${esc(nick(k.a, k.b))}</p></div><button class="k-btn k-btn-outline pill k-btn-sm" id="frNick">${t('fr.nickNew')}</button></article>`;
  }
  function hub(main) {
    const p = Store.current(), mine = S.mine.filter(c => c.pid === p.id && c.ex > Date.now()), played = Object.entries(S.played).filter(([k]) => k.endsWith('|' + p.id)).sort((x, y) => y[1].at - x[1].at).slice(0, 8);
    const groups = S.groups.filter(g => g.pid === p.id);
    main.innerHTML = `<section class="page friends">${back('#/quests', t('quests.title'))}
      <p class="eyebrow">${t('fr.eyebrow')}</p><h1>${t('fr.title')}</h1><p class="lede">${t('fr.lede')}</p>
      ${nickCard(p)}
      <form class="k-card fr-code" id="frCode"><label for="frCodeIn"><b>${t('fr.codeLabel')}</b></label><div class="fr-coderow"><input class="k-input" id="frCodeIn" maxlength="7" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-describedby="frCodeHelp"><button class="k-btn k-btn-primary">${t('fr.open')}</button></div><p class="small muted" id="frCodeHelp">${t('fr.codeHelp')}</p><p class="k-error" id="frCodeErr" role="alert" hidden></p></form>
      <h2 class="section">${t('fr.chTitle')}</h2><p class="muted">${t('fr.chBody')}</p>
      <p><a class="k-btn k-btn-primary" href="#/friends/new">${icon('trophy', 'fr-btnic')}${t('fr.make')}</a></p>
      <h3 class="fr-h3">${t('fr.mine')}</h3>${mine.length ? `<ul class="fr-list">${mine.map(c => `<li><a href="#/friends/c/${c.code}"><span class="fr-codechip">${c.code}</span><span><b>${esc(topicTitle(c.s, c.tp))}</b><small>${subjTitle(c.s)} · ${AGE.cls(c.age)} · ${t('fr.daysLeft', { n: daysLeft(c.ex) })}</small></span></a></li>`).join('')}</ul>` : `<p class="muted small">${t('fr.none')}</p>`}
      <h3 class="fr-h3">${t('fr.played')}</h3>${played.length ? `<ul class="fr-list">${played.map(([k, r]) => `<li><a href="#/friends/c/${k.split('|')[0]}"><span class="fr-codechip">${k.split('|')[0]}</span><span><b>${t('fr.youScored', { a: r.sc, b: r.n })}</b>${PLAY.starRow(r.st)}</span></a></li>`).join('')}</ul>` : `<p class="muted small">${t('fr.none')}</p>`}
      <h2 class="section">${t('fr.grpTitle')}</h2><p class="muted">${t('fr.grpBody')}</p>
      <ul class="fr-list" id="frGroups">${groups.map(g => `<li data-g="${g.code}"><a href="#/friends/g/${g.code}"><span class="fr-codechip">${g.code}</span><span><b class="fr-gname">${g.name ? esc(g.name) : g.code}</b><span class="fr-gprog"></span></span></a></li>`).join('')}</ul>
      ${groups.length ? '' : `<p class="muted small">${t('fr.none')}</p>`}
      <p class="row-actions" style="justify-content:flex-start"><a class="k-btn k-btn-outline pill" href="#/friends/newgroup">${t('fr.makeGrp')}</a></p>
    </section>`;
    $('#frNick').onclick = () => { const k = kid(p); k.a = rand(NA); k.b = rand(NB); persist(); schedulePush(1000); hub(main); };
    $('#frCode').onsubmit = e => { e.preventDefault(); const c = $('#frCodeIn').value.trim().toUpperCase().replace(/[^A-Z]/g, ''), er = $('#frCodeErr');
      if (isCode(c, 6)) location.hash = '#/friends/c/' + c; else if (isCode(c, 7)) location.hash = '#/friends/g/' + c; else { er.textContent = t('fr.badCode'); er.hidden = false; } };
    // fill in group names and this week's bar (one read per group)
    groups.forEach(g => getGroup(g.code).then(G => {
      const li = $(`#frGroups [data-g="${g.code}"]`); if (!li || !G?.meta) return;
      g.name = grpName(G.meta); persist(); const tot = groupTotal(G.mem, weekNo());
      $('.fr-gname', li).textContent = g.name; $('.fr-gprog', li).innerHTML = `<small>${t('fr.goalOf', { a: tot, b: G.meta.goal })}</small>${meter(tot, G.meta.goal, t('fr.goalOf', { a: tot, b: G.meta.goal }))}`;
    }).catch(e => { if (e.denied) { S.groups = S.groups.filter(x => x !== g); persist(); $(`#frGroups [data-g="${g.code}"]`)?.remove(); } }));
    // tidy up: delete this child's challenges that have ended
    S.mine.filter(c => c.ex <= Date.now()).forEach(c => db('DELETE', `kv_ch/${c.code}`).catch(() => {}));
    S.mine = S.mine.filter(c => c.ex > Date.now() - DAY); persist();
  }

  function sharePanel(kind, code) {
    const url = linkFor(kind, code);
    return `<div class="fr-share"><div class="fr-qr">${window.QR ? QR.svg(url, { px: 168, label: t('fr.qr', { code }) }) : ''}</div><div class="fr-sharebody"><p class="eyebrow">${t('fr.code')}</p><p class="fr-bigcode" aria-label="${code.split('').join(' ')}">${code}</p>
      <div class="row-actions" style="justify-content:flex-start"><button class="k-btn k-btn-primary pill" data-share="${kind}:${code}">${t('fr.share')}</button><button class="k-btn k-btn-outline pill" data-copy="${kind}:${code}">${t('fr.copy')}</button></div></div></div>`;
  }
  function bindShare(el) {
    $$('[data-share]', el).forEach(b => b.onclick = async () => { const [kind, code] = b.dataset.share.split(':'), url = linkFor(kind, code);
      if (navigator.share) { try { await navigator.share({ title: t('app.name'), text: t('fr.shareText', { code }), url }); return; } catch (e) { if (e?.name === 'AbortError') return; } }
      copy(url); });
    $$('[data-copy]', el).forEach(b => b.onclick = () => { const [kind, code] = b.dataset.copy.split(':'); copy(linkFor(kind, code)); });
  }
  function copy(text) { (navigator.clipboard?.writeText(text) || Promise.reject()).then(() => App.toast(t('fr.copied'))).catch(() => App.toast(esc(text))); }

  function challengePage(main, code) {
    const p = Store.current();
    main.innerHTML = `<section class="page friends">${back('#/friends', t('fr.title'))}<div id="frCh"></div></section>`;
    const box = $('#frCh'); loading(box);
    if (!isCode(code, 6)) { box.innerHTML = `<p class="k-error">${t('fr.badCode')}</p>`; return; }
    getChallenge(code).then(C => {
      if (!C?.meta) { box.innerHTML = `<p class="k-error">${t('fr.badCode')}</p>`; return; }
      const m = C.meta, mineK = kid(p), rows = boardOf(C.res), myRow = rows.find(r => r.uid === S.uid && r.slot === mineK.s), local = S.played[code + '|' + p.id];
      const items = parseQ(m.q), canPlay = items.length === m.n && items.every(i => Engine.SK[i.skill]);
      if (local && !local.sent && !myRow) saveResult(p, code, local.sc, local.n).catch(() => {});   // a result saved while offline
      const done = myRow || local;
      box.innerHTML = `<p class="eyebrow">${subjTitle(m.s)} · ${AGE.cls(m.age)}</p><h1>${esc(topicTitle(m.s, m.tp))}</h1>
        <p class="lede">${t('fr.from', { who: `<b>${esc(nick(m.a, m.b))}</b>` })} · ${t('common.questions', { n: m.n })} · ${t('fr.daysLeft', { n: daysLeft(m.expires) })}</p>
        ${done ? `<article class="k-card fr-done">${PLAY.starRow(done.st)}<p><b>${t('fr.youScored', { a: done.sc, b: m.n })}</b></p><p class="small muted">${t('fr.saved')}</p></article>`
          : canPlay ? `<p><button class="k-btn k-btn-primary k-btn-lg" id="frPlay">${t('fr.play')}</button></p>` : `<p class="k-error">${t('fr.old')}</p>`}
        <h2 class="section">${t('fr.board')}</h2>
        ${rows.length ? `<ol class="fr-board">${rows.map(r => `<li ${r.uid === S.uid && r.slot === mineK.s ? 'aria-current="true"' : ''}>${icon(nickIcon(r.b), 'fr-ic sm')}<span class="fr-who">${esc(nick(r.a, r.b))}${r.uid === S.uid && r.slot === mineK.s ? ` · ${t('quests.you')}` : ''}</span>${PLAY.starRow(r.st)}</li>`).join('')}</ol>` : `<p class="muted">${t('fr.boardNone')}</p>`}
        <h2 class="section">${t('fr.share')}</h2>${sharePanel('c', code)}`;
      bindShare(box);
      const pb = $('#frPlay'); if (pb) pb.onclick = () => Engine.start({ items, title: topicTitle(m.s, m.tp), mode: 'friend', subject: m.s, topic: m.tp, as: { age: m.age }, back: '#/friends/c/' + code, again: () => { location.hash = '#/friends/c/' + code; },
        onDone: ({ n, right }) => { if (n === m.n) saveResult(Store.current(), code, right, m.n).catch(e => App.toast(errText(e))); } });
    }).catch(e => { box.innerHTML = `<p class="k-error" role="alert">${errText(e)}</p><p><button class="k-btn k-btn-outline pill" id="frRetry">${t('common.tryAgain')}</button></p>`; $('#frRetry').onclick = () => challengePage(main, code); });
  }

  function newChallenge(main, grp) {
    const p = Store.current(), groups = S.groups.filter(g => g.pid === p.id);
    const st = { s: 'maths', age: AGE.clamp(p.age), tp: null, grp: grp && groups.some(g => g.code === grp) ? grp : '' };
    const draw = () => {
      const tps = topicsOf(st.s).filter(tp => skillsFor(st.s, tp.id, st.age).length); if (!tps.some(x => x.id === st.tp)) st.tp = tps[0]?.id || null;
      main.innerHTML = `<section class="page friends fr-new">${back('#/friends', t('fr.title'))}<p class="eyebrow">${t('fr.chTitle')}</p><h1>${t('fr.make')}</h1><p class="lede">${t('fr.chBody')}</p>
        <p class="eyebrow">${t('fr.subject')}</p><div class="seg" role="group" aria-label="${t('fr.subject')}">${SUBJECTS.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === st.s}">${subjTitle(s)}</button>`).join('')}</div>
        <p class="eyebrow"><label for="frCls">${t('fr.cls')}</label></p><select class="k-input fr-select" id="frCls">${[3, 4, 5, 6, 7, 8, 9, 10].map(a => `<option value="${a}" ${a === st.age ? 'selected' : ''}>${AGE.cls(a)}</option>`).join('')}</select>
        <p class="eyebrow">${t('fr.topic')}</p><div class="chips fr-topics" role="group" aria-label="${t('fr.topic')}">${tps.map(tp => `<button type="button" class="k-btn k-btn-outline pill k-btn-sm" data-tp="${tp.id}" aria-pressed="${tp.id === st.tp}">${t(tp.title)}</button>`).join('')}</div>
        ${groups.length ? `<p class="eyebrow"><label for="frGrp">${t('fr.forGroup')}</label></p><select class="k-input fr-select" id="frGrp"><option value="">${t('fr.noGroup')}</option>${groups.map(g => `<option value="${g.code}" ${g.code === st.grp ? 'selected' : ''}>${esc(g.name || g.code)}</option>`).join('')}</select>` : ''}
        <p class="k-error" id="frNewErr" role="alert" hidden></p>
        <p><button class="k-btn k-btn-primary k-btn-lg" id="frCreate" ${st.tp ? '' : 'disabled'}>${t('fr.create')}</button></p></section>`;
      $$('[data-s]').forEach(b => b.onclick = () => { st.s = b.dataset.s; draw(); });
      $$('[data-tp]').forEach(b => b.onclick = () => { st.tp = b.dataset.tp; draw(); });
      $('#frCls').onchange = e => { st.age = +e.target.value; draw(); };
      $('#frGrp') && ($('#frGrp').onchange = e => { st.grp = e.target.value; });
      $('#frCreate').onclick = () => gate(async () => {
        const btn = $('#frCreate'); btn.disabled = true;
        try { const code = await createChallenge(p, { s: st.s, tp: st.tp, age: st.age, grp: st.grp }); location.hash = '#/friends/c/' + code; }
        catch (e) { btn.disabled = false; const er = $('#frNewErr'); er.textContent = errText(e); er.hidden = false; }
      });
    };
    draw();
  }

  function newGroup(main) {
    const st = { k: 'class', b: rand(NB), goal: 500 };
    const draw = () => {
      main.innerHTML = `<section class="page friends fr-new">${back('#/friends', t('fr.title'))}<p class="eyebrow">${t('fr.owner')}</p><h1>${t('fr.makeGrp')}</h1><p class="lede">${t('fr.makeGrpBody')}</p>
        <p class="eyebrow">${t('fr.kind')}</p><div class="seg" role="group" aria-label="${t('fr.kind')}"><button type="button" data-k="class" aria-pressed="${st.k === 'class'}">${t('fr.kindClass')}</button><button type="button" data-k="family" aria-pressed="${st.k === 'family'}">${t('fr.kindFamily')}</button></div>
        <article class="k-card fr-nick">${icon(nickIcon(st.b), 'fr-ic')}<div><p class="fr-nickname">${esc(grpName(st))}</p></div><button class="k-btn k-btn-outline pill k-btn-sm" id="frName">${t('fr.nameNew')}</button></article>
        <p class="eyebrow"><label for="frGoal">${t('fr.goalPick')}</label></p><select class="k-input fr-select" id="frGoal">${GOALS.map(g => `<option value="${g}" ${g === st.goal ? 'selected' : ''}>${t('common.questions', { n: g })}</option>`).join('')}</select>
        <p class="k-error" id="frNewErr" role="alert" hidden></p>
        <p><button class="k-btn k-btn-primary k-btn-lg" id="frMakeGrp">${t('fr.makeGrp')}</button></p></section>`;
      $$('[data-k]').forEach(b => b.onclick = () => { st.k = b.dataset.k; draw(); });
      $('#frName').onclick = () => { st.b = rand(NB); draw(); };
      $('#frGoal').onchange = e => { st.goal = +e.target.value; };
      $('#frMakeGrp').onclick = async () => { const btn = $('#frMakeGrp'); btn.disabled = true;
        try { const code = await createGroup(st); App.toast(t('fr.grpMade')); location.hash = '#/friends/g/' + code; }
        catch (e) { btn.disabled = false; const er = $('#frNewErr'); er.textContent = errText(e); er.hidden = false; } };
    };
    main.innerHTML = `<section class="page friends">${back('#/friends', t('fr.title'))}<h1>${t('fr.makeGrp')}</h1></section>`;
    gate(draw);
  }

  function groupPage(main, code) {
    const p = Store.current();
    main.innerHTML = `<section class="page friends">${back('#/friends', t('fr.title'))}<div id="frGrp"></div></section>`;
    const box = $('#frGrp'); loading(box);
    if (!isCode(code, 7)) { box.innerHTML = `<p class="k-error">${t('fr.badCode')}</p>`; return; }
    getGroup(code).then(G => drawGroup(box, p, code, G)).catch(e => {
      if (!e.denied) { box.innerHTML = `<p class="k-error" role="alert">${errText(e)}</p>`; return; }
      // not a member yet: show the group's name and offer to join (with the grown-up gate)
      groupMeta(code).then(m => {
        if (!m) { box.innerHTML = `<p class="k-error">${t('fr.badCode')}</p>`; return; }
        const k = kid(p);
        box.innerHTML = `<p class="eyebrow">${t('fr.grpTitle')} · ${code}</p><h1>${esc(grpName(m))}</h1><p class="lede">${t('fr.goal', { n: m.goal })}</p>
          <article class="k-card fr-join">${icon(nickIcon(k.b), 'fr-ic')}<div><p>${t('fr.joinAs', { g: `<b>${esc(grpName(m))}</b>`, who: `<b>${esc(nick(k.a, k.b))}</b>` })}</p><button class="k-btn k-btn-primary" id="frJoin">${t('fr.join')}</button></div></article><p class="k-error" id="frJoinErr" role="alert" hidden></p>`;
        $('#frJoin').onclick = () => gate(async () => { try { await joinGroup(p, code); App.toast(t('fr.joined', { g: esc(grpName(m)) })); groupPage(main, code); } catch (er) { const x = $('#frJoinErr'); x.textContent = errText(er); x.hidden = false; } });
      }).catch(er => { box.innerHTML = `<p class="k-error" role="alert">${errText(er)}</p>`; });
    });
  }
  function drawGroup(box, p, code, G) {
    if (!G?.meta) { box.innerHTML = `<p class="k-error">${t('fr.badCode')}</p>`; return; }
    const m = G.meta, w = weekNo(), rows = weekBoard(G.mem, w), tot = rows.reduce((a, r) => a + r.n, 0), k = kid(p), owner = m.owner === S.uid;
    const member = !!G.mem?.[S.uid]?.[k.s], name = grpName(m);
    const g = S.groups.find(x => x.code === code && x.pid === p.id); if (g) { g.name = name; persist(); }
    const chs = Object.entries(G.ch || {}).filter(([, c]) => c.ex > Date.now()).sort((a, b) => b[1].ex - a[1].ex);
    box.innerHTML = `<p class="eyebrow">${t('fr.grpTitle')} · ${code}</p><h1>${esc(name)}</h1>
      <article class="k-card fr-goal">${icon('trophy', 'fr-ic')}<div><p class="eyebrow">${t('fr.week')}</p><h2>${t('fr.goal', { n: m.goal })}</h2>${meter(tot, m.goal, t('fr.goalOf', { a: tot, b: m.goal }))}<p class="small"><b>${t('fr.goalOf', { a: tot, b: m.goal })}</b>${tot >= m.goal ? ` · ${t('fr.goalDone')}` : ''}</p></div></article>
      <h2 class="section">${t('fr.week')}</h2><p class="small muted">${t('fr.members', { n: rows.length })}</p>
      ${rows.length ? `<ol class="fr-board">${rows.map(r => { const you = r.uid === S.uid && r.slot === k.s; return `<li ${you ? 'aria-current="true"' : ''}>${icon(nickIcon(r.b), 'fr-ic sm')}<span class="fr-who">${esc(nick(r.a, r.b))}${you ? ` · ${t('quests.you')}` : ''}</span><span class="fr-n">${t('common.questions', { n: r.n })}</span>${owner ? `<button class="k-btn k-btn-ghost k-btn-sm" data-rm="${r.uid}/${r.slot}">${t('fr.remove')}</button>` : ''}</li>`; }).join('')}</ol>` : `<p class="muted">${t('fr.none')}</p>`}
      <h2 class="section">${t('fr.grpCh')}</h2>
      ${chs.length ? `<ul class="fr-list">${chs.map(([c, x]) => { const mine = S.played[c + '|' + p.id]; return `<li><a href="#/friends/c/${c}"><span class="fr-codechip">${c}</span><span><b>${esc(topicTitle(x.s, x.tp))}</b><small>${t('fr.from', { who: esc(nick(x.a, x.b)) })} · ${t('fr.daysLeft', { n: daysLeft(x.ex) })}</small>${mine ? PLAY.starRow(mine.st) : ''}</span></a></li>`; }).join('')}</ul>` : `<p class="muted small">${t('fr.none')}</p>`}
      ${member ? `<p class="row-actions" style="justify-content:flex-start"><a class="k-btn k-btn-primary" href="#/friends/new/${code}">${t('fr.make')}</a><button class="k-btn k-btn-ghost" id="frLeave">${t('fr.leave')}</button></p>` : ''}
      ${owner ? `<h2 class="section">${t('fr.owner')}</h2>${sharePanel('g', code)}
        <article class="k-card"><p class="eyebrow"><label for="frGoal">${t('fr.goalPick')}</label></p><div class="fr-coderow"><select class="k-input fr-select" id="frGoal">${GOALS.map(x => `<option value="${x}" ${x === m.goal ? 'selected' : ''}>${t('common.questions', { n: x })}</option>`).join('')}</select><button class="k-btn k-btn-outline pill" id="frSetGoal">${t('fr.setGoal')}</button></div></article>
        <p><button class="k-btn k-btn-ghost" id="frDelGrp">${t('fr.delGrp')}</button></p>` : ''}`;
    bindShare(box);
    const again = () => groupPage(document.getElementById('main'), code);
    $('#frLeave') && ($('#frLeave').onclick = () => leaveGroup(p, code).then(() => { location.hash = '#/friends'; }).catch(e => App.toast(errText(e))));
    $$('[data-rm]', box).forEach(b => b.onclick = () => gate(() => db('DELETE', `kv_grp/${code}/mem/${b.dataset.rm}`).then(again).catch(e => App.toast(errText(e)))));
    $('#frSetGoal') && ($('#frSetGoal').onclick = () => gate(() => db('PUT', `kv_grp/${code}/meta/goal`, +$('#frGoal').value).then(again).catch(e => App.toast(errText(e)))));
    $('#frDelGrp') && ($('#frDelGrp').onclick = () => gate(() => App.dialog(`<h2 class="k-dialog-title">${t('fr.delGrp')}</h2><p class="k-dialog-body">${t('fr.delGrpBody')}</p><div class="k-dialog-actions"><button class="k-btn k-btn-outline" data-close>${t('common.cancel')}</button><button class="k-btn k-btn-danger" id="frDelYes">${t('common.delete')}</button></div>`,
      d => { $('#frDelYes', d).onclick = () => db('DELETE', `kv_grp/${code}`).then(() => { S.owned = S.owned.filter(x => x.code !== code); S.groups = S.groups.filter(x => x.code !== code); persist(); App.closeDialog(); location.hash = '#/friends'; }).catch(e => App.toast(errText(e))); })));
  }

  function render(main, parts) {
    if (!S.on) return offPage(main);
    const [, sub, code] = parts;
    if (!sub) return hub(main);
    if (sub === 'c') return challengePage(main, (code || '').toUpperCase());
    if (sub === 'g') return groupPage(main, (code || '').toUpperCase());
    if (sub === 'new') return newChallenge(main, code);
    if (sub === 'newgroup') return newGroup(main);
    hub(main);
  }
  // Grown-ups card: the on/off switch and groups made on this device
  function parentCard(el) {
    el.innerHTML = `<label class="k-switch"><span><b>${t('fr.parentCard')}</b><br><span class="small muted">${t('fr.parentHelp')}</span></span><input type="checkbox" id="frOnSw" ${S.on ? 'checked' : ''}></label>
      ${S.on ? `<p class="row-actions" style="justify-content:flex-start"><a class="k-btn k-btn-outline pill" href="#/friends">${t('fr.title')}</a><a class="k-btn k-btn-outline pill" href="#/friends/newgroup">${t('fr.makeGrp')}</a></p>
        ${S.owned.length ? `<p class="eyebrow">${t('fr.yourGroups')}</p><ul class="fr-list">${S.owned.map(g => `<li><a href="#/friends/g/${g.code}"><span class="fr-codechip">${g.code}</span><span><b>${esc(grpName(g))}</b></span></a></li>`).join('')}</ul>` : ''}` : ''}`;
    $('#frOnSw', el).onchange = e => { setOn(e.target.checked); setTimeout(() => parentCard(el), 50); };
  }
  function questCard() {
    return `<a class="continuecard questcard fr-questcard" href="#/friends">${icon('compass')}<span><span class="eyebrow">${t('fr.eyebrow')}</span><b>${t('fr.title')}</b><span class="small muted">${t('fr.questLink')}</span></span></a>`;
  }
  if (window.ROUTES) ROUTES.friends = { render };
  window.FRIENDS = { plan, qStr, parseQ, starsFor, weekNo, weekCount, newCode, isCode, boardOf, weekBoard, groupTotal, skillsFor, topicsOf, nick, grpName, kid, parentCard, questCard, NA, NB, N, GOALS, SUBJECTS, get state() { return S; } };
})();
