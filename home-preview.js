// Reuse one muted, inline video element across all clips, including on WebKit.
(() => {
  const showcase = document.querySelector('[data-home-preview]');
  if (!showcase || !('IntersectionObserver' in window)) return;
  const items = JSON.parse(showcase.querySelector('#home-preview-items').textContent).filter(item => item.video);
  if (items.length < 2) return;
  const link = showcase.querySelector('.home-preview-link');
  const title = showcase.querySelector('.home-preview-title');
  const button = showcase.querySelector('.home-preview-pause');
  const video = link.querySelector('video');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const connection = navigator.connection;
  const clipLimit = 8;
  const loadLimit = 10000;
  let poster = showcase.querySelector('.home-preview-poster');
  let nextPoster;
  let index = 0;
  let visible = false;
  let pausedByUser = false;
  let playbackBlocked = false;
  let explicitStart = false;
  let pointerHeld = false;
  let timer;
  let playAttempt = 0;

  function enabled() {
    return explicitStart || (!reducedMotion.matches && !connection?.saveData);
  }
  function shouldPlay() {
    return enabled() && visible && !document.hidden &&
      !pausedByUser && !playbackBlocked && !pointerHeld && !link.matches(':focus-visible');
  }
  function clearTimer() {
    clearTimeout(timer);
    timer = undefined;
  }
  function pauseVideo(unload = false) {
    clearTimer();
    playAttempt++;
    video.autoplay = false;
    video.pause();
    if (unload) {
      video.hidden = true;
      if (video.hasAttribute('src')) {
        video.removeAttribute('src');
        video.load();
      }
    }
  }
  function renderControl() {
    const paused = pausedByUser || playbackBlocked || !enabled();
    button.hidden = false;
    button.textContent = paused ? 'Play' : 'Pause';
    button.setAttribute('aria-label', paused ? 'Play project previews' : 'Pause project previews');
  }
  function preloadPoster() {
    if (!shouldPlay()) return;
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
    pauseVideo(true);
    index = (index + 1) % items.length;
    const item = items[index];
    // Keep the displayed image, title and link bound to the same project.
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
  function blockPlayback(attempt) {
    if (attempt !== playAttempt || !shouldPlay()) return;
    // If autoplay is denied or loading fails, keep the current linked poster.
    // A direct Play tap retries in the user's gesture; never rotate stills.
    playbackBlocked = true;
    pauseVideo(true);
    renderControl();
  }
  function watchPlayback(attempt) {
    clearTimer();
    timer = setTimeout(() => blockPlayback(attempt), loadLimit);
  }
  function update() {
    renderControl();
    if (!shouldPlay()) {
      pauseVideo(!enabled() || playbackBlocked);
      return;
    }
    preloadPoster();
    const item = items[index];
    if (!video.hasAttribute('src')) {
      video.poster = item.poster;
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('webkit-playsinline', '');
      // WebKit needs a visible, muted inline element, not an invisible one
      // waiting for its own playing event before becoming visible.
      video.hidden = false;
      video.autoplay = true;
      video.src = item.video;
    }
    if (video.ended || video.currentTime >= clipLimit) { goNext(); return; }
    if (!video.paused && video.readyState >= 3) return;
    const attempt = ++playAttempt;
    watchPlayback(attempt);
    video.play().catch(() => blockPlayback(attempt));
  }

  video.addEventListener('playing', () => {
    if (!shouldPlay()) { pauseVideo(); return; }
    clearTimer();
  });
  video.addEventListener('ended', goNext);
  video.addEventListener('timeupdate', () => {
    if (video.currentTime >= clipLimit) goNext();
  });
  video.addEventListener('error', () => {
    if (video.hasAttribute('src') && video.error) blockPlayback(playAttempt);
  });
  video.addEventListener('waiting', () => {
    if (shouldPlay()) watchPlayback(playAttempt);
  });
  const observer = new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.target === showcase && entry.intersectionRatio >= .3);
    update();
  }, {threshold: [0, .3]});
  observer.observe(showcase);
  button.addEventListener('click', () => {
    if (pausedByUser || playbackBlocked || !enabled()) {
      explicitStart = true;
      playbackBlocked = false;
      pausedByUser = false;
      // Run play() synchronously within this gesture rather than a timer.
    } else {
      pausedByUser = true;
    }
    update();
  });
  // Freeze the current project during keyboard focus or a press, not hover.
  link.addEventListener('focus', () => { if (link.matches(':focus-visible')) update(); });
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
  function preferenceChanged() {
    explicitStart = false;
    update();
  }
  reducedMotion.addEventListener?.('change', preferenceChanged);
  connection?.addEventListener?.('change', preferenceChanged);
  window.addEventListener('pagehide', () => { visible = false; pauseVideo(true); });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { observer.unobserve(showcase); observer.observe(showcase); }
  });
})();
