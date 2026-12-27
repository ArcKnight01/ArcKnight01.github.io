// Opt-in lexical matching; no job-description content leaves the page.
(function () {
  'use strict';

  // Conservative aliases only. Canonical labels still come from skills.js.
  const jobAliases = {
    'oop': 'Object-oriented programming',
    'object oriented': 'Object-oriented programming',
    'object oriented programming': 'Object-oriented programming',
    'c plus plus': 'C++',
    'cplusplus': 'C++',
    'c sharp': 'C#',
    'csharp': 'C#',
    'c++98': 'C++',
    'c++03': 'C++',
    'c++11': 'C++',
    'c++14': 'C++',
    'c++17': 'C++',
    'c++20': 'C++',
    'c++23': 'C++',
    'c++26': 'C++',
    'python3': 'Python',
    'simulations': 'Simulation',
    'ms excel': 'Microsoft Excel',
    'ms word': 'Microsoft Word',
    'ms powerpoint': 'Microsoft PowerPoint',
    'powerpoint': 'Microsoft PowerPoint',
    'computer aided design': 'CAD',
  };

  function normalise(value) {
    return String(value).normalize('NFKC').toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^\p{L}\p{N}+#*']+/gu, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  function detectSkills(description, vocabulary, aliases = {}) {
    const text = ' ' + normalise(description) + ' ';
    const canonicalNames = new Set(vocabulary);
    const candidates = [];
    const spellings = new Map();
    for (const skill of canonicalNames) spellings.set(normalise(skill), skill);
    // Regular plurals of common technical nouns retain their canonical tag.
    // Nothing is added to the vocabulary, and symbols/acronyms are untouched.
    const pluralNouns = /(?:^| )(simulation|system|model|algorithm|method|camera|sensor|controller|mechanism|parameter|database|interface|robot|test|network)$/;
    for (const skill of canonicalNames) {
      const name = normalise(skill);
      if (pluralNouns.test(name) && !spellings.has(name + 's')) spellings.set(name + 's', skill);
    }
    // Canonical names take precedence over aliases and missing targets are ignored.
    for (const [alias, skill] of Object.entries({...aliases, ...jobAliases})) {
      if (canonicalNames.has(skill) && !spellings.has(normalise(alias))) {
        spellings.set(normalise(alias), skill);
      }
    }
    for (const [phrase, skill] of spellings) {
      if (!phrase) continue;
      const pattern = ' ' + phrase + ' ';
      let start = text.indexOf(pattern);
      while (start !== -1) {
        candidates.push({start: start + 1, end: start + 1 + phrase.length, skill});
        start = text.indexOf(pattern, start + 1);
      }
    }
    // Prefer the longest phrase at the same start; earlier phrase matches
    // consume overlapping shorter terms (Objective-C vs C, ROS 2 vs ROS).
    // Separate occurrences can match both.
    candidates.sort((a, b) => a.start - b.start || b.end - a.end);
    let lastEnd = 0;
    const matched = new Set();
    for (const candidate of candidates) {
      if (candidate.start < lastEnd) continue;
      lastEnd = candidate.end;
      matched.add(candidate.skill);
    }
    // Unqualified "word" and "excel" are ordinary words, not aliases. Only
    // an explicit Microsoft/MS-qualified, punctuation/conjunction-separated
    // app list supplies their product context. PowerPoint is a product name.
    const officeLists = /\b(?:microsoft|ms)\s+(?:office\s*[:(]?\s*)?(?:word|powerpoint|excel)\b(?:\s*(?:[,;/]\s*(?:(?:and|or)\s+)?|(?:and|or)\s+|&\s*)(?:(?:microsoft|ms)\s+)?(?:word|powerpoint|excel)\b)*/gu;
    const officeLabels = {word: 'Microsoft Word', powerpoint: 'Microsoft PowerPoint', excel: 'Microsoft Excel'};
    for (const group of String(description).normalize('NFKC').toLowerCase().matchAll(officeLists)) {
      for (const app of group[0].matchAll(/\b(?:word|powerpoint|excel)\b/g)) {
        const skill = officeLabels[app[0]];
        if (canonicalNames.has(skill)) matched.add(skill);
      }
    }
    return [...matched].sort((a, b) => a.localeCompare(b));
  }

  function rankEntries(entries, selectedSkills) {
    const wanted = new Set(selectedSkills);
    return entries.map((entry, index) => ({
      ...entry, index,
      matched: [...new Set(entry.skills)].filter(skill => wanted.has(skill)),
    })).filter(entry => entry.matched.length)
      .sort((a, b) => b.matched.length - a.matched.length || a.index - b.index);
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {normalise, detectSkills, rankEntries};
  }
  if (typeof document === 'undefined') return;
  const panel = document.querySelector('[data-job-match]');
  const opener = document.querySelector('[data-job-match-open]');
  if (!panel || !opener || typeof panel.showModal !== 'function') return;
  const close = panel.querySelector('#job-match-close');

  const vocabulary = typeof portfolioSkillVocabulary !== 'undefined' ? portfolioSkillVocabulary : [];
  const aliases = typeof portfolioSkillAliases !== 'undefined' ? portfolioSkillAliases : {};
  const kind = panel.dataset.jobMatch;
  const scope = new Set(vocabulary);
  const description = panel.querySelector('#job-description');
  const detect = panel.querySelector('#job-detect');
  const clear = panel.querySelector('#job-clear');
  const editor = panel.querySelector('#job-editor');
  const chips = panel.querySelector('#job-detected-skills');
  const picker = panel.querySelector('#job-skill-add');
  const add = panel.querySelector('#job-add');
  const rank = panel.querySelector('#job-rank');
  const status = panel.querySelector('#job-match-status');
  const results = panel.querySelector('#job-matches');
  const resultList = panel.querySelector('#job-match-list');
  let selected = [];
  let catalogPromise;
  let generation = 0;

  function extractCatalog(doc, type) {
    const rows = [...doc.querySelectorAll(type === 'projects' ? '#project-list .project-row' : '.experience-row')];
    return rows.map(row => {
      const link = row.querySelector(type === 'projects' ? 'h2 a[href]' : '.experience-title[href], .experience-detail h3 a[href]');
      if (!link) {
        // Leadership entries without detail pages still link to the Experience catalog.
        const heading = row.querySelector('h3');
        if (!heading) return null;
        const group = row.closest('.experience-group')?.querySelector('h2')?.textContent.trim() || 'Experience';
        return {
          title: heading.textContent.trim(), href: '/experience/',
          type: 'Experience', category: group,
          detail: row.querySelector('.experience-role')?.textContent.trim() || '',
          date: row.querySelector('.experience-date')?.textContent.trim() || '',
          skills: [...new Set([...row.querySelectorAll('[data-skill]')].map(tag => tag.dataset.skill))],
        };
      }
      const href = link.getAttribute('href');
      if (!href.startsWith('/') || href.startsWith('//')) return null;
      return {
        title: link.textContent.trim(), href,
        type: type === 'projects' ? 'Project' : 'Experience',
        category: type === 'projects' ? row.dataset.category || '' :
          row.closest('.experience-group')?.querySelector('h2')?.textContent.trim() || 'Experience',
        detail: type === 'experience' ? row.querySelector('.experience-role')?.textContent.trim() || '' : '',
        date: type === 'experience' ? row.querySelector('.experience-date')?.textContent.trim() || '' : '',
        skills: [...new Set([...row.querySelectorAll('[data-skill]')].map(tag => tag.dataset.skill))],
      };
    }).filter(Boolean);
  }

  // The current catalog comes from existing cards; only the other fixed,
  // same-origin page is fetched, once on demand. Never send visitor input.
  function getCatalog() {
    if (!catalogPromise) {
      const other = kind === 'projects' ? 'experience' : 'projects';
      catalogPromise = fetch('/' + other + '/', {credentials: 'same-origin'})
        .then(response => {
          if (!response.ok) throw new Error('Catalog unavailable');
          return response.text();
        }).then(source => {
          const otherDoc = new DOMParser().parseFromString(source, 'text/html');
          const otherRows = extractCatalog(otherDoc, other);
          if (!otherRows.length) throw new Error('Catalog unavailable');
          const currentRows = extractCatalog(document, kind);
          // Fixed source order on ties regardless of which catalog was opened.
          return kind === 'projects' ? [...currentRows, ...otherRows] : [...otherRows, ...currentRows];
        }).catch(error => { catalogPromise = undefined; throw error; });
    }
    return catalogPromise;
  }

  function invalidate() {
    generation++;
    results.hidden = true;
    resultList.replaceChildren();
    rank.disabled = !selected.length;
  }

  function renderSelection() {
    invalidate();
    chips.replaceChildren();
    for (const skill of selected) {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'selected-skill-remove';
      button.setAttribute('aria-label', 'Remove matched skill ' + skill);
      const label = document.createElement('span');
      label.textContent = skill;
      const dismiss = document.createElement('span');
      dismiss.textContent = '×';
      dismiss.setAttribute('aria-hidden', 'true');
      button.append(label, dismiss);
      button.addEventListener('click', () => {
        selected = selected.filter(value => value !== skill);
        renderSelection();
        picker.focus();
      });
      item.append(button);
      chips.append(item);
    }
    picker.replaceChildren(new Option('Choose another skill…', ''));
    for (const skill of [...scope].sort((a, b) => a.localeCompare(b))) {
      if (!selected.includes(skill)) picker.add(new Option(skill, skill));
    }
    add.disabled = true;
    editor.hidden = false;
    status.textContent = selected.length
      ? selected.length + ' selected skill' + (selected.length === 1 ? '' : 's') + '. Remove or add skills before ranking.'
      : 'No matching skills selected. Add a known skill, or edit the job description and detect again.';
  }

  detect.addEventListener('click', () => {
    selected = detectSkills(description.value, [...scope], aliases);
    renderSelection();
  });
  description.addEventListener('input', () => {
    if (editor.hidden) return;
    invalidate();
    status.textContent = 'Description changed. Detect skills again or adjust your selected skills.';
  });
  picker.addEventListener('change', () => { add.disabled = !picker.value; });
  add.addEventListener('click', () => {
    if (!scope.has(picker.value)) return;
    selected.push(picker.value);
    selected.sort((a, b) => a.localeCompare(b));
    renderSelection();
    picker.focus();
  });
  clear.addEventListener('click', () => {
    description.value = '';
    selected = [];
    invalidate();
    chips.replaceChildren();
    editor.hidden = true;
    status.textContent = 'Job description cleared.';
    description.focus();
  });

  rank.addEventListener('click', async () => {
    if (!selected.length) return;
    const request = ++generation;
    rank.disabled = true;
    results.hidden = true;
    resultList.replaceChildren();
    status.textContent = 'Loading published project and experience catalogs…';
    try {
      const entries = await getCatalog();
      if (request !== generation) return;
      const ranked = rankEntries(entries, selected);
      for (const entry of ranked) {
        const item = document.createElement('li');
        item.className = 'job-result';
        const meta = document.createElement('p');
        meta.className = 'job-result-meta';
        meta.textContent = [entry.type, entry.category, entry.date].filter(Boolean).join(' · ');
        const heading = document.createElement('h4');
        const link = document.createElement('a');
        link.href = entry.href;
        link.textContent = entry.title + (entry.detail ? ' — ' + entry.detail : '');
        heading.append(link);
        const count = document.createElement('p');
        count.className = 'job-result-count';
        count.textContent = entry.matched.length + ' of ' + selected.length + ' selected skills';
        const tags = document.createElement('p');
        tags.className = 'job-result-skills';
        tags.textContent = entry.matched.join(' · ');
        item.append(meta, heading, count, tags);
        resultList.append(item);
      }
      results.hidden = false;
      status.textContent = ranked.length
        ? ranked.length + ' matching portfolio entries, ranked by unique matched skill count.'
        : 'No portfolio entries carry the selected skills. Adjust the tags and try again.';
      if (ranked.length && panel.open) {
        const heading = results.querySelector('h3');
        heading.focus({preventScroll: true});
        heading.scrollIntoView({block: 'start', behavior: 'instant'});
      }
    } catch {
      if (request === generation) status.textContent = 'Could not load both catalogs. Try ranking again.';
    } finally {
      if (request === generation) rank.disabled = !selected.length;
    }
  });
  opener.addEventListener('click', () => {
    panel.showModal();
    description.focus();
  });
  close.addEventListener('click', () => panel.close());
  panel.addEventListener('close', () => opener.focus());
  // Dismiss only a pointer click that both starts and finishes on the backdrop.
  let backdropPointerDown = false;
  function onBackdrop(event) {
    const rect = panel.getBoundingClientRect();
    return event.target === panel && (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom);
  }
  panel.addEventListener('pointerdown', event => { backdropPointerDown = onBackdrop(event); });
  panel.addEventListener('pointercancel', () => { backdropPointerDown = false; });
  panel.addEventListener('click', event => {
    if (backdropPointerDown && onBackdrop(event)) panel.close();
    backdropPointerDown = false;
  });
  opener.hidden = false;
}());
