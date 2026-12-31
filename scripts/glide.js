// MIT, part of website-to-prompt. Copy into the website's own source. Needs Lenis (MIT) for glide(); say() needs nothing.
// Scrolling with weight. A plain lerp jumps to full speed on every wheel notch; this spring starts and stops softly.
// Effects read lenis.soft (smoothed speed, px per 60th of a second), never the raw velocity.
export function glide(lenis, w = 10) {
  const a = lenis.animate, step = a.advance.bind(a), raf = lenis.raf; let v = 0, seen = 0, last = 0, y = scrollY, one = 0; lenis.soft = 0;
  a.advance = dt => { if (!a.isRunning || dt <= 0) return; const now = performance.now(); if (now - seen > 120) v = 0; seen = now;
    if (a.duration || !a.lerp || a.lerp >= 1) { const o = a.value; step(dt); v = (a.value - o) / dt; return; }
    dt = Math.min(dt, .05); const x = a.value - a.to, c = v + w * x, e = Math.exp(-w * dt); a.value = a.to + (x + c * dt) * e; v = (v - w * c * dt) * e;
    const done = Math.abs(a.value - a.to) < .2 && Math.abs(v) < 4; if (done) { a.value = a.to; v = 0; a.stop(); } a.onUpdate?.(a.value, done); };
  lenis.raf = t => { raf(t); const dt = Math.min(.05, (t - last) / 1000); last = t; if (dt <= 0) return; const k = 1 - Math.exp(-dt * 9), n = scrollY, d = Math.abs(n - y) > innerHeight * 1.5 ? 0 : (n - y) / dt / 60; y = n; one += (d - one) * k; lenis.soft += (one - lenis.soft) * k; if (Math.abs(lenis.soft) < .01) lenis.soft = 0; };
  return lenis;
}
// Words arrive in their own way. Splits into words or letters, keeps the sentence whole for screen readers, starts when seen.
export function say(els, { by = 'word', gap = 45, wait = 0, still = matchMedia('(prefers-reduced-motion:reduce)').matches, margin = '0px 0px -14%', again = false } = {}) {
  const io = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.add('sy-on'); if (!again) io.unobserve(e.target); } else if (again) e.target.classList.remove('sy-on'); }), { rootMargin: margin });
  els.forEach(el => { if (!el) return; if (by === 'char') { if (/^H[1-6]$/.test(el.tagName)) el.setAttribute('aria-label', el.innerText.replace(/\s+/g, ' ').trim()); }
    let i = 0; const walk = n => { [...n.childNodes].forEach(c => { if (c.nodeType === 1) { if (!c.matches('svg,canvas,button')) walk(c); return; } if (c.nodeType !== 3 || !c.data.trim()) return; const f = document.createDocumentFragment(); c.data.split(/(\s+)/).forEach(t => { if (!t.trim()) { if (t) f.append(' '); return; } const w = document.createElement('span'); w.className = 'sw'; const put = s => { const o = document.createElement('span'); o.className = i % 2 ? 'sc od' : 'sc'; o.style.setProperty('--sn', i); o.style.setProperty('--sr', ((i * 7919) % 13 - 6) / 6); o.textContent = s; i++; w.append(o); }; if (by === 'char') { w.setAttribute('aria-hidden', true); [...t].forEach(put); } else put(t); f.append(w); }); c.replaceWith(f); }); }; walk(el);
    el.classList.add('sy'); el.style.setProperty('--sg', gap + 'ms'); el.style.setProperty('--sd', wait + 'ms'); if (still) el.classList.add('sy-on'); else io.observe(el); });
}
