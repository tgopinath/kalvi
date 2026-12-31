// Weekly quests, a family board for children on this device, and the class path (Pre-KG to Class 5).
// Everything is worked out from data Kalvi already keeps on the device; nothing leaves it.
(function () {
  I18N.add({ quests: {
    title: ['Weekly quests', 'வாராந்திரப் பணிகள்'], eyebrow: ['This week', 'இந்த வாரம்'],
    lede: ['Three small goals each week. Finish all three to earn a quest medal.', 'ஒவ்வொரு வாரமும் மூன்று சிறு இலக்குகள். மூன்றையும் முடித்தால் ஒரு பணிப் பதக்கம் கிடைக்கும்.'],
    card: ['{a} of {b} quests done', '{b}-இல் {a} பணிகள் முடிந்தன'], open: ['See quests', 'பணிகளைப் பார்'],
    days: ['Practise on {n} different days', '{n} வெவ்வேறு நாட்களில் பயிற்சி செய்'],
    rounds: ['Finish {n} rounds', '{n} சுற்றுகளை முடி'],
    story: ['Read a new story to the end', 'ஒரு புதிய கதையை முழுவதும் படி'],
    review: ['Do one review round', 'ஒரு மீள்பார்வைச் சுற்றைச் செய்'],
    stars: ['Earn {n} new topic stars', '{n} புதிய தலைப்பு நட்சத்திரங்களைப் பெறு'],
    subjects: ['Practise Maths, English and Science', 'கணிதம், ஆங்கிலம், அறிவியல் மூன்றிலும் பயிற்சி செய்'],
    game: ['Play two different games', 'இரண்டு வெவ்வேறு விளையாட்டுகளை விளையாடு'],
    of: ['{a} of {b}', '{b}-இல் {a}'], done: ['Done', 'முடிந்தது'],
    medal: ['Quest medal earned', 'பணிப் பதக்கம் கிடைத்தது'], medals: ['Quest medals: {n}', 'பணிப் பதக்கங்கள்: {n}'],
    resets: ['New quests every Monday.', 'ஒவ்வொரு திங்கள்கிழமையும் புதிய பணிகள்.'],
    family: ['Family board', 'குடும்பப் பலகை'], familyBody: ['Children on this device, this week. Everyone can finish, so cheer each other on.', 'இந்தச் சாதனத்தில் உள்ள குழந்தைகள், இந்த வாரம். எல்லோரும் முடிக்கலாம், ஒருவரையொருவர் ஊக்குவியுங்கள்.'],
    familyOne: ['Add a brother, sister or friend in Grown-ups to see them here.', 'சகோதரன், சகோதரி அல்லது நண்பரை பெரியவர் பகுதியில் சேர்த்தால் இங்கே தெரிவார்கள்.'],
    you: ['You', 'நீ'],
  }, cpath: {
    title: ['Class path', 'வகுப்புப் பாதை'], eyebrow: ['Pre-KG to Class 5', 'முன் மழலையர் முதல் 5-ஆம் வகுப்பு வரை'],
    lede: ['What opens at each class. Kalvi uses the child’s age to pick the class, the same way Tamil Nadu schools do.', 'ஒவ்வொரு வகுப்பிலும் என்ன திறக்கும். தமிழ்நாட்டுப் பள்ளிகளைப் போலவே, குழந்தையின் வயதை வைத்து கல்வி வகுப்பைத் தேர்கிறது.'],
    age: ['Age {n}', '{n} வயது'], here: ['{name} is here', '{name} இங்கே'], nothing: ['Keeps building on earlier topics, with harder levels.', 'முந்தைய தலைப்புகளையே கடினமான நிலைகளில் தொடர்கிறது.'],
    games: ['Games', 'விளையாட்டுகள்'], note: ['Every topic gets harder by level inside it, so a child keeps growing within a class.', 'ஒவ்வொரு தலைப்பும் உள்ளேயே நிலைவாரியாகக் கடினமாகும்; அதனால் ஒரே வகுப்பிலும் குழந்தை வளர்ந்துகொண்டே இருக்கும்.'],
    link: ['Class path', 'வகுப்புப் பாதை'], yourClass: ['Class: {c}', 'வகுப்பு: {c}'],
  } });
  const esc = Engine.esc;
  const GAME_MODES = ['memory', 'coding', 'lab', 'typing', 'video', 'clip', 'story', 'bee', 'mq', 'eq', 'puzzle', 'game'];
  // Monday of the current week as YYYY-MM-DD
  function weekKey(d = new Date()) { const x = new Date(d); x.setHours(0, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return Store.today(x); }
  const inWeek = (iso, wk) => iso >= wk && iso < Store.addDays(wk, 7);
  const storiesDone = p => Object.values(p.extras?.stories?.r || {}).filter(r => r.done).length;
  const totalStars = p => Object.values(App.SUBJ).reduce((a, s) => a + s.topics.reduce((b, tp) => b + PLAY.starsFor(p, tp), 0), 0);
  function state(p) {
    p.extras ??= {}; const q = (p.extras.quests ??= { medals: 0 }), wk = weekKey();
    if (q.wk !== wk) { q.wk = wk; q.base = { stories: storiesDone(p), stars: totalStars(p) }; q.got = false; Store.save(); }
    return q;
  }
  // three quests: two steady ones by age, one that rotates by week number
  function list(p) {
    const q = state(p), wk = q.wk, young = AGE.clamp(p.age) <= 6;
    const ses = p.sessions.filter(s => s.date && inWeek(s.date, wk));
    const days = Object.keys(p.days || {}).filter(d => inWeek(d, wk)).length;
    const nd = young ? 3 : 4, nr = young ? 4 : 6;
    const rot = [
      { id: 'story', text: t('quests.story'), have: Math.max(0, storiesDone(p) - q.base.stories), need: 1 },
      { id: 'review', text: t('quests.review'), have: ses.filter(s => s.mode === 'review').length, need: 1 },
      { id: 'stars', text: t('quests.stars', { n: 2 }), have: Math.max(0, totalStars(p) - q.base.stars), need: 2 },
      { id: 'subjects', text: t('quests.subjects'), have: ['maths', 'english', 'science'].filter(s => ses.some(x => x.subject === s)).length, need: 3 },
      { id: 'game', text: t('quests.game'), have: new Set(ses.filter(s => GAME_MODES.includes(s.mode) || (s.topic && !s.mode)).map(s => s.topic)).size, need: 2 },
    ];
    const n = Math.round(new Date(wk + 'T00:00:00').getTime() / 6048e5);
    return [
      { id: 'days', text: t('quests.days', { n: nd }), have: days, need: nd },
      { id: 'rounds', text: t('quests.rounds', { n: nr }), have: ses.length, need: nr },
      rot[((n % rot.length) + rot.length) % rot.length],
    ].map(x => ({ ...x, have: Math.min(x.have, x.need), ok: x.have >= x.need }));
  }
  // call after any change: awards the medal once per week
  function check(p) {
    if (!p) return false; const q = state(p), l = list(p);
    if (!q.got && l.every(x => x.ok)) { q.got = true; q.medals = (q.medals || 0) + 1; Store.save(); App.toast(t('quests.medal')); PLAY.sfx?.('levelup'); return true; }
    return false;
  }
  const meter = (a, b) => `<div class="mbar" role="img" aria-label="${t('quests.of', { a, b })}"><i style="width:${Math.max(2, Math.round(a / b * 100))}%"></i></div>`;
  function card(p) {
    const l = list(p), d = l.filter(x => x.ok).length;
    return `<a class="continuecard questcard" href="#/quests"><img src="img/icons/trophy.webp" alt="" loading="lazy" draggable="false"><span><span class="eyebrow">${t('quests.title')}</span><b>${t('quests.card', { a: d, b: l.length })}</b></span>${meter(d, l.length)}</a>`;
  }
  function page(main) {
    const p = Store.current(); check(p); const l = list(p), q = state(p), db = Store.db;
    const fam = db.profiles.map(o => { const ol = list(o); return { o, d: ol.filter(x => x.ok).length, n: ol.length, m: o.extras?.quests?.medals || 0 }; });
    main.innerHTML = `<section class="page quests">
      <a class="backlink" href="#/"><svg class="k-icon"><use href="#i-back"/></svg>${t('nav.today')}</a>
      <p class="eyebrow">${t('quests.eyebrow')}</p><h1>${t('quests.title')}</h1><p class="lede">${t('quests.lede')}</p>
      <ol class="steps qlist">${l.map((x, i) => `<li class="step ${x.ok ? 'done' : ''}"><span class="step-n">${x.ok ? '<svg class="k-icon" aria-hidden="true"><use href="#i-check"/></svg>' : i + 1}</span><div class="step-body"><b>${x.text}</b><span class="small muted">${x.ok ? t('quests.done') : t('quests.of', { a: x.have, b: x.need })}</span>${meter(x.have, x.need)}</div></li>`).join('')}</ol>
      <p class="small muted">${t('quests.medals', { n: q.medals || 0 })} · ${t('quests.resets')}</p>
      ${window.FRIENDS ? FRIENDS.questCard() : ''}
      <h2 class="section">${t('quests.family')}</h2>
      <p class="muted">${db.profiles.length > 1 ? t('quests.familyBody') : t('quests.familyOne')}</p>
      <ul class="who-list qfam">${fam.map(f => `<li class="who-item" ${f.o.id === p.id ? 'aria-current="true"' : ''}>${App.avatar(f.o, 40)}<span><b>${esc(f.o.name)}${f.o.id === p.id ? ` · ${t('quests.you')}` : ''}</b><small>${t('quests.card', { a: f.d, b: f.n })} · ${t('quests.medals', { n: f.m })}</small></span></li>`).join('')}</ul>
    </section>`;
  }
  // ---------- class path ----------
  function classPage(main) {
    const p = Store.current(), me = AGE.clamp(p.age), S = App.SUBJ;
    const at = a => Object.keys(S).flatMap(s => S[s].topics.filter(tp => AGE.topicMin(s, tp.id) === a).map(tp => ({ s, tp })));
    const gamesAt = a => Object.keys(S).flatMap(s => S[s].games()).filter((g, i, arr) => AGE.gameMin(g) === a && arr.findIndex(x => x.title === g.title) === i);
    main.innerHTML = `<section class="page cpath">
      <a class="backlink" href="#/progress"><svg class="k-icon"><use href="#i-back"/></svg>${t('nav.progress')}</a>
      <p class="eyebrow">${t('cpath.eyebrow')}</p><h1>${t('cpath.title')}</h1><p class="lede">${t('cpath.lede')}</p>
      <ol class="steps cplist">${[3, 4, 5, 6, 7, 8, 9, 10].map(a => { const tps = at(a), gs = gamesAt(a); return `<li class="step ${a === me ? 'here' : ''} ${a < me ? 'done' : ''}"><span class="step-n">${a - 2}</span><div class="step-body"><p class="eyebrow">${t('cpath.age', { n: a })}${a === me ? ` · <span class="stk mint">${t('cpath.here', { name: esc(p.name) })}</span>` : ''}</p><h2>${AGE.cls(a)}</h2>
        ${tps.length ? `<ul class="chips">${tps.map(x => `<li><a class="k-btn k-btn-outline pill k-btn-sm" data-subject="${x.s}" href="#/t/${x.s}/${x.tp.id}">${t('subj.' + x.s + '.title')} · ${t(x.tp.title)}</a></li>`).join('')}</ul>` : `<p class="muted small">${t('cpath.nothing')}</p>`}
        ${gs.length ? `<p class="small muted">${t('cpath.games')}: ${gs.map(g => t(g.title)).join(', ')}</p>` : ''}</div></li>`; }).join('')}</ol>
      <p class="small muted">${t('cpath.note')}</p>
      <p><a class="k-btn k-btn-outline pill" href="#/curriculum">${t('cmap.link')}</a></p>
    </section>`;
  }
  ROUTES.quests = { render: page };
  ROUTES.classes = { render: classPage };
  // award quest medals whenever progress is saved
  let busy = false; Store.on(() => { if (busy) return; busy = true; try { check(Store.current()); } catch {} busy = false; });
  window.QUESTS = { list, card, check, weekKey };
})();
