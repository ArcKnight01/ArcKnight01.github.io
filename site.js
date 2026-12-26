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
document.addEventListener('focusin', event => {
  event.target.closest('.reveal')?.classList.add('visible');
  event.target.closest('.arrive')?.classList.add('visible');
});
document.getElementById('year').textContent = new Date().getFullYear();
// Expand/collapse preview chips independently of the full skill filter.
for (const button of document.querySelectorAll('.skill-more-button')) {
  const list = button.closest('.preview-skill-tags');
  const moreCount = Number(button.dataset.moreCount);
  button.addEventListener('click', () => {
    const expanded = list.classList.toggle('skills-expanded');
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', expanded ? 'Show fewer skills' : 'Show ' + moreCount + ' more skills');
    button.textContent = expanded ? '−' : '+' + moreCount;
  });
}
// Shared skill filter: skills are static, accessible links on each card.
const skillFilter = document.querySelector('[data-skill-filter]');
if (skillFilter) {
  const kind = skillFilter.dataset.skillFilter;
  const selector = kind === 'projects' ? '#project-list .project-row' : '.experience-row';
  const rows = [...document.querySelectorAll(selector)];
  const select = skillFilter.querySelector('select');
  const search = skillFilter.querySelector('#skill-search');
  const searchResult = skillFilter.querySelector('#skill-search-result');
  const clear = skillFilter.querySelector('.skill-clear');
  const count = skillFilter.querySelector('#skill-count');
  const cross = skillFilter.querySelector('[data-skill-cross]');
  const empty = document.querySelector('.skill-empty');
  const categories = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('.experience-group')];
  const skillsByRow = new Map(rows.map(row => [row, [...row.querySelectorAll('[data-skill]')].map(tag => tag.dataset.skill)]));
  const assignedSkills = new Set([...skillsByRow.values()].flat());
  const vocabulary = typeof portfolioSkillVocabulary !== 'undefined' ? portfolioSkillVocabulary : [];
  const aliases = typeof portfolioSkillAliases !== 'undefined' ? portfolioSkillAliases : {};
  const skills = [...new Set([...vocabulary, ...assignedSkills])].sort((a, b) => a.localeCompare(b));
  const normalise = value => value.trim().toLocaleLowerCase();
  const canonical = value => skills.find(skill => normalise(skill) === normalise(value))
    || Object.entries(aliases).find(([alias]) => normalise(alias) === normalise(value))?.[1] || value;

  function populateSkills(selected = select.value) {
    const query = normalise(search?.value || '');
    const matching = skills.filter(skill => normalise(skill).includes(query)
      || Object.entries(aliases).some(([alias, target]) => target === skill && normalise(alias).includes(query)));
    select.replaceChildren(new Option('All skills', ''));
    for (const skill of matching) select.add(new Option(skill, skill));
    // Keep the current filter selectable while the visitor browses other skill names.
    if (selected && !matching.includes(selected)) select.add(new Option(selected, selected));
    select.value = selected;
    if (searchResult) searchResult.textContent = query
      ? matching.length + ' of ' + skills.length + ' skill names match; select one to filter.'
      : skills.length + ' skill names from the portfolio and C.V.; only documented associations filter the cards.';
  }
  search?.addEventListener('input', () => populateSkills());
  let category = 'All';

  function render() {
    let visible = 0;
    for (const row of rows) {
      const matchesCategory = category === 'All' || row.dataset.category === category;
      const matchesSkill = !select.value || skillsByRow.get(row).includes(select.value);
      row.hidden = !(matchesCategory && matchesSkill);
      if (!row.hidden) { visible++; row.classList.add('visible'); }
      for (const tag of row.querySelectorAll('[data-skill]')) {
        const selected = tag.dataset.skill === select.value;
        tag.classList.toggle('selected', selected);
        if (selected) tag.setAttribute('aria-current', 'true');
        else tag.removeAttribute('aria-current');
      }
    }
    for (const button of categories) {
      const selected = button.dataset.filter === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    for (const group of groups) group.hidden = !group.querySelector('.experience-row:not([hidden])');
    const noun = kind === 'projects' ? 'projects' : 'experience entries';
    count.textContent = visible + ' of ' + rows.length + ' ' + noun + ' shown';
    empty.hidden = visible !== 0;
    empty.textContent = select.value && !assignedSkills.has(select.value)
      ? (skills.includes(select.value) ? 'This skill is in the shared vocabulary, but no ' + noun + ' are tagged with it here. Browse the other list or clear the filters.' : 'This skill name is not in the shared vocabulary. Search available skill names or clear the filters.')
      : 'No ' + noun + ' match these filters. Try another skill or clear the filters.';
    clear.hidden = !select.value && category === 'All';
    const other = kind === 'projects' ? 'experience' : 'projects';
    const target = new URL('/' + other + '/', location.origin);
    if (select.value) target.searchParams.set('skill', select.value);
    cross.href = target.pathname + target.search;
    cross.textContent = select.value ? 'Browse ' + other + ' with this skill' : 'Browse ' + other;
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    const skill = canonical(params.get('skill') || '');
    if (search) search.value = '';
    // Retain old or unrecognised shared URL filters without assigning them to a card.
    populateSkills(skill);
    category = categories.some(button => button.dataset.filter === params.get('category')) ? params.get('category') : 'All';
    render();
  }

  function applyFilters() {
    const url = new URL(location.href);
    if (select.value) url.searchParams.set('skill', select.value);
    else url.searchParams.delete('skill');
    if (category === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (url.href !== location.href) history.pushState(null, '', url);
    render();
  }

  for (const button of categories) button.addEventListener('click', () => {
    category = button.dataset.filter;
    applyFilters();
  });
  select.addEventListener('change', applyFilters);
  clear.addEventListener('click', () => {
    if (search) search.value = '';
    populateSkills('');
    category = 'All';
    applyFilters();
    select.focus();
  });
  for (const row of rows) for (const tag of row.querySelectorAll('[data-skill]')) {
    tag.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (search) search.value = '';
      populateSkills(tag.dataset.skill);
      applyFilters();
      select.focus({preventScroll: true});
      skillFilter.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
  }
  window.addEventListener('popstate', readUrl);
  readUrl();
  skillFilter.hidden = false;
}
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
    // Show the page's own caption, which carries the photo credit; alt text stays on the image.
    const caption = photo.querySelector('span')?.textContent.trim() || image.alt;
    viewer.querySelector('p').textContent = `${current + 1} / ${photos.length} · ${caption}`;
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
