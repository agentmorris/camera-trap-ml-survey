// Arranges the README (rendered into #src) into the survey layout: sections with
// colour labels, tool cards, the camera strip, paper lists, the contents list,
// sidebar navigation that follows the reader, search, and the theme switch.
//
// Editing the survey: change README.md only. The page is rebuilt from it on every
// load, so nothing in this file needs to change when entries are added, edited,
// moved or removed. How README.md maps onto the page:
//
//   ## Heading                    a section; it appears in the sidebar by itself
//   ### Heading                   a subsection; words in it such as "active",
//                                 "less active" or "not to exist" set the status
//                                 shown on the cards beneath it
//   #### Name                     a card holding everything up to the next
//                                 heading: the "> <url>" line, the first image as
//                                 its cover, any further images as thumbnails,
//                                 and the text
//   #### <i>Papers from YEAR</i>  a year of papers, listed under Papers in the sidebar
//   <br/>**Citation**             a paper; a line of shields.io badges after it
//                                 becomes its tags
//   * item                        a row in a list
//
// Counts on the tiles and section labels are worked out on every load. A section
// that is renamed or removed simply drops out of the tiles and footer links.
// Optional: `short` (below) gives a section a short sidebar name and `colours`
// a colour; any section not listed uses its full heading and no colour.
{
const $ = id => document.getElementById(id);
const clean = s => s.replace(/\s+/g, ' ').trim();
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const src = $('src'), out = $('sections');

// Shields.io tag badges become small colour-coded labels
src.querySelectorAll('img[src*="img.shields.io/badge/"]').forEach(img => {
  const label = (img.alt || '').trim() || decodeURIComponent(img.src.split('/badge/-')[1] || '').split('-')[0].replace(/_/g, ' ');
  const t = el('span', 'tag', label);
  t.dataset.t = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  img.replaceWith(t);
});

// Short names for the sidebar and section labels
const short = {
  'overview': 'Overview', 'table-of-contents': 'Contents', 'camera-trap-systems-using-ml': 'Systems', 'oss-repos-about-ml-for-camera-traps': 'Repos',
  'publicly-available-ml-models-for-camera-traps': 'Models', 'smart-camera-traps': 'Cameras',
  'manual-labeling-tools-people-use-for-camera-traps': 'Labeling', 'post-hoc-analysis-tools-people-use-for-camera-trap-data': 'Analysis',
  'camera-trap-ml-papers': 'Papers', 'data-sources-for-camera-trap-ml': 'Data', 'metadata-standards-for-camera-trap-data': 'Metadata',
  'further-reading': 'Reading', 'places-to-chat-about-this-stuff': 'Chat',
};
const colours = {
  'camera-trap-systems-using-ml': 'terra', 'oss-repos-about-ml-for-camera-traps': 'sand', 'publicly-available-ml-models-for-camera-traps': 'char',
  'smart-camera-traps': 'sage', 'manual-labeling-tools-people-use-for-camera-traps': 'mustard', 'post-hoc-analysis-tools-people-use-for-camera-trap-data': 'forest',
  'camera-trap-ml-papers': 'navy', 'data-sources-for-camera-trap-ml': 'forest', 'metadata-standards-for-camera-trap-data': 'sage',
  'further-reading': 'terra', 'places-to-chat-about-this-stuff': 'mustard',
};
const dark = { terra: 1, char: 1, navy: 1, forest: 1 };
const paint = (node, id) => { const c = colours[id]; if (!c) return; node.style.setProperty('--c', `var(--${c})`); node.style.setProperty('--on', dark[c] ? 'var(--cream)' : '#1b1b1b'); };
const isYear = e => e.tagName === 'H4' && e.children.length === 1 && e.firstElementChild.tagName === 'I' && clean(e.textContent) === clean(e.firstElementChild.textContent);
const isCite = e => {
  if (e.tagName !== 'P') return false;
  const f = e.firstElementChild, s = f?.tagName === 'BR' ? f.nextElementSibling : f;
  return s?.tagName === 'STRONG' && clean(e.textContent) === clean(s.textContent);
};
const isTags = e => e.tagName === 'P' && e.children.length && [...e.children].every(c => c.classList.contains('tag')) && !clean([...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join(''));
const status = t => /not to exist|don't exist|no longer/i.test(t) ? 'Gone' : /less active/i.test(t) ? 'Less active' : /active/i.test(t) ? 'Active' : '';

// Split the README into its h2 sections
const secs = [];
let cur = null;
[...src.childNodes].forEach(n => {
  if (n.nodeType === 1 && n.tagName === 'H2') { cur = { id: n.id, title: clean(n.textContent), h: n, nodes: [] }; secs.push(cur); }
  else if (cur && (n.nodeType === 1 || clean(n.textContent))) cur.nodes.push(n);
});

// Screenshots open full size in a viewer
const lb = $('lb'), lbimg = $('lbimg');
const zoom = img => { const b = el('button', 'cover'); b.type = 'button'; b.setAttribute('aria-label', 'View screenshot full size'); b.append(img); b.addEventListener('click', () => { lbimg.src = img.src; lbimg.alt = img.alt || ''; lb.showModal(); }); return b; };
lb.addEventListener('click', () => lb.close());

// Pull the images out of an entry, dropping paragraphs that only held them
const takeImages = nodes => {
  const imgs = [];
  nodes.forEach(n => { if (n.nodeType === 1) n.querySelectorAll?.('img').forEach(i => imgs.push(i)); if (n.tagName === 'IMG') imgs.push(n); });
  imgs.forEach(i => { const p = i.parentElement; i.remove(); if (p && p.tagName === 'P' && !clean(p.textContent) && !p.children.length) p.remove(); });
  return imgs;
};

const buildEntry = (head, nodes, ctx) => {
  const imgs = takeImages([head, ...nodes]);
  nodes = nodes.filter(n => !(n.nodeType === 1 && n.tagName === 'P' && !clean(n.textContent) && !n.children.length));
  if (head.tagName === 'P') {                         // a paper
    const card = el('article', 'paper');
    const meta = el('div', 'meta');
    const tagP = nodes.find(isTags);
    if (tagP) { meta.append(...tagP.children); nodes = nodes.filter(n => n !== tagP); }
    head.classList.add('cite');
    if (meta.children.length) card.append(meta);
    card.append(head);
    const txt = el('div', 'txt'); txt.append(...nodes); card.append(txt);
    if (imgs.length) { const t = zoom(imgs[0]); t.className = 'thumb'; card.append(t); }
    if (imgs.length > 1) { const x = el('div', 'extra'); imgs.slice(1).forEach(i => x.append(zoom(i))); card.append(x); }
    return card;
  }
  const card = el('article', ctx.strip ? 'cam' : 'card');
  if (imgs[0]) card.append(zoom(imgs[0]));
  else if (!ctx.strip) card.append(el('div', 'cover blank', clean(head.textContent)));
  if (!ctx.strip) {
    const meta = el('div', 'meta');
    meta.append(el('span', '', ctx.kind));
    if (ctx.status) meta.append(el('span', '', ctx.status));
    card.append(meta);
  }
  card.append(head);
  const txt = el('div', 'txt'); txt.append(...nodes); card.append(txt);
  if (imgs.length > 1) { const x = el('div', 'extra'); imgs.slice(1).forEach(i => x.append(zoom(i))); card.append(x); }
  return card;
};

const singular = { Systems: 'System', Repos: 'Repo', Models: 'Model', Cameras: 'Camera', Labeling: 'Labeling tool', Analysis: 'Analysis tool', Data: 'Dataset', Metadata: 'Standard', Reading: 'Reading', Chat: 'Community', Papers: 'Paper' };

let toc = null;
secs.forEach(s => {
  if (s.id === 'table-of-contents') { toc = s; return; }
  if (s.id === 'overview') { s.h.className = 'bio-h'; $('bio').append(s.h, ...s.nodes); return; }
  const name = short[s.id] || s.title;
  const sec = el('section', 'sec'); sec.id = s.id; paint(sec, s.id);
  const label = el('p', 'label', name);
  sec.append(label);
  s.h.removeAttribute('id');
  sec.append(s.h);
  let box = sec, group = null, groupKind = '', h3text = '', n = { entries: 0, li: 0, cites: 0, h3: 0 };
  const strip = s.id === 'smart-camera-traps';
  const nodes = s.nodes;
  for (let i = 0; i < nodes.length; i++) {
    const e = nodes[i];
    if (e.nodeType !== 1) { box.append(e); continue; }
    const entryHead = (e.tagName === 'H4' && !isYear(e)) || isCite(e);
    if (entryHead) {
      const body = [];
      while (i + 1 < nodes.length) {
        const nx = nodes[i + 1];
        if (nx.nodeType === 1 && (/^(H[1-5]|HR)$/.test(nx.tagName) || isCite(nx))) break;
        body.push(nx); i++;
      }
      const paper = e.tagName === 'P';
      const want = paper ? 'papers' : strip ? 'strip' : 'grid';
      if (!group || groupKind !== want) {
        group = el('div', want === 'papers' ? 'papers' : want);
        groupKind = want;
        if (want === 'strip') {
          const hd = el('div', 'strip-head');
          const prev = el('button'), next = el('button');
          prev.type = next.type = 'button';
          prev.setAttribute('aria-label', 'Previous cameras'); next.setAttribute('aria-label', 'Next cameras');
          prev.innerHTML = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="M12 4 6 10l6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
          next.innerHTML = '<svg width="18" height="18" viewBox="0 0 20 20" aria-hidden="true"><path d="m8 4 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
          const g = group;
          prev.addEventListener('click', () => g.scrollBy({ left: -g.clientWidth * .8, behavior: 'smooth' }));
          next.addEventListener('click', () => g.scrollBy({ left: g.clientWidth * .8, behavior: 'smooth' }));
          g.tabIndex = 0;
          g.setAttribute('aria-label', 'Smart camera traps');
          g.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { ev.preventDefault(); next.click(); } if (ev.key === 'ArrowLeft') { ev.preventDefault(); prev.click(); } });
          hd.append(prev, next);
          box.append(hd);
        }
        box.append(group);
      }
      const card = buildEntry(e, body, { kind: singular[name] || name, status: status(h3text), strip });
      card.dataset.kind = paper ? 'Paper' : (singular[name] || name);
      group.append(card);
      n.entries++; if (paper) n.cites++;
      continue;
    }
    group = null;
    if (e.tagName === 'H3') { h3text = clean(e.textContent); n.h3++; }
    if (isYear(e)) e.classList.add('year');
    if (e.tagName === 'UL' && box === sec) { e.classList.add('rows'); n.li += e.children.length; }
    box.append(e);
  }
  const num = { 'oss-repos-about-ml-for-camera-traps': n.li, 'publicly-available-ml-models-for-camera-traps': n.li, 'camera-trap-ml-papers': n.cites, 'data-sources-for-camera-trap-ml': n.h3 }[s.id] ?? (n.entries + n.li);
  const noun = { 'camera-trap-ml-papers': 'summaries', 'data-sources-for-camera-trap-ml': 'sources' }[s.id] || '';
  if (num) label.textContent = `${name} · ${num}${noun ? ' ' + noun : ''}`;
  document.querySelectorAll(`[data-count="${s.id}"]`).forEach(c => { c.textContent = num || ''; });
  out.append(sec);
});

// The README's table of contents: one row per section, its subsections beneath
if (toc) {
  const sec = el('section', 'sec'); sec.id = toc.id;
  sec.append(el('p', 'label', 'Contents'));
  toc.h.removeAttribute('id');
  sec.append(toc.h);
  toc.nodes.forEach(n => {
    if (n.nodeType === 1 && n.tagName === 'P' && n.querySelector('a')) {
      const items = [];
      let indent = false;
      n.childNodes.forEach(c => {
        if (c.nodeName === 'BR') indent = false;
        else if (c.nodeType === 3 && c.textContent.includes('\u00a0')) indent = true;
        else if (c.nodeName === 'A') { if (indent && items.length) items[items.length - 1].subs.push(c); else items.push({ a: c, subs: [] }); }
      });
      const list = el('ul', 'toc-list');
      items.forEach(({ a, subs }) => {
        const li = el('li');
        paint(li, decodeURIComponent(a.hash.slice(1)));
        a.className = 't';
        li.append(a);
        if (subs.length) { const sp = el('span', 's'); subs.forEach((x, i) => { if (i) sp.append(' · '); sp.append(x); }); li.append(sp); }
        list.append(li);
      });
      sec.append(list);
    } else sec.append(n);
  });
  out.prepend(sec);
}
src.remove();

// Fixed links to sections (the six tiles, the footer) hide themselves if the README
// no longer has that section, for example after a heading is renamed
document.querySelectorAll('.drawers a, .cols a[href^="#"]').forEach(a => {
  const id = decodeURIComponent(a.hash.slice(1));
  if (id && id !== 'top' && !document.getElementById(id)) a.hidden = true;
});

// Sidebar, the phone row, and the papers' years
const nav = $('nav'), bar = $('bar');
const ul = el('ul');
const top = el('li'); const ta = el('a', '', 'Overview'); ta.href = '#top'; ta.dataset.id = 'top'; top.append(ta); ul.append(top);
const ba = el('a', 'on', 'Overview'); ba.href = '#top'; ba.dataset.id = 'top'; bar.append(ba);
const sections = [...out.children];
sections.forEach(sec => {
  const li = el('li'); paint(li, sec.id); const a = el('a', '', short[sec.id] || clean(sec.querySelector('h2').textContent)); a.href = '#' + sec.id; a.dataset.id = sec.id; li.append(a);
  const years = [...sec.querySelectorAll('.year[id]')];
  if (years.length) {
    const sub = el('ul');
    years.forEach(y => { const l = el('li'); const ya = el('a', '', clean(y.textContent).replace(/^Papers from /, '')); ya.href = '#' + y.id; ya.dataset.id = y.id; l.append(ya); sub.append(l); });
    li.append(sub);
  }
  ul.append(li);
  const b = el('a', '', a.textContent); b.href = a.href; b.dataset.id = sec.id; bar.append(b);
});
const cl = el('li'); const ca = el('a', '', 'Contribute'); ca.href = '#contribute'; ca.dataset.id = 'contribute'; cl.append(ca); ul.append(cl);
nav.append(ul);

// Follow the reader: the section (and paper year) at the top of the screen is marked
const ordered = [$('top'), ...sections, $('contribute')];
let current = '';
const spy = () => {
  let sec = ordered[0];
  for (const m of ordered) if (m.getBoundingClientRect().top <= 120) sec = m;
  let yr = null;
  sec.querySelectorAll('.year[id]').forEach(y => { if (y.getBoundingClientRect().top <= 120) yr = y; });
  const key = sec.id + '|' + (yr ? yr.id : '');
  if (key === current) return;
  current = key;
  nav.querySelectorAll('a').forEach(a => a.classList.toggle('on', a.dataset.id === sec.id || (!!yr && a.dataset.id === yr.id)));
  nav.querySelectorAll('li').forEach(li => li.classList.toggle('open', li.firstElementChild.dataset.id === sec.id));
  bar.querySelectorAll('a').forEach(a => { const on = a.dataset.id === sec.id; a.classList.toggle('on', on); if (on && bar.offsetParent) bar.scrollTo({ left: a.offsetLeft - 18 }); });
};
let queued = false;
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; spy(); }); } }, { passive: true });
spy();

// Long entries start folded to four lines
const fold = () => {
  const txts = [...document.querySelectorAll('.card .txt, .cam .txt, .paper .txt')].filter(t => !t.dataset.open);
  txts.forEach(t => t.classList.add('clamp'));
  const over = txts.filter(t => t.scrollHeight > t.clientHeight + 2);
  txts.forEach(t => { if (!over.includes(t)) t.classList.remove('clamp'); });
  over.forEach(t => {
    if (t.nextElementSibling?.classList.contains('more')) return;
    const b = el('button', 'more', 'Read more'); b.type = 'button'; b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', () => { const open = t.classList.toggle('clamp'); t.dataset.open = open ? '' : '1'; if (open) delete t.dataset.open; b.textContent = open ? 'Read more' : 'Show less'; b.setAttribute('aria-expanded', open ? 'false' : 'true'); });
    t.after(b);
  });
};
const unfold = box => { const t = box.querySelector('.txt.clamp'); if (t) t.nextElementSibling?.classList.contains('more') && t.nextElementSibling.click(); };
(document.fonts ? document.fonts.ready : Promise.resolve()).then(fold);

// Search
const pal = $('pal'), q = $('q'), res = $('res'), pf = $('pf');
const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
$('kbd').textContent = mac ? '⌘ K' : 'Ctrl K';
let index = null, shown = [], sel = 0;
const build = () => {
  index = [];
  sections.forEach(sec => {
    const where = short[sec.id] || '';
    index.push({ el: sec, t: clean(sec.querySelector('h2').textContent), k: 'Section', hay: '' });
    sec.querySelectorAll('.card, .cam, .paper').forEach(c => {
      const h = c.querySelector('h4, .cite');
      const t = clean(h ? h.textContent : c.textContent).slice(0, 220);
      index.push({ el: c, t, k: c.dataset.kind || where, hay: clean(c.textContent).toLowerCase() });
    });
    sec.querySelectorAll(':scope > .rows > li').forEach(li => { const t = clean(li.textContent).slice(0, 220); index.push({ el: li, t, k: (singular[where] || where), hay: t.toLowerCase() }); });
  });
  index.forEach(x => { x.lt = x.t.toLowerCase(); if (!x.hay) x.hay = x.lt; });
};
const hi = (text, terms) => {
  const f = document.createDocumentFragment();
  if (!terms.length) { f.append(text); return f; }
  const re = new RegExp('(' + terms.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'ig');
  text.split(re).forEach((p, i) => { if (i % 2) f.append(el('mark', '', p)); else if (p) f.append(p); });
  return f;
};
const search = () => {
  if (!index) build();
  const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  let hits = terms.length ? index.filter(x => terms.every(w => x.hay.includes(w) || x.lt.includes(w))) : index.filter(x => x.k === 'Section');
  if (terms.length) hits.sort((a, b) => (terms.every(w => b.lt.includes(w)) - terms.every(w => a.lt.includes(w))) || ((b.k === 'Section') - (a.k === 'Section')));
  const total = hits.length;
  shown = hits.slice(0, 60); sel = 0;
  res.textContent = '';
  if (!shown.length) res.append(el('li', 'none', `Nothing matches “${q.value.trim()}”`));
  shown.forEach((x, i) => {
    const li = el('li'); li.id = 'r' + i; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', i ? 'false' : 'true');
    const t = el('span', 't'); t.append(hi(x.t, terms));
    li.append(el('span', 'k', x.k), t);
    li.addEventListener('click', () => go(i));
    li.addEventListener('mousemove', () => pick(i));
    res.append(li);
  });
  pf.textContent = terms.length ? `${total} result${total === 1 ? '' : 's'}${total > 60 ? ' · showing 60' : ''} · ↑ ↓ to move · Enter to open` : 'Sections · type to search every entry';
};
const pick = i => {
  if (!shown.length) return;
  sel = (i + shown.length) % shown.length;
  res.querySelectorAll('[role=option]').forEach((li, j) => li.setAttribute('aria-selected', j === sel ? 'true' : 'false'));
  $('r' + sel)?.scrollIntoView({ block: 'nearest' });
};
const go = i => {
  const x = shown[i]; if (!x) return;
  pal.close();
  unfold(x.el);
  x.el.scrollIntoView({ block: 'start' });
  if (x.el.closest('.strip')) x.el.scrollIntoView({ block: 'start', inline: 'start' });
  x.el.classList.remove('flash'); void x.el.offsetWidth; x.el.classList.add('flash');
};
const open = () => { if (!pal.open) { pal.showModal(); q.select(); search(); } };
$('find').addEventListener('click', open);
$('fab').addEventListener('click', open);
q.addEventListener('input', search);
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); pick(sel + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); pick(sel - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); go(sel); }
});
pal.addEventListener('click', e => { if (e.target === pal) pal.close(); });
addEventListener('keydown', e => {
  if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); pal.open ? pal.close() : open(); }
  else if (e.key === '/' && !pal.open && !/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName)) { e.preventDefault(); open(); }
});

// Light and dark theme: a stored choice wins; otherwise follow the system.
// The sidebar has a Light / Dark pair; the phone bar has one button that flips between them.
const root = document.documentElement;
const sys = matchMedia('(prefers-color-scheme: dark)');
const stored = () => { try { return localStorage.getItem('theme'); } catch { return null; } };
const pairs = [...document.querySelectorAll('.modes button')];
const flip = [...document.querySelectorAll('.mode')];
const apply = theme => {
  root.dataset.theme = theme;
  pairs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.set === theme)));
  flip.forEach(b => b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'));
};
const choose = theme => { apply(theme); try { localStorage.setItem('theme', theme); } catch {} };
apply(root.dataset.theme || (sys.matches ? 'dark' : 'light'));
pairs.forEach(b => b.addEventListener('click', () => choose(b.dataset.set)));
flip.forEach(b => b.addEventListener('click', () => choose(root.dataset.theme === 'dark' ? 'light' : 'dark')));
sys.addEventListener('change', e => { if (!stored()) apply(e.matches ? 'dark' : 'light'); });
}
