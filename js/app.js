// Kalvi app shell: routing, header (language + child switcher), and screens.
(function () {
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = Engine.esc, main = $('#main');
  const SUBJ = {
    maths: { icon: 'i-maths', topics: MATHS.TOPICS, games: () => [window.MATHSQUIZ?.game, window.PUZZLES?.game, window.CODING?.game, window.MEMORY?.game('maths'), window.DRAW?.game('maths'), window.MUSIC?.game('maths')].filter(Boolean) },
    english: { icon: 'i-english', topics: ENGLISH.TOPICS, games: () => [window.ENGQUIZ?.game, window.STORIES?.game, window.BEE?.game, window.WORDPZ?.game, window.TYPING?.game, window.MEMORY?.game('english'), window.DRAW?.game('english'), window.MUSIC?.game('english')].filter(Boolean) },
    science: { icon: 'i-science', topics: SCIENCE.TOPICS, games: () => [SCIENCE.quizGame, window.SCIPZ?.game, window.VIDEOS?.game, window.LAB?.game, window.GEO?.game, window.MEMORY?.game('science'), window.DRAW?.game('science'), window.MUSIC?.game('science')].filter(Boolean) },
    world: { icon: 'i-globe', topics: [...(window.GK?.TOPICS || []), { id: 'geo', subject: 'world', title: 'w.geo.title', blurb: 'w.geo.blurb', icon: 'i-map', skills: window.GEO?.skills || [], page: el => { el.innerHTML = `<article class="k-card practice-card"><div><p class="eyebrow">${t('games.title')}</p><h2>${t('w.geo.title')}</h2><p class="muted">${t('w.geo.body')}</p></div><a class="k-btn k-btn-primary k-btn-lg" href="#/geo">${t('common.open')}</a></article>`; } }],
      games: () => [window.GK?.game, window.GK?.dailyGame, window.GEO?.game].filter(Boolean) },
  };
  const allSkills = s => SUBJ[s].topics.flatMap(tp => tp.skills).filter(id => Engine.SK[id]);
  const forBand = (tp, p) => AGE.allowTopic(p, tp.subject, tp.id);

  // ---------- language ----------
  function langNow() { return (() => { try { return localStorage.getItem('kalvi.lang'); } catch { return null; } })() || 'en'; }
  // scripts that need the Tamil-style typography (no caps, looser lines, smaller display sizes); Hindi has its own rules
  const IND = ['ta', 'te', 'kn', 'ml', 'bn', 'mr', 'gu'];
  function applyLang() {
    I18N.lang = langNow(); const l = I18N.lang; document.documentElement.lang = l;
    I18N.LANGS.forEach(x => document.body.classList.toggle('lang-' + x, x === l)); document.body.classList.toggle('lang-ind', IND.includes(l));
    const b = $('#langBtn'); b.setAttribute('aria-label', `${t('lang.label')}: ${I18N.name(l)}. ${t('lang.switch')}`);
    $('.lang-cur', b).textContent = l === 'en' ? 'EN' : I18N.name(l); $('.lang-cur', b).lang = l;
    $('.skip').textContent = t('lang.skip');
    document.title = `${t('app.name')} · ${t('nav.maths')}, ${t('nav.english')}, ${t('nav.science')}`;
  }
  $('#soundBtn').onclick = () => PLAY.setSound(!PLAY.soundOn);
  // The shared language list (lang/lang.js, "bt.lang") and this picker are one choice; a language only Kalvi has
  // (Telugu, Bengali …) keeps the shared one on English.
  const SHARED = ['en', 'ta', 'hi', ...I18N.WORLD];
  function setLang(l) {
    window.BTLang?.set(SHARED.includes(l) ? l : 'en'); showLang(l);
  }
  window.addEventListener('bt:lang', e => { if (e.detail !== langNow()) showLang(e.detail); });
  (() => {
    let chosen = null; try { chosen = localStorage.getItem('bt.lang'); } catch {}
    const saved = langNow(), dev = (navigator.language || 'en').slice(0, 2).toLowerCase();
    if (!chosen && saved !== 'en') window.BTLang?.set(SHARED.includes(saved) ? saved : 'en');
    else if (chosen ? chosen !== saved && (chosen !== 'en' || SHARED.includes(saved)) : SHARED.includes(dev) && dev !== 'en') { try { localStorage.setItem('kalvi.lang', chosen || dev); } catch {} }
  })();
  function showLang(l) {
    try { localStorage.setItem('kalvi.lang', l); } catch {}
    Voice.stop(); I18N.ensure(l).then(() => { applyLang(); route(); });
  }
  // the language picker: all nine languages, each in its own script with its English name; machine-written ones say so
  function langPicker() {
    const cur = I18N.lang;
    dialog(`<h2 class="k-dialog-title">${t('lang.pick')}</h2><ul class="lang-list" role="list">${I18N.LANGS.map(l => `<li><button type="button" class="lang-item" data-l="${l}" ${l === cur ? 'aria-current="true"' : ''}><span class="lang-txt"><b lang="${l}">${I18N.META[l].name}</b><small>${I18N.META[l].en}${l === 'en' || l === 'ta' ? '' : ' · <span class="lang-mt">' + t('lang.machine') + '</span>'}</small></span>${l === cur ? '<svg class="k-icon" aria-hidden="true"><use href="#i-check"/></svg>' : ''}</button></li>`).join('')}</ul>
      <div class="k-dialog-actions"><button type="button" class="k-btn k-btn-outline pill" data-close>${t('lang.done')}</button></div>`,
      d => $$('.lang-item', d).forEach(b => b.onclick = () => { closeDialog(); setLang(b.dataset.l); }));
  }
  $('#langBtn').onclick = langPicker;

  // ---------- avatars: rendered solids ----------
  const avatar = (p, size = 40) => Photo.html(p, size);

  // ---------- header + nav ----------
  function header() {
    const p = Store.current(), who = $('#whoBtn');
    who.hidden = !p;
    if (p) { who.innerHTML = `${avatar(p, 32)}<span class="who-name">${esc(p.name)}</span>`; who.setAttribute('aria-label', `${t('prof.switchTo')}: ${p.name}`); }
    const items = [['#/', 'i-home', 'nav.today'], ['#/s/maths', 'i-maths', 'nav.maths'], ['#/s/english', 'i-english', 'nav.english'], ['#/s/science', 'i-science', 'nav.science'], ['#/s/world', 'i-globe', 'nav.world'], ['#/progress', 'i-chart', 'nav.progress'], ['#/parent', 'i-lock', 'nav.grownups']];
    const h = location.hash || '#/';
    $('#nav').setAttribute('aria-label', t('nav.main'));
    $('#nav').innerHTML = p ? items.map(([href, ic, k]) => { const on = href === '#/' ? (h === '#/' || h === '#') : h.startsWith(href) || (href.startsWith('#/s/') && h.startsWith('#/t/' + href.slice(4) + '/')); return `<a href="${href}" class="${href === '#/parent' ? 'nav-parent' : ''}" ${on ? 'aria-current="page"' : ''}><svg class="k-icon"><use href="#${ic}"/></svg><span>${t(k)}</span></a>`; }).join('') : '';
    document.body.classList.toggle('no-profile', !p); document.body.classList.toggle('band-young', !!p && p.age <= 6); AGE.apply(p); PLAY.paintToggle();
  }
  $('#whoBtn').onclick = () => {
    const db = Store.db;
    dialog(`<h2 class="k-dialog-title">${t('prof.whoIs')}</h2><ul class="who-list">${db.profiles.map(p => `<li><button type="button" class="who-item" data-id="${p.id}" ${p.id === db.current ? 'aria-current="true"' : ''}>${avatar(p, 40)}<span><b>${esc(p.name)}</b><small>${t('prof.ageIs', { n: p.age })}</small></span>${p.id === db.current ? `<span class="k-badge k-badge-pill">${t('prof.current')}</span>` : ''}</button></li>`).join('')}</ul><p class="muted small">${t('prof.manage')}</p><div class="k-dialog-actions"><a class="k-btn k-btn-ghost k-android-only app-progress" href="#/progress" data-close>${t('nav.progress')}</a><a class="k-btn k-btn-ghost" href="#/parent" data-close>${t('nav.grownups')}</a><button class="k-btn k-btn-outline" data-close>${t('common.close')}</button></div>`,
      d => $$('.who-item', d).forEach(b => b.onclick = () => { Store.select(b.dataset.id); closeDialog(); Voice.stop(); applyLang(); location.hash = '#/'; route(); }));
  };
  function dialog(html, bind) {
    const wrap = $('#dialogs'); const prev = document.activeElement;
    wrap.innerHTML = `<div class="scrim" data-close></div><div class="k-dialog" role="dialog" aria-modal="true">${html}</div>`;
    const d = $('.k-dialog', wrap);
    $$('[data-close]', wrap).forEach(x => x.addEventListener('click', () => closeDialog()));
    wrap.onkeydown = e => { if (e.key === 'Escape') closeDialog(); };
    bind?.(d); (d.querySelector('button,a,input') || d).focus();
    closeDialog.prev = prev;
  }
  function closeDialog() { $('#dialogs').innerHTML = ''; closeDialog.prev?.focus?.(); }
  function toast(msg) { const el = $('#toast'); el.innerHTML = `<span class="k-toast-text">${msg}</span>`; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 4200); }

  // ---------- helpers ----------
  const pct = v => Math.round(v * 100);
  function subjectMastery(p, s) {
    const ids = SUBJ[s].topics.filter(tp => forBand(tp, p)).flatMap(tp => tp.skills).filter(id => Engine.SK[id]);
    const m = ids.reduce((a, id) => a + (Store.skill(p, s, id).m || 0), 0) / Math.max(1, ids.length);
    const mastered = ids.filter(id => Store.status(Store.skill(p, s, id)) === 'mastered').length;
    return { m, mastered, total: ids.length };
  }
  function topicMastery(p, tp) { const ids = tp.skills.filter(id => Engine.SK[id]); return ids.reduce((a, id) => a + (Store.skill(p, tp.subject, id).m || 0), 0) / Math.max(1, ids.length); }
  function nextTopic(p, s) { const tps = SUBJ[s].topics.filter(tp => forBand(tp, p)); return tps.find(tp => topicMastery(p, tp) < 0.85) || tps[0] || SUBJ[s].topics[0]; }
  const bar = (v, label) => `<div class="mbar" role="img" aria-label="${label ?? t('subj.mastery')}: ${pct(v)}%"><i style="width:${Math.max(2, pct(v))}%"></i></div>`;
  const dueAll = p => Store.SUBJECTS.flatMap(s => Store.due(p, s).filter(r => Engine.SK[r.skill]));

  // ---------- rounds ----------
  function practiceTopic(tp) {
    const p = Store.current(); const go = () => Engine.start({ items: mix(p, tp.skills.filter(id => Engine.SK[id] && id !== 'e.bee' && AGE.allowSkill(p, id)), tp.subject, AGE.of(p).round), title: t(tp.title), subject: tp.subject, topic: tp.id, back: `#/t/${tp.subject}/${tp.id}`, again: go }); go();
  }
  // 8 questions: due reviews from this topic first, then adaptive picks, with mixed review from other practised topics
  function mix(p, skills, subject, n) {
    const due = Store.due(p, subject).filter(r => skills.includes(r.skill)).slice(0, 2).map(r => ({ skill: r.skill, lvl: r.lvl, seed: r.seed }));
    const practised = allSkills(subject).filter(id => !skills.includes(id) && Store.skill(p, subject, id).n > 0);
    const out = [...due, ...Engine.weighted(p, skills, n - due.length - (practised.length ? 1 : 0))];
    if (practised.length) out.splice(Math.min(out.length, 5), 0, Engine.itemFor(p, practised[Math.floor(Math.random() * practised.length)]));
    return out.slice(0, n);
  }
  function warmup() {
    const p = Store.current(); const items = [];
    for (const s of Store.SUBJECTS) {
      const due = Store.due(p, s).filter(r => Engine.SK[r.skill]).slice(0, 1).map(r => ({ skill: r.skill, lvl: r.lvl, seed: r.seed }));
      const pool = SUBJ[s].topics.filter(tp => forBand(tp, p)).flatMap(tp => tp.skills).filter(id => Engine.SK[id] && id !== 'e.bee' && Engine.SK[id].warm !== false);
      const ok = pool.filter(id => AGE.allowSkill(p, id)), tried = ok.filter(id => Store.skill(p, s, id).n > 0), base = tried.length >= 2 ? tried : ok.slice(0, 4);
      if (s === 'maths' && window.MATHSQUIZ?.daily) { items.push(...due, ...Engine.weighted(p, base, 1 - due.length), ...MATHSQUIZ.daily(p, 1)); continue; }
      if (s === 'english' && window.ENGQUIZ?.daily) { items.push(...due, ...Engine.weighted(p, base, 1 - due.length), ...ENGQUIZ.daily(p, 1)); continue; }
      if (s === 'world' && window.GK?.daily) { items.push(...due, ...GK.daily(p, 2 - due.length)); continue; }
      items.push(...due, ...Engine.weighted(p, base, 2 - due.length));
    }
    const go = () => Engine.start({ items: items.sort(() => Math.random() - .5), title: t('pr.warmup'), mode: 'warmup', back: '#/' }); go();
  }
  function review() {
    const p = Store.current(); let items = dueAll(p).slice(0, 8).map(r => ({ skill: r.skill, lvl: r.lvl, seed: r.seed }));
    if (!items.length) { toast(t('pr.noneDue')); return warmup(); }
    Engine.start({ items, title: t('pr.review'), mode: 'review', back: '#/' });
  }

  // ---------- screens ----------
  function greet(p) { const h = new Date().getHours(); return t(h < 12 ? 'greet.morning' : h < 17 ? 'greet.afternoon' : 'greet.evening', { name: esc(p.name) }); }
  // ---------- icons (Fluent Emoji 3D, MIT) ----------
  const ICON = { maths: 'abacus', english: 'abc', science: 'atom', world: 'map',
    't:maths': { count: 'abacus', place: 'numbers', add: 'brick', sub: 'ice', mul: 'dice', div: 'plate', frac: 'pie', shapes: 'triruler', measure: 'clock', sort: 'palette', time: 'sun', weigh: 'balance', data: 'memo' },
    't:english': { sounds: 'abc', blend: 'puzzle', sight: 'openbook', vocab: 'mango', spell: 'pencil', read: 'books', grammar: 'memo' },
    't:science': { forces: 'rocket', light: 'rainbow', sound: 'music', magnets: 'magnet', electricity: 'bolt', matter: 'ice', water: 'droplet', weather: 'sun', space: 'moon', machines: 'gear', living: 'seedling' },
    't:world': { india: 'flag', tamilnadu: 'classical', scientists: 'microscope', space: 'satellite', wonders: 'trophy', safety: 'bulb', nature: 'elephant', geo: 'map' },
    g: { 'pz.title': 'puzzle', 'mem.title': 'star', 'draw': 'palette', 'music': 'music', 'stories': 'books', 'bee.title': 'abc', 'wp.title': 'puzzle', 'home.quizTitle': 'microscope', 'lab.title': 'testtube', 'geo.title': 'compass', 'gk.title': 'trophy', 'gk.dailyTitle': 'glowstar', 'typing.title': 'keyboard', 'coding.title': 'gear', 'videos.title': 'film', 'mq.title': 'numbers' } };
  const icon = (k, alt = '') => `<img src="img/icons/${k}.webp" alt="${alt}" loading="lazy" draggable="false">`;
  const gameIcon = g => ICON.g[g.title] || ICON.g[String(g.title).split('.')[0]] || 'star';
  const STK = ['pink', 'yellow', 'mint', 'purple'];
  const deco = () => `<svg class="deco" style="right:6%;top:6px;width:64px;transform:rotate(12deg)" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 2l6 10 11-4 1 12 12 3-7 10 7 10-12 3-1 12-11-4-6 10-6-10-11 4-1-12-12-3 7-10-7-10 12-3 1-12 11 4z" style="fill:var(--pink);stroke:var(--ink)" stroke-width="2"/></svg><svg class="deco" style="right:22%;top:48px;width:40px;transform:rotate(-10deg)" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 0c2 12 8 18 20 20-12 2-18 8-20 20-2-12-8-18-20-20 12-2 18-8 20-20z" style="fill:var(--mint);stroke:var(--ink)" stroke-width="2"/></svg><svg class="deco" style="right:2%;bottom:0;width:60px" viewBox="0 0 70 50" aria-hidden="true"><path d="M8 30c-8-14 10-28 24-22 10-10 34-4 30 14 10 8 0 26-14 20-10 10-32 6-34-6-6 0-8-2-6-6z" style="fill:var(--yellow);stroke:var(--ink)" stroke-width="2"/></svg>`;
  function greet(p) { const h = new Date().getHours(); return t(h < 12 ? 'play.hi.morning' : h < 17 ? 'play.hi.afternoon' : 'play.hi.evening', { name: esc(p.name) }); }
  function lastTopic(p) { const s = p.sessions.find(x => x.subject && SUBJ[x.subject] && SUBJ[x.subject].topics.some(tp => tp.id === x.topic)); return s ? [s.subject, SUBJ[s.subject].topics.find(tp => tp.id === s.topic)] : null; }
  function home() {
    const p = Store.current(); const streak = Store.streak(p), warmDone = p.warmup === Store.today(), dueN = dueAll(p).length;
    const totalStars = Store.SUBJECTS.reduce((a, s) => a + SUBJ[s].topics.reduce((b, tp) => b + PLAY.starsFor(p, tp), 0), 0), goal = 5, done = PLAY.todayCount(p);
    const lt = lastTopic(p), stickers = (p.extras?.stickers || 0);
    main.innerHTML = `<section class="page home">
      <div class="hero">${deco()}<div class="hello">${avatar(p, 72)}${PLAY.mani('wave', innerWidth > 900 ? 130 : 60)}<div><p class="eyebrow">${new Date().toLocaleDateString(I18N.locale(), { weekday: 'long', day: 'numeric', month: 'long' })}</p><h1>${greet(p)} <span class="stk pink" style="--r:-8deg">${t('play.play')}</span></h1></div></div></div>
      <div class="stattiles"><div class="stattile pink"><b>${totalStars}</b><span>${t('play.stars', { n: '' }).trim()}</span></div><div class="stattile yellow">${PLAY.kolam(streak)}<span>${t('home.streak')}: ${streak}</span></div><div class="stattile mint">${PLAY.ring(done, goal)}<span>${t('play.goal', { a: done, b: goal })}</span></div></div>
      <article class="playcard"><div><span class="stk purple" style="--r:-4deg">${t('home.warmTitle')}</span><h2>${warmDone ? t('home.warmAgain') : t('play.startToday')}</h2><p>${warmDone ? t('home.warmDone') : t('play.startTodayBody')}</p><button class="k-btn k-btn-primary k-btn-lg" id="warmBtn">${t('common.start')}</button>${dueN ? ` <button class="k-btn k-btn-outline k-btn-lg" id="revBtn">${t('home.reviewTitle')} · ${dueN}</button>` : ''}</div>${icon('rocket')}</article>
      ${window.QUESTS ? QUESTS.card(p) : ''}
      ${lt ? `<a class="continuecard" data-subject="${lt[0]}" href="#/t/${lt[0]}/${lt[1].id}">${icon(ICON['t:' + lt[0]][lt[1].id] || ICON[lt[0]])}<span><span class="eyebrow">${t('play.continue')}</span><b>${t(lt[1].title)}</b></span></a>` : ''}
      <div class="carousel-ctrl" style="margin-top:22px"><h2 class="section" style="margin:0;flex:1">${t('play.subjects')}</h2><button class="k-iconbtn" data-car="-1" aria-label="${t('common.back')}"><svg class="k-icon"><use href="#i-back"/></svg></button><button class="k-iconbtn" data-car="1" aria-label="${t('common.next')}"><svg class="k-icon"><use href="#i-next"/></svg></button></div>
      <div class="carousel"><div class="carousel-track" id="subjTrack">${Store.SUBJECTS.filter(s => SUBJ[s].topics.length).map((s, i) => `<a class="subjcard2" data-subject="${s}" href="#/s/${s}"><span class="num">0${i + 1}</span><div class="blobart">${icon(ICON[s])}</div><h3>${t('subj.' + s + '.title')}</h3><p>${t('subj.' + s + '.blurb')}</p></a>`).join('')}</div><div class="dots" aria-hidden="true">${Store.SUBJECTS.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
      <div class="marquee" aria-hidden="true"><div class="marquee-track">${[0, 1].map(() => [...Store.SUBJECTS.map((s, i) => `<span class="stk ${STK[i]}">${icon(ICON[s])}${t('subj.' + s + '.title')}</span>`), `<span class="stk yellow">${icon('star')}${t('play.stars', { n: totalStars })}</span>`, `<a class="stk pink" href="#/stickers">${icon('trophy')}${t('play.stickers')} · ${stickers}</a>`].join('')).join('')}</div></div>
      <h2 class="section">${t('play.shelf')}</h2>
      <div class="games">${gameCards(p, ['maths', 'english', 'science', 'world'], 2)}</div>
      <p class="small"><a href="#/stickers">${t('play.stickers')}</a> · <a href="#/quests">${t('quests.title')}</a> · ${window.FRIENDS ? `<a href="#/friends">${t('fr.title')}</a> · ` : ''}<a href="#/classes">${t('cpath.link')}</a> · <a href="#/credits">${t('credits.title')}</a></p>
    </section>`;
    $('#warmBtn').onclick = warmup; $('#revBtn') && ($('#revBtn').onclick = review); AGE.birthdayCheck(p);
    const tr = $('#subjTrack'), dots = $$('.dots i');
    $$('[data-car]').forEach(b => b.onclick = () => tr.scrollBy({ left: +b.dataset.car * tr.clientWidth * .8, behavior: 'smooth' }));
    tr.onscroll = () => { const i = Math.round(tr.scrollLeft / (tr.scrollWidth - tr.clientWidth || 1) * (dots.length - 1)); dots.forEach((d, k) => d.classList.toggle('on', k === i)); };
    bindGames(); PLAY.guide('home'); PLAY.revealSticker(PLAY.checkStickers(p));
  }
  function lockedDialog(p, key, onOpen) {
    dialog(`${PLAY.mani('think', 80)}<h2 class="k-dialog-title">${t('age.olderTitle')}</h2><p class="k-dialog-body">${t('age.olderBody', { name: esc(p.name) })}</p><div class="k-dialog-actions"><button class="k-btn k-btn-outline" data-close>${t('age.later')}</button><button class="k-btn k-btn-primary" id="unl">${t('age.unlock', { name: esc(p.name) })}</button></div>`,
      d => $('#unl', d).onclick = () => { closeDialog(); unlockAfterGate(p, key, onOpen); });
  }
  function unlockAfterGate(p, key, onOpen) {
    const a = 12 + Math.floor(Math.random() * 30), b = 11 + Math.floor(Math.random() * 30);
    dialog(`<h2 class="k-dialog-title">${t('parent.gate')}: ${a} + ${b} = ?</h2><form id="ug"><input class="k-input" id="ugIn" inputmode="numeric" autocomplete="off" aria-label="${a} + ${b}"><div class="k-dialog-actions"><button class="k-btn k-btn-outline" type="button" data-close>${t('common.cancel')}</button><button class="k-btn k-btn-primary">${t('common.open')}</button></div></form>`, d => {
      $('#ug', d).onsubmit = e => { e.preventDefault(); if (+$('#ugIn', d).value !== a + b) { closeDialog(); return; } Store.update(p.id, { unlocked: { ...(p.unlocked || {}), [key]: 1 } }); closeDialog(); onOpen ? onOpen() : route(); };
    });
  }
  function gameCards(p, subjects, perSubject = 99) {
    const gs = subjects.flatMap(s => SUBJ[s].games().slice(0, perSubject).map(g => ({ ...g, s })));
    return gs.map((g, i) => { const lock = !AGE.allowGame(p, g); return `<button type="button" class="gamecard ${lock ? 'later' : ''}" data-subject="${g.s}" data-g="${i}" ${lock ? `data-glock="g:${AGE.gameKey(g)}"` : ''}>${icon(gameIcon(g)).replace('<img ', '<img class="gico" ')}<span><span class="eyebrow">${t('subj.' + g.s + '.title')}</span><b>${t(g.title)}</b><span class="small muted">${t(g.blurb)}</span>${lock ? `<span class="stk mint" style="--r:-2deg;justify-self:start">${t('age.older', { n: AGE.gameMin(g) })}</span>` : ''}</span></button>`; }).join('');
  }
  function bindGames() {
    const p = Store.current();
    $$('.gamecard').forEach(b => { const s = b.dataset.subject; const gs = SUBJ[s].games(); const sub = $$(`.gamecard[data-subject="${s}"]`).indexOf(b); b.onclick = () => b.dataset.glock ? lockedDialog(p, b.dataset.glock, () => gs[sub]?.start(Store.current())) : gs[sub]?.start(p); });
  }
  function subject(s) {
    const p = Store.current(), S = SUBJ[s]; if (!S) return notFound();
    const tps = S.topics, next = nextTopic(p, s), stars = tps.reduce((a, tp) => a + PLAY.starsFor(p, tp), 0);
    main.innerHTML = `<section class="page subject" data-subject="${s}">
      <div class="hero sbanner">${deco()}<p class="eyebrow">${t('subj.path')}</p><h1><span class="sbanner-name">${t('subj.' + s + '.title')}</span> <span class="stk ${STK[Store.SUBJECTS.indexOf(s)]}">${t('play.starsOf', { a: stars, b: tps.length * 3 })}</span></h1><p class="lede">${t('subj.' + s + '.blurb')}</p>${Engine.listenBtn('slisten')}</div>
      <div class="journey">${tps.map((tp, i) => { const st = PLAY.starsFor(p, tp), isNext = tp === next, later = !forBand(tp, p); return `<a class="stop ${isNext ? 'next' : ''} ${later ? 'later' : ''}" ${later ? `data-locked="${s}:${tp.id}" data-min="${AGE.topicMin(s, tp.id)}"` : ''} href="#/t/${s}/${tp.id}" title="${esc(t(tp.blurb))}" aria-label="${esc(t(tp.title))}. ${t('play.starsOf', { a: st, b: 3 })}"><span class="num">${String(i + 1).padStart(2, '0')}</span><div class="blobart">${icon(ICON['t:' + s]?.[tp.id] || ICON[s])}</div><h3 class="stop-title stop-name">${t(tp.title)}</h3>${later ? `<span class="stk mint" style="--r:-3deg">${t('age.older', { n: AGE.topicMin(s, tp.id) })}</span>` : PLAY.starRow(st)}${isNext ? `<span class="k-btn k-btn-primary playbtn">${t('play.play')}</span>` : ''}</a>`; }).join('')}</div>
      <h2 class="section">${t('play.shelf')}</h2><div class="games">${gameCards(p, [s])}</div>
    </section>`;
    Engine.bindListen($('.slisten'), () => [{ text: t('subj.' + s + '.blurb') + '. ' + tps.map(tp => t(tp.title)).join(', '), lang: I18N.lang }]);
    $$('[data-locked]').forEach(a => a.onclick = e => { e.preventDefault(); lockedDialog(p, a.dataset.locked); });
    bindGames(); PLAY.guide(s);
  }
  function topic(s, id) {
    const p = Store.current(), tp = SUBJ[s]?.topics.find(x => x.id === id); if (!tp) return notFound();
    main.innerHTML = `<section class="page topic" data-subject="${s}">
      <a class="backlink" href="#/s/${s}"><svg class="k-icon"><use href="#i-back"/></svg>${t('subj.' + s + '.title')}</a>
      <p class="eyebrow">${t('topic.lesson')}</p><h1>${t(tp.title)}</h1><p class="lede">${t(tp.blurb)}</p>
      <div id="lessonArea"></div>
      <article class="k-card practice-card"><div><p class="eyebrow">${t('pr.title')}</p><h2>${t('topic.startPractice')}</h2><p class="muted">${t('topic.practiceBody')}</p></div><button class="k-btn k-btn-primary k-btn-lg" id="prBtn">${t('common.practice')}</button></article>
      <h2 class="section">${t('topic.skills')}</h2>
      <ul class="skills">${tp.skills.filter(id => Engine.SK[id]).map(id => { const sk = Engine.SK[id], st = Store.skill(p, s, id), lv = st.lvl ?? sk.start(p.band); return `<li><span class="sk-name">${t(sk.name)}</span><span class="small muted">${t('topic.level', { n: lv })} · ${t('status.' + Store.status(st))}</span>${bar(st.m)}</li>`; }).join('')}</ul>
    </section>`;
    if (tp.page) tp.page($('#lessonArea'), tp); else lessonSteps($('#lessonArea'), tp);
    PLAY.guide('topic');
    $('#prBtn').onclick = () => practiceTopic(tp);
  }
  // Steps pattern: numbered step rail, one step open at a time, Listen on each
  function lessonSteps(el, tp) {
    const steps = tp.lesson(); let i = 0;
    const draw = () => {
      const s = steps[i];
      el.innerHTML = `<div class="lesson">
        <ol class="lesson-rail" role="tablist">${steps.map((x, k) => `<li><button role="tab" type="button" aria-selected="${k === i}" data-k="${k}" class="${k < i ? 'seen' : ''}"><span>${k + 1}</span><em>${esc(x.title)}</em></button></li>`).join('')}</ol>
        <div class="lesson-panel" role="tabpanel"><div class="lesson-head"><div><p class="eyebrow">${t('common.stepN', { n: i + 1 })} · ${t('common.of', { a: i + 1, b: steps.length })}</p><h2>${esc(s.title)}</h2></div>${Engine.listenBtn('llisten')}</div>
          <p class="lesson-body">${s.body}</p><div class="widget"></div>
          <div class="lesson-nav"><button class="k-btn k-btn-ghost" data-go="-1" ${i === 0 ? 'disabled' : ''}><svg class="k-icon"><use href="#i-back"/></svg>${t('common.back')}</button>${i < steps.length - 1 ? `<button class="k-btn k-btn-outline pill" data-go="1">${t('common.next')}<svg class="k-icon"><use href="#i-next"/></svg></button>` : `<button class="k-btn k-btn-primary" data-done>${t('topic.lessonDone')}</button>`}</div></div></div>`;
      s.widget?.($('.widget', el));
      Engine.bindListen($('.llisten', el), () => [{ text: s.title + '. ' + s.body.replace(/<[^>]+>/g, ' '), lang: I18N.lang }]);
      $$('[data-k]', el).forEach(b => b.onclick = () => { i = +b.dataset.k; Voice.stop(); draw(); });
      $$('[data-go]', el).forEach(b => b.onclick = () => { i += +b.dataset.go; Voice.stop(); draw(); $('.lesson', el).scrollIntoView({ block: 'nearest' }); });
      $('[data-done]', el) && ($('[data-done]', el).onclick = () => { Store.lessonDone(Store.current(), tp.subject, tp.id); practiceTopic(tp); });
    };
    draw();
  }
  function progress() {
    const p = Store.current(); const days = [...Array(14)].map((_, i) => Store.addDays(Store.today(), i - 13));
    main.innerHTML = `<section class="page progress"><p class="eyebrow">${esc(p.name)} · ${t('prof.ageIs', { n: p.age })} · <a href="#/classes">${t('cpath.yourClass', { c: AGE.cls(AGE.clamp(p.age)) })}</a></p><h1>${t('prog.title')}</h1>
      <div class="stats"><div class="k-stat"><span class="k-stat-label">${t('home.streak')}</span><span class="k-stat-value">${Store.streak(p)}</span></div><div class="k-stat"><span class="k-stat-label">${t('home.dueLabel')}</span><span class="k-stat-value">${dueAll(p).length}</span></div></div>
      <h2 class="section">${t('prog.last14')}</h2><div class="cal" role="list">${days.map(d => `<span role="listitem" class="${p.days[d] ? 'on' : ''}" title="${d}: ${p.days[d] || 0}" aria-label="${d}: ${p.days[d] || 0}"><i style="--v:${Math.min(1, (p.days[d] || 0) / 20)}"></i><small>${+d.slice(8)}</small></span>`).join('')}</div>
      <h2 class="section">${t('prog.bySubject')}</h2>
      ${Store.SUBJECTS.map(s => { const sm = subjectMastery(p, s); return `<article class="k-card subjprog" data-subject="${s}"><header><span class="subj-ic"><svg class="k-icon"><use href="#${SUBJ[s].icon}"/></svg></span><div><h3>${t('subj.' + s + '.title')}</h3><span class="small muted">${t('prog.skillsMastered', { a: sm.mastered, b: sm.total })}</span></div><b class="pctbig">${pct(sm.m)}%</b></header>
        <ul class="topicbars">${SUBJ[s].topics.filter(tp => forBand(tp, p)).map(tp => `<li><a href="#/t/${s}/${tp.id}">${t(tp.title)}</a>${bar(topicMastery(p, tp))}</li>`).join('')}</ul></article>`; }).join('')}
      ${!p.sessions.length ? `<div class="emptystate">${PLAY.mani('think', 84)}<p>${t('prog.noActivity')}</p></div>` : ''}<p class="small"><a href="#/credits">${t('credits.title')}</a> · <a href="#/parent">${t('nav.grownups')}</a></p>
    </section>`;
  }

  // ---------- grown-ups ----------
  let parentOpen = 0;
  function parent() {
    if (Date.now() - parentOpen > 10 * 60 * 1000) return gate();
    const db = Store.db;
    main.innerHTML = `<section class="page parent"><p class="eyebrow">${t('parent.gate')}</p><h1>${t('parent.title')}</h1><p class="lede">${t('parent.privacy')}</p>
      <h2 class="section">${t('parent.children')}</h2>
      <div class="kids">${db.profiles.map(p => kidCard(p)).join('')}</div>
      <a class="k-btn k-btn-outline pill" href="#/profile/new"><svg class="k-icon"><use href="#i-plus"/></svg>${t('parent.add')}</a>
      <a class="k-card practice-card cm-link" href="#/curriculum"><div><p class="eyebrow">NCERT · ${t('cpath.eyebrow')}</p><h2>${t('cmap.title')}</h2><p class="muted">${t('cmap.linkBody')}</p></div><svg class="k-icon" aria-hidden="true"><use href="#i-next"/></svg></a>
      <article class="k-card backup" id="backupCard"></article>
      <article class="k-card friendscard" id="friendsCard"></article>
      <article class="k-card"><label class="k-switch"><span><b>${t('play.mani.show')}</b><br><span class="small muted">${t('play.mani.showHelp')}</span></span><input type="checkbox" id="maniOn" ${PLAY.maniOn() ? 'checked' : ''}></label></article>
      <article class="k-card" ${window.Capacitor?.isNativePlatform?.() ? 'hidden' : ''}><label class="k-switch"><span><b>${t('photo.backupPhotos')}</b><br><span class="small muted">${t('photo.backupPhotosHelp')}</span></span><input type="checkbox" id="bkPhotos" ${Photo.backupPhotos() ? 'checked' : ''}></label></article>
      <article class="k-card"><p class="eyebrow">${t('parent.voice')}</p><div class="seg" role="group" aria-label="${t('parent.voice')}"><button type="button" data-rate=".72">${t('parent.slow')}</button><button type="button" data-rate=".9">${t('parent.normal')}</button></div></article>
    </section>`;
    $$('.kid-del').forEach(b => b.onclick = () => { const p = db.profiles.find(x => x.id === b.dataset.id);
      dialog(`<h2 class="k-dialog-title">${t('parent.delTitle', { name: esc(p.name) })}</h2><p class="k-dialog-body">${t('parent.delBody', { name: esc(p.name) })}</p><div class="k-dialog-actions"><button class="k-btn k-btn-outline" data-close>${t('common.cancel')}</button><button class="k-btn k-btn-danger" id="delYes">${t('parent.delYes')}</button></div>`,
        d => $('#delYes', d).onclick = () => { Photo.put(p.id, null); Store.remove(p.id); closeDialog(); applyLang(); if (!Store.db.profiles.length) location.hash = '#/welcome'; else route(); }); });
    const cur = Store.current();
    $$('[data-rate]').forEach(b => { b.setAttribute('aria-pressed', String(Math.abs((cur?.settings?.rate ?? .9) - +b.dataset.rate) < .01)); b.onclick = () => { Store.db.profiles.forEach(p => p.settings = { ...p.settings, rate: +b.dataset.rate }); Store.save(); parent(); }; });
    $('#maniOn').onchange = e => PLAY.setMani(e.target.checked);
    $('#bkPhotos').onchange = e => Photo.setBackupPhotos(e.target.checked);
    if (window.FRIENDS) FRIENDS.parentCard($('#friendsCard')); else $('#friendsCard').remove();
    if (window.Backup) Backup.render($('#backupCard'));
    else $('#backupCard').innerHTML = `<p class="eyebrow"><svg class="k-icon sm"><use href="#i-cloudup"/></svg>${t('parent.backup')}</p><p class="muted">${t(window.Capacitor?.isNativePlatform?.() ? 'parent.webOnly' : 'parent.needsNet')}</p>`;
  }
  function kidCard(p) {
    const rows = Store.SUBJECTS.map(s => {
      const sk = Object.values(p.subjects[s].skills), n = sk.reduce((a, x) => a + x.n, 0), ok = sk.reduce((a, x) => a + x.ok, 0);
      const ms = p.sessions.filter(x => x.subject === s || (x.subject === 'mixed' && false)).reduce((a, x) => a + (x.ms || 0), 0), sm = subjectMastery(p, s);
      return `<tr><th scope="row">${t('subj.' + s + '.title')}</th><td>${bar(sm.m)}<span class="small">${pct(sm.m)}%</span></td><td>${n ? pct(ok / n) + '%' : '–'}</td><td>${Math.round(ms / 60000)}</td></tr>`;
    }).join('');
    const trouble = Store.SUBJECTS.flatMap(s => Store.trouble(p, s).filter(r => Engine.SK[r.skill] && r.miss).map(r => ({ ...r, s }))).sort((a, b) => b.miss - a.miss).slice(0, 5);
    const troubleTxt = trouble.map(r => { let q; try { q = Engine.build({ skill: r.skill, lvl: r.lvl, seed: r.seed }, p); } catch { return ''; } return `<li><span class="eyebrow">${t('subj.' + r.s + '.title')} · ${t(Engine.SK[r.skill].name)}</span><span>${(q.promptText || q.prompt).replace(/<(?!\/?span|\/?b)[^>]+>/g, '')}</span><span class="small muted">${t('parent.missed', { n: r.miss })}</span></li>`; }).join('');
    const sessions = p.sessions.slice(0, 5).map(x => `<li><span class="mono small">${x.date}</span> <span>${x.subject === 'mixed' ? t('pr.warmup') : t('subj.' + x.subject + '.title')}</span> <span class="muted small">${t('pr.score', { a: x.right, b: x.n })} · ${t('common.minutes', { n: Math.max(1, Math.round((x.ms || 0) / 60000)) })}</span></li>`).join('');
    return `<article class="k-card kid"><header>${avatar(p, 48)}<div><h3>${esc(p.name)}</h3><span class="small muted">${t('prof.ageIs', { n: p.age })} · ${t('parent.streak')}: ${Store.streak(p)}</span></div>
      <div class="kid-actions"><a class="k-btn k-btn-ghost k-btn-sm" href="#/profile/${p.id}">${t('common.edit')}</a><button class="k-btn k-btn-ghost k-btn-sm kid-del" data-id="${p.id}">${t('common.delete')}</button></div></header>
      <ul class="classline">${Store.SUBJECTS.map(s => `<li>${t('age.working', { c: AGE.classIn(p, s, subjectMastery(p, s).m), s: t('subj.' + s + '.title') })}</li>`).join('')}</ul>
      <table class="ptable"><thead><tr><th scope="col">${t('parent.perSubject')}</th><th scope="col">${t('subj.mastery')}</th><th scope="col">${t('parent.accuracy')}</th><th scope="col">${t('parent.minutes')}</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="kid-cols"><div><p class="eyebrow">${t('parent.trouble')}</p>${trouble.length ? `<ul class="trouble">${troubleTxt}</ul>` : `<p class="muted small">${t('parent.troubleNone')}</p>`}</div>
      <div><p class="eyebrow">${t('parent.recent')}</p>${sessions ? `<ul class="sessions">${sessions}</ul>` : `<p class="muted small">${t('parent.recentNone')}</p>`}</div></div>${extrasHtml(p)}</article>`;
  }
  function extrasHtml(p) {
    let h = '';
    try { const g = window.DRAW?.gallery?.(p) || []; if (g.length) h += `<p class="eyebrow">${t('parent.gallery')}</p><div class="gallery">${g.slice(0, 12).map(src => `<img src="${src}" alt="" loading="lazy">`).join('')}</div>`; } catch {}
    try { const nb = window.LAB?.notebook?.(p) || []; if (nb.length) h += `<p class="eyebrow">${t('parent.notebook')}</p><ul class="sessions">${nb.slice(0, 5).map(x => `<li><span class="mono small">${esc(x.date || '')}</span> <span>${esc(x.title || x.id)}</span> <span class="muted small">${esc(x.summary || '')}</span></li>`).join('')}</ul>`; } catch {}
    return h;
  }
  function credits() {
    const gk = Object.entries(window.GK_DATA?.PHOTOS || {}).map(([k, v]) => [k, { src: v.src, credit: v.credit || [v.artist, v.lic].filter(Boolean).join(' · '), page: v.page || v.href }]);
    const all = [...Object.entries(window.PICS || {}), ...Object.entries(window.PHOTOS || {}), ...gk];
    main.innerHTML = `<section class="page credits"><p class="eyebrow">${t('app.name')}</p><h1>${t('credits.title')}</h1><p class="lede">${t('credits.body')}</p>
      <h2 class="section">${t('credits.photos')}</h2><ul class="credit-list">${all.map(([k, v]) => `<li><img src="${v.src}" alt="" loading="lazy"><span><b>${esc(k)}</b><a href="${v.page}" target="_blank" rel="noopener">${esc(v.credit || 'Wikimedia Commons')}</a></span></li>`).join('')}
      <li><img src="img/body/lungs.jpg" alt="" loading="lazy"><span><b>body</b><a href="https://udambu.vercel.app" target="_blank" rel="noopener">Sketchfab models (CC BY / CC BY-NC) via Udambu</a></span></li></ul>
      ${window.VIDEOS?.credits ? `<h2 class="section">${t('videos.title')}</h2><ul class="sessions">${VIDEOS.credits().map(c => `<li><b>${esc(c.title)}</b> · <a href="${c.href}" target="_blank" rel="noopener">${esc(c.credit)}</a></li>`).join('')}</ul>` : ''}
      <h2 class="section">${t('credits.data')}</h2><ul class="sessions"><li>${t('geo.sources')}</li><li>Open-Meteo (CC BY 4.0) · <a href="https://open-meteo.com" target="_blank" rel="noopener">open-meteo.com</a></li><li>Dolch sight word lists (public domain)</li></ul>
      <h2 class="section">${t('credits.fonts')}</h2><ul class="sessions"><li>Lato, Anton, Noto Sans Tamil, JetBrains Mono · SIL Open Font License</li></ul><h2 class="section">3D icons</h2><ul class="sessions"><li>Microsoft Fluent Emoji 3D (MIT License) · <a href="https://github.com/microsoft/fluentui-emoji" target="_blank" rel="noopener">github.com/microsoft/fluentui-emoji</a></li></ul></section>`;
  }
  function gate() {
    const a = 12 + Math.floor(Math.random() * 30), b = 11 + Math.floor(Math.random() * 30);
    main.innerHTML = `<section class="page gate"><div class="k-card gatecard"><svg class="k-icon lg"><use href="#i-lock"/></svg><p class="eyebrow">${t('parent.gate')}</p><h1>${a} + ${b} = ?</h1><p>${t('parent.gateBody')}</p>
      <form id="gateForm"><label class="k-sr-only" for="gateIn">${a} + ${b}</label><input class="k-input" id="gateIn" inputmode="numeric" pattern="[0-9]*" autocomplete="off"><button class="k-btn k-btn-primary">${t('common.open')}</button></form><p class="k-error" id="gateErr" hidden>${t('parent.gateWrong')}</p></div></section>`;
    $('#gateIn').focus();
    $('#gateForm').onsubmit = e => { e.preventDefault(); if (+$('#gateIn').value === a + b) { parentOpen = Date.now(); parent(); } else { $('#gateErr').hidden = false; setTimeout(gate, 900); } };
  }
  function profileForm(id) {
    const isNew = id === 'new', first = !Store.db.profiles.length;
    if (!first && Date.now() - parentOpen > 10 * 60 * 1000) return gate();
    if (first && !profileForm.age) {
      main.innerHTML = `<section class="page agefirst"><div class="hello">${PLAY.mani('wave', 110)}<p class="speechbubble">${t('age.howOld')}</p></div><h1 class="big">${t('age.howOld')}</h1><p class="lede">${t('age.howOldHelp')}</p>
        <div class="agetiles" role="group" aria-label="${t('age.howOld')}">${[3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button type="button" class="agetile" data-a="${n}" aria-label="${n}">${n}</button>`).join('')}</div></section>`;
      setTimeout(() => Voice.play([{ text: t('age.howOld'), lang: I18N.lang }], null, { onMissing: () => {} }), 400);
      $$('.agetile').forEach(b => b.onclick = () => { profileForm.age = +b.dataset.a; PLAY.sfx('correct'); profileForm(id); });
      return;
    }
    const p = isNew ? { name: '', age: profileForm.age || null, color: Store.AV_COLORS[Math.floor(Math.random() * Store.AV_COLORS.length)] } : Store.db.profiles.find(x => x.id === id);
    if (!p) return notFound();
    const st = { ...p };
    main.innerHTML = `<section class="page profile">${first ? `<div class="hello">${PLAY.mani('wave', 96)}<p class="speechbubble">${t('play.mani.hello')}</p></div><p class="eyebrow"><span lang="en">Kalvi</span> · <span lang="ta">கல்வி</span></p><h1>${t('prof.welcome')}</h1><p class="lede">${t('prof.welcomeBody')}</p>` : `<a class="backlink" href="#/parent"><svg class="k-icon"><use href="#i-back"/></svg>${t('nav.grownups')}</a><h1>${isNew ? t('prof.newTitle') : t('prof.editTitle')}</h1>`}
      <form class="k-card pform" id="pform" novalidate>
        <div class="pform-preview"></div>
        <div class="k-field"><label class="k-label" for="pname">${t('prof.name')}</label><input class="k-input" id="pname" maxlength="24" autocomplete="off" placeholder="${t('prof.namePh')}" value="${esc(st.name)}"><p class="k-error" id="perr" hidden>${t('prof.nameErr')}</p></div>
        <div class="k-field"><label class="k-label" for="page">${t('prof.age')}</label><input class="k-input" id="page" type="number" inputmode="numeric" min="3" max="12" autocomplete="off" value="${st.age ?? ''}" aria-describedby="pagehelp"><div class="agechips" role="group" aria-label="${t('prof.age')}">${[3, 4, 5, 6, 7, 8, 9, 10].map(n => `<button type="button" class="k-btn k-btn-outline pill" data-age="${n}">${n}</button>`).join('')}</div><p class="k-error" id="ageerr" hidden>${t('prof.ageErr')}</p><p class="k-help" id="pagehelp">${t('band.help')}</p></div>
        <div class="k-field"><label class="k-label" for="pbm">${t('age.bmonth')}</label><select class="k-input" id="pbm"><option value="">${t('age.none')}</option>${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${+st.bmonth === i + 1 ? 'selected' : ''}>${new Date(2020, i, 1).toLocaleDateString(I18N.locale(), { month: 'long' })}</option>`).join('')}</select><p class="k-help">${t('age.bmonthHelp')}</p></div>
        <fieldset class="k-fieldset"><legend class="k-label">${t('prof.color')}</legend><div class="swatches">${Store.AV_COLORS.map(c => `<button type="button" data-col="${c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}</div></fieldset>
        <div class="row-actions">${first ? '' : `<a class="k-btn k-btn-ghost" href="#/parent">${t('common.cancel')}</a>`}<button class="k-btn k-btn-primary k-btn-lg">${isNew ? t('prof.create') : t('common.save')}</button></div>
      </form></section>`;
    const draw = () => {
      $$('[data-age]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.age === +st.age)));
      $$('[data-col]').forEach(b => b.setAttribute('aria-pressed', b.dataset.col === st.color));
      st.name = $('#pname').value; const pv = $('.pform-preview'); pv.innerHTML = Photo.slot(isNew ? { id: '_new' } : p, st); Photo.bind(pv, st, draw);
    };
    $$('[data-age]').forEach(b => b.onclick = () => { st.age = +b.dataset.age; $('#page').value = st.age; $('#ageerr').hidden = true; draw(); });
    $('#page').oninput = e => { const v = +e.target.value; st.age = e.target.value ? v : null; $('#ageerr').hidden = !(e.target.value && v < 3); draw(); };
    $$('[data-col]').forEach(b => b.onclick = () => { st.color = b.dataset.col; draw(); });
    $('#pform').onsubmit = e => {
      e.preventDefault(); st.name = $('#pname').value.trim();
      if (!st.name) { $('#perr').hidden = false; $('#pname').focus(); return; }
      st.age = +$('#page').value; if (!(st.age >= 3)) { $('#ageerr').hidden = false; $('#page').focus(); return; } st.age = Math.min(12, st.age);
      const saved = isNew ? Store.newProfile(st) : null; if (saved && st.photo) Photo.put(saved.id, st.photo); if (!isNew && st.photo !== undefined) Photo.put(p.id, st.photo);
      st.bmonth = +$('#pbm').value || null; if (saved) Store.update(saved.id, { bmonth: st.bmonth, ageYear: new Date().getFullYear() });
      if (!isNew) Store.update(p.id, { name: st.name, age: st.age, color: st.color, bmonth: st.bmonth });
      applyLang(); location.hash = first ? '#/' : '#/parent';
    };
    draw();
  }
  function notFound() { if (!window.KALVI_LATE) { main.innerHTML = '<section class="page" aria-busy="true"></section>'; return; } main.innerHTML = `<section class="page"><h1>404</h1><a href="#/">${t('nav.today')}</a></section>`; }

  // ---------- router ----------
  function route() {
    applyLang(); Voice.stop();
    const h = location.hash.replace(/^#/, '') || '/', parts = h.split('/').filter(Boolean);
    if (!Store.db.profiles.length && parts[0] !== 'profile') { if (h !== '/profile/new') { location.replace('#/profile/new'); } return profileForm('new'); }
    header();
    document.body.dataset.view = parts[0] || 'home';
    const r = parts[0];
    if (!r) home();
    else if (r === 's') subject(parts[1]);
    else if (r === 't') topic(parts[1], parts[2]);
    else if (r === 'round') Engine.render(main);
    else if (r === 'summary') Engine.summary(main);
    else if (window.ROUTES[r]) window.ROUTES[r].render(main, parts);
    else if (r === 'progress') progress();
    else if (r === 'credits') credits();
    else if (r === 'parent') parent();
    else if (r === 'profile') profileForm(parts[1]);
    else notFound();
    if (!['', undefined, 's', 't'].includes(r)) document.getElementById('guide')?.remove();
    if (r !== 'round') { main.focus({ preventScroll: true }); scrollTo(0, 0); }
    m3Sync(r, parts);
    iosSync(r, parts);
  }

  // ---------- Android app mode (Material Design 3, from the shared Kolam M3 kit) ----------
  // Only inside the Android app (or ?app=android); in a browser KolamM3.init returns a stub and nothing changes.
  const M3_SUBJ = ['maths', 'english', 'science', 'world'];
  const M3_TITLES = { stories: 'stories.title', lab: 'lab.title', geo: 'geo.title', videos: 'videos.title', coding: 'coding.title', typing: 'typing.title', progress: 'nav.progress', parent: 'nav.grownups' };
  let m3Subj = null;
  const m3Actions = () => {
    const p = Store.current();
    return [
      { id: 'm3Sound', icon: PLAY.soundOn ? 'volume_up' : 'volume_off', label: PLAY.soundOn ? t('play.soundOn') : t('play.soundOff'), onClick: () => { PLAY.setSound(!PLAY.soundOn); m3.setActions(m3Actions()); } },
      { id: 'm3Lang', text: I18N.META[I18N.lang].short, lang: I18N.lang, label: t('lang.switch'), onClick: langPicker },
      ...(p ? [{ id: 'm3Who', icon: 'account_circle', label: `${t('prof.switchTo')}: ${p.name}`, onClick: () => $('#whoBtn').click() }] : []),
    ];
  };
  const m3 = window.KolamM3 ? KolamM3.init({
    primary: '#5a4ae0', title: 'Kalvi',
    destinations: [
      { id: 'home', label: t('nav.today'), icon: 'home', href: '#/' },
      { id: 'maths', label: t('nav.maths'), icon: 'calculate', href: '#/s/maths' },
      { id: 'english', label: t('nav.english'), icon: 'menu_book', href: '#/s/english' },
      { id: 'science', label: t('nav.science'), icon: 'science', href: '#/s/science' },
      { id: 'world', label: t('nav.world'), icon: 'public', href: '#/s/world' },
    ],
    actions: m3Actions(), icons: ['volume_up', 'volume_off', 'account_circle', 'insights', 'lock'],
    hide: ['.topbar', '#nav'],
    // the child switcher and other Kalvi dialogs are not <dialog>s: Back closes them first
    onBack: () => { if ($('#dialogs').innerHTML.trim()) { closeDialog(); return true; } },
  }) : { enabled: false };
  function m3Sync(r, parts) {
    if (!m3.enabled) return;
    if (r === 's' || r === 't') m3Subj = M3_SUBJ.includes(parts[1]) ? parts[1] : m3Subj;
    const h1 = main.querySelector('h1')?.textContent.trim();
    const title = !r ? t('app.name') : r === 's' ? t('nav.' + parts[1]) : (h1 && h1.length < 40 ? h1 : M3_TITLES[r] ? t(M3_TITLES[r]) : t('app.name'));
    m3.setTitle(title);
    // Tamil nav labels follow the language; full names stay as accessible names
    document.querySelectorAll('.md-nav-item').forEach(el => { const l = el.querySelector('.md-nav-label'), k = el.dataset.dest === 'home' ? 'nav.today' : 'nav.' + el.dataset.dest;
      l.textContent = t(k); l.lang = I18N.lang; el.setAttribute('aria-label', t(k)); });
    document.querySelector('.md-navigation-bar')?.setAttribute('aria-label', t('nav.main'));
    m3.setActions(m3Actions());
    // the kit resets its overrides on each route change (its listener runs after ours), so set them just after
    setTimeout(() => {
      if (!r) return;
      const up = main.querySelector('.backlink, .dr-backlink')?.getAttribute('href');   // the page's own "back to …" link (hidden in the app)
      if (r === 't') { m3.setActive(parts[1]); m3.setBack('#/s/' + parts[1]); }
      else if (r !== 's' && m3Subj && !['progress', 'parent', 'profile', 'credits'].includes(r)) { m3.setActive(m3Subj); m3.setBack(up || '#/s/' + m3Subj); }
      else if (r !== 's') { m3.setActive(null); if (up) m3.setBack(up); }
    });
  }

  // ---------- iPhone app mode (Apple HIG, from the shared Kolam iOS kit; local copy in kolam/ios) ----------
  // Only inside the Kalvi-iOS shell (or ?app=ios); KolamIOS.init returns null in a browser and nothing changes.
  // If both kits match, iOS wins (the M3 classes are removed).
  const svgUse = id => `<svg class="ios-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
  const IOS_TABS = [['home', '#/', 'i-home', 'nav.today'], ['maths', '#/s/maths', 'i-maths', 'nav.maths'], ['english', '#/s/english', 'i-english', 'nav.english'], ['science', '#/s/science', 'i-science', 'nav.science'], ['world', '#/s/world', 'i-globe', 'nav.world']];
  const ios = window.KolamIOS && (KolamIOS.isIOS || KolamIOS.detect(['Kalvi-iOS'])) ? KolamIOS.init({
    appName: 'Kalvi', uaTokens: ['Kalvi-iOS'], tint: '#4a3bcc',
    tabs: IOS_TABS.map(([id, href, ic, k]) => ({ id, label: t(k), icon: svgUse(ic), href })), currentTab: 'home', content: '#main',
  }) : null;
  if (ios) document.documentElement.classList.remove('k-android', 'k-app');
  let iosSubj = null;
  const iosActions = () => {
    const p = Store.current();
    return [
      { id: 'iosSound', icon: svgUse(PLAY.soundOn ? 'i-sound' : 'i-mute'), label: PLAY.soundOn ? t('play.soundOn') : t('play.soundOff'), onClick: () => { PLAY.setSound(!PLAY.soundOn); iosSync(document.body.dataset.view === 'home' ? '' : location.hash.split('/')[1], location.hash.replace(/^#/, '').split('/').filter(Boolean)); } },
      { id: 'iosLang', text: I18N.META[I18N.lang].short, label: t('lang.switch'), onClick: langPicker },
      ...(p ? [{ id: 'iosWho', icon: svgUse('i-user'), label: `${t('prof.switchTo')}: ${p.name}`, onClick: () => $('#whoBtn').click() }] : []),
    ];
  };
  function iosSync(r, parts) {
    if (!ios) return;
    const own = I18N.lang !== 'en';
    if (r === 's' || r === 't') iosSubj = M3_SUBJ.includes(parts[1]) ? parts[1] : iosSubj;
    const h1 = main.querySelector('h1')?.textContent.trim();
    const root = !r || r === 's';
    const title = !r ? t('nav.today') : r === 's' ? t('nav.' + parts[1]) : (h1 && h1.length < 40 ? h1 : M3_TITLES[r] ? t(M3_TITLES[r]) : t('app.name'));
    // tab labels follow the language; full names stay as accessible names
    document.querySelectorAll('.ios-tab').forEach((el, i) => { const s = el.querySelector('span'); s.textContent = t(IOS_TABS[i][3]); s.lang = I18N.lang; el.setAttribute('aria-label', t(IOS_TABS[i][3])); });
    document.querySelector('.ios-tabbar')?.setAttribute('aria-label', t('nav.main'));
    const tab = !r ? 'home' : (r === 's' || r === 't') ? parts[1] : (iosSubj && !['progress', 'parent', 'profile', 'credits'].includes(r)) ? iosSubj : null;
    KolamIOS.tabBar.select(tab);
    const upHref = main.querySelector('.backlink, .dr-backlink')?.getAttribute('href') || (r === 't' ? '#/s/' + parts[1] : tab && tab !== 'home' && !root ? '#/s/' + tab : null);
    const upLabel = upHref === '#/parent' ? t('nav.grownups') : /^#\/s\//.test(upHref || '') ? t('nav.' + upHref.slice(4)) : t('nav.today');
    if (root || r === 'profile' && !upHref) KolamIOS.navBar.set({ title, large: true, actions: iosActions(), keepTitle: true });
    else KolamIOS.navBar.set({ title, back: { label: upLabel, onClick: () => (history.length > 1 ? history.back() : (location.hash = upHref || '#/')) }, actions: iosActions(), keepTitle: true });
    document.querySelectorAll('.ios-navbar-title, .ios-largetitle').forEach(e => (own ? e.setAttribute('lang', I18N.lang) : e.removeAttribute('lang')));
    document.querySelector('.ios-navbar #iosLang')?.setAttribute('lang', I18N.lang);
    KolamIOS.enhance(main);
  }
  addEventListener('hashchange', route);
  addEventListener('keydown', e => { const v = document.body.dataset.view; if (v === 'round') Engine.keys(e); else window.ROUTES[v]?.keys?.(e); });
  window.App = { route, toast, dialog, closeDialog, avatar, applyLang, renderRound: () => { Engine.render(main); main.focus({ preventScroll: true }); scrollTo(0, 0); }, SUBJ, forBand, get parentOpen() { return parentOpen; } };
  Promise.all([Promise.race([Photo.ready, new Promise(r => setTimeout(r, 800))]), I18N.ensure(langNow())]).then(route);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
