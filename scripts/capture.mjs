#!/usr/bin/env node
// Usage: node capture.mjs <url> <outdir> [desktop|mobile]   (default: both)
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [, , url, out, only] = process.argv;
if (!/^https?:\/\//.test(url || '') || !out) { console.error('Usage: capture.mjs <http(s) url> <outdir> [desktop|mobile]'); process.exit(1); }

// Uses this skill's own playwright-core (npm install), or borrows one from another installed skill on a Mac.
const { chromium, executablePath } = await browserParts();
async function browserParts() {
  try { return { chromium: (await import('playwright-core')).chromium }; } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  const list = d => { try { return fs.readdirSync(d); } catch { return []; } };
  const skills = path.join(os.homedir(), '.claude/skills'), cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  const home = list(skills).flatMap(d => [path.join(skills, d), path.join(skills, d, 'engine')]).find(d => fs.existsSync(path.join(d, 'node_modules/playwright-core')));
  const exe = list(cache).filter(d => /^chromium-\d+$/.test(d)).sort((a, b) => b.split('-')[1] - a.split('-')[1])
    .map(d => path.join(cache, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')).find(f => fs.existsSync(f));
  if (!home || !exe) throw new Error('Browser missing. In the skill folder run: npm install && npx playwright-core install chromium');
  return { chromium: createRequire(path.join(home, 'x.js'))('playwright-core').chromium, executablePath: exe };
}

const TRACKERS = /googletagmanager|google-analytics|doubleclick|facebook|hotjar|clarity\.ms|segment\.(io|com)|mixpanel|posthog|linkedin|tiktok|bing\.com/;
const DEVICES = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
};
const MAX = 45; // shortcut: 45 screens per page, raise it if a page reports "cut short"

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
