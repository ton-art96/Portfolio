(() => {
const P = window.CASES, S = window.SITE;
const ALL = Object.fromEntries(P.map(p => [p.id, p]));
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const NS = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#ns"/></svg>';
const BASE_TITLE = document.title;

/* ---------- homepage cards ---------- */
function art(p) {
  return `<div class="art" style="background:radial-gradient(90% 90% at ${p.light ? '80% 10%' : '20% 0%'},#a01410,#420a0d 60%,#1b1717)">
  <svg class="l" data-d=".06" style="inset:-10% 0 0 0;width:100%;height:120%" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g filter="url(#bl9)"><use href="#ns" transform="translate(${p.light ? 250 : 20} -10) scale(1.5)" fill="#ff6b5e" opacity=".45"/></g><g fill="#ebcb80"><circle cx="40" cy="40" r="1.3"/><circle cx="370" cy="230" r="1"/><circle cx="200" cy="20" r="1.1"/></g></svg>
  <div class="l shot" data-d=".14"><img src="${p.hero[0]}" style="object-position:${p.pos || '50% 0'}" alt="" decoding="async"></div>
  <div class="l star" data-d=".26">${NS}</div></div>`;
}
const stack = document.getElementById('stack');
stack.innerHTML = P.map((p, i) => `<div class="slot" style="top:${92 + i * 14}px"><a class="card" href="#${p.id}" data-id="${p.id}" aria-label="Open case study: ${esc(p.title)}">${art(p)}<span class="meta"><span class="mono">${esc(p.tag)}</span><strong>${esc(p.title)}</strong><span class="d">${esc(p.lede)}</span><span class="o">Open case study ▸</span></span></a></div>`).join('');

/* ---------- contact + about links from SITE config ---------- */
const cb = document.getElementById('contactBtns'), ab = document.getElementById('aboutBtns'), copied = document.getElementById('copied');
if (S.email) cb.insertAdjacentHTML('beforeend', `<button class="btn" id="copy">Copy email</button><a class="btn ghost" href="mailto:${esc(S.email)}">Send an email</a>`);
if (S.linkedin) cb.insertAdjacentHTML('beforeend', `<a class="btn ghost" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
if (S.resume) cb.insertAdjacentHTML('beforeend', `<a class="btn ghost" href="${esc(S.resume)}" target="_blank" rel="noopener">Résumé</a>`);
if (S.resume) ab.insertAdjacentHTML('beforeend', `<a class="btn ghost" href="${esc(S.resume)}" target="_blank" rel="noopener">Résumé</a>`);
if (S.linkedin) ab.insertAdjacentHTML('beforeend', `<a class="btn ghost" href="${esc(S.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
if (S.email) copied.textContent = S.email;
document.getElementById('copy')?.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(S.email); copied.textContent = 'Copied: ' + S.email; }
  catch (_) { copied.textContent = S.email; }
});
document.getElementById('yr').textContent = new Date().getFullYear();

/* ---------- case study page ---------- */
const fig = ([src, alt, r], cls = '') => `<figure class="fig ${cls}" style="--r:${(r || 1).toFixed(4)}"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
function body(p) {
  const n = P[(P.indexOf(p) + 1) % P.length];
  return `<article class="cs"><div class="glow" aria-hidden="true"></div><div class="wrap">
  <header class="cs-hero"><span class="mono">${esc(p.eyebrow)}</span><h1>${esc(p.title)}</h1><p class="lede">${esc(p.lede)}</p></header>
  ${fig(p.hero, 'heroimg')}
  <section class="ovw"><div><span class="mono">Overview</span><p>${esc(p.ov)}</p>${p.dis ? `<p class="dis">${esc(p.dis)}</p>` : ''}</div>
   <dl>${p.meta.map(m => `<div><dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd></div>`).join('')}</dl></section>
  <hr>
  ${p.secs.map((s, i) => `<section class="sec"><div class="sh"><div><span class="mono">${String(i + 1).padStart(2, '0')}</span><h2>${esc(s.h)}</h2></div><div class="body">${s.p.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>
   ${s.imgs ? `<div class="imgs">${s.imgs.map(x => fig(x)).join('')}</div>` : ''}${s.cap ? `<p class="cap">${esc(s.cap)}</p>` : ''}
   ${s.ref ? `<aside class="ref"><span class="mono">${esc(s.ref.label)}</span><div class="imgs">${s.ref.imgs.map(x => fig(x)).join('')}</div><p class="cap">${esc(s.ref.cap)}</p></aside>` : ''}</section>`).join('\n')}
  <button class="next" data-next="${n.id}"><span><span class="mono">Next case study</span><strong>${esc(n.title)}</strong></span><span class="arr" aria-hidden="true">→</span></button>
  </div></article>`;
}

/* ---------- motion ---------- */
const RM = matchMedia('(prefers-reduced-motion: reduce)');
let instant = false;
const D = ms => (RM.matches || instant) ? 1 : ms;
function springEase(zeta, omega) { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, wd = omega * Math.sqrt(1 - zeta * zeta); pts.push(+(1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + zeta * omega / wd * Math.sin(wd * t))).toFixed(4)); } pts[40] = 1; return 'linear(' + pts.join(',') + ')'; }
const SPR = CSS.supports('animation-timing-function', 'linear(0, 1)') ? springEase(.82, 10) : 'cubic-bezier(.22,1,.36,1)';
const SOFT = 'cubic-bezier(.22,1,.36,1)';
const OPEN = 820, CLOSE = 680;
const page = document.getElementById('page'), win = document.getElementById('win'), inner = document.getElementById('inner'), scr = document.getElementById('scr'), cover = document.getElementById('cover');
const stop = (...els) => els.forEach(e => e.getAnimations().forEach(a => a.cancel()));
let cur = null, src = null, srcR = 0, busy = false;
const FULL = 'inset(0px 0px 0px 0px round 0px)', ID = 'translate(0px, 0px) scale(1)';
function geo(el, r0) {
  const r = el.getBoundingClientRect(), vw = innerWidth, vh = innerHeight, s = vw / r.width;
  return { r, s, clip: `inset(${r.top}px ${vw - r.right}px ${Math.max(0, vh - r.bottom)}px ${r.left}px round ${r0}px)`, inFrom: `translate(${r.left}px, ${r.top}px) scale(${1 / s})`, cvFrom: `translate(${r.left}px, ${r.top}px) scale(1)`, cvTo: `translate(0px, 0px) scale(${s})` };
}
function setCover(card) {
  cover.innerHTML = ''; const c = card.cloneNode(true); c.removeAttribute('data-id'); c.removeAttribute('href');
  Object.assign(c.style, { transform: '', filter: '', borderRadius: '0', boxShadow: 'none', border: '0' }); cover.appendChild(c);
  const r = card.getBoundingClientRect(); cover.style.width = r.width + 'px'; cover.style.height = r.height + 'px';
}
// URL: each case study has its own link (#field-review etc.), back button closes it
const setHash = (id, replace) => { try { const u = id ? '#' + id : location.pathname + location.search; replace ? history.replaceState({ cs: id }, '', u) : history.pushState({ cs: id }, '', u); } catch (_) {} };
const setTitle = p => { document.title = p ? `${p.title} · Ton Romero` : BASE_TITLE; };

function open(el, push = true) {
  if (busy || cur) return; busy = true; const p = ALL[el.dataset.id]; cur = p; src = el;
  srcR = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 28;
  const g = geo(el, srcR);
  scr.innerHTML = body(p); scr.scrollTop = 0; setCover(el);
  win.classList.add('on'); el.classList.add('gone'); document.body.style.overflow = 'hidden';
  page.style.transformOrigin = `${g.r.left + g.r.width / 2}px ${scrollY + g.r.top + g.r.height / 2}px`;
  const o = { duration: D(OPEN), easing: SPR, fill: 'forwards' };
  win.animate([{ clipPath: g.clip }, { clipPath: FULL }], o);
  const a = inner.animate([{ transform: g.inFrom }, { transform: ID }], o);
  cover.animate([{ transform: g.cvFrom, opacity: 1 }, { opacity: 0, offset: .4 }, { transform: g.cvTo, opacity: 0 }], o);
  page.animate([{ transform: 'scale(1)', filter: 'blur(0px) brightness(1)' }, { transform: 'scale(1.06)', filter: 'blur(8px) brightness(.5)' }], { duration: D(OPEN), easing: SOFT, fill: 'forwards' });
  if (push) setHash(p.id); setTitle(p);
  a.onfinish = () => { busy = false; instant = false; document.getElementById('x').focus({ preventScroll: true }); };
}
function close(fromPop = false) {
  if (busy || !cur) return; busy = true;
  src.classList.remove('gone'); const g = geo(src, srcR); src.classList.add('gone');
  const cs = win.style.clipPath || getComputedStyle(win).clipPath, ts = inner.style.transform || getComputedStyle(inner).transform;
  stop(win, inner, cover); win.style.clipPath = ''; inner.style.transform = '';
  const o = { duration: D(CLOSE), easing: SPR, fill: 'forwards' };
  win.animate([{ clipPath: cs && cs !== 'none' ? cs : FULL }, { clipPath: g.clip }], o);
  const a = inner.animate([{ transform: ts && ts !== 'none' ? ts : ID }, { transform: g.inFrom }], o);
  cover.animate([{ transform: g.cvTo, opacity: 0 }, { opacity: 0, offset: .45 }, { transform: g.cvFrom, opacity: 1 }], o);
  stop(page); page.animate([{ transform: 'scale(1.06)', filter: 'blur(8px) brightness(.5)' }, { transform: 'scale(1)', filter: 'blur(0px) brightness(1)' }], { duration: D(CLOSE), easing: SOFT });
  if (!fromPop) setHash(null, true); setTitle(null);
  a.onfinish = () => { win.classList.remove('on'); stop(win, inner, cover); src.classList.remove('gone'); document.body.style.overflow = ''; src.focus({ preventScroll: true }); cur = null; busy = false; };
}
function cardFor(id) { return stack.querySelector(`.card[data-id="${CSS.escape(id)}"]`); }
function scrollToCard(card) { const slot = card.parentElement; scrollTo({ top: slot.offsetTop + stack.offsetTop - (parseFloat(slot.style.top) || 92), behavior: 'instant' }); frame(); }

stack.addEventListener('click', e => { const c = e.target.closest('.card'); if (!c) return; e.preventDefault(); open(c); });
document.getElementById('x').addEventListener('click', () => close());
scr.addEventListener('click', e => {
  const b = e.target.closest('[data-next]'); if (!b || busy || !cur) return; const card = cardFor(b.dataset.next); if (!card) return; busy = true;
  const a = scr.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-24px)' }], { duration: D(260), easing: 'ease-in', fill: 'forwards' });
  a.onfinish = () => {
    src.classList.remove('gone'); cur = ALL[card.dataset.id]; src = card; srcR = parseFloat(getComputedStyle(card).borderTopLeftRadius) || 28;
    scrollToCard(card); card.classList.add('gone'); setCover(card);
    const r = card.getBoundingClientRect(); page.style.transformOrigin = `${r.left + r.width / 2}px ${scrollY + r.top + r.height / 2}px`;
    scr.innerHTML = body(cur); scr.scrollTop = 0; a.cancel(); setHash(cur.id, true); setTitle(cur);
    scr.animate([{ opacity: 0, transform: 'translateY(28px)' }, { opacity: 1, transform: 'none' }], { duration: D(420), easing: SOFT }).onfinish = () => { busy = false; };
  };
});
addEventListener('popstate', () => {
  const id = location.hash.slice(1);
  if (cur && !ALL[id]) close(true);
  else if (!cur && ALL[id]) { const c = cardFor(id); scrollToCard(c); open(c, false); }
});
function openFromHash() { const id = location.hash.slice(1); if (!ALL[id]) return; const c = cardFor(id); instant = true; scrollToCard(c); open(c, false); }

/* ---------- menu, keys ---------- */
const menu = document.getElementById('menu'), menuBtn = document.getElementById('menuBtn');
const menuSet = on => { menu.classList.toggle('on', on); menuBtn.setAttribute('aria-expanded', on); if (on) { menu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: D(300) }); document.getElementById('menuX').focus(); } else menuBtn.focus({ preventScroll: true }); };
menuBtn.addEventListener('click', () => menuSet(true)); document.getElementById('menuX').addEventListener('click', () => menuSet(false));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') menuSet(false); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (cur) close(); else if (menu.classList.contains('on')) menuSet(false); }
  if (e.key === 'Tab' && cur) { // keep focus inside the open case study
    const f = [...win.querySelectorAll('button,a[href]')]; const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ---------- scroll: hero parallax, card stacking, card depth ---------- */
const slots = [...stack.querySelectorAll('.slot')]; let tick = false;
function frame() {
  tick = false; if (RM.matches) return; const vh = innerHeight, y = scrollY;
  document.querySelectorAll('.hero .px').forEach(s => s.style.transform = `translate3d(0,${(y * s.dataset.p).toFixed(1)}px,0)`);
  stack.querySelectorAll('.card .l').forEach(l => { const r = l.parentElement.getBoundingClientRect(); const off = r.top + r.height / 2 - vh / 2; l.style.transform = `translate3d(0,${(-off * l.dataset.d).toFixed(1)}px,0)`; });
  slots.forEach((s, i) => {
    const c = s.firstElementChild, n = slots[i + 1]; if (!n) { c.style.transform = ''; c.style.filter = ''; return; }
    const a = s.getBoundingClientRect(), b = n.getBoundingClientRect(); const t = Math.min(1, Math.max(0, 1 - (b.top - a.top) / a.height));
    c.style.transform = `scale(${(1 - t * .07).toFixed(4)})`; c.style.filter = `brightness(${(1 - t * .45).toFixed(3)})`;
  });
}
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(frame); } }, { passive: true }); addEventListener('resize', frame); frame();

/* ---------- swipe up on the bottom bar to close, as on iPhone ---------- */
const bar = document.getElementById('bar'); let y0 = null, dy = 0, t0 = 0;
bar.addEventListener('pointerdown', e => { if (!cur || busy) return; y0 = e.clientY; dy = 0; t0 = performance.now(); try { bar.setPointerCapture(e.pointerId); } catch (_) {} stop(win, inner, cover); win.style.clipPath = FULL; inner.style.transform = ID; });
bar.addEventListener('pointermove', e => {
  if (y0 === null) return; dy = Math.max(0, y0 - e.clientY); const p = Math.min(1, dy / (innerHeight * .6)), s = 1 - p * .45, lift = dy * .4, vw = innerWidth, vh = innerHeight;
  const l = vw * (1 - s) / 2, t = vh * (1 - s) / 2 - lift; inner.style.transform = `translate(${l}px, ${t}px) scale(${s})`;
  win.style.clipPath = `inset(${Math.max(0, t)}px ${l}px ${Math.max(0, vh - t - vh * s)}px ${l}px round ${p * 44}px)`;
});
const end = () => {
  if (y0 === null) return; const v = dy / Math.max(1, performance.now() - t0); y0 = null;
  if (dy > 120 || v > .6) close();
  else { const cs = win.style.clipPath, ts = inner.style.transform; win.style.clipPath = ''; inner.style.transform = ''; win.animate([{ clipPath: cs }, { clipPath: FULL }], { duration: D(420), easing: SPR }); inner.animate([{ transform: ts }, { transform: ID }], { duration: D(420), easing: SPR }); }
};
bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);

if (document.readyState === 'complete') openFromHash(); else addEventListener('load', openFromHash);
})();
