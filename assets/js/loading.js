// A picture that fails on a weak connection is tried twice more; until it arrives its place stays empty
(() => {
  const again = (el, n) => {
    if (n > 2) return;
    el.style.visibility = 'hidden';
    const url = el.src.split('?')[0];
    setTimeout(() => {
      el.onload = () => { el.style.visibility = ''; el.onload = el.onerror = null; };
      el.onerror = () => again(el, n + 1);
      el.removeAttribute('srcset');
      el.src = url + '?again=' + n;
    }, 1200 * n);
  };
  document.querySelectorAll('img').forEach(el => {
    if (el.complete && el.src && !el.naturalWidth && el.loading !== 'lazy') again(el, 1);
    else el.addEventListener('error', () => { if (!el.onerror) again(el, 1); }, { once: true });
  });
})();
// Shows a shimmer in place of each picture or video until it can be seen
(() => {
  const wait = (el, ready, listen) => {
    if (ready()) return;
    const box = el.parentElement;
    if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
    box.classList.add('is-loading');
    const done = () => { box.classList.remove('is-loading'); box.classList.add('has-loaded'); };
    listen(done);
    if (ready()) done();
  };
  document.querySelectorAll('img:not(.siplogo)').forEach(el => wait(el, () => el.complete && el.naturalWidth > 0, done => {
    el.addEventListener('load', done, { once: true });
    el.addEventListener('error', done, { once: true });
  }));
  document.querySelectorAll('video[poster]').forEach(el => {
    const p = new Image();
    p.src = el.poster;
    wait(el, () => p.complete, done => {
      p.addEventListener('load', done, { once: true });
      p.addEventListener('error', done, { once: true });
      el.addEventListener('loadeddata', done, { once: true });
    });
  });
})();
