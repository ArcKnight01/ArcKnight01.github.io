document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
menuButton.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(expanded));
  navigation.classList.toggle('open', expanded);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: .07 });
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(other => {
    other.classList.toggle('active', other === button);
    other.setAttribute('aria-pressed', String(other === button));
  });
  let count = 0;
  document.querySelectorAll('#project-list .project-row').forEach(row => {
    row.hidden = button.dataset.filter !== 'All' && row.dataset.category !== button.dataset.filter;
    if (!row.hidden) { count++; row.classList.add('visible'); }
  });
  document.getElementById('project-count').textContent = `${count} projects shown`;
}));
document.querySelectorAll('[data-video]').forEach(button => button.addEventListener('click', () => {
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(button.dataset.video)}?autoplay=1`;
  iframe.title = 'MIT Maker Portfolio — Aidan Carrier';
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
  iframe.allowFullscreen = true;
  button.replaceWith(iframe);
}));
document.getElementById('contact-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = form.elements.fullName.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = `Portfolio enquiry from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  location.href = `mailto:arcarrier01@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.getElementById('form-status').textContent = 'Your email draft is ready to open. If no email app opens, contact arcarrier01@gmail.com directly.';
});
// Preserve project links shared from the earlier portfolio version.
if (location.hash.startsWith('#project=')) {
  const id = decodeURIComponent(location.hash.slice(9));
  if (/^[a-z0-9-]+$/.test(id)) location.replace(`/${id}/`);
}

// Animate individual elements so long sections stay readable on small screens.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll('.story > :is(h1,h2,p,.button), .shot, .chapter > .film, .pipeline h3, .pipeline p, .turn a, .project-copy .button').forEach(element => {
    element.classList.add('arrive');
    element.style.setProperty('--delay', element.previousElementSibling ? '75ms' : '0ms');
    observer.observe(element);
  });
}

const photos = [...document.querySelectorAll('.shot a')];
if (photos.length && 'HTMLDialogElement' in window) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-label', 'Project photos');
  viewer.innerHTML = `
    <button aria-label="Close" autofocus>Close</button>
    <img alt="">
    <div>
      <p aria-live="polite"></p>
      <button aria-label="Previous photo">Previous</button>
      <button aria-label="Next photo">Next</button>
    </div>`;
  document.body.append(viewer);
  const [close, previous, next] = viewer.querySelectorAll('button');
  const image = viewer.querySelector('img');
  let current = 0;
  function show(index) {
    current = (index + photos.length) % photos.length;
    const photo = photos[current];
    image.src = photo.href;
    image.alt = photo.querySelector('img').alt;
    viewer.querySelector('p').textContent = `${current + 1} / ${photos.length} · ${image.alt}`;
  }
  photos.forEach((photo, index) => {
    photo.setAttribute('aria-haspopup', 'dialog');
    photo.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });
  previous.hidden = next.hidden = photos.length < 2;
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  close.onclick = () => viewer.close();
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

// Keep source order while fitting photos of different heights into two columns.
if ('ResizeObserver' in window) {
  document.documentElement.classList.add('masonry');
  const rows = new ResizeObserver(entries => {
    for (const { target, contentRect } of entries) {
      target.parentElement.style.setProperty('--rows', Math.ceil((contentRect.height + 16) / 4));
    }
  });
  document.querySelectorAll('.competition .shot a').forEach(link => rows.observe(link));
}

// Load the YouTube player only when the visitor chooses a clip.
document.querySelectorAll('[data-player]').forEach(button => {
  button.addEventListener('click', () => {
    const frame = button.nextElementSibling.content.querySelector('iframe').cloneNode();
    frame.src += '?autoplay=1';
    frame.allow = 'autoplay; fullscreen; encrypted-media; picture-in-picture';
    button.replaceWith(frame);
    frame.focus();
  });
});
