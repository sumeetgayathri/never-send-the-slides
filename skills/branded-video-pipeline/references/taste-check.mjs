#!/usr/bin/env node
// Taste floor check for a HyperFrames project: the layout rules in layout-carp.md that
// `hyperframes check` doesn't test. It serves the project, seeks to sample times, and
// measures every visible text block.
//
//   node taste-check.mjs <project-dir> [--at 1.5,4,7] [--samples 9] [--scene <composition-id>]
//
// Findings (all warnings, so a film can break one on purpose):
//   margin       text closer to a side or to the top or bottom than brand.json's margins (default 96 and 80 px)
//   type_floor   text under brand.json's caption size on screen (default 32 px; body 36)
//   pair         text and ground colours that brand.json lists as banned pairs
//   edges        more than 4 distinct left edges in one frame (info)
// It starts HyperFrames' background preview for the project and stops it when done, so close
// your own Studio preview of the same project first, or it will be stopped too.
// Opt out per element with data-taste-ignore (or data-layout-ignore, data-layout-allow-overflow).
// Exit codes: 0 ran (findings or not), 3 no browser found (skipped, not clean).
import { createRequire } from 'node:module';
import { readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';

const args = process.argv.slice(2);
const dir = resolve(args.find((a) => !a.startsWith('--')) ?? '.');
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i > -1 ? args[i + 1] : d; };
const SAMPLES = Number(opt('samples', 9));
const AT = opt('at', '');
const SCENE = opt('scene', '');

const skip = (why) => { try { stop(); } catch {} console.log(`taste-check SKIPPED: ${why}. This is not a pass.`); process.exit(3); };

// Borrow the browser library and Chrome that hyperframes already installed.
function find(base, test) {
  if (!existsSync(base)) return null;
  for (const d of readdirSync(base).sort().reverse()) { const p = test(join(base, d)); if (p) return p; }
  return null;
}
const npx = join(homedir(), '.npm/_npx');
const pptrDir = find(npx, (d) => existsSync(join(d, 'node_modules/hyperframes')) && existsSync(join(d, 'node_modules/puppeteer-core')) ? join(d, 'node_modules') : null);
if (!pptrDir) skip('puppeteer-core not found (run `npx hyperframes check` once to install it)');
const puppeteer = createRequire(join(pptrDir, 'x.js'))('puppeteer-core');
let chrome = process.env.TASTE_CHROME;
if (!chrome) {
  const root = join(homedir(), '.cache/hyperframes/chrome/chrome-headless-shell');
  chrome = find(root, (d) => { const b = join(d, 'chrome-headless-shell-mac-arm64/chrome-headless-shell'); return existsSync(b) ? b : null; })
    ?? find(root, (d) => { const sub = existsSync(d) ? readdirSync(d) : []; for (const s of sub) { const b = join(d, s, 'chrome-headless-shell'); if (existsSync(b)) return b; } return null; });
}
if (!chrome) skip('no Chrome found (set TASTE_CHROME to a Chrome or chrome-headless-shell binary)');

// Serve the project with HyperFrames' own preview, which bundles scenes and the runtime.
const PORT = Number(opt('port', 3900 + Math.floor(Math.random() * 90)));
const hf = (...a) => execFileSync('npx', ['--no-install', 'hyperframes', ...a], { cwd: dir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
const stop = () => { try { hf('preview', '--stop'); } catch {} };
try { hf('preview', '--port', String(PORT), '--no-open', '--force-new', '--background'); } catch (e) { skip(`could not start the preview (${String(e.message).split('\n')[0]})`); }
await new Promise((r) => setTimeout(r, 3000));
const projects = await (await fetch(`http://localhost:${PORT}/api/projects`).catch(() => null))?.json().catch(() => null);
const proj = projects?.projects?.find((p) => resolve(p.dir) === dir);
if (!proj) { stop(); skip('the preview server did not list this project'); }
const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
if (process.env.TASTE_DEBUG) { page.on('console', (m) => console.error('console:', m.text())); page.on('pageerror', (e) => console.error('pageerror:', e.message)); page.on('requestfailed', (r) => console.error('failed:', r.url())); }
await page.setViewport({ width: 1920, height: 1080 });
// The brand kit: <project>/brand/brand.json, else <skill>/brand/brand.json, else neutral defaults.
const here = new URL('.', import.meta.url).pathname;
let BRAND = {};
for (const f of [join(resolve(projectDir), 'brand', 'brand.json'), join(here, '..', 'brand', 'brand.json')]) {
  if (existsSync(f)) { try { BRAND = JSON.parse(readFileSync(f, 'utf8')); break; } catch {} }
}
const SIDE = BRAND.margins?.side ?? 96, VERT = BRAND.margins?.vertical ?? 80, FLOOR = BRAND.type?.captionMin ?? 32;
const PAIRS = BRAND.bannedPairs ?? [];
await page.goto(`http://localhost:${PORT}/api/projects/${proj.id}/preview`, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch((e) => skip(`the page did not load (${e.message})`));
let ready = false;
for (let i = 0; i < 120 && !ready; i++) {
  ready = await page.evaluate(() => !!(window.__timelines && Object.keys(window.__timelines).length)).catch(() => false);
  if (!ready) await new Promise((r) => setTimeout(r, 250));
}
if (!ready) { skip('the HyperFrames runtime did not start'); }
await new Promise((r) => setTimeout(r, 1500));

const info = await page.evaluate(() => {
  const r = document.querySelector('[data-composition-id][data-duration]');
  return { dur: Number(r?.dataset.duration ?? 0), w: Number(r?.dataset.width ?? 1920), h: Number(r?.dataset.height ?? 1080) };
});
let times = AT ? AT.split(',').map(Number) : Array.from({ length: SAMPLES }, (_, i) => ((i + 0.5) / SAMPLES) * info.dur);
if (SCENE) {
  const w = await page.evaluate((id) => { const e = document.querySelector(`[data-composition-id="${id}"]`); return e ? [Number(e.dataset.start), Number(e.dataset.duration)] : null; }, SCENE);
  if (w && !AT) times = Array.from({ length: 4 }, (_, i) => w[0] + ((i + 0.5) / 4) * w[1]);
}

const findings = [];
for (const t of times) {
  await page.evaluate((s) => { const r = document.querySelector('[data-composition-id][data-duration]'); const tl = window.__timelines[r?.dataset.compositionId] ?? Object.values(window.__timelines)[0]; tl.pause(); tl.seek(s, false); }, t);
  await new Promise((r) => setTimeout(r, 250));
  const out = await page.evaluate((W, H) => {
    const res = [];
    const hex = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const [r, g, b, a = 1] = m[1].split(',').map(Number); return { r, g, b, a }; };
    const near = (c, h) => { const t = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); return Math.abs(c.r - t[0]) + Math.abs(c.g - t[1]) + Math.abs(c.b - t[2]) < 40; };
    const ground = (el) => { for (let e = el; e; e = e.parentElement) { const c = hex(getComputedStyle(e).backgroundColor); if (c && c.a > 0.9) return c; } return null; };
    const ignored = (el) => el.closest('[data-taste-ignore],[data-layout-ignore],[data-layout-allow-overflow]');
    const visible = (el) => { for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) < 0.05) return false; } return true; };
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const el = n.parentElement;
      if (!el || seen.has(el) || !n.textContent.trim() || ['SCRIPT', 'STYLE'].includes(el.tagName)) continue;
      seen.add(el);
      if (ignored(el) || !visible(el)) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      const r = rg.getBoundingClientRect();
      if (r.width < 4 || r.height < 4) continue;
      const cs = getComputedStyle(el);
      const scale = el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1;
      res.push({
        sel: el.id ? `#${el.id}` : `${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/)[0] : ''}`,
        text: n.textContent.trim().slice(0, 28), left: r.left, right: r.right, top: r.top, bottom: r.bottom,
        size: parseFloat(cs.fontSize) * (scale || 1), color: hex(cs.color), ground: ground(el),
      });
    }
    return res.map((x) => {
      const bad = x.color && x.ground && pairs.some(([fg, bgs]) => near(x.color, fg) && bgs.some((h) => near(x.ground, h)));
      return { sel: x.sel, text: x.text, left: x.left, right: x.right, top: x.top, bottom: x.bottom, size: x.size, bannedPair: !!bad };
    });
  }, info.w, info.h, PAIRS);

  const lefts = [];
  for (const x of out) {
    const at = (code, msg) => findings.push({ t, code, sel: x.sel, text: x.text, msg });
    if (x.left < SIDE || x.right > info.w - SIDE || x.top < VERT || x.bottom > info.h - VERT) {
      const side = [x.left < SIDE && `left ${Math.round(x.left)}`, x.right > info.w - SIDE && `right ${Math.round(info.w - x.right)}`, x.top < VERT && `top ${Math.round(x.top)}`, x.bottom > info.h - VERT && `bottom ${Math.round(info.h - x.bottom)}`].filter(Boolean).join(', ');
      at('margin', `inside the safe margin (${SIDE} px sides, ${VERT} px top and bottom): ${side} px from the edge`);
    }
    if (x.size < FLOOR) at('type_floor', `${x.size.toFixed(0)} px on screen; the floor is ${FLOOR} px for captions and 36 px for body`);
    if (x.bannedPair) at('pair', 'text colour on a ground that brand.json lists as a banned pair; change one of them');
    if (x.left > 0 && x.right < info.w) lefts.push(Math.round(x.left / 4) * 4);
  }
  const edges = new Set(lefts);
  if (edges.size > 4) findings.push({ t, code: 'edges', sel: '(frame)', text: '', msg: `${edges.size} distinct left edges; hang more of it from one edge` });
}
await browser.close(); stop();

// One line per finding, repeats across samples collapsed.
const key = (f) => `${f.code}|${f.sel}|${f.text}|${f.msg}`;
const groups = new Map();
for (const f of findings) { const g = groups.get(key(f)) ?? { f, ts: [] }; g.ts.push(f.t); groups.set(key(f), g); }
for (const { f, ts } of groups.values()) console.log(`${f.code === 'edges' ? 'info' : 'warn'} ${f.code} ${f.sel}${f.text ? ` "${f.text}"` : ''} at ${ts.slice(0, 4).map((t) => t.toFixed(1)).join(', ')} s${ts.length > 4 ? ` (+${ts.length - 4})` : ''}: ${f.msg}`);
console.log(`taste-check: ${groups.size} finding(s) over ${times.length} sample(s)`);
