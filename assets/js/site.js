(() => {
  // Phone layouts scale their figures to the screen width
  const root = document.documentElement;
  const setWidth = () => root.style.setProperty('--vw', root.clientWidth);
  setWidth();
  addEventListener('resize', setWidth);

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Logo ticker (phone and tablet): 40px per second, pauses on hover
  const SPEED = 40;
  const tickers = [...document.querySelectorAll('[data-ticker]')].map(ul => ({ ul, items: [...ul.children] }));
  const build = ({ ul, items }) => {
    const box = ul.parentElement.clientWidth;
    if (!box) return;
    ul.classList.remove('run');
    ul.querySelectorAll('[data-copy]').forEach(n => n.remove());
    const gap = parseFloat(getComputedStyle(ul).columnGap) || 0;
    const set = items.reduce((w, li) => w + li.getBoundingClientRect().width + gap, 0);
    if (!set) return;
    for (let i = Math.ceil(box / set); i > 0; i--) {
      items.forEach(li => {
        const c = li.cloneNode(true);
        c.dataset.copy = '';
        c.setAttribute('aria-hidden', 'true');
        ul.append(c);
      });
    }
    ul.style.setProperty('--d', -set + 'px');
    ul.style.setProperty('--t', set / SPEED + 's');
    ul.classList.add('run');
  };
  const buildAll = () => tickers.forEach(build);
  let width = innerWidth, timer;
  addEventListener('resize', () => {
    if (innerWidth === width) return;
    width = innerWidth;
    clearTimeout(timer);
    timer = setTimeout(buildAll, 150);
  });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(buildAll);

  // Videos: muted loops that play only while they are on screen
  const videos = [...document.querySelectorAll('video')];
  if (!('IntersectionObserver' in window) || still) {
    videos.forEach(v => { v.controls = true; });
    return;
  }
  const visible = new Set();
  const play = v => {
    if (!visible.has(v) || !v.paused) return;
    v.muted = v.defaultMuted = true;
    v.play().catch(() => {});
  };
  const io = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { visible.add(target); play(target); }
    else { visible.delete(target); target.pause(); }
  }), { rootMargin: '100px' });
  videos.forEach(v => {
    // Try again once data arrives, and reload a file that failed to load
    ['loadeddata', 'canplay'].forEach(e => v.addEventListener(e, () => play(v)));
    let tries = 0;
    v.addEventListener('error', () => {
      if (tries++ > 2) return;
      setTimeout(() => {
        v.src = v.src.split('?')[0] + '?retry=' + Date.now();
        v.load();
        play(v);
      }, 1500 * tries);
    });
    io.observe(v);
  });
  // Browsers that hold back autoplay allow it after the first touch, click or scroll
  ['pointerdown', 'touchend', 'scroll'].forEach(e => addEventListener(e, () => videos.forEach(play), { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) videos.forEach(play); });
})();
