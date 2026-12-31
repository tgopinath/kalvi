// Listen: device speech, per language. A line can mix languages: [{text, lang}] segments are read in order.
// In Tamil mode a ta-IN voice is used when the device has one; otherwise the Tamil line is skipped with a
// quiet notice and any English segments are still read. The other Indian languages (hi, te, kn, ml, bn, mr, gu) work
// the same way with the device's <code>-IN voice (no recorded clips for them yet, so they always use device speech).
// Fallback: a Marathi line with no Marathi voice is read by a Hindi voice (same Devanagari script, close enough to
// follow); any other language with no voice is skipped with the notice.
(function () {
  let busy = null, queue = [], voices = [], audio = null;
  // how ×, ÷ and − are read in each language (machine-written for hi, te, kn, ml, bn, mr, gu: needs a native check)
  const OPS = { en: [' times ', ' divided by ', ' minus '], ta: [' பெருக்கல் ', ' வகுத்தல் ', ' கழித்தல் '], hi: [' गुणा ', ' भाग ', ' घटा '],
    te: [' గుణించు ', ' భాగించు ', ' తీసివేయి '], kn: [' ಗುಣಿಸು ', ' ಭಾಗಿಸು ', ' ಕಳೆ '], ml: [' ഗുണം ', ' ഹരണം ', ' കുറയ്ക്കുക '],
    bn: [' গুণ ', ' ভাগ ', ' বিয়োগ '], mr: [' गुणिले ', ' भागिले ', ' वजा '], gu: [' ગુણ્યા ', ' ભાગ્યા ', ' ઓછા '] };
  // recorded clips (tools/voice.mjs): web fetches each on demand (the service worker caches it); the APK bundles the
  // most-used set and streams the rest from the live site when online; anything else uses device speech.
  const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h.toString(36); };
  const clean = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const CLIPS = new Set(window.VOICE_CLIPS || []), CORE = new Set(window.VOICE_CORE || []);
  const native = () => !!window.Capacitor?.isNativePlatform?.();
  function clipUrl(seg) { if (seg.lang !== 'ta' && seg.lang !== 'en' && seg.lang) return null; const id = `${seg.lang === 'ta' ? 'ta' : 'en'}-${hash((seg.lang === 'ta' ? 'ta' : 'en') + '|' + clean(seg.text))}`; if (!CLIPS.has(id)) return null; if (native() && !CORE.has(id)) return navigator.onLine ? `https://kalvi-learn.vercel.app/audio/${id}.m4a` : null; return `audio/${id}.m4a`; }
  const load = () => { try { voices = speechSynthesis.getVoices(); } catch {} };
  load(); try { speechSynthesis.onvoiceschanged = load; } catch {}
  const FALLBACK = { mr: 'hi' };
  const own = lang => voices.find(v => new RegExp('^' + lang + '[-_]IN', 'i').test(v.lang)) || voices.find(v => new RegExp('^' + lang + '([-_]|$)', 'i').test(v.lang)) || null;
  const pick = lang => !lang || lang === 'en'
    ? voices.find(v => /en[-_]IN/i.test(v.lang)) || voices.find(v => /en[-_](GB|US)/i.test(v.lang)) || null
    : own(lang) || (FALLBACK[lang] && own(FALLBACK[lang])) || null;
  const hasTamil = () => { load(); return !!pick('ta'); };
  const has = l => (l && l !== 'en') ? (load(), !!pick(l)) : true;
  const mark = (btn, on) => { busy?.classList.remove('talking'); busy?.setAttribute('aria-pressed', 'false'); busy = on ? btn : null; if (btn && on) { btn.classList.add('talking'); btn.setAttribute('aria-pressed', 'true'); } };
  function stop() { queue = []; try { audio?.pause(); } catch {} audio = null; try { speechSynthesis.cancel(); } catch {} mark(null, false); }
  function play(segs, btn, opt = {}) {
    const same = busy && busy === btn; stop(); if (same) return;
    load();
    segs = (Array.isArray(segs) ? segs : [{ text: segs, lang: opt.lang || 'en' }]).filter(s => s && s.text);
    const usable = segs.filter(s => clipUrl(s) || ('speechSynthesis' in window && has(s.lang)));
    if (usable.length < segs.length) opt.onMissing?.(segs.find(s => !usable.includes(s))?.lang || 'ta');
    if (!usable.length) return;
    queue = usable; mark(btn, true);
    const next = () => {
      const s = queue.shift(); if (!s) { mark(btn, false); return; }
      let url = clipUrl(s);
      if (!url && /[.?!]\s/.test(s.text)) { const parts = clean(s.text).split(/(?<=[.?!])\s+/).map(x => ({ ...s, text: x })); if (parts.length > 1 && parts.some(clipUrl)) { queue.unshift(...parts); return next(); } }
      if (url) { audio = new Audio(url); audio.playbackRate = Math.max(.7, (opt.rate ?? .9) / .9); audio.onended = next; audio.onerror = () => { audio = null; speak(s); }; audio.play().catch(() => speak(s)); return; }
      speak(s);
    };
    const speak = s => { if (!('speechSynthesis' in window) || !has(s.lang)) return next();
      const W = OPS[s.lang] || OPS.en;
      const u = new SpeechSynthesisUtterance(s.text.replace(/<[^>]+>/g, '').replace(/×/g, W[0]).replace(/÷/g, W[1]).replace(/−/g, W[2]));
      const v = pick(s.lang); u.lang = v?.lang?.replace('_', '-') || window.I18N?.locale(s.lang) || 'en-IN'; if (v) u.voice = v;
      u.rate = (opt.rate ?? 0.9) * (s.slow ? 0.75 : 1); u.pitch = 1.05;
      u.onend = next; u.onerror = () => mark(btn, false);
      speechSynthesis.speak(u);
    };
    next();
  }
  window.Voice = { play, stop, hasTamil, has };
})();
