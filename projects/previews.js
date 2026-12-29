// Playback is passive. Image links retain native tap, click and keyboard navigation.
(() => {
  const links = [...document.querySelectorAll('#project-list a[data-preview]')];
  if (!links.length || !window.IntersectionObserver) return;
  const touch = matchMedia('(hover: none)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new Map();
  const finished = new Set();
  let current;
  let timeout;
  let hovered;

  function stop() {
    clearTimeout(timeout);
    if (!current) return;
    current.link.classList.remove('playing');
    current.video.pause();
    current.video.removeAttribute('src');
    current.video.load();
    current.video.remove();
    current = null;
  }

  function update() {
    const eligible = links.filter(link =>
      visible.get(link) >= 0.65 && !finished.has(link) && !link.closest('[hidden]'));
    const distance = link => {
      const box = link.getBoundingClientRect();
      return Math.abs(box.top + box.height / 2 - innerHeight / 2);
    };
    const next = touch.matches
      ? eligible.sort((left, right) => distance(left) - distance(right))[0]
      : hovered;
    if (document.hidden || reducedMotion.matches || navigator.connection?.saveData ||
        !next || !visible.get(next) || finished.has(next) || next.closest('[hidden]')) {
      stop();
      return;
    }
    if (current?.link === next) return;
    stop();
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    current = {link: next, video};
    timeout = setTimeout(() => {
      function finish() {
        if (current?.video !== video) return;
        finished.add(next);
        // On tablets, the next card in the row can now play.
        update();
      }
      video.addEventListener('playing', () => {
        if (current?.video === video) next.classList.add('playing');
      });
      video.addEventListener('ended', finish);
      video.addEventListener('timeupdate', () => { if (video.currentTime >= 8) finish(); });
      video.addEventListener('error', finish);
      video.src = next.dataset.preview;
      next.append(video);
      video.play().catch(finish);
    }, touch.matches ? 450 : 200);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      visible.set(entry.target, entry.intersectionRatio);
      if (!entry.isIntersecting) finished.delete(entry.target);
    }
    update();
  }, {threshold: [0, 0.25, 0.65, 0.9, 1]});
  for (const link of links) {
    observer.observe(link);
    link.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovered = link;
      update();
    });
    link.addEventListener('pointerleave', () => {
      hovered = null;
      if (!touch.matches) finished.delete(link);
      update();
    });
  }
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener('change', update);
  touch.addEventListener('change', update);
  window.addEventListener('pagehide', () => {
    hovered = null;
    stop();
  });
  // Back and Forward can restore this page without running the script again.
  window.addEventListener('pageshow', event => { if (event.persisted) update(); });
})();
