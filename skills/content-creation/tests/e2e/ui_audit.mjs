// Playwright layout audit of the Design Studio at desktop, tablet and phone widths: every page and gallery tab.
// Flags: page wider than the screen, text cut off or spilling out of its box, text smaller than 12 px, a gallery grid that leaves
// empty space at the right, gallery rows with uneven card heights, sample images that do not fill their frame.
// usage (from skills/content-creation/runtime): node ../tests/e2e/ui_audit.mjs <outDir>   -> <outDir>/ui/*.png + ui/audit.json; exit 1 on any issue
import { spawn } from 'child_process'; import fs from 'fs'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const SK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'), RT = path.join(SK, 'runtime');
const { chromium } = await import(pathToFileURL(path.join(RT, 'node_modules/playwright-core/index.mjs')).href);
const { EXE, ARGS } = await import(pathToFileURL(path.join(RT, 'core/render/browser.mjs')).href);
const OUT = path.join(path.resolve(process.argv[2] || '.'), 'ui'); fs.mkdirSync(OUT, { recursive: true });
const py = process.platform === 'win32' ? 'python' : 'python3';
const app = spawn(py, [path.join(SK, 'scripts', 'studio.py'), 'studio', '--foreground', '--no-open', '--port', '0'], { env: { ...process.env, PYTHONUNBUFFERED: '1' } });
const URL = await new Promise((res, rej) => { let b = ''; const t = setTimeout(() => rej(new Error('studio did not start: ' + b)), 60000);
  const on = d => { b += d; const m = /(http:\/\/127\.0\.0\.1:\d+\/\?t=\S+)/.exec(b); if (m) { clearTimeout(t); res(m[1]); } }; app.stdout.on('data', on); app.stderr.on('data', on); });
const base = URL.split('#')[0];

const PAGES = ['home', 'library', 'gallery', 'brand', 'gif', 'carousel', 'reel', 'cover', 'walkthrough', 'post'];
const TABS = ['All', 'GIF', 'Architecture', 'Carousel', 'Reel', 'Thumbnails', 'Walkthrough'];
const SIZES = [['desktop', 1440, 900], ['tablet', 900, 1100], ['phone', 390, 844]];

function measure() {   // runs in the page
  const out = [], vw = document.documentElement.clientWidth;
  if (document.documentElement.scrollWidth > vw + 1) out.push({ kind: 'page-scrolls-sideways', detail: `${document.documentElement.scrollWidth} > ${vw}` });
  const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const label = e => (e.innerText || e.getAttribute('aria-label') || e.tagName).trim().replace(/\s+/g, ' ').slice(0, 60);
  for (const e of document.querySelectorAll('#view *, nav.rail *')) {
    if (!vis(e) || !e.childNodes.length || ![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue;
    const s = getComputedStyle(e), fs = parseFloat(s.fontSize);
    if (fs < 12) out.push({ kind: 'text-too-small', detail: `${fs}px "${label(e)}"` });
    const clip = ['hidden', 'clip'].includes(s.overflowX) || s.textOverflow === 'ellipsis' || s.webkitLineClamp !== 'none';
    if (e.scrollWidth > e.clientWidth + 2 && (clip || s.whiteSpace === 'nowrap') && e.tagName !== 'TEXTAREA') out.push({ kind: 'text-cut-off', detail: `"${label(e)}" ${e.scrollWidth}>${e.clientWidth}` });
    else if (clip && e.scrollHeight > e.clientHeight + 2) out.push({ kind: 'text-cut-off', detail: `"${label(e)}" ${e.scrollHeight}>${e.clientHeight} high` });
    const p = e.parentElement; if (p && vis(p)) { const r = e.getBoundingClientRect(), q = p.getBoundingClientRect();
      if (r.right > q.right + 4 && getComputedStyle(p).overflowX === 'visible' && !['INPUT', 'SELECT', 'BUTTON'].includes(p.tagName)) out.push({ kind: 'text-spills-out', detail: `"${label(e)}" ${Math.round(r.right - q.right)}px past its box` }); }
  }
  const grid = document.querySelector('.ggrid');
  if (grid && vis(grid)) {
    const cards = [...grid.children].filter(vis), g = grid.getBoundingClientRect();
    if (cards.length) {
      const rows = {}; cards.forEach(c => { const r = c.getBoundingClientRect(); (rows[Math.round(r.top)] ||= []).push(r); });
      const first = Object.values(rows)[0], used = Math.max(...first.map(r => r.right)) - g.left;
      if (cards.length > first.length && used < g.width * 0.94) out.push({ kind: 'grid-leaves-space', detail: `first row uses ${Math.round(100 * used / g.width)}% of the width` });
      for (const [y, rs] of Object.entries(rows)) { const hs = rs.map(r => r.height); if (Math.max(...hs) - Math.min(...hs) > 24) out.push({ kind: 'uneven-row', detail: `row at ${y}: card heights ${Math.min(...hs)}-${Math.max(...hs)}` }); }
      for (const im of grid.querySelectorAll('img')) { if (!vis(im) || !im.naturalWidth) continue; const r = im.getBoundingClientRect(), s = getComputedStyle(im);
        if (s.objectFit !== 'cover' && Math.abs(r.width / r.height - im.naturalWidth / im.naturalHeight) > 0.08) out.push({ kind: 'image-not-filling', detail: im.getAttribute('src').split('/').pop().split('?')[0] }); }
    }
  }
  return out;
}

const browser = await chromium.launch({ executablePath: EXE, args: ARGS, headless: true });
const report = []; let total = 0;
try {
  for (const [name, w, h] of SIZES) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }), page = await ctx.newPage();
    for (const pg of PAGES) {
      await page.goto(base + '#/' + pg); await page.waitForSelector('h1'); await page.waitForTimeout(800);
      const tabs = pg === 'gallery' ? TABS : [null];
      for (const tab of tabs) {
        if (tab) { await page.getByRole('tab', { name: new RegExp('^' + tab) }).click(); await page.waitForTimeout(500); }
        await page.evaluate(async () => { const all = [...document.images].filter(im => !im.complete).map(im => { im.loading = 'eager'; return new Promise(r => { im.onload = im.onerror = r; setTimeout(r, 4000); }); }); await Promise.all(all); });   // lazy images: load them, never wait forever
        const issues = await page.evaluate(measure), key = `${name}-${pg}${tab ? '-' + tab.toLowerCase() : ''}`;
        await page.screenshot({ path: path.join(OUT, key + '.png'), fullPage: true }).catch(() => page.screenshot({ path: path.join(OUT, key + '.png') }));   // very tall pages: the viewport
        const uniq = [...new Map(issues.map(i => [i.kind + i.detail, i])).values()];
        report.push({ view: key, issues: uniq }); total += uniq.length;
        console.log((uniq.length ? 'FAIL ' : 'OK   ') + key + (uniq.length ? `  ${uniq.length}: ` + uniq.slice(0, 4).map(i => i.kind + ' ' + i.detail).join(' | ') : ''));
      }
    }
    await ctx.close();
  }
} finally { await browser.close(); app.kill(); }
fs.writeFileSync(path.join(OUT, 'audit.json'), JSON.stringify(report, null, 1));
console.log(total ? `UI AUDIT: ${total} issues (details: ${path.join(OUT, 'audit.json')})` : 'UI AUDIT OK');
process.exit(total ? 1 : 0);
