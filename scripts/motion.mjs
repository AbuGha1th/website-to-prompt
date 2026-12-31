// node motion.mjs <url> <folder> [phone] [--watch "<js expression giving a number>"] [--from <percent of the page>] [--wait <ms>] [--click "<css selector>"]
// --wait: until a long loader is through (4000). --click: an "enter" button. --from: start further down.
// Scrolls with real wheel notches (phone: small steps), measures every frame, then films the same scroll as one sheet of 12 pictures.
import { browserParts } from './browser.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const args = process.argv.slice(2), flag = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : args.splice(i, 2)[1]; };
const watch = flag('watch', ''), from = +flag('from', 0), wait = +flag('wait', 4000), press = flag('click'), [url, out] = args, phone = args[2] === 'phone';
if (!url || !out) { console.error('node motion.mjs <url> <folder> [phone] [--watch "expression"]'); process.exit(1); }
fs.mkdirSync(out, { recursive: true });
const { chromium, executablePath } = await browserParts(), b = await chromium.launch({ executablePath, args: process.platform === 'darwin' ? ['--use-angle=metal', '--enable-gpu'] : [] });
const open = async () => { const p = await b.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: phone, hasTouch: phone }); await p.goto(url); await p.waitForTimeout(wait); if (press) { await p.click(press, { timeout: 8000 }); await p.waitForTimeout(3000); } if (from) { await p.evaluate(f => scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * f / 100, behavior: 'instant' }), from); await p.waitForTimeout(1500); } if (!phone) await p.mouse.move(700, 450); return p; };
const push = p => phone ? p.evaluate(() => scrollBy(0, 60)) : p.mouse.wheel(0, 120);
const p = await open();
await p.evaluate(x => { const f = x ? new Function('return +(' + x + ')') : () => 0; window.__M = []; let o = performance.now(); const t = n => { __M.push([n - o, scrollY, f()]); o = n; requestAnimationFrame(t); }; requestAnimationFrame(t); }, watch);
for (let i = 0; i < 36; i++) { await push(p); await p.waitForTimeout(i % 6 === 5 ? 260 : 70); }
await p.waitForTimeout(900);
const F = (await p.evaluate(() => __M)).slice(2), at = (a, q) => +([...a].sort((x, y) => x - y)[Math.floor((a.length - 1) * q)] ?? 0).toFixed(3), diff = a => a.slice(1).map((v, i) => v - a[i]);
await p.close();
const speed = diff(F.map(f => f[1])).map((d, i) => d / Math.max(F[i + 1][0], 1) * 16.7), jolt = diff(speed).map(Math.abs), r = { scrolled: Math.round(F.at(-1)[1] - F[0][1]), frameMs: { p50: at(F.map(f => f[0]), .5), p95: at(F.map(f => f[0]), .95) }, scrollJoltPx: { p95: at(jolt, .95), max: at(jolt, 1) } };
if (watch) { const d = diff(F.map(f => f[2])), a = d.map(Math.abs), big = at(a, .95); let turns = 0, dir = 0; d.forEach(v => { if (Math.abs(v) < big * .2) return; if (dir && Math.sign(v) !== dir) turns++; dir = Math.sign(v); }); r.watched = { expression: watch, biggestStep: at(a, 1), p95Step: big, turnsBackAndForth: turns }; }
const q = await open();
for (let i = 0; i < 12; i++) { await push(q); await q.waitForTimeout(60); await q.screenshot({ path: `${out}/f${String(i).padStart(2, '0')}.png` }); }
await b.close();
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${out}/f%02d.png`, '-vf', `scale=${phone ? 220 : 480}:-2,tile=${phone ? '12x1' : '4x3'}:padding=4`, '-frames:v', '1', `${out}/film.png`]);
for (let i = 0; i < 12; i++) fs.rmSync(`${out}/f${String(i).padStart(2, '0')}.png`);
if (!r.scrolled) { r.failed = 'The page did not scroll: these numbers say nothing. Loader (--wait 12000)? Gate (--click)? Own scroll without page height? Look at film.png.'; process.exitCode = 1; }
fs.writeFileSync(`${out}/motion.json`, JSON.stringify(r, null, 1)); console.log(JSON.stringify(r));
