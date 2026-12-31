#!/usr/bin/env node
// Usage: node xray.mjs <url> <outdir> [desktop|mobile] [--stops 6] [--shaders <scratch dir>]
// Measures how a running website is built: libraries, graphics work, textures, passes, files, load order, speed, forms, hosting.
// It only watches. It never clicks, types, submits or signs in. --shaders is for reading how an effect works: scratchpad only, never in a study.
import { browserParts, TRACKERS } from './browser.mjs';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = n => { const i = args.indexOf(`--${n}`); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const stops = Number(flag('stops') || 6), shaderDir = flag('shaders');
const [url, out, device = 'desktop'] = args;
if (!/^https?:\/\//.test(url || '') || !out || !(stops >= 2 && stops <= 20)) { console.error('Usage: xray.mjs <http(s) url> <outdir> [desktop|mobile] [--stops 2-20] [--shaders <dir>]'); process.exit(1); }
const mobile = device === 'mobile', V = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
fs.mkdirSync(out, { recursive: true });

// What a piece of shader code gives away about the method. A hint, not proof: library code holds parts that are switched off.
const TECHNIQUES = {
  'fluid simulation': /FLUID_|divergence|vorticity/i, 'GPU particles or simulation': /gpgpu|texturePosition|tSim\b|simulat/i,
  'glass or ice that bends light': /uTransmission|transmissionSampler(Size|Map).*uChromatic|uChromaticAberration|\brefract\s*\([^)]*,[^)]*,[^)]*\)\s*;(?![\s\S]*USE_TRANSMISSION)/, 'raymarched shapes': /raymarch|\bsdf?[A-Z]\w+\s*\(|float\s+map\s*\(\s*vec3/,
  'noise terrain, fog or clouds': /\bfbm\b|snoise|cnoise|simplex/i, 'glow (bloom)': /LuminanceMaterial|UnrealBloom|bloomStrength|LuminosityHighPass|uBloom/i,
  'colour table (LUT)': /tLUT|\blut\b|uLUT/i, 'depth blur': /bokeh|circleOfConfusion|\bcoc\b/i, 'film grain or dither': /tBlue|blueNoise|uGrain|filmGrain|dither/i,
  'edge smoothing (SMAA/FXAA)': /SMAA|FXAA/, 'text drawn in the scene (MSDF)': /msdf|median\s*\(/i, 'scene to scene blend': /tScene1|tFrom.*tTo|uFrom[\s\S]*uTo[\s\S]*uMix/, 'picture that bends or trails': /uBend|uTrail|uVelo|displacement/i,
};

await (async () => {
  const { chromium, executablePath } = await browserParts();
  const browser = await chromium.launch({ executablePath, args: ['--enable-gpu', '--use-angle=metal'] });
  try {
    const page = await browser.newPage({ viewport: V, isMobile: mobile, hasTouch: mobile });
    await page.route(TRACKERS, r => r.abort());
    await page.addInitScript(() => {
      const g = window.__x = { ctx: [], shaders: new Set(), draws: 0, tris: 0, points: 0, frames: [], fbo: 0, tex: 0, packed: 0, gpu: false, lcp: 0, cls: 0, wheelTaken: false, long: 0 };
      const wrap = (P, n, f) => { const o = P?.[n]; if (o) P[n] = function (...a) { try { f.call(this, a); } catch {} return o.apply(this, a); }; };
      const count = (mode, n, times = 1) => { g.draws++; if (mode === 0) g.points += n * times; else if (mode === 4) g.tris += n / 3 * times; else if (mode === 5 || mode === 6) g.tris += Math.max(0, n - 2) * times; };
      for (const C of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) {
        const P = C?.prototype;
        wrap(P, 'shaderSource', a => g.shaders.add(a[1]));
        wrap(P, 'drawElements', a => count(a[0], a[1])); wrap(P, 'drawArrays', a => count(a[0], a[2]));
        wrap(P, 'drawElementsInstanced', a => count(a[0], a[1], a[4])); wrap(P, 'drawArraysInstanced', a => count(a[0], a[2], a[3]));
        wrap(P, 'createFramebuffer', () => g.fbo++); wrap(P, 'createTexture', () => g.tex++);
        wrap(P, 'compressedTexImage2D', a => { if (a[1] === 0) g.packed++; }); wrap(P, 'compressedTexSubImage2D', a => { if (a[1] === 0) g.packed++; });
      }
      const watch = P => { const o = P?.getContext; if (o) P.getContext = function (t, opt) { const c = o.call(this, t, opt); if (c && t !== '2d' && !g.ctx.some(x => x.c === c)) g.ctx.push({ c, t, canvas: this }); return c; }; };
      watch(HTMLCanvasElement.prototype); watch(window.OffscreenCanvas?.prototype);
      if (navigator.gpu) wrap(Object.getPrototypeOf(navigator.gpu), 'requestAdapter', () => { g.gpu = true; });
      const tick = t => { g.frames.push([t, g.draws, g.tris, g.points]); if (g.frames.length > 600) g.frames.shift(); requestAnimationFrame(tick); }; requestAnimationFrame(tick);
      const see = (type, f) => { try { new PerformanceObserver(l => l.getEntries().forEach(f)).observe({ type, buffered: true }); } catch {} };
      see('largest-contentful-paint', e => g.lcp = e.startTime); see('layout-shift', e => { if (!e.hadRecentInput) g.cls += e.value; }); see('longtask', e => g.long += e.duration);
      addEventListener('wheel', e => setTimeout(() => { if (e.defaultPrevented) g.wheelTaken = true; }), { passive: true });
    });

    // Real sizes and the moment each file arrived.
    const cdp = await page.context().newCDPSession(page), files = new Map(); let t0;
    await cdp.send('Network.enable');
    cdp.on('Network.requestWillBeSent', e => { t0 ??= e.timestamp; files.set(e.requestId, { url: e.request.url, at: Math.round((e.timestamp - t0) * 1000), kb: 0 }); });
    cdp.on('Network.responseReceived', e => { const f = files.get(e.requestId); if (f) { f.type = e.response.mimeType; f.status = e.response.status; f.headers = e.response.headers; } });
    cdp.on('Network.loadingFinished', e => { const f = files.get(e.requestId); if (f) f.kb = e.encodedDataLength / 1024; });

    await page.goto(url, { waitUntil: 'load', timeout: 25000 }).catch(e => console.log('NOTE: load event not reached:', e.message.split('\n')[0]));
    const loadedAt = Math.round(await page.evaluate(() => performance.now()));
    await page.waitForTimeout(5000);
    const lcpMs = Math.round(await page.evaluate(() => __x.lcp)); // before the first scroll: later headlines would count too

    const scene = async (ms = 900) => {
      await page.evaluate(() => { __x.frames.length = 0; }); await page.waitForTimeout(ms);
      return page.evaluate(() => { const f = __x.frames, n = f.length - 1; if (n < 3) return null; const d = f.slice(1).map((x, i) => x[0] - f[i][0]).sort((a, b) => a - b);
        return { frameMs: +d[n >> 1].toFixed(1), slowestMs: +d[n - 1].toFixed(1), drawsPerFrame: Math.round((f[n][1] - f[0][1]) / n), trianglesPerFrame: Math.round((f[n][2] - f[0][2]) / n), pointsPerFrame: Math.round((f[n][3] - f[0][3]) / n), y: Math.round(scrollY) }; });
    };
    const height = await page.evaluate(() => document.documentElement.scrollHeight), scenes = [];
    await page.mouse.move(V.width / 2, V.height / 2);
    for (let i = 0; i < stops; i++) {
      if (i) { // Wheel, not scrollTo: sites that take over the wheel only answer to it.
        const step = Math.max(500, (height - V.height) / (stops - 1));
        for (let k = 0; k < 8; k++) { if (mobile) await page.evaluate(y => scrollBy(0, y), step / 8); else await page.mouse.wheel(0, step / 8); await page.waitForTimeout(40); }
        await page.waitForTimeout(900);
      }
      scenes.push(await scene());
      await page.screenshot({ path: path.join(out, `xray-${device}-${i}.png`), timeout: 12000 }).catch(() => console.log(`NOTE: no picture at stop ${i}`));
    }

    const live = await page.evaluate(() => {
      const w = window, has = s => !!document.querySelector(s), gl = __x.ctx.map(({ c, t, canvas }) => { const e = c.getExtension?.('WEBGL_debug_renderer_info'); return { kind: t, size: `${canvas.width}x${canvas.height}`, gpu: e && c.getParameter(e.UNMASKED_RENDERER_WEBGL) }; });
      const sticky = [...document.querySelectorAll('body *')].filter(e => getComputedStyle(e).position === 'sticky').length;
      return { three: w.__THREE__, gsap: w.gsap?.version || !!w.gsapVersions || undefined, lenis: w.lenisVersion || has('html.lenis') || undefined,
        framework: [has('#__next') || w.__NEXT_DATA__ || w.next ? 'Next.js' : '', w.__NUXT__ || has('#__nuxt') ? 'Nuxt' : '', has('astro-island') || has('[data-astro-cid]') ? 'Astro' : '', has('[data-wf-site]') ? 'Webflow' : '', has('[data-framer-name]') ? 'Framer' : '', w.Shopify ? 'Shopify' : '', has('[class*="svelte-"]') ? 'Svelte' : ''].filter(Boolean),
        generator: document.querySelector('meta[name=generator]')?.content, canvases: gl, webgpu: __x.gpu, framebuffers: __x.fbo, textures: __x.tex, packedTextures: __x.packed, lcpMs: Math.round(__x.lcp), cls: +__x.cls.toFixed(3), longTasksMs: Math.round(__x.long),
        wheelTaken: __x.wheelTaken, sticky, videos: [...document.querySelectorAll('video')].map(v => `${v.videoWidth}x${v.videoHeight} ${v.duration?.toFixed?.(1)}s`),
        forms: [...document.forms].map(f => ({ method: f.method, sendsTo: (() => { try { return new URL(f.action, location).host; } catch { return '?'; } })(), fields: [...f.elements].filter(e => e.name || e.type === 'submit').map(e => e.type) })),
        structuredData: [...document.querySelectorAll('script[type="application/ld+json"]')].length, realText: document.body.innerText.trim().split(/\s+/).length, headings: document.querySelectorAll('h1,h2,h3').length, shaders: [...__x.shaders] };
    });
    live.lcpMs = lcpMs;

    const shaders = live.shaders; delete live.shaders;
    const uniforms = [...new Set(shaders.flatMap(s => [...s.matchAll(/uniform\s+(?:\w+\s+)?\w+\s+([ut][A-Z]\w+)/g)].map(m => m[1])))];
    const techniques = Object.entries(TECHNIQUES).map(([k, r]) => [k, shaders.filter(s => r.test(s)).length]).filter(x => x[1]);
    if (shaderDir) { fs.mkdirSync(shaderDir, { recursive: true }); fs.writeFileSync(path.join(shaderDir, 'shaders.txt'), shaders.join('\n//-----\n')); }

    const kind = f => { const u = f.url.split('?')[0]; return /\.(glb|gltf|drc|bin|obj|fbx|splat|ply)$/i.test(u) ? '3D model' : /\.(ktx2|basis)$/i.test(u) || /ktx2/.test(f.type) ? 'packed texture' : /\.(hdr|exr)$/i.test(u) ? 'light map' : /\.riv$|lottie/i.test(u) ? 'vector animation' : /wasm/.test(f.type || u) ? 'wasm' : /^image/.test(f.type) ? 'picture' : /^video/.test(f.type) ? 'film' : /^audio/.test(f.type) ? 'sound' : /font/.test(f.type) || /\.woff2?$/.test(u) ? 'font' : /javascript/.test(f.type) ? 'script' : /css/.test(f.type) ? 'style' : /html/.test(f.type) ? 'page' : /json/.test(f.type) ? 'data' : 'other'; };
    const list = [...files.values()].filter(f => /^http/.test(f.url) && f.status && !TRACKERS.test(f.url)), byKind = {};
    for (const f of list) { const k = byKind[kind(f)] ??= { files: 0, kb: 0, kbBeforeLoad: 0 }; k.files++; k.kb += f.kb; if (f.at < loadedAt) k.kbBeforeLoad += f.kb; }
    for (const k of Object.values(byKind)) { k.kb = Math.round(k.kb); k.kbBeforeLoad = Math.round(k.kbBeforeLoad); }
    const main = list.find(f => /html/.test(f.type))?.headers || {}, h = n => main[n] ?? main[Object.keys(main).find(k => k.toLowerCase() === n)];
    const report = { url, device, measured: new Date().toISOString().slice(0, 10), pageHeight: height, scroll: height <= V.height + 5 ? 'no page height: the scene runs its own scroll' : live.wheelTaken ? 'real height, wheel smoothed by a script' : 'normal page scroll',
      ...live, shaderPrograms: shaders.length, techniques, uniforms: uniforms.slice(0, 250), scenes, loadedMs: loadedAt, totalKb: Math.round(list.reduce((n, f) => n + f.kb, 0)), byKind,
      heaviest: [...list].sort((a, b) => b.kb - a.kb).slice(0, 15).map(f => ({ file: decodeURIComponent(new URL(f.url).pathname.split('/').pop()).slice(0, 70), kind: kind(f), kb: Math.round(f.kb), startedMs: f.at })),
      hosting: { server: h('server'), poweredBy: h('x-powered-by'), cache: h('cache-control'), contentSecurityPolicy: !!h('content-security-policy'), hsts: !!h('strict-transport-security') }, otherHosts: [...new Set(list.map(f => new URL(f.url).host))].filter(x => x !== new URL(url).host), failed: list.filter(f => f.status >= 400).length };
    const file = path.join(out, `xray-${device}.json`); fs.writeFileSync(file, JSON.stringify(report, null, 1));
    const soft = live.canvases.some(c => /swiftshader|software/i.test(c.gpu || ''));
    console.log(`${file}\n${report.framework.join('+') || report.generator || 'framework not recognised'} | three ${live.three || '-'} | gsap ${live.gsap || '-'} | ${report.scroll}\ncanvases ${live.canvases.map(c => `${c.kind} ${c.size}`).join(', ') || 'none'} | ${shaders.length} shaders, ${live.framebuffers} framebuffers, ${live.textures} textures (${live.packedTextures} packed)\ntechniques: ${techniques.map(t => `${t[0]} (${t[1]})`).join(', ') || 'none seen'}\nscenes: ${scenes.map(s => s ? `${s.frameMs}ms/${s.drawsPerFrame}draws/${s.trianglesPerFrame}tris` : '?').join('  ')}\nweight ${report.totalKb} KB: ${Object.entries(byKind).map(([k, v]) => `${k} ${v.files}/${v.kb}`).join(', ')}\nLCP ${live.lcpMs}ms, shift ${live.cls}, blocked ${live.longTasksMs}ms, forms ${live.forms.length}, words ${live.realText}`);
    if (soft) console.log('WARNING: drawn by the processor, not the graphics chip. The frame times mean nothing.');
  } finally { await browser.close(); }
})();
