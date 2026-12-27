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
document.getElementById('year').textContent = new Date().getFullYear();
// Expand/collapse preview chips independently of the full skill filter.
for (const button of document.querySelectorAll('.skill-more-button')) {
  const list = button.closest('.preview-skill-tags');
  const moreCount = Number(button.dataset.moreCount);
  if (!list || !Number.isInteger(moreCount) || moreCount < 1) continue;
  button.addEventListener('click', () => {
    const expanded = list.classList.toggle('skills-expanded');
    button.setAttribute('aria-expanded', String(expanded));
    button.setAttribute('aria-label', expanded ? 'Show fewer skills' : 'Show ' + moreCount + ' more skills');
    button.textContent = expanded ? '−' : '+' + moreCount;
  });
  list.classList.add('skills-ready');
}
// Shared skill filter: one searchable, multi-select combobox for the full vocabulary.
const skillFilter = document.querySelector('[data-skill-filter]');
if (skillFilter) {
  const kind = skillFilter.dataset.skillFilter;
  const selector = kind === 'projects' ? '#project-list .project-row' : '.experience-row';
  const rows = [...document.querySelectorAll(selector)];
  const select = skillFilter.querySelector('select');
  const nativeFilter = skillFilter.querySelector('.skill-filter-native');
  const combo = skillFilter.querySelector('.skill-combobox');
  const search = skillFilter.querySelector('#skill-search');
  const optionsList = skillFilter.querySelector('#skill-options');
  const selectedPanel = skillFilter.querySelector('.selected-skills');
  const selectedList = skillFilter.querySelector('#selected-skill-list');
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
    || Object.entries(aliases).find(([alias]) => normalise(alias) === normalise(value))?.[1] || value.trim();
  const spellings = new Map(skills.map(skill => [skill, [skill, ...Object.entries(aliases)
    .filter(([, target]) => target === skill).map(([alias]) => alias)].map(normalise)]));
  const enhanced = Boolean(combo && search && optionsList && selectedPanel && selectedList);
  let category = 'All';
  let selectedSkills = [];
  let matching = skills;
  let activeIndex = -1;
  let popupOpen = false;

  function updateClear() {
    clear.hidden = !selectedSkills.length && category === 'All' && !search?.value.trim();
  }

  function matchingSkills() {
    const query = normalise(search?.value || '');
    if (!query) return skills;
    const rank = skill => {
      const terms = spellings.get(skill);
      if (terms.some(term => term === query)) return 0;
      if (terms.some(term => term.startsWith(query))) return 1;
      return terms.some(term => term.includes(query)) ? 2 : 3;
    };
    return skills.filter(skill => rank(skill) < 3).sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  }

  function updateNativeOptions() {
    const display = enhanced ? skills : matching;
    const values = [...new Set([...display, ...selectedSkills])];
    select.replaceChildren();
    if (!select.multiple) select.add(new Option('All skills', ''));
    for (const skill of values) {
      const option = new Option(skill, skill);
      option.selected = selectedSkills.includes(skill);
      select.add(option);
    }
    if (!select.multiple) select.value = selectedSkills[0] || '';
  }

  function highlight(index) {
    activeIndex = matching.length ? Math.max(0, Math.min(index, matching.length - 1)) : -1;
    if (!enhanced) return;
    for (const option of optionsList.querySelectorAll('[role="option"]')) {
      option.classList.toggle('active-option', option.dataset.index === String(activeIndex));
    }
    const active = activeIndex < 0 ? null : optionsList.querySelector('[data-index="' + activeIndex + '"]');
    if (active) {
      search.setAttribute('aria-activedescendant', active.id);
      if (popupOpen) active.scrollIntoView({block:'nearest'});
    } else search.removeAttribute('aria-activedescendant');
  }

  function populateOptions() {
    matching = matchingSkills();
    activeIndex = -1;
    updateNativeOptions();
    if (enhanced) {
      optionsList.replaceChildren();
      matching.forEach((skill, index) => {
        const option = document.createElement('li');
        option.id = 'skill-option-' + index;
        option.dataset.index = String(index);
        option.dataset.skillOption = skill;
        option.setAttribute('role', 'option');
        option.setAttribute('aria-selected', String(selectedSkills.includes(skill)));
        option.textContent = skill;
        optionsList.append(option);
      });
      if (!matching.length) {
        const message = document.createElement('li');
        message.className = 'skill-no-options';
        message.setAttribute('role', 'presentation');
        message.textContent = 'No matching skills';
        optionsList.append(message);
      }
      search.removeAttribute('aria-activedescendant');
    }
    if (searchResult) searchResult.textContent = search?.value.trim()
      ? matching.length + ' skills match.'
      : '';
    updateClear();
  }

  function openPopup() {
    if (!enhanced) return;
    popupOpen = true;
    optionsList.hidden = false;
    search.setAttribute('aria-expanded','true');
  }

  function closePopup() {
    if (!enhanced) return;
    popupOpen = false;
    optionsList.hidden = true;
    search.setAttribute('aria-expanded','false');
    search.removeAttribute('aria-activedescendant');
    activeIndex = -1;
    optionsList.querySelectorAll('.active-option').forEach(option => option.classList.remove('active-option'));
  }

  function renderSelected() {
    if (!enhanced) return;
    selectedList.replaceChildren();
    for (const skill of selectedSkills) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'selected-skill-remove';
      button.setAttribute('aria-label', 'Remove ' + skill);
      const label = document.createElement('span');
      label.textContent = skill;
      const dismiss = document.createElement('span');
      dismiss.textContent = '×';
      dismiss.setAttribute('aria-hidden','true');
      button.append(label, dismiss);
      button.addEventListener('click', () => {
        selectedSkills = selectedSkills.filter(selected => selected !== skill);
        applyFilters();
        search.focus({preventScroll:true});
        closePopup();
      });
      item.append(button);
      selectedList.append(item);
    }
    selectedPanel.hidden = !selectedSkills.length;
  }

  function render() {
    let visible = 0;
    for (const row of rows) {
      const matchesCategory = category === 'All' || row.dataset.category === category;
      const matchesSkill = selectedSkills.every(skill => skillsByRow.get(row).includes(skill));
      row.hidden = !(matchesCategory && matchesSkill);
      if (!row.hidden) { visible++; row.classList.add('visible'); }
      for (const tag of row.querySelectorAll('[data-skill]')) {
        const selected = selectedSkills.includes(tag.dataset.skill);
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
    const missing = selectedSkills.some(skill => !assignedSkills.has(skill));
    const unknown = selectedSkills.some(skill => !skills.includes(skill));
    empty.textContent = unknown
      ? 'An unrecognised skill name is selected. Remove it or clear the filters.'
      : missing
        ? 'One or more selected skills have no tagged ' + noun + ' here. Browse the other list or remove a skill.'
        : 'No ' + noun + ' match all selected skills and categories. Remove a skill or clear the filters.';
    updateClear();
    renderSelected();
    const other = kind === 'projects' ? 'experience' : 'projects';
    const target = new URL('/' + other + '/', location.origin);
    selectedSkills.forEach(skill => target.searchParams.append('skill',skill));
    cross.href = target.pathname + target.search;
    cross.textContent = selectedSkills.length ? 'Browse ' + other + ' with these skills' : 'Browse ' + other;
  }

  function readUrl() {
    const params = new URLSearchParams(location.search);
    selectedSkills = [...new Set(params.getAll('skill').map(canonical).filter(Boolean))];
    if (search) search.value = '';
    category = categories.some(button => button.dataset.filter === params.get('category')) ? params.get('category') : 'All';
    populateOptions();
    closePopup();
    render();
  }

  function applyFilters() {
    const url = new URL(location.href);
    url.searchParams.delete('skill');
    selectedSkills.forEach(skill => url.searchParams.append('skill',skill));
    if (category === 'All') url.searchParams.delete('category');
    else url.searchParams.set('category', category);
    if (url.href !== location.href) history.pushState(null, '', url);
    populateOptions();
    render();
  }

  function toggleSkill(skill) {
    if (selectedSkills.includes(skill)) selectedSkills = selectedSkills.filter(selected => selected !== skill);
    else selectedSkills = [...selectedSkills, skill];
    applyFilters();
  }

  if (enhanced) {
    combo.hidden = false;
    nativeFilter.hidden = true;
    search.addEventListener('input', () => {
      populateOptions();
      openPopup();
      if (matching.length) highlight(0);
    });
    search.addEventListener('focus', openPopup);
    search.addEventListener('click', openPopup);
    search.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        openPopup();
        const next = activeIndex < 0
          ? (event.key === 'ArrowDown' ? 0 : matching.length - 1)
          : activeIndex + (event.key === 'ArrowDown' ? 1 : -1);
        highlight(next);
      } else if (event.key === 'Enter' && popupOpen && matching.length) {
        event.preventDefault();
        const index = activeIndex < 0 ? 0 : activeIndex;
        const skill = matching[index];
        toggleSkill(skill);
        openPopup();
        highlight(index);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closePopup();
      } else if (event.key === 'Tab') closePopup();
    });
    // Keep focus in the editable combobox for mouse selection. Touch scrolling remains native.
    optionsList.addEventListener('mousedown', event => event.preventDefault());
    optionsList.addEventListener('click', event => {
      const option = event.target.closest('[data-skill-option]');
      if (!option) return;
      const index = Number(option.dataset.index);
      toggleSkill(option.dataset.skillOption);
      search.focus({preventScroll:true});
      openPopup();
      highlight(index);
    });
    // Close after the outside click fires; mobile suggestions are inline and closing
    // on pointerdown would move the clear/remove button before pointerup.
    document.addEventListener('click', event => {
      if (!combo.contains(event.target)) closePopup();
    });
  } else if (search) {
    search.addEventListener('input', populateOptions);
  }
  for (const button of categories) button.addEventListener('click', () => {
    category = button.dataset.filter;
    applyFilters();
  });
  select.addEventListener('change', () => {
    selectedSkills = [...select.selectedOptions].map(option => option.value).filter(Boolean);
    applyFilters();
  });
  clear.addEventListener('click', () => {
    selectedSkills = [];
    if (search) search.value = '';
    category = 'All';
    applyFilters();
    (enhanced ? search : select).focus();
    closePopup();
  });
  for (const row of rows) for (const tag of row.querySelectorAll('[data-skill]')) {
    tag.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (search) search.value = '';
      toggleSkill(tag.dataset.skill);
      (enhanced ? search : select).focus({preventScroll: true});
      closePopup();
      skillFilter.scrollIntoView({block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
    });
  }
  window.addEventListener('popstate', readUrl);
  window.addEventListener('pageshow', event => { if (event.persisted) readUrl(); });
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
document.querySelector('#contact-form:not([data-formspree])')?.addEventListener('submit', event => {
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

// One-shot directional scroll reveals. Content is never hidden in advance:
// unsupported browsers, anchors, keyboard focus and reduced motion remain usable.
(() => {
  if (!('IntersectionObserver' in window)) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;
  const selectors = [
    '.reveal:not(.project-row):not(.experience-row)',
    '.project-visual', '.project-copy > :is(h2,p,.button)',
    '.story > :is(h1,h2,h3,p,ul:not(.skill-tags),.button)',
    '.shot', '.chapter > .film', '.pipeline h3', '.pipeline p', '.turn a',
    '.case-body > :is(h2,h3,p,figure,.related-project)',
    '.project-gallery figure', '.project-gallery > img', '.case-hero',
    '.split-image', '.split-copy > :is(h2,p)', '.film-frame', '.gallery-tile',
    '.experience-row', '.news-list li', '.contact-callout h2', '.button'
  ].map(selector => 'main ' + selector).join(', ');
  const targets = [...document.querySelectorAll(selectors)].filter(element =>
    !element.closest('#contact-form, .skill-filter, .filter-bar') &&
    !element.parentElement.closest(selectors));
  const projectListing = Boolean(document.querySelector('#project-list'));
  const projectDetail = Boolean(document.querySelector('.case-study'))
    && !location.pathname.startsWith('/experience/');
  const pending = new Set(targets);
  const active = new Set();
  let observer;

  function finish(element) {
    observer?.unobserve(element);
    pending.delete(element);
    active.delete(element);
    element.classList.remove('scroll-arrive', 'reveal-down', 'reveal-right');
    element.style.removeProperty('--reveal-delay');
  }

  function anchorTarget() {
    if (!location.hash || location.hash.startsWith('#project=')) return null;
    try { return document.getElementById(decodeURIComponent(location.hash.slice(1))); }
    catch (_) { return null; }
  }

  function skipRelated(target) {
    if (!target) return;
    for (const element of [...pending, ...active]) {
      if (element === target || element.contains(target) || target.contains(element)) finish(element);
    }
  }

  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !pending.has(entry.target)) continue;
      const element = entry.target;
      observer.unobserve(element);
      pending.delete(element);
      if (motion.matches || element.matches(':focus-within')) continue;
      active.add(element);
      // Repeated project cards and gallery items share a direction, while distinct
      // detail sections can vary. Home/experience retain deliberate variation.
      const card = element.closest('.project-row');
      const galleryItem = element.matches('.gallery-tile, .plates .shot, .project-gallery figure, .project-gallery > img');
      const position = node => [...node.parentElement.children].indexOf(node);
      const isMedia = element.matches('.shot, .project-visual, .case-hero, .split-image, .gallery-tile, .project-gallery figure, .project-gallery > img, .film-frame, .chapter > .film');
      const downward = projectListing ? false
        : projectDetail ? !galleryItem && (isMedia || element.matches('.story > h2'))
        : galleryItem ? position(element) % 2 === 0
        : isMedia && card ? position(card) % 2 === 0
        : element.matches('.experience-row') ? position(element) % 2 === 0
        : isMedia || element.matches('.story > h2, .contact-callout h2');
      // Small, deterministic staggering within the same layout block.
      const delay = element.matches('.button') ? 100 : element.matches('p') ? 50 : 0;
      element.style.setProperty('--reveal-delay', delay + 'ms');
      element.classList.add('scroll-arrive', downward ? 'reveal-down' : 'reveal-right');
      const completed = event => {
        if (event.target !== element || !['reveal-from-top','reveal-from-left'].includes(event.animationName)) return;
        element.removeEventListener('animationend', completed);
        element.removeEventListener('animationcancel', completed);
        finish(element);
      };
      element.addEventListener('animationend', completed);
      element.addEventListener('animationcancel', completed);
    }
  }, {threshold:0, rootMargin:'0px 0px 18px 0px'});

  // Ordinary above-the-fold content stays immediately readable; reveal later items
  // just before they enter the viewport. Initial deep-link targets bypass the effect.
  skipRelated(anchorTarget());
  for (const element of pending) {
    const bounds = element.getBoundingClientRect();
    if (bounds.width && bounds.height && bounds.top < innerHeight && bounds.bottom > 0) {
      pending.delete(element);
      continue;
    }
    observer.observe(element);
  }
  document.addEventListener('focusin', event => skipRelated(event.target));
  window.addEventListener('hashchange', () => skipRelated(anchorTarget()));
  motion.addEventListener?.('change', () => {
    if (motion.matches) {
      observer.disconnect();
      pending.clear();
      [...active].forEach(finish);
    }
  });
})();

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
