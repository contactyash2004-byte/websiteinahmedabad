(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cfg = window.SENSEGUARD || {}, still = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Smooth scrolling only for clicks on the same page; links from another page land straight on the section
  addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('smooth'), 300));

  // Navigation
  const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  const setMenu = o => { menu.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); nav.classList.toggle('on', o || scrollY > 30); };
  burger.onclick = () => setMenu(!menu.classList.contains('open'));
  menu.onclick = e => e.target.closest('a') && setMenu(false);
  addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });

  // Email
  if (cfg.email) { const a = document.createElement('a'); a.href = 'mailto:' + cfg.email; a.textContent = cfg.email; $('#email').replaceChildren(a); }

  // Video
  const vd = $('#video'), frame = $('#frame');
  const embed = u => { const y = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/), v = u.match(/vimeo\.com\/(\d+)/); return y ? `https://www.youtube-nocookie.com/embed/${y[1]}?autoplay=1` : v ? `https://player.vimeo.com/video/${v[1]}?autoplay=1` : ''; };
  $$('[data-video]').forEach(b => b.onclick = () => {
    const src = embed(cfg.videoUrl || '');
    frame.classList.toggle('has', !!src);
    frame.innerHTML = src ? `<iframe src="${src}" title="SenseGuard video" allow="autoplay; fullscreen" allowfullscreen></iframe>`
      : '<svg aria-hidden="true"><use href="#mark"/></svg><p class="big">The Conrad video will play here.</p><span class="todo">Video link to be added</span>';
    vd.showModal();
  });
  vd.addEventListener('close', () => frame.innerHTML = '');

  // Video testimonials: one large play button, then the normal controls; only one plays at a time
  const clips = $$('.t-video video');
  clips.forEach(v => {
    const b = document.createElement('button');
    b.className = 't-play'; b.type = 'button'; b.setAttribute('aria-label', 'Play ' + v.getAttribute('aria-label').toLowerCase());
    b.innerHTML = '<i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1.500v13l11-6.500z" fill="currentColor"/></svg></i>';
    v.controls = false; v.parentNode.append(b);
    b.onclick = () => { b.remove(); v.controls = true; v.focus(); v.play(); };
    v.addEventListener('play', () => clips.forEach(o => o !== v && o.pause()));
  });
  $$('[data-video]').forEach(b => b.addEventListener('click', () => clips.forEach(v => v.pause())));

  // Photo viewer
  const light = $('#light');
  $$('#grid button').forEach(b => b.onclick = () => { const i = $('img', b), t = $('img', light); t.src = i.src; t.alt = i.alt; $('p', light).textContent = i.alt; light.showModal(); });
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }));

  // Values rail
  const rail = $('#rail');
  if (rail) $$('[data-scroll]').forEach(b => b.onclick = () => rail.scrollBy({ left: b.dataset.scroll * 390, behavior: still ? 'auto' : 'smooth' }));

  if ($('#sim')) {
  // Signal shapes (illustrative)
  const S = 0.36, E = 0.76, ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const noise = (x, k) => Math.sin(x * 41 + k) * .5 + Math.sin(x * 97 + k * 2.300) * .3 + Math.sin(x * 211 + k * 5) * .2;
  const beat = p => { p %= 1; return p < .12 ? Math.sin(p / .12 * Math.PI) * .25 : p < .2 ? -.25 : p < .28 ? 1 : p < .36 ? -.4 : p < .6 ? Math.sin((p - .36) / .24 * Math.PI) * .3 : 0; };
  let ph = 0, last = 0;
  const heart = x => { ph += (x - last) * (22 + 46 * ease(S, .7, x)); last = x; return beat(ph) * .7; };
  const sig = [heart,
    x => -.65 + ease(S - .02, .8, x) * 1.2 + noise(x, 1) * (.08 + .16 * ease(S, .6, x)),
    x => .6 - ease(S + .05, .9, x) * 1.200 + noise(x, 2) * .06,
    x => noise(x * 1.900, 3) * (.12 + .75 * ease(S + .03, .75, x)),
    x => x < E ? 0 : noise(x * 2.600, 4) * 1.050 * ease(E, E + .06, x)];
  const svg = $('#simsvg'), NS = 'http://www.w3.org/2000/svg';
  const mk = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
  mk('rect', { x: S * 1000, y: 0, width: (E - S) * 1000, height: 500, fill: '#FFB547', opacity: .13 });
  const clip = mk('rect', { x: 0, y: 0, width: 0, height: 500 }, mk('clipPath', { id: 'past' }));
  const paths = sig.map((f, r) => { ph = last = 0; let d = ''; for (let i = 0; i <= 900; i++) { const x = i / 900; d += (i ? 'L' : 'M') + (x * 1000).toFixed(1) + ' ' + (r * 100 + 54 - f(x) * 36).toFixed(1); } return d; });
  paths.forEach((d, r) => {
    const base = { d, fill: 'none', 'stroke-width': r === 4 ? 3.500 : 2.500, 'vector-effect': 'non-scaling-stroke', 'stroke-linejoin': 'round' };
    mk('path', { ...base, stroke: '#fff', opacity: .13 });
    mk('path', { ...base, stroke: r === 4 ? '#fff' : '#5FD3FF', 'clip-path': 'url(#past)' });
  });
  const cur = mk('line', { y1: 0, y2: 500, stroke: '#fff', 'stroke-width': 2, 'vector-effect': 'non-scaling-stroke' });

  // Votes and alert
  const N = 25, dots = $('#dots'), time = $('#time'), sim = $('#sim');
  for (let i = 0; i < N; i++) dots.append(document.createElement('i'));
  const th = [...Array(N)].map((_, i) => S + .02 + ((i * 7) % N) / N * .22), txt = (id, t) => { const e = $(id); if (e.textContent !== t) e.textContent = t; };
  const update = () => {
    const x = time.value / 1000; let up = 0;
    clip.setAttribute('width', x * 1000); cur.setAttribute('x1', x * 1000); cur.setAttribute('x2', x * 1000);
    [...dots.children].forEach((d, i) => { const r = x > th[i] || (x > .2 && x < .235 && i % 6 === 2); up += r; d.classList.toggle('up', r); });
    const rising = up > N / 2, seen = x > E + .015;
    sim.dataset.state = seen ? 'seen' : rising ? 'rising' : 'calm';
    txt('#count', `${rising ? 'Rising' : 'Calm'}: ${rising ? up : N - up} of ${N} votes`);
    txt('#alerttext', seen ? 'Now everyone can see it.' : rising ? 'Rising. Caregiver alerted.' : 'Calm. No alert.');
    time.setAttribute('aria-valuetext', seen ? 'Distress is visible' : rising ? 'Rising, caregiver alerted' : 'Calm');
  };
  let raf, played = false;
  const stop = () => { cancelAnimationFrame(raf); played = true; };
  time.addEventListener('input', () => { stop(); update(); }); time.addEventListener('pointerdown', stop); time.addEventListener('keydown', stop);
  if (still) time.value = 620;
  update();
  const play = () => { if (played || still) return; played = true; let t0; const step = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 9500); time.value = 80 + 560 * (.5 - Math.cos(Math.PI * k) / 2); update(); if (k < 1) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .5 }).observe(sim);

  // Four live strips
  const names = ['Heart', 'Skin conductance', 'Skin temperature', 'Movement'], cyc = [t => beat(t * 14), t => Math.max(0, Math.sin(t * 6 * Math.PI * 2)) ** 3 * 1.200 - .4, t => Math.sin(t * 2 * Math.PI * 2) * .5, t => Math.sin(t * 34 * Math.PI) * Math.sin(t * 6 * Math.PI) * .8];
  $('#strips').innerHTML = names.map((n, r) => { let d = ''; for (let i = 0; i <= 1200; i++) d += (i ? 'L' : 'M') + (i / 1200 * 2000).toFixed(1) + ' ' + (46 - cyc[r]((i / 600) % 1) * 24).toFixed(1); return `<div><span>${n}</span><svg viewBox="0 0 2000 76" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="${r === 3 ? '#FFB547' : '#5FD3FF'}" stroke-width="2.500" vector-effect="non-scaling-stroke"/></svg></div>`; }).join('');
  $('#heat').innerHTML = '<i></i>'.repeat(48);

  // Scroll: nav background, and an exploded view that glides after the scroll
  const ex = $('#explode'), st = $('.explode-stage'); let goal = 0, now = 0, gliding = false;
  const glide = () => { now += (goal - now) * .07; if (Math.abs(goal - now) < .001) now = goal; st.style.setProperty('--e', now.toFixed(4)); if (now !== goal) requestAnimationFrame(glide); else gliding = false; };
  const onScroll = () => {
    if (still) return; const r = ex.getBoundingClientRect(), v = Math.min(1, Math.max(0, (-r.top / (r.height - innerHeight) + .12) / .72));
    goal = v * v * (3 - 2 * v); if (goal !== now && !gliding) { gliding = true; requestAnimationFrame(glide); } };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  st.style.setProperty('--e', still ? 1 : 0);
  }
  const bar = () => nav.classList.toggle('on', scrollY > 30 || menu.classList.contains('open'));
  addEventListener('scroll', bar, { passive: true }); bar();

  // Soft reveal for a few key blocks
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  if (!still) $$('main h2,.team figure,.started-lead,.question,.portrait,.purpose>div,.rail li,.name-split p,.ratios>div,.problem-copy p,.window-copy p,.sim,.steps li,.huge,.wavemap figure,.bento figure,.protos li,.hardest,.numbers>div,.helps dl>div,.testi li,.reach-card,.papers li,.grid button,.awards li,.flow>ol>li,.price li,.more a,.innov table,.brandgrid>div,.foot-line').forEach(e => { const i = [...e.parentNode.children].filter(c => c.tagName === e.tagName).indexOf(e); e.style.setProperty('--d', Math.min(i, 5) * .09 + 's'); e.classList.add('rv'); io.observe(e); });
})();
