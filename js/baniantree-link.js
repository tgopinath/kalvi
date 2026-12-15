// Baniantree account (games.baniantreee.com). When Kalvi runs inside the games site, the SDK gives the
// player trophies at learning milestones, posts their right-answer count as the best score, and keeps a
// small counter snapshot in their account. On its own the SDK keeps these in this browser. Everything is
// optional: no SDK, no change. Kalvi's own storage (kalvi.v1) and Google backup are untouched.
(function () {
  if (!window.Store) return;
  var awarded = {}, posted = 0, timer = null, cloudReady = false;
  var best = { right: 0, lessons: 0, mastered: 0, streak: 0, subjects: 0 };   // highest counts seen, merged with the account
  function award(id, title, emoji) { if (awarded[id]) return; awarded[id] = 1; try { window.Baniantree && window.Baniantree.trophy(id, title, emoji); } catch (e) {} }
  function btScore(n) { try { if (n > posted && window.Baniantree) { posted = n; window.Baniantree.score(n); } } catch (e) {} }
  function counts(p) {
    var c = { right: 0, lessons: 0, mastered: 0, streak: 0, subjects: 0 };
    if (!p || !p.subjects) return c;
    Store.SUBJECTS.forEach(function (s) {
      var sub = p.subjects[s]; if (!sub) return;
      var tried = false;
      Object.keys(sub.skills || {}).forEach(function (k) { var st = sub.skills[k]; c.right += st.ok || 0; if (st.n) tried = true; if (Store.status(st) === 'mastered') c.mastered++; });
      c.lessons += Object.keys(sub.lessons || {}).length;
      if (tried) c.subjects++;
    });
    try { c.streak = Store.streak(p); } catch (e) {}
    return c;
  }
  function merge(c) { var up = false; Object.keys(best).forEach(function (k) { var n = Number(c[k]); if (isFinite(n) && n > best[k]) { best[k] = n; up = true; } }); return up; }
  function check() {
    var b = best;
    if (b.right >= 1) award('first-right', 'First right answer', '⭐');
    if (b.right >= 100) award('right-100', '100 right answers', '💯');
    if (b.right >= 500) award('right-500', '500 right answers', '🏅');
    if (b.lessons >= 1) award('first-lesson', 'First lesson done', '📖');
    if (b.lessons >= 10) award('lessons-10', 'Ten lessons done', '📚');
    if (b.streak >= 3) award('streak-3', 'Three days in a row', '🔥');
    if (b.streak >= 7) award('streak-7', 'A whole week of learning', '📅');
    if (b.mastered >= 1) award('first-star', 'First skill mastered', '🌟');
    if (b.mastered >= 10) award('mastered-10', 'Ten skills mastered', '🧠');
    if (b.subjects >= 4) award('all-subjects', 'Tried every subject', '🎒');
    btScore(b.right);
  }
  function onSave() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      try {
        var p = Store.db.profiles.length && Store.current();
        if (!p) return;
        var up = merge(counts(p));
        check();
        if (up && cloudReady) window.Baniantree.save({ v: 1, right: best.right, lessons: best.lessons, mastered: best.mastered, streak: best.streak, subjects: best.subjects });
      } catch (e) {}
    }, 1500);
  }
  Store.on(onSave);
  function cloudLoad() {
    try {
      if (!window.Baniantree) return;
      window.Baniantree.ready().then(function (r) {
        if (!r.embedded) { onSave(); return; }
        return window.Baniantree.load().then(function (d) {
          if (d && d.v === 1) merge(d);
          cloudReady = true;
          var p = Store.db.profiles.length && Store.current();
          if (p) merge(counts(p));
          check();
          window.Baniantree.save({ v: 1, right: best.right, lessons: best.lessons, mastered: best.mastered, streak: best.streak, subjects: best.subjects });
        });
      }).catch(function () {});
    } catch (e) {}
  }
  if (window.Baniantree) cloudLoad(); else { var s = document.getElementById('btsdk'); if (s) s.addEventListener('load', cloudLoad); }
})();
