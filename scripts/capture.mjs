#!/usr/bin/env node
// Usage: node capture.mjs <url> <outdir> [desktop|mobile]   (default: both)
//   --width 768              another width instead (up to 599 counts as a phone)
//   --stops 0,25,50,75,100   only photograph these points of the scroll, in % (no full page, no measuring)
//   --scene '#hero'          with --stops: the points are inside this pinned section, not the whole page
import { browserParts, TRACKERS } from './browser.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = n => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const stops = flag('stops')?.split(',').map(Number), scene = flag('scene'), width = +(flag('width') ?? 0);
const [url, out, only] = args;
if (!/^https?:\/\//.test(url || '') || !out) { console.error('Usage: capture.mjs <http(s) url> <outdir> [desktop|mobile] [--stops 0,25,50,75,100 [--scene <css selector>]]'); process.exit(1); }
if ((scene && !stops) || stops?.some(s => !(s >= 0 && s <= 100))) { console.error('--stops needs numbers from 0 to 100, and --scene needs --stops'); process.exit(1); }

const { chromium, executablePath } = await browserParts();
const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};
if (width) {
  const small = width < 600;
  for (const k in DEVICES) delete DEVICES[k];
  DEVICES[`w${width}`] = { viewport: { width, height: small ? 844 : width < 1000 ? 1024 : 1080 }, isMobile: small, hasTouch: small };
}
const MAX = 100; // shortcut: 100 screens per page, about as tall as one PNG can get; split the page if it reports "cut short"

const measure = () => {
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 1 && r.height > 1; };
  const all = [...document.querySelectorAll('body *')].filter(vis);
  const type = {}, colours = {};
  for (const e of all) {
    const c = getComputedStyle(e);
    if (c.backgroundColor !== 'rgba(0, 0, 0, 0)') colours['bg ' + c.backgroundColor] = (colours['bg ' + c.backgroundColor] || 0) + 1;
    const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    if (!own) continue;
    colours['text ' + c.color] = (colours['text ' + c.color] || 0) + 1;
    const k = [e.tagName, c.fontFamily.split(',')[0], c.fontSize, c.lineHeight, c.fontWeight, c.letterSpacing, c.color].join(' | ');
    type[k] ??= own.slice(0, 50);
  }
  const imgs = [...document.images];
  return {
    title: document.title, generator: document.querySelector('meta[name=generator]')?.content,
    height: document.documentElement.scrollHeight, sidewaysScroll: document.documentElement.scrollWidth > innerWidth + 1,
    h1: document.querySelectorAll('h1').length, images: imgs.length, imagesWithoutAlt: imgs.filter(i => !i.alt).length,
    links: [...new Set([...document.links].map(a => a.href))].slice(0, 150),
    type, colours: Object.fromEntries(Object.entries(colours).sort((a, b) => b[1] - a[1]).slice(0, 25)),
    buttons: all.filter(e => e.matches('button, a')).map(e => [e, getComputedStyle(e)]).filter(([, c]) => c.backgroundColor !== 'rgba(0, 0, 0, 0)' || c.backgroundImage !== 'none').slice(0, 8)
      .map(([e, c]) => ({ text: e.innerText.slice(0, 40), h: Math.round(e.getBoundingClientRect().height), padding: c.padding, radius: c.borderRadius, bg: c.backgroundColor, image: c.backgroundImage.slice(0, 200), transition: c.transition })),
    animations: document.getAnimations().slice(0, 40).map(a => { const t = a.effect?.getTiming(); return `${a.animationName || a.transitionProperty || 'script'} ${t?.duration}ms ${t?.easing} x${t?.iterations}`; }).filter((x, i, l) => l.indexOf(x) === i),
    canvases: document.querySelectorAll('canvas').length, videos: document.querySelectorAll('video').length,
  };
};

// Travels in half screens, so that whatever the scroll drives also sees the positions in between.
const travel = (page, to) => page.evaluate(async to => {
  const from = scrollY, n = Math.max(1, Math.min(60, Math.ceil(Math.abs(to - from) / (innerHeight / 2))));
  for (let i = 1; i <= n; i++) {
    scrollTo({ top: from + (to - from) * i / n, behavior: 'instant' });
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  }
}, to);

async function shootStops(page, name, vh) {
  const end = () => page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0, n = 0; y < await end() && n < MAX; y += vh, n++) { await travel(page, y); await page.waitForTimeout(150); }
  await travel(page, 0);
  const span = await page.evaluate(sel => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (!sel) return [0, max];
    const r = document.querySelector(sel)?.getBoundingClientRect();
    return r && [Math.max(0, scrollY + r.top), Math.min(max, scrollY + r.bottom - innerHeight)];
  }, scene);
  if (!span) throw new Error(`${name}: nothing on the page matches ${scene}`);
  const [from, to] = span;
  if (to - from < 10) throw new Error(`${name}: ${scene || 'the page'} is not taller than the screen, so there is nothing to scroll through`);
  let last;
  for (const s of stops) {
    const y = Math.round(from + (to - from) * s / 100);
    await travel(page, y); await page.waitForTimeout(900);
    const pic = await page.screenshot({ path: path.join(out, `${name}-${String(s).padStart(3, '0')}.png`) });
    const at = Math.round(await page.evaluate(() => scrollY));
    console.log(`${name} ${s}%: ${at}px${Math.abs(at - y) > 4 ? ` NOT REACHED, wanted ${y}px` : ''}${last?.equals(pic) ? ' SAME PICTURE as the stop before' : ''}`);
    last = pic;
  }
  console.log(`${name}: scrolls for ${Math.round((to - from) / await page.evaluate(() => innerHeight) * 100)}% of the screen height`);
}

async function shoot(browser, name) {
  const ctx = await browser.newContext(DEVICES[name]);
  const page = await ctx.newPage();
  const { height: vh } = DEVICES[name].viewport;
  let requests = 0; const errors = [], failed = [];
  await page.route(TRACKERS, r => r.abort());
  page.on('request', () => requests++);
  page.on('console', m => m.type() === 'error' && errors.push(m.text().slice(0, 160)));
  page.on('requestfailed', r => !TRACKERS.test(r.url()) && failed.push(r.url().slice(0, 160)));
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (!res?.ok()) throw new Error(`${name}: ${url} answered ${res?.status()}`);
  await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(3000);
  if (stops) { await shootStops(page, name, vh); await ctx.close(); return; }
  await page.screenshot({ path: path.join(out, `${name}-first-view.png`) });

  // Scroll through once so that lazy pictures and entrances appear.
  const full = () => page.evaluate(() => document.documentElement.scrollHeight);
  const go = y => page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y);
  for (let y = 0, n = 0; y < await full() && n < MAX; y += vh, n++) { await go(y); await page.waitForTimeout(250); }
  const info = await page.evaluate(measure);
  Object.assign(info, { url, requests, consoleErrors: errors.slice(0, 10), failedRequests: failed.slice(0, 15) });

  // Fixed parts would repeat in every slice: hide them. Sticky parts go back to their place.
  await go(0);
  await page.evaluate(() => {
    for (const e of document.querySelectorAll('body *')) {
      const p = getComputedStyle(e).position;
      if (p === 'fixed') e.style.setProperty('display', 'none', 'important');
      if (p === 'sticky') e.style.setProperty('position', 'relative', 'important');
    }
  });
  const h = await full(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'cap-')), files = [];
  for (let y = 0; y < h && files.length < MAX; y += vh) {
    const top = Math.max(0, Math.min(y, h - vh));
    await go(top); await page.waitForTimeout(600);
    const f = path.join(tmp, `${files.length}.png`), skip = y - top;
    await page.screenshot({ path: f, clip: { x: 0, y: skip, width: DEVICES[name].viewport.width, height: Math.min(vh, h) - skip } });
    files.push(f);
  }
  const target = path.join(out, `${name}-full-page.png`);
  if (files.length === 1) fs.copyFileSync(files[0], target);
  else execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap(f => ['-i', f]), '-filter_complex', `vstack=inputs=${files.length}`, '-frames:v', '1', target]);
  fs.rmSync(tmp, { recursive: true });
  fs.writeFileSync(path.join(out, `measure-${name}.json`), JSON.stringify(info, null, 1));
  console.log(`${name}: ${files.length} screens, ${h}px${h > MAX * vh ? ' CUT SHORT' : ''}, ${requests} requests, ${failed.length} failed`);
  await ctx.close();
}

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ executablePath, args: [...(executablePath ? ['--headless=new'] : []), ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--hide-scrollbars', '--mute-audio'] });
const done = await Promise.allSettled((only ? [only] : Object.keys(DEVICES)).map(d => shoot(browser, d)));
await browser.close();
for (const d of done) if (d.status === 'rejected') { console.error(d.reason.message); process.exitCode = 1; }
