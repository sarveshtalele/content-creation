// Router + Home + Library. Each media has its own workspace in media.js.
import { $, $$, el, api, u, ic, S, analyze, head, card, ready, openItem } from './core.js';
import { gifPage, carouselPage, reelPage, coverPage, walkPage, postPage } from './media.js';
import { galleryPage } from './gallery.js';

const PAGES = { home: dashboard, gallery: galleryPage, start: home, library: projectsPage, brand: brandPage, gif: gifPage, carousel: carouselPage, reel: reelPage, cover: coverPage, walkthrough: walkPage, post: postPage };
const TITLES = { home: 'Dashboard', gallery: 'Gallery', start: 'Start', library: 'Projects', brand: 'Brand and CTA', gif: 'GIF', carousel: 'Carousel', reel: 'Reel', cover: 'Reel cover', walkthrough: 'Walkthrough video', post: 'Post' };

async function boot() {
  S.D = await api('/api/designs'); $('#who').textContent = S.D.brand.name; $('#catLink').href = u('/catalog');
  addEventListener('hashchange', route); route();
  api('/api/ready').then(r => { S.READY = r; const h = (location.hash || '#/home').slice(2); if (['gif', 'reel', 'carousel'].includes(h)) route(); });
  waiting();
}
function route() {
  const h = ((location.hash || '#/home').slice(2) || 'home').split('?')[0], page = PAGES[h] ? h : 'home';
  const qm = new URLSearchParams(((location.hash || '').split('?')[1]) || '').get('m'), cur = page === 'gallery' && qm === 'thumbnail' ? 'thumbs' : page;
  $$('.rail a').forEach(a => a.toggleAttribute('aria-current', false) || (a.dataset.r === cur && a.setAttribute('aria-current', 'page')));
  $('#gpanel')?.remove();   // the gallery's side panel belongs to the gallery only
  const m = $('#view'); m.innerHTML = ''; scrollTo(0, 0); PAGES[page](m); document.title = TITLES[page] + ' · Design Studio'; m.focus({ preventScroll: true });
}

const MEDIA = [['gif', 'GIF', 'A looping diagram for LinkedIn, chosen from 16 templates ranked for your content.'], ['carousel', 'Carousel', 'Cover, up to five chart slides and a closing slide, as PDF and images.'],
  ['reel', 'Reel', 'A narrated vertical video in the Claude light theme, with motion picked for your content.'], ['cover', 'Reel cover', 'A designed 1080x1920 cover in five layouts, safe for the grid crop.'],
  ['walkthrough', 'Walkthrough video', 'A real step-by-step guide run in a browser, every step verified, as a Reel.'], ['post', 'Post', 'Post text with a matching image and the first comment.']];

function home(m) {
  const fan = el('div', { class: 'fan', role: 'img', 'aria-label': 'Sample designs' }, ['chart-sankey', 'info-cone', 'chart-mindmap', 'chart-radar'].map(id => el('img', { src: u('/samples/' + id + '.jpg'), alt: '' })));
  m.append(el('section', { class: 'hero' }, el('div', {}, el('h1', { text: 'Create in chat. Choose, check and edit here.' }),
    el('p', { class: 'lede', text: 'Ask Claude Code, Codex or Antigravity for a GIF, carousel, Reel, cover, walkthrough or post: /content-creation <link or text>. Before it builds anything, your agent shows the ranked designs and asks which to use. Use this app to see every design, check what fits your source, edit content and re-render. Everything runs on this computer with your branding.' }), el('div', { class: 'row' }, el('a', { class: 'btn pri', href: u('/catalog'), target: '_blank', rel: 'noopener', text: 'Open the design catalogue' }), el('a', { class: 'btn ghost', href: '#/library', text: 'Open the library' }))), fan));
  const ta = el('textarea', { id: 'src', placeholder: 'Paste the text you want to explain (or a few sentences about the topic)…', style: 'min-height:150px' }); ta.value = S.source;
  ta.addEventListener('input', () => { S.source = ta.value; try { sessionStorage.setItem('es.source', ta.value); } catch {} });   // survives a re-draw (the readiness check re-renders Home)
  const go = el('button', { class: 'btn pri', type: 'button', text: 'Analyse my content' }), out = el('div');
  m.append(el('div', { class: 'card pad', style: 'margin-bottom:26px' }, el('h2', { text: 'Start with your content' }), el('p', { class: 'muted', text: 'Your text stays on this computer.' }), el('div', { class: 'fld' }, el('label', { for: 'src', class: 'sr' }, 'Source text'), ta), go, out));
  const show = R => { out.innerHTML = ''; if (R.error) { out.append(el('div', { class: 'msg err', role: 'alert', text: R.error })); return; }
    const top = (a, k) => a.slice(0, k);
    out.append(el('div', { class: 'shapes', style: 'margin:16px 0' }, R.shapes.map((s, i) => el('span', { class: 'chip ' + (i ? 'blue' : 'clay'), title: s.signals.join(', '), text: s.label }))),
      el('div', { class: 'reco' },
        el('div', { class: 'card' }, el('b', { text: 'GIF templates' }), el('ol', {}, top(R.gif, 3).map(g => el('li', { text: g.template }))), el('a', { class: 'btn ghost sm', href: '#/gif', text: 'Choose a GIF' })),
        el('div', { class: 'card' }, el('b', { text: 'Carousel slides' }), el('ol', {}, top(R.carousel, 4).map(c => el('li', { text: c.type + ' · ' + c.for.toLowerCase() }))), el('a', { class: 'btn ghost sm', href: '#/carousel', text: 'Build a carousel' })),
        el('div', { class: 'card' }, el('b', { text: 'Reel' }), el('p', { class: 'note', text: 'Motion: ' + R.reel.motion.join(' · ') }), el('p', { class: 'note', text: 'Opening visual: ' + R.reel.visual_hook }), el('a', { class: 'btn ghost sm', href: '#/reel', text: 'Plan a Reel' })),
        el('div', { class: 'card' }, el('b', { text: 'Hooks that fit' }), el('ol', {}, top(R.hookSets.line, 3).map(h => el('li', { text: h.text }))), el('a', { class: 'btn ghost sm', href: '#/post', text: 'Write a post' }))));
  };
  go.onclick = async () => { go.disabled = true; go.textContent = 'Analysing…'; const R = await analyze(ta.value); go.disabled = false; go.textContent = 'Analyse my content'; show(R); };
  if (S.analysis) show(S.analysis);
  m.append(el('h2', { text: 'Create' }), el('div', { class: 'tiles', style: 'margin-top:12px' }, MEDIA.map(([k, n, t]) => { const a = el('a', { class: 'tile', href: '#/' + k }, ic(k), el('b', { text: n }), el('span', { text: t })); if (['gif', 'reel', 'carousel'].includes(k)) a.append(el('div', { style: 'margin-top:10px' }, ready(k))); return a; })));
  const rec = el('div'); m.append(el('h2', { text: 'Recently made' }), rec);
  api('/api/library').then(r => { const L = r.items.slice(0, 4); if (!L.length) { rec.append(el('div', { class: 'empty', text: 'Nothing here yet. Whatever you create appears in the library.' })); return; } const g = el('div', { class: 'grid' }); L.forEach(i => g.append(card(i))); rec.append(g); });
}

async function library(m) {
  head(m, 'Library', 'Everything made on this computer, from the studio and from your agent. Open an item to preview it or download its files.');
  const bar = el('div', { class: 'row', style: 'margin-bottom:18px' }), box = el('div'); m.append(bar, box); const r = await api('/api/library'); let f = 'all', q = '';
  const draw = () => { box.innerHTML = ''; const L = r.items.filter(i => (f === 'all' || i.kind === f) && (!q || i.title.toLowerCase().includes(q))); if (!L.length) { box.append(el('div', { class: 'empty', text: r.items.length ? 'No items match.' : 'Nothing here yet.' })); return; } const g = el('div', { class: 'grid' }); L.forEach(i => g.append(card(i))); box.append(g); };
  const kinds = [['all', 'All'], ...[...new Set(r.items.map(i => i.kind))].map(k => [k, (r.items.find(i => i.kind === k) || {}).label || k])];
  const seg = el('div', { class: 'tabs', role: 'tablist', style: 'margin:0;border:0' }); kinds.forEach(([k, n]) => seg.append(el('button', { type: 'button', role: 'tab', 'aria-selected': String(k === f), text: n, onclick: e => { f = k; $$('button', seg).forEach(b => b.setAttribute('aria-selected', String(b === e.target))); draw(); } })));
  bar.append(seg, el('input', { type: 'text', placeholder: 'Search titles', 'aria-label': 'Search titles', style: 'max-width:240px', oninput: e => { q = e.target.value.toLowerCase(); draw(); } })); draw();
}

// —— Dashboard (home): what waits for you, where each project stands, start something new, recent outputs ——
const STEP_OK = '<svg class="ic" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M6 12.5l4 4L18 8"/></svg>';
async function waiting() { try { const r = await api('/api/projects'), n = r.projects.filter(p => p.waiting).length, b = $('#waitN'); if (b) { b.hidden = !n; b.textContent = n; } return r; } catch { return null; } }
function track(stages, k) { const t = el('div', { class: 'track', 'aria-label': 'Workflow: ' + stages[k] }); stages.forEach((n, i) => { const s = el('span', { class: i < k || k === stages.length - 1 ? 'done' : i === k ? 'now' : '' }); if (i < k || k === stages.length - 1) s.innerHTML = STEP_OK; s.append(n); t.append(s); }); return t; }
function projRow(p, stages) {
  const ph = el('div', { class: 'ph' }); if (p.thumb) ph.append(el('img', { src: u('/lib/' + p.thumb), alt: '', loading: 'lazy' }));
  const act = el('div', { class: 'act' });
  if (p.waiting) act.append(el('small', { text: 'Type this in your agent' }), el('span', { class: 'phrase', text: p.phrase }));
  else act.append(el('small', { text: p.stageName === 'Delivered' ? 'Delivered: final files ready' : 'Now: ' + p.stageName }));
  const short = p.path.split(/[\\/]/).filter(Boolean).slice(-2).join('/');
  return el('div', { class: 'proj' }, ph, el('div', {}, el('h3', { text: p.title }), el('p', { text: '…/' + short, title: p.path }), track(stages, p.stage)), act);
}
async function dashboard(m) {
  const r = (await waiting()) || { projects: [], stages: [], items: [] }, P = r.projects, wait = P.filter(p => p.waiting);
  const delivered = P.filter(p => p.stage === 5).length, building = P.filter(p => p.stage === 2 || p.stage === 3).length;
  m.append(el('div', { class: 'top' }, el('div', {}, el('h1', { text: 'Dashboard' }), el('p', { class: 'lede', text: wait.length ? `${wait.length} project${wait.length > 1 ? 's are' : ' is'} waiting for you. Approvals are typed in your agent; this page shows where each project stands.` : 'Nothing is waiting for your approval. Start something new, or browse the gallery.' })),
    el('a', { class: 'btn pri', href: '#/gallery', text: 'Browse the gallery' })));
  m.append(el('div', { class: 'kpis' }, ...[[wait.length, 'waiting for your approval'], [building, 'building or in review'], [delivered, 'delivered'], [r.designs || 0, 'designs to choose from']].map(([n, t]) => el('div', { class: 'kpi' }, el('b', { text: String(n) }), el('span', { text: t })))));
  const left = el('div'), right = el('div'); m.append(el('div', { class: 'dash' }, left, right));
  left.append(el('div', { class: 'sec' }, el('h2', { text: wait.length ? 'Waiting for you' : 'Projects' }), el('a', { href: '#/library', text: 'All projects' })));
  const show = (wait.length ? wait : P).slice(0, 5);
  if (!show.length) left.append(el('div', { class: 'empty', text: 'No projects yet. Ask your agent: /content-creation <a link or some text>. Its plan and progress appear here.' }));
  show.forEach(p => left.append(projRow(p, r.stages)));
  const ta = el('textarea', { id: 'src', placeholder: 'Paste a link, an article or your notes…', style: 'min-height:120px' }); ta.value = S.source;
  ta.addEventListener('input', () => { S.source = ta.value; try { sessionStorage.setItem('es.source', ta.value); } catch {} });
  const go = el('button', { class: 'btn pri', type: 'button', text: 'Rank designs for this source' }), msg = el('div');
  go.onclick = async () => { go.disabled = true; go.textContent = 'Ranking…'; const R = await analyze(ta.value); go.disabled = false; go.textContent = 'Rank designs for this source'; if (R.error) { msg.innerHTML = ''; msg.append(el('div', { class: 'msg err', role: 'alert', text: R.error })); return; } location.hash = '#/gallery'; };
  right.append(el('div', { class: 'sec' }, el('h2', { text: 'Start something new' })), el('div', { class: 'card pad' }, el('label', { for: 'src', class: 'sr' }, 'Source'), ta, el('div', { class: 'row', style: 'margin-top:12px' }, go), msg,
    el('p', { class: 'note', text: 'Ranks every design for your source. Your text stays on this computer. To build, ask your agent: /content-creation <link or text>.' })));
  right.append(el('div', { class: 'sec', style: 'margin-top:24px' }, el('h2', { text: 'Recent outputs' }), el('a', { href: '#/library', text: 'Projects' })));
  const outs = el('div', { class: 'outs' }); (r.items || []).filter(i => i.thumb).slice(0, 6).forEach(i => outs.append(el('a', { href: '#/home', onclick: e => { e.preventDefault(); openItem(i); } }, el('img', { src: u('/lib/' + i.thumb), alt: '', loading: 'lazy' }), el('span', { text: i.title }))));
  right.append(outs.children.length ? outs : el('div', { class: 'empty', text: 'Finished files appear here.' }));
}

// —— Projects: every real project with its workflow stage, then every output to open or download ——
async function projectsPage(m) {
  head(m, 'Projects', 'Every project made on this computer, where it stands in the plan and approval workflow, and its files. Temporary test and sample runs are not listed.');
  const r = (await waiting()) || { projects: [], stages: [] };
  if (r.projects.length) { m.append(el('div', { class: 'sec' }, el('h2', { text: 'Workflow' }))); r.projects.forEach(p => m.append(projRow(p, r.stages))); }
  m.append(el('div', { class: 'sec', style: 'margin-top:26px' }, el('h2', { text: 'Outputs' })));
  const bar = el('div', { class: 'row', style: 'margin-bottom:18px' }), box = el('div'); m.append(bar, box); const lib = await api('/api/library'); let f = 'all', q = '';
  const draw = () => { box.innerHTML = ''; const L = lib.items.filter(i => (f === 'all' || i.kind === f) && (!q || i.title.toLowerCase().includes(q))); if (!L.length) { box.append(el('div', { class: 'empty', text: lib.items.length ? 'No items match.' : 'Nothing here yet.' })); return; } const g = el('div', { class: 'grid' }); L.forEach(i => g.append(card(i))); box.append(g); };
  const kinds = [['all', 'All'], ...[...new Set(lib.items.map(i => i.kind))].map(k => [k, (lib.items.find(i => i.kind === k) || {}).label || k])];
  const seg = el('div', { class: 'tabs', role: 'tablist', style: 'margin:0;border:0' }); kinds.forEach(([k, n]) => seg.append(el('button', { type: 'button', role: 'tab', 'aria-selected': String(k === f), text: n, onclick: e => { f = k; $$('button', seg).forEach(b => b.setAttribute('aria-selected', String(b === e.target))); draw(); } })));
  bar.append(seg, el('input', { type: 'text', placeholder: 'Search titles', 'aria-label': 'Search titles', style: 'max-width:240px', oninput: e => { q = e.target.value.toLowerCase(); draw(); } })); draw();
}

// —— Brand and CTA: the follow pill on every output, the post's closing lines, the photos ——
async function brandPage(m) {
  head(m, 'Brand and CTA', 'Your name, tagline and closing lines appear on every GIF, slide, cover, banner and post. Saved on this computer, kept across updates.');
  const b = await api('/api/brand'), f = { name: b.name, tagline: b.tagline, follow: b.follow || 'Follow' };
  const pv = el('div', { class: 'preview', 'aria-label': 'CTA preview' }), draw = () => { pv.innerHTML = ''; pv.append(el('img', { src: u('/avatar'), alt: '' }), el('i', {}, el('span', { text: f.follow + ' ' }), el('b', { text: f.name })), el('span', { text: '→ ' + f.tagline }), el('span', { class: 'in', text: 'in' })); };
  const inp = (k, label, max) => { const i = el('input', { type: 'text', id: 'b-' + k, maxlength: max, value: f[k] || '', oninput: e => { f[k] = e.target.value; draw(); } }); return el('div', { class: 'fld' }, el('label', { for: 'b-' + k }, label), i); };
  const cta = el('textarea', { id: 'b-cta', style: 'min-height:96px' }); cta.value = (b.cta || []).join('\n');
  const out = el('div'), save = el('button', { class: 'btn pri', type: 'button', text: 'Save', onclick: async () => { save.disabled = true; const r = await api('/api/brand', { ...f, cta: cta.value.split('\n') }); save.disabled = false; out.innerHTML = ''; out.append(el('div', { class: 'msg ' + (r.ok ? 'ok' : 'err'), role: 'status', text: r.ok ? 'Saved. Rebuild to see it on your outputs.' : r.log })); waiting(); } });
  draw();
  m.append(el('div', { class: 'two' }, el('div', { class: 'card pad' }, inp('name', 'Name (2-30)', 30), inp('follow', 'Follow word (3-14)', 14), inp('tagline', 'Tagline (4-44)', 44), el('div', { class: 'fld' }, el('label', { for: 'b-cta' }, 'Closing lines of a post, one per line (1-4)'), cta), save, out),
    el('div', {}, el('h2', { text: 'Preview' }), pv, el('h2', { text: 'Photos', style: 'margin-top:24px' }),
      el('p', { class: 'muted', text: (b.avatar ? 'Your avatar is set.' : 'Using the shipped avatar.') + ' ' + (b.photo ? 'Your banner cut-out photo is set.' : 'No banner cut-out photo yet.') }),
      el('pre', { text: 'studio.py brand --avatar ~/Pictures/me.png\nstudio.py brand --photo  ~/Pictures/me.jpg   # cut out for the newsletter banner' }))));
}
boot();
