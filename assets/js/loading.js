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
