// Only the visible homepage showcase plays; the existing project page catalogue is unchanged.
(() => {
  const showcase = document.querySelector('[data-home-preview]');
  if (!showcase || !('IntersectionObserver' in window)) return;
  const items = JSON.parse(showcase.querySelector('#home-preview-items').textContent);
  if (items.length < 2) return;
  const link = showcase.querySelector('.home-preview-link');
  const title = showcase.querySelector('.home-preview-title');
  const button = showcase.querySelector('.home-preview-pause');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const clipLimit = 8;
  const posterDuration = 5000;
  const loadLimit = 10000;
  let poster = showcase.querySelector('.home-preview-poster');
  let nextPoster;
  let index = 0;
  let video;
  let failed = false;
  let visible = false;
  let pausedByUser = false;
  let pointerHeld = false;
  let timer;

  function enabled() {
    return !reducedMotion.matches && !connection?.saveData;
  }
  function shouldPlay() {
    return enabled() && visible && !document.hidden &&
      !pausedByUser && !pointerHeld && !link.matches(':focus');
  }
  function clearTimer() {
    clearTimeout(timer);
    timer = undefined;
  }
  function stopVideo() {
    clearTimer();
    if (!video) return;
    const old = video;
    video = undefined;
    old.pause();
    old.removeAttribute('src');
    old.load();
    old.remove();
  }
  function preloadPoster() {
    if (!enabled() || !visible || document.hidden || pausedByUser) return;
    const next = items[(index + 1) % items.length];
    if (nextPoster?.getAttribute('src') === next.poster) return;
    nextPoster = new Image();
    nextPoster.className = 'home-preview-poster';
    nextPoster.alt = '';
    nextPoster.decoding = 'async';
    nextPoster.src = next.poster;
  }
  function goNext() {
    if (!shouldPlay()) return;
    stopVideo();
    failed = false;
    index = (index + 1) % items.length;
    const item = items[index];
    // Remove the previous frame before changing its link so image and destination agree.
    const image = nextPoster || new Image();
    image.className = 'home-preview-poster';
    image.alt = '';
    if (image.getAttribute('src') !== item.poster) image.src = item.poster;
    poster.replaceWith(image);
    poster = image;
    nextPoster = undefined;
    link.href = item.href;
    link.setAttribute('aria-label', 'View ' + item.title);
    title.replaceChildren(document.createTextNode(item.title + ' '));
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    title.append(arrow);
    update();
  }
  function fallback(current) {
    if (current !== video) return;
    stopVideo();
    failed = true;
    update();
  }
  function update() {
    clearTimer();
    button.hidden = !enabled();
    button.textContent = pausedByUser ? 'Play' : 'Pause';
    button.setAttribute('aria-label', pausedByUser ? 'Play project previews' : 'Pause project previews');
    if (!shouldPlay()) {
      if (!enabled()) stopVideo();
      else video?.pause();
      return;
    }
    preloadPoster();
    const item = items[index];
    if (!item.video || failed) {
      timer = setTimeout(goNext, posterDuration);
      return;
    }
    if (!video) {
      const current = document.createElement('video');
      current.muted = true;
      current.playsInline = true;
      current.preload = 'none';
      current.setAttribute('aria-hidden', 'true');
      video = current;
      current.addEventListener('playing', () => {
        if (video !== current || !shouldPlay()) return;
        clearTimer();
        current.classList.add('playing');
      });
      current.addEventListener('ended', () => { if (video === current) goNext(); });
      current.addEventListener('timeupdate', () => {
        if (video === current && current.currentTime >= clipLimit) goNext();
      });
      current.addEventListener('error', () => fallback(current));
      current.addEventListener('waiting', () => {
        if (video === current && shouldPlay()) {
          clearTimer();
          timer = setTimeout(() => fallback(current), loadLimit);
        }
      });
      current.src = item.video;
      link.insertBefore(current, title);
    }
    const current = video;
    if (current.ended || current.currentTime >= clipLimit) { goNext(); return; }
    // Already-playing video needs no new watchdog; a new play or stall does.
    if (!current.paused && current.readyState >= 3) return;
    timer = setTimeout(() => fallback(current), loadLimit);
    current.play().catch(() => {
      if (video === current && shouldPlay()) fallback(current);
    });
  }

  const observer = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.target === showcase && entry.intersectionRatio >= .3);
    update();
  }, {threshold: [0, .3]});
  observer.observe(showcase);
  button.addEventListener('click', () => {
    pausedByUser = !pausedByUser;
    update();
  });
  // Freeze the visible project while it is focused or being pressed, so the target
  // cannot switch underneath a keyboard, mouse, or touch activation.
  link.addEventListener('focus', update);
  link.addEventListener('blur', update);
  link.addEventListener('pointerdown', () => { pointerHeld = true; update(); });
  function releasePointer() {
    if (!pointerHeld) return;
    pointerHeld = false;
    setTimeout(update, 0);
  }
  window.addEventListener('pointerup', releasePointer);
  window.addEventListener('pointercancel', releasePointer);
  document.addEventListener('visibilitychange', update);
  reducedMotion.addEventListener?.('change', update);
  connection?.addEventListener?.('change', update);
  window.addEventListener('pagehide', () => { visible = false; stopVideo(); });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { observer.unobserve(showcase); observer.observe(showcase); }
  });
})();
