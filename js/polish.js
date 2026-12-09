// Kalvi Polish: a confetti finish on the round summary (visual only; reads nothing, saves nothing).
// Skipped for reduced motion and inside the iPhone app. ~36 DOM pieces, CSS-animated, removed after 3.5s.
(function () {
  const main = document.getElementById('main');
  if (!main || !window.MutationObserver) return;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('k-ios');
  const COLS = ['#ffc9e3', '#ffe69a', '#bdebd3', '#cbe3ff', '#ddd4ff', '#ffd4bc', '#6c5ce0', '#ff8fc0'];
  let last = null;
  function confetti() {
    if (calm()) return;
    const host = document.createElement('div'); host.className = 'kp-confetti'; host.setAttribute('aria-hidden', 'true');
    const n = innerWidth < 600 ? 28 : 40;
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = COLS[i % COLS.length];
      p.style.setProperty('--x', (Math.random() * 160 - 80).toFixed(0) + 'px');
      p.style.setProperty('--r', (Math.random() * 900 - 450).toFixed(0) + 'deg');
      p.style.setProperty('--d', (Math.random() * .5).toFixed(2) + 's');
      p.style.setProperty('--t', (1.9 + Math.random() * 1.2).toFixed(2) + 's');
      host.appendChild(p);
    }
    document.body.appendChild(host);
    setTimeout(() => host.remove(), 3600);
  }
  new MutationObserver(() => {
    const s = main.querySelector(':scope > .summary');
    if (s && s !== last) { last = s; if (s.querySelector('.sum-meter i.ok')) setTimeout(confetti, 350); }
  }).observe(main, { childList: true });
})();
