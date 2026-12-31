#!/usr/bin/env node
// Usage: node beside.mjs <reference url> <our url> <outdir> [--widths 1440,768,390] [--stops 0,20,40,60,80,100] [--wait 4000]
//   --click '<css selector>'   press this on the reference first, if it waits behind an "enter" or a choice
// Puts the reference and ours side by side at the same points of the scroll, and lists what differs in numbers.
//   --pairs pairs.json         compare matching places and states instead of percentages, one line per part:
//     [{ "name": "P07 grow", "reference": 41, "ours": 38 },                     percent of the page
//      { "name": "P09 prices", "reference": "#tarifs", "ours": "#prices" },     or a section, put at the top of the screen
//      { "name": "P02 menu open", "click": [".burger", ".menu"] },              click or hover: [reference, ours]
//      { "name": "P11 card", "reference": 60, "ours": 55, "hover": [".card", ".box"] }]
// Pictures: <outdir>/<width>-<name>.png, reference on the left. Numbers: <outdir>/differences.md
import { browserParts, TRACKERS } from './browser.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : args.splice(i, 2)[1]; };
const widths = flag('widths', '1440,768,390').split(',').map(Number), stops = flag('stops', '0,20,40,60,80,100').split(',').map(Number), gate = flag('click'), wait = +flag('wait', '4000'), pairFile = flag('pairs');
const pairs = pairFile ? JSON.parse(fs.readFileSync(pairFile, 'utf8')) : stops.map(s => ({ name: String(s).padStart(3, '0'), reference: s, ours: s }));
for (const p of pairs) p.file = p.name.replace(/[^\p{L}\p{N}-]+/gu, '-');
const [ref, ours, out] = args;
if (![ref, ours].every(u => /^https?:\/\//.test(u || '')) || !out || [...widths, ...stops].some(Number.isNaN)) {
  console.error('Usage: beside.mjs <reference url> <our url> <outdir> [--widths 1440,768,390] [--stops 0,20,40,60,80,100]'); process.exit(1);
}

const measure = () => {
  const seen = e => { const r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && getComputedStyle(e).visibility !== 'hidden'; };
  const px = v => Math.round(parseFloat(v) * 10) / 10;
  const o = { 'page, in screens': Math.round(document.documentElement.scrollHeight / innerHeight * 10) / 10, 'sideways scroll': document.documentElement.scrollWidth > innerWidth + 1 ? 'yes' : 'no' };
  const roles = { 'main headline': 'h1', 'section headline': 'h2', 'small headline': 'h3', 'running text': 'main p, section p, p', 'menu link': 'header a, nav a', button: 'button, a[class*=btn], a[class*=button]' };
  for (const [name, sel] of Object.entries(roles)) {
    const l = [...document.querySelectorAll(sel)].filter(e => seen(e) && e.innerText?.trim());
    // The most common size counts, so that one odd line doesn't speak for all.
    const count = {}; for (const e of l) { const k = getComputedStyle(e).fontSize; (count[k] ??= []).push(e); }
    let e = Object.values(count).sort((a, b) => b.length - a.length)[0]?.[0];
    if (!e) continue;
    const box = e.getBoundingClientRect(), shell = getComputedStyle(e);
    // Down to the letters: headlines are often split into pieces that carry the real colour and size.
    while (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) { const next = [...e.children].find(k => k.innerText?.trim()); if (!next) break; e = next; }
    const c = getComputedStyle(e), r = box, s = parseFloat(c.fontSize);
    o[`${name}: size`] = px(s);
    o[`${name}: line height`] = c.lineHeight === 'normal' ? 'normal' : Math.round(parseFloat(c.lineHeight) / s * 100) / 100;
    o[`${name}: letter spacing, em`] = c.letterSpacing === 'normal' ? 0 : Math.round(parseFloat(c.letterSpacing) / s * 1000) / 1000;
    o[`${name}: weight`] = c.fontWeight;
    o[`${name}: colour`] = c.color;
    if (/headline|text/.test(name)) o[`${name}: left edge`] = Math.round(r.left);
    if (name === 'button') Object.assign(o, { 'button: height': Math.round(r.height), 'button: corner': shell.borderTopLeftRadius, 'button: ground': shell.backgroundColor });
  }
  return o;
};

const { chromium, executablePath } = await browserParts();
fs.rmSync(path.join(out, 'raw'), { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'raw'), { recursive: true });
const browser = await chromium.launch({ executablePath, args: [...(executablePath ? ['--headless=new'] : []), ...(process.platform === 'darwin' ? ['--use-angle=metal'] : []), '--hide-scrollbars', '--mute-audio'] });

async function open(url, width, press) {
  const phone = width < 600, height = phone ? 844 : width < 1000 ? 1024 : 900;
  const ctx = await browser.newContext({ viewport: { width, height }, isMobile: phone, hasTouch: phone });
  const page = await ctx.newPage();
  await page.route(TRACKERS, r => r.abort());
  const res = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (!res?.ok()) throw new Error(`${url} answered ${res?.status()}`);
  await page.waitForLoadState('load', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(wait);
  if (press) { await page.click(press, { timeout: 8000 }); await page.waitForTimeout(4000); }
  const length = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  return { page, ctx, height, length, own: length < height * 0.2, url, press };
}

async function walk({ page, ctx, height, own, url, press }, length, who, width) {
  const mine = who === 'ours' ? 1 : 0;
  let at = 0;
  // A page without height moves itself: turn the wheel as far as the other page is long.
  const wheel = async share => {
    const end = length * share, step = Math.sign(end - at) * height / 4;
    await page.mouse.move(width / 2, height / 2);
    while (Math.abs(end - at) > 1) { const d = Math.abs(end - at) < Math.abs(step) ? end - at : step; await page.mouse.wheel(0, d); at += d; await page.waitForTimeout(40); }
  };
  const to = share => own ? wheel(share) : page.evaluate(async share => {
    const from = scrollY, end = (document.documentElement.scrollHeight - innerHeight) * share, n = Math.max(1, Math.min(60, Math.ceil(Math.abs(end - from) / (innerHeight / 2))));
    for (let i = 1; i <= n; i++) { scrollTo({ top: from + (end - from) * i / n, behavior: 'instant' }); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); }
  }, share);
  await to(1); await to(0); await page.waitForTimeout(500);
  for (const p of pairs) {
    const place = p[who], act = p.click ?? p.hover;
    try {
      if (typeof place === 'string') await page.evaluate(s => scrollBy({ top: document.querySelector(s).getBoundingClientRect().top, behavior: 'instant' }), place);
      else await to((place ?? 0) / 100);
      await page.waitForTimeout(2000); // entrances of words last up to two seconds
      if (act) { await page[p.click ? 'click' : 'hover'](act[mine], { timeout: 5000 }); await page.waitForTimeout(1500); }
    } catch (e) { p.fault = `${who}: ${e.message.split('\n')[0]}`; }
    await page.screenshot({ path: path.join(out, 'raw', `${who}-${width}-${p.file}.png`) });
    if (act) { // back to a clean page, so that an open menu doesn't stand in the next picture
      await page.goto(url, { waitUntil: 'load', timeout: 30000 }).catch(() => {}); await page.waitForTimeout(wait); at = 0;
      if (press) { await page.click(press, { timeout: 8000 }); await page.waitForTimeout(4000); }
    }
  }
  await to(1); await page.waitForTimeout(2000); await to(0); await page.waitForTimeout(1500);
  const values = await page.evaluate(measure); // last, when everything has arrived
  await ctx.close();
  return values;
}

// Edges only, so that new colours and pictures don't count as faults. Empty cells don't count either, or calm pages would all look alike.
const cells = f => execFileSync('ffmpeg', ['-loglevel', 'error', '-i', f, '-vf', 'scale=480:-2,format=gray,edgedetect=low=0.08:high=0.2,scale=24:16:flags=area', '-f', 'rawvideo', '-pix_fmt', 'gray', '-']);
const likeness = (a, b) => {
  const [x, y] = [cells(a), cells(b)]; let sum = 0, n = 0;
  for (let i = 0; i < x.length; i++) { const hi = Math.max(x[i], y[i]); if (hi < 4) continue; n++; sum += Math.min(x[i], y[i]) / hi; }
  return n ? sum / n : 1;
};

const still = [], text = [`# Reference beside ours\n`, `Reference: ${ref}`, `Ours: ${ours}\n`];
try {
  for (const w of widths) {
    const [r, o] = await Promise.all([open(ref, w, gate), open(ours, w)]), length = Math.max(r.length, o.length);
    const [a, b] = await Promise.all([walk(r, length, 'reference', w), walk(o, length, 'ours', w)]);
    for (const [n, p] of [['The reference', r], ['Ours', o]]) if (p.own) text.push(`${n} moves itself at ${w}px: the wheel was turned instead, so the points can be a little apart. Trust the pictures.\n`);
    const pair = p => ['reference', 'ours'].map(n => path.join(out, 'raw', `${n}-${w}-${p.file}.png`));
    text.push(`## ${w}px\n`, '| Place | Likeness of structure (for before and after only, not a mark) |', '|---|---|');
    for (const [i, n] of ['The reference', 'Ours'].entries()) if (!pairFile && pairs.length > 1 && fs.readFileSync(pair(pairs[0])[i]).equals(fs.readFileSync(pair(pairs.at(-1))[i]))) {
      still.push(`${n} did not move at ${w}px. Is there a gate or a loader? Look, then use --click or the address behind it.`); console.error(still.at(-1));
    }
    for (const p of pairs) {
      const [x, y] = pair(p);
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', x, '-i', y, '-filter_complex', '[0]pad=iw+24:ih:0:0:red[l];[l][1]hstack', '-frames:v', '1', path.join(out, `${w}-${p.file}.png`)]);
      text.push(`| ${p.name}${p.fault ? ` **${p.fault}**` : ''} | ${likeness(x, y).toFixed(2)} |`); if (p.fault) console.error(`${w}px ${p.name}: ${p.fault}`);
    }
    const differ = [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => {
      const [p, q] = [a[k], b[k]];
      return typeof p === 'number' && typeof q === 'number' ? Math.abs(p - q) > Math.max(0.01, Math.abs(p) * 0.03) : p !== q;
    });
    text.push('', '| Differs by more than 3% | Reference | Ours |', '|---|---|---|', ...differ.map(k => `| ${k} | ${a[k] ?? 'none'} | ${b[k] ?? 'none'} |`), '');
    console.log(`${w}px: ${differ.length} values differ`);
  }
} finally { await browser.close(); }
fs.writeFileSync(path.join(out, 'differences.md'), [...text, ...still].join('\n'));
console.log(`Look at the pictures in ${out}, then read differences.md`);
