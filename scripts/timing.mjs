#!/usr/bin/env node
// Usage: node timing.mjs <url> "<css selector>" [--click "<sel>" | --hover "<sel>" | --scroll <screens>] [--width 1440] [--wait 4000] [--for 3000]
// Watches up to 12 matching elements frame by frame, and says when each starts to move, how long, from what to what, and on which curve.
// --scroll 4: for movements that hang on the scroll itself. Walks 4 screens step by step and says from which to which scroll position each one moves.
// Without any of them the elements are scrolled into view: that starts entrances. For words, select the single words.
import { browserParts, TRACKERS } from './browser.mjs';

const args = process.argv.slice(2), flag = (n, d) => { const i = args.indexOf(`--${n}`); return i < 0 ? d : args.splice(i, 2)[1]; };
const click = flag('click'), hover = flag('hover'), width = +flag('width', 1440), wait = +flag('wait', 4000), screens = +flag('scroll', 0), span = +flag('for', 3000), [url, sel] = args;
if (!/^https?:\/\//.test(url || '') || !sel) { console.error('Usage: timing.mjs <url> "<css selector>" [--click "<sel>" | --hover "<sel>"] [--width 1440] [--wait 4000] [--for 3000]'); process.exit(1); }

const bez = (x1, y1, x2, y2) => t => { let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < t) ? a = m : b = m; } const m = (a + b) / 2; return 3 * (1 - m) ** 2 * m * y1 + 3 * (1 - m) * m * m * y2 + m ** 3; };
const CURVES = { 'linear': [0, 0, 1, 1], 'ease': [.25, .1, .25, 1], 'ease-in': [.42, 0, 1, 1], 'ease-out': [0, 0, .58, 1], 'ease-in-out': [.42, 0, .58, 1], 'soft out, cubic-bezier(.33,1,.68,1)': [.33, 1, .68, 1], 'strong out, cubic-bezier(.16,1,.3,1)': [.16, 1, .3, 1], 'strong in-out, cubic-bezier(.76,0,.24,1)': [.76, 0, .24, 1] };

const { chromium, executablePath } = await browserParts(), b = await chromium.launch({ executablePath, args: process.platform === 'darwin' ? ['--use-angle=metal', '--enable-gpu'] : [] });
try {
  const p = await b.newPage({ viewport: { width, height: width < 600 ? 844 : 900 }, isMobile: width < 600, hasTouch: width < 600 });
  await p.route(TRACKERS, r => r.abort()); await p.goto(url, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(wait);
  const n = await p.evaluate(sel => {
    const list = [...document.querySelectorAll(sel)].slice(0, 12); window.__T = [];
    const nums = c => (c.match(/-?[\d.]+/g) || []).map(Number), start = performance.now();
    const read = e => { const c = getComputedStyle(e), r = e.getBoundingClientRect(), m = nums(c.color); return { x: r.left, y: r.top, width: r.width, height: r.height, opacity: +c.opacity, red: m[0], green: m[1], blue: m[2], ...Object.fromEntries(nums(c.clipPath).map((v, i) => [`clip ${i + 1}`, v])), blur: +(c.filter.match(/blur\(([\d.]+)/)?.[1] ?? 0) }; };
    (function t(now) { window.__T.push([now, list.map(read), scrollY]); if (performance.now() - start < 30000) requestAnimationFrame(t); })(start);
    // Against the parent, so that the travel of the page itself doesn't count.
    window.__still = () => list.map(e => { const v = read(e), q = e.parentElement.getBoundingClientRect(); return { ...v, x: v.x - q.left, y: v.y - q.top }; });
    return list.length;
  }, sel);
  if (!n) throw new Error(`Nothing on the page matches ${sel}`);
  if (screens) {
    const [top, vh] = await p.evaluate(s => [document.querySelector(s).getBoundingClientRect().top + scrollY, innerHeight], sel), S = [];
    for (let y = Math.max(0, top - vh); y <= top + vh * screens; y += vh / 12) {
      await p.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y); await p.waitForTimeout(260);
      S.push(await p.evaluate(() => [Math.round(scrollY), window.__still()]));
    }
    for (let i = 0; i < n; i++) {
      const l = Object.keys(S[0][1][i]).flatMap(k => {
        const v = S.map(f => f[1][i][k] ?? 0), least = k === 'opacity' ? .03 : 1.5, moves = v.map((x, j) => j && Math.abs(x - v[j - 1]) > least / 3 ? j : 0).filter(Boolean);
        return Math.max(...v) - Math.min(...v) < least || !moves.length ? [] : [`${k}: ${v[moves[0] - 1].toFixed(2)} to ${v[moves.at(-1)].toFixed(2)}, from ${S[moves[0] - 1][0]} to ${S[moves.at(-1)][0]} px of scroll`];
      });
      console.log(`${i + 1}. ${l.join('\n   ') || 'does not move'}`);
    }
    console.log(`Steps of ${Math.round(vh / 12)} px, so each figure can be off by that much. A movement that starts once and runs by itself also shows up here: check it without --scroll.`);
    await b.close(); process.exit(0);
  }
  await p.waitForTimeout(150);
  const go = await p.evaluate(() => performance.now());
  if (click) await p.click(click, { timeout: 5000 }); else if (hover) await p.hover(hover, { timeout: 5000 });
  else await p.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); scrollBy({ top: r.top - innerHeight / 2, behavior: 'instant' }); }, sel);
  await p.waitForTimeout(span);
  const F = (await p.evaluate(() => window.__T)).filter(f => f[0] >= go - 40), starts = []; let alive = 0;
  // Entrances: count from the moment the page itself stands still.
  if (!click && !hover) { const last = F.findLastIndex((f, i) => i && Math.abs(f[2] - F[i - 1][2]) > .5); if (last > 0) F.splice(0, last); }
  for (let i = 0; i < n; i++) {
    const found = [];
    for (const k of Object.keys(F[0][1][i])) {
      const v = F.map(f => f[1][i][k] ?? 0), a = v[0], z = v.at(-1), size = z - a, least = k === 'opacity' ? .03 : 1.5;
      if (Math.max(...v) - Math.min(...v) < least) continue;
      if (Math.abs(size) < least) { found.push(`${k}: goes away and comes back (${Math.min(...v).toFixed(2)} to ${Math.max(...v).toFixed(2)})`); continue; }
      const share = v.map(x => (x - a) / size), s = Math.max(0, share.findIndex(x => Math.abs(x) > .005) - 1), e = share.findLastIndex(x => Math.abs(1 - x) > .005) + 1, t0 = F[s][0], long = F[Math.min(e, F.length - 1)][0] - t0;
      if (!found.some(x => x.at)) starts.push(t0 - go);
      // Soft endings are too small to see, so the length is fitted together with the curve.
      let best = ['', 9, long]; const N = Math.min(e, F.length - 1);
      for (const [name, c] of Object.entries(CURVES)) for (let k = 1; k <= 2.2; k += .05) { const f = bez(...c); let err = 0; for (let j = s; j <= N; j++) err += Math.abs(share[j] - f(Math.min(1, (F[j][0] - t0) / Math.max(long * k, 1)))); err /= N - s + 1; if (err < best[1] - .001) best = [name, err, long * k]; }
      const over = Math.max(...share) > 1.02 ? `, overshoots by ${Math.round((Math.max(...share) - 1) * 100)}%` : '', cut = e >= F.length - 2 ? ', STILL MOVING at the end: raise --for' : '';
      if (long >= 40) alive++;
      found.push({ at: t0 - go, text: `${k}: ${a.toFixed(2)} to ${z.toFixed(2)}, starts at ${Math.round(t0 - go)} ms, lasts ${Math.round(long < 40 ? long : best[2])} ms, ${long < 40 ? 'a jump' : `${best[1] < .04 ? 'like' : 'roughly like'} ${best[0]}`}${over}${cut}` });
    }
    console.log(`${i + 1}. ${found.length ? found.map(x => x.text ?? x).join('\n   ') : 'does not move'}`);
  }
  if (!alive && !click && !hover) console.log('Nothing ran by itself. It may hang on the scroll: try --scroll 4');
  const gaps = starts.slice(1).map((v, i) => v - starts[i]).sort((x, y) => x - y);
  if (gaps.length) console.log(`From one to the next: ${Math.round(gaps[gaps.length >> 1])} ms`);
} catch (e) { console.error(e.message); process.exitCode = 1; } finally { await b.close(); }
