// Shared across the portfolio, journal and standalone project sites.
const here = path => new URL(path, import.meta.url);
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = here('jump.css');
document.head.append(css);

const toast = document.createElement('div');
toast.className = 'lab-toast';
toast.setAttribute('role', 'status');
document.body.append(toast);
let hideToast;
function notify(message) {
  clearTimeout(hideToast);
  toast.textContent = message;
  toast.classList.add('visible');
  hideToast = setTimeout(() => toast.classList.remove('visible'), 2000);
}

export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text.trim());
    notify('Copied!');
  } catch {
    notify('Clipboard blocked. Select the command to copy it.');
  }
}

for (const button of document.querySelectorAll('button[data-copy]')) {
  button.addEventListener('click', () => copyText(document.getElementById(button.dataset.copy).textContent));
}

const theme = document.querySelector('[data-theme-toggle]');
if (!document.body.classList.contains('home-v3')) {
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'jump-trigger';
  trigger.textContent = '⌘K';
  trigger.setAttribute('aria-label', 'Quick Jump');
  trigger.setAttribute('aria-keyshortcuts', 'Meta+K Control+K /');
  trigger.title = 'Quick Jump (⌘K or /)';
  trigger.dataset.jump = '';
  (document.querySelector('.menu-toggle') || theme)?.before(trigger);
}

const dialog = document.createElement('dialog');
dialog.className = 'jump-dialog';
dialog.setAttribute('aria-label', 'Quick Jump');
dialog.innerHTML = `
  <div class="jump-field">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
    <input role="combobox" aria-controls="jump-results" aria-autocomplete="list" aria-expanded="true"
      placeholder="Find a build, essay, brief or action…" aria-label="Search this site" autocomplete="off" autofocus>
    <button type="button" aria-label="Close Quick Jump">Esc</button>
  </div>
  <div id="jump-results" role="listbox" aria-label="Search results"></div>
  <div class="jump-hints"><span role="status"></span><span>↑ ↓ &nbsp;Navigate &nbsp; ↵ &nbsp;Select</span></div>`;
document.body.append(dialog);
const field = dialog.querySelector('input');
const list = dialog.querySelector('#jump-results');
const status = dialog.querySelector('[role=status]');
const close = () => dialog.close();
dialog.querySelector('button').addEventListener('click', close);
dialog.addEventListener('click', e => { if (e.target === dialog) close(); });

const entries = [];
function add(label, type, run, keywords = '') {
  const search = [label, type, keywords].join(' ').toLowerCase();
  entries.push({ label, type, run, search });
}
add('Open Full Workbench', 'Explore', './?view=full');
add('Journal & Essays', 'Read', 'journal/');
add('Daily Briefs', 'Archive', 'journal/ai-builder-brief/');
add('Copy uvx faster-mac-use mcp', 'Action', () => copyText('uvx faster-mac-use mcp'), 'fmu install');
add('Toggle Dark / Light Theme', 'Action', () => theme.click());
add('Jump to GitHub', 'Open ↗', 'https://github.com/lifan-builds');
const projects = [
  ['Faster Mac Use', 'faster-mac-use', 'fmu'],
  ['Agent Autofill', 'agent-autofill', 'vault'],
  ['CloseSnow', 'close-snow', 'SNOTEL'],
  ['QuotaSwitch', 'quotaswitch', 'gateway'],
  ['Clearcut', 'clearcut'],
  ['EchoFrame', 'echoframe'],
  ['FreshPowder', 'freshpowder'],
  ['Perks Reminder', 'perks-reminder'],
  ['AI Builder Brief', 'ai-builder-brief'],
  ['Nitan Podcast', 'nitan-podcast', '泥潭播客'],
  ['Foliofen CLI', 'foliofen-cli'],
  ['CastForge', 'castforge'],
  ['poe2brain', 'poe2brain']
];
projects.forEach(([name, slug, alias]) => add(name, 'Build', slug + '/', alias));
add('Chrome 144 DOM diffs', 'Essay', 'journal/faster-mac-use-chrome144-dom-diffs/', 'fmu faster mac use');

// Index the same titles and dates that readers see. Load only on first use.
async function readPage(path) {
  const response = await fetch(here(path));
  if (!response.ok) throw new Error(response.status);
  return new DOMParser().parseFromString(await response.text(), 'text/html');
}
async function essays() {
  const page = await readPage('journal/');
  for (const note of page.querySelectorAll('.long-note[id]')) {
    const thought = note.classList.contains('thought-card');
    const href = note.dataset.canonicalUrl ? 'journal/' + note.id + '/' : 'journal/#' + note.id;
    add(note.querySelector('h2').textContent.trim(), thought ? 'Note' : 'Essay', href);
  }
}
async function briefs() {
  const path = 'journal/ai-builder-brief/';
  const page = await readPage(path);
  for (const card of page.querySelectorAll('.brief-archive-card')) {
    add(card.querySelector('strong').textContent.trim(), card.querySelector('time').dateTime,
      path + card.getAttribute('href'), 'daily brief');
  }
}

function score(entry, query) {
  const exact = entry.search.indexOf(query);
  if (exact >= 0) return exact;
  let offset = 0;
  for (const char of query.replace(/\s/g, '')) {
    offset = entry.search.indexOf(char, offset) + 1;
    if (!offset) return Infinity;
  }
  return 1000 + offset;
}

let results = [];
let selected = 0;
let indexing;
let hint = '';
function select(index) {
  if (!results.length) return;
  list.children[selected]?.setAttribute('aria-selected', 'false');
  selected = (index + results.length) % results.length;
  const item = list.children[selected];
  item.setAttribute('aria-selected', 'true');
  field.setAttribute('aria-activedescendant', item.id);
  item.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}

function run(index) {
  const action = results[index]?.run;
  if (!action) return;
  close();
  if (typeof action === 'function') action();
  else location.href = here(action);
}

function render() {
  const q = field.value.toLowerCase().trim();
  results = q ? entries.map(item => ({ item, rank: score(item, q) }))
    .filter(match => Number.isFinite(match.rank)).sort((a, b) => a.rank - b.rank).map(match => match.item) : entries;
  const fragment = document.createDocumentFragment();
  results.forEach(({ label, type }, i) => {
    const row = document.createElement('div');
    row.id = 'jump-' + i;
    row.setAttribute('role', 'option');
    row.setAttribute('aria-selected', 'false');
    const title = document.createElement('span');
    title.textContent = label;
    const tag = document.createElement('small');
    tag.textContent = type;
    row.append(title, tag);
    row.addEventListener('click', () => run(i));
    fragment.append(row);
  });
  list.replaceChildren(fragment);
  status.textContent = hint || results.length + (results.length === 1 ? ' result' : ' results');
  field.removeAttribute('aria-activedescendant');
  if (results.length) select(0);
  else list.textContent = 'No matches. Try a project name or date.';
}
field.addEventListener('input', render);

function open() {
  field.value = '';
  dialog.showModal();
  field.focus();
  if (!indexing) {
    hint = 'Loading archive…';
    indexing = Promise.allSettled([essays(), briefs()]).then(states => {
      hint = states.some(s => s.status === 'rejected') ? 'Archive incomplete' : '';
      if (dialog.open) {
        const current = results[selected];
        render();
        if (current && results.includes(current)) select(results.indexOf(current));
      }
    });
  }
  render();
}

for (const button of document.querySelectorAll('[data-jump]')) {
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', open);
}
window.addEventListener('keydown', e => {
  const command = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k';
  if (dialog.open) {
    e.stopPropagation();
    if (e.isComposing) return;
    if (e.key === 'Escape' || command) close();
    else if (e.key === 'ArrowDown') select(selected + 1);
    else if (e.key === 'ArrowUp') select(selected - 1);
    else if (e.key === 'Enter' && e.target === field) run(selected);
    else return;
  } else {
    const typing = e.target.matches('input,textarea,select,[contenteditable]');
    if (!command && (typing || e.key !== '/' || e.altKey || e.metaKey || e.ctrlKey)) return;
    open();
  }
  e.preventDefault();
}, true);

// Standalone project pages set these states after their own clipboard fallbacks succeed.
const feedback = new MutationObserver(changes => {
  if (changes.some(({ target }) => target.matches('[data-copied=true], .is-copied'))) notify('Copied!');
});
for (const button of document.querySelectorAll('button[data-copied], button.copy-btn')) {
  feedback.observe(button, { attributes: true, attributeFilter: ['class', 'data-copied'] });
}
