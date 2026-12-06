const $ = id => document.getElementById(id);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const store = {
  get: k => { try { return localStorage.getItem('talp.' + k); } catch { return null; } },
  set: (k, v) => { try { localStorage.setItem('talp.' + k, v); } catch {} },
};
const norm = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const rows = [];

for (const c of COURSES) {
  $('pages').append(el('h1', { textContent: c.title, id: c.id }));
  const group = el('optgroup', { label: c.title });
  for (const [start, title] of c.chapters) group.append(new Option(`${title} (p.${start})`, `${c.id}-${start}`));
  $('jump').append(group);

  for (let p = 1; p <= c.pages; p++) {
    const n = window.NOTES?.[c.id]?.[p];
    const row = el('section', { className: 'row', id: `${c.id}-${p}` });
    const left = el('div', { className: 'slide' });
    const [w, h] = c.sizes?.[p] || c.size;
    left.append(
      el('img', { loading: 'lazy', width: w, height: h, src: `img/${c.id}/${p}.jpg`, alt: `${c.title}, diapo ${p}` }),
      el('small', { textContent: `${c.title} · p.${p} / ${c.pages}` }));

    const right = el('article');
    right.innerHTML = n
      ? `<h2>${n.title} <span class="stars">${'★'.repeat(n.stars)}</span></h2>${n.html}`
      : `<h2>Diapo ${p}</h2><p>Pas encore annotée.</p>`;
    const text = norm(right.textContent);
    for (const src of c.videos?.[p] || []) right.append(el('video', { controls: true, preload: 'none', src }));
    const key = `note.${c.id}.${p}`;
    const area = el('textarea', { value: store.get(key) || '' });
    area.oninput = () => store.set(key, area.value);
    const details = el('details', { open: !!area.value });
    details.append(el('summary', { textContent: '✎ Mes notes' }), area);
    right.append(details);

    row.append(left, right);
    $('pages').append(row);
    rows.push({ row, text, stars: n?.stars });
  }
}

function filter() {
  const q = norm($('search').value.trim());
  const only = $('essential').checked;
  let shown = 0;
  for (const r of rows) {
    r.row.hidden = (only && r.stars !== 3) || !r.text.includes(q);
    if (!r.row.hidden) shown++;
  }
  for (const c of COURSES) $(c.id).hidden = !document.querySelector(`.row[id^="${c.id}-"]:not([hidden])`);
  $('count').textContent = `${shown} diapo${shown > 1 ? 's' : ''}`;
}
$('search').oninput = filter;
$('essential').onchange = filter;
filter();

$('jump').prepend(new Option('Aller à…', ''));
$('jump').value = '';
$('jump').onchange = e => {
  $('search').value = '';
  $('essential').checked = false;
  filter();
  $(e.target.value)?.scrollIntoView();
  e.target.value = '';
};

$('theme').onclick = () => {
  const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  store.set('theme', t);
};
document.documentElement.dataset.theme = store.get('theme') ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if (location.hash) $(location.hash.slice(1))?.scrollIntoView();
