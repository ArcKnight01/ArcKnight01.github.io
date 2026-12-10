const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motionPaused = localStorage.getItem('motionPaused') === 'true' || reducedMotion.matches;
let projects = [], media = {};
const dialog = document.getElementById('project-dialog');
let lastFocus = null;
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const motionButton = document.getElementById('motion-toggle');
function applyMotionPreference() {
  document.documentElement.classList.toggle('motion-paused', motionPaused);
  motionButton.setAttribute('aria-pressed', String(motionPaused));
  motionButton.textContent = motionPaused ? 'Resume motion' : 'Pause motion';
}
applyMotionPreference();
motionButton.addEventListener('click', () => { motionPaused = !motionPaused; localStorage.setItem('motionPaused', String(motionPaused)); applyMotionPreference(); });
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), {threshold:.1});
document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
menuButton.addEventListener('click', () => { const open = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(open)); navigation.classList.toggle('open', open); });
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navigation.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape') { navigation.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); } });
let scrollScheduled = false;
window.addEventListener('scroll', () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  requestAnimationFrame(() => {
    const scrollRange = document.documentElement.scrollHeight - innerHeight;
    document.querySelector('.reading-progress').style.width = `${scrollRange > 0 ? scrollY / scrollRange * 100 : 0}%`;
    const portrait = document.querySelector('.portrait-frame img');
    if (!motionPaused && !reducedMotion.matches && innerWidth > 700 && scrollY < innerHeight) portrait.style.transform = `scale(1.05) translateY(${Math.min(scrollY * .06,45)}px)`;
    else portrait.style.transform = '';
    scrollScheduled = false;
  });
}, {passive:true});
document.getElementById('year').textContent = new Date().getFullYear();
function youtubeId(url) { try { const parsed = new URL(url); return parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v'); } catch { return null; } }
function videoMarkup(id, title) { return `<iframe class="video-embed" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${escapeHtml(title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`; }
document.getElementById('play-film').addEventListener('click', () => { document.querySelector('.film-frame').innerHTML = videoMarkup('Af6mz2KwMs4','MIT Maker Portfolio — Aidan Carrier'); });
function projectImage(project) {
  if (project.id === 'mit-bwsi-auv-challenge') return {src:'assets/auv.webp',alt:'Bluefin Sandshark AUV testing in a pool'};
  if (project.id === 'unibots-uk-2023') return {src:'assets/home-6.webp',alt:'The Northeastern London UniBots team with NU-Tron and their first-place award'};
  return media[project.route]?.images?.[0] || null;
}
function technicalArt(project) {
  const labels = {'go2-terrain-navigation':['SENSE. PLAN.','NAVIGATE.','GO2 / TERRAIN-AWARE AUTONOMY'],'nmpc-wbc-controller':['PREDICT.','COORDINATE.','NMPC / WHOLE-BODY CONTROL']};
  const label = labels[project.id];
  return `<div class="card-art type-art" data-id="${escapeHtml(project.id)}"><div class="technical-grid" aria-hidden="true"></div><strong>${label ? `${label[0]}<br>${label[1]}<small>${label[2]}</small>` : escapeHtml(project.title)}</strong><span class="card-open" aria-hidden="true">+</span></div>`;
}
function renderProjects(filter = 'All') {
  const selected = projects.filter(project => filter === 'All' || project.category === filter);
  document.getElementById('project-grid').innerHTML = selected.map(project => {
    const image = projectImage(project);
    return `<a class="project-card reveal" href="#project=${encodeURIComponent(project.id)}">${image ? `<div class="card-art"><img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" loading="lazy"><span class="card-open" aria-hidden="true">+</span></div>` : technicalArt(project)}<div class="card-meta">${escapeHtml(project.category)}${project.status ? ' / IN PROGRESS' : ''}</div><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.subtitle)}</p></a>`;
  }).join('');
  document.querySelectorAll('.project-card.reveal').forEach(element => observer.observe(element));
  document.getElementById('project-count').textContent = `${selected.length} projects shown`;
}
document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('[data-filter]').forEach(other => { other.classList.remove('active'); other.setAttribute('aria-pressed','false'); });
  button.classList.add('active'); button.setAttribute('aria-pressed','true'); renderProjects(button.dataset.filter);
}));
const architecture = {
  'go2-terrain-navigation':[['Observe terrain','Point clouds and robot state'],['Build a map','Elevation and uncertainty'],['Plan a route','Footprint costs and A*'],['Track the path','Feedforward plus PD commands']],
  'nmpc-wbc-controller':[['Estimate state','IMU, joint kinematics, and contacts'],['Generate references','Gait, footholds, and body motion'],['Optimize motion','Finite-horizon NMPC policy'],['Coordinate the body','QP whole-body control and execution']]
};
function paragraphMarkup(text) {
  if (/^https:\/\//.test(text)) return `<p><a href="${escapeHtml(text)}" target="_blank" rel="noopener noreferrer">View source repository</a></p>`;
  return `<p>${escapeHtml(text)}</p>`;
}
function openProject(project) {
  if (!dialog.open) lastFocus = document.activeElement;
  const image = projectImage(project);
  const projectMedia = media[project.route] || {images:[],links:[]};
  const videos = [...new Set(projectMedia.links.map(youtubeId).filter(Boolean))];
  const repositories = projectMedia.links.filter(url => url.startsWith('https://github.com/'));
  let body = project.sections ? project.sections.map(section => `<h3>${escapeHtml(section.heading)}</h3>${paragraphMarkup(section.text)}`).join('') : project.paragraphs.map((paragraph,index) => {
    if (paragraph.includes('Unitree G1 — Behavior Cloning')) return `<h3>Unitree G1 — Behavior Cloning</h3><p class="status">In progress</p><p>${escapeHtml(paragraph.split('Behavior Cloning (In Progress)')[1]?.trim() || '')}</p>`;
    if (paragraph.startsWith('Image of Husky Carbon taken from')) return '<p class="image-credit">Husky Carbon image courtesy of the Silicon Synapse Lab.</p>';
    if (paragraph.length < 95 && index > 0 && !paragraph.endsWith('.')) return `<h3>${escapeHtml(paragraph)}</h3>`;
    return paragraphMarkup(paragraph);
  }).join('');
  const diagram = architecture[project.id];
  const related = project.id === 'go2-terrain-navigation' ? 'nmpc-wbc-controller' : project.id === 'nmpc-wbc-controller' ? 'go2-terrain-navigation' : null;
  document.getElementById('dialog-content').innerHTML = `<p class="dialog-eyebrow">${escapeHtml(project.category)}${project.status ? ' / IN PROGRESS' : ''}</p><h2 class="dialog-title" id="dialog-title">${escapeHtml(project.title === 'Husky Carbon' ? 'Silicon Synapse Lab' : project.title)}</h2><p class="dialog-subtitle">${escapeHtml(project.subtitle)}</p>${image ? `<div class="dialog-hero"><img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}"></div>` : ''}<div class="dialog-body">${project.status ? `<p class="status">${escapeHtml(project.status)}</p>` : ''}${diagram ? `<h3>System architecture</h3><p class="diagram-caption">Conceptual module sequence; runtime configuration and validation vary.</p><div class="architecture">${diagram.map(([name,detail])=>`<div><strong>${escapeHtml(name)}</strong><span>${escapeHtml(detail)}</span></div>`).join('')}</div>` : ''}${body}${repositories.length ? `<h3>Explore the code</h3>${repositories.map(url=>`<p><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(url).pathname.slice(1))}</a></p>`).join('')}` : ''}${project.id === 'unibots-uk-2023' ? '<p><a href="https://coe.northeastern.edu/news/how-do-you-start-a-robotics-club-from-scratch-northeastern-university-london-students-found-the-winning-formula/" target="_blank" rel="noopener noreferrer">Read the Northeastern University story</a></p>' : ''}${videos.length ? `<h3>See the project in motion</h3>${videos.map((id,index)=>`<div class="project-video">${videoMarkup(id,project.title+' video '+(index+1))}</div>`).join('')}` : ''}${projectMedia.images.length > 1 ? `<h3>From the project</h3><div class="project-gallery">${projectMedia.images.slice(1).map(img=>`<figure><img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy"></figure>`).join('')}</div>` : ''}${related ? `<div class="related-project"><p class="eyebrow">THE COMPANION PROJECT</p><a href="#project=${related}">${related === 'go2-terrain-navigation' ? 'Go2 Terrain-Aware Navigation' : 'NMPC-WBC Legged Controller'} +</a></div>` : ''}</div>`;
  if (!dialog.open) { dialog.showModal(); document.body.style.overflow = 'hidden'; }
  dialog.scrollTop = 0;
}
function closeProject() {
  if (dialog.open) dialog.close();
  document.body.style.overflow = '';
  // Remove embedded players so closing a case study also stops audio.
  document.getElementById('dialog-content').innerHTML = '';
  if (location.hash.startsWith('#project=')) history.replaceState(null,'',location.pathname + location.search + '#projects');
  lastFocus?.focus({preventScroll:true});
}
function syncProjectHash() {
  if (location.hash.startsWith('#project=')) {
    const project = projects.find(item => item.id === decodeURIComponent(location.hash.slice(9)));
    if (project) openProject(project);
  } else if (dialog.open) closeProject();
}
document.getElementById('close-dialog').addEventListener('click',closeProject);
dialog.addEventListener('cancel',event=>{event.preventDefault();closeProject();});
dialog.addEventListener('click',event=>{if(event.target === dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)closeProject();}});
window.addEventListener('hashchange',syncProjectHash);
Promise.all([fetch('projects.json').then(response => {if(!response.ok)throw Error('Projects unavailable');return response.json();}),fetch('media.json').then(response=>response.json())]).then(([projectData,mediaData])=>{projects=projectData;media=mediaData;renderProjects();syncProjectHash();}).catch(()=>{document.getElementById('project-grid').innerHTML='<p>Project notes are temporarily unavailable. <a class="text-link" href="https://www.aidanrc.com/projects">Explore the original portfolio</a></p>';});
