(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  // nav background on scroll
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 20);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // reveal on scroll (elements in view show right away)
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  setTimeout(() => document.querySelectorAll('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in');
  }), 60);

  // count-up stats
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), d = reduce ? 0 : 1400;
    const step = t => { const p = d ? Math.min(1, (t - t0) / d) : 1; el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cio.unobserve(el);
  }), { threshold: .4 });
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  // filters
  const bento = document.getElementById('bento');
  const tiles = [...bento.querySelectorAll('.tile')];
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('is-active', x === b));
    const f = b.dataset.f;
    bento.classList.toggle('filtered', f !== 'all');
    tiles.forEach(t => t.hidden = !(f === 'all' || t.dataset.cat === f));
  }));

  // custom cursor over tiles
  const cur = document.querySelector('.cursor');
  if (matchMedia('(hover: hover)').matches && !reduce) {
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
    const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.translate = `${cx}px ${cy}px`; requestAnimationFrame(loop); };
    loop();
    tiles.forEach(t => { t.addEventListener('mouseenter', () => cur.classList.add('on')); t.addEventListener('mouseleave', () => cur.classList.remove('on')); });
  } else { tiles.forEach(t => t.style.cursor = 'pointer'); }

  // lightbox with prev / next
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  let list = [], idx = 0;
  const show = i => { idx = (i + list.length) % list.length; const im = list[idx].querySelector('img'); img.src = im.src; img.alt = im.alt; cap.textContent = im.alt; };
  const open = (el, group) => { list = group.filter(t => !t.hidden); show(list.indexOf(el)); lb.hidden = false; document.body.style.overflow = 'hidden'; cur.classList.remove('on'); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  tiles.forEach(t => { t.addEventListener('click', () => open(t, tiles)); t.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(t, tiles); } }); });
  const br = document.getElementById('browser'); br.querySelector('img').addEventListener('click', () => open(br, [br]));
  lb.querySelector('.lb__close').addEventListener('click', close);
  lb.querySelector('.lb__prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
  lb.querySelector('.lb__next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });

  // copy email
  const cp = document.getElementById('copy'), mail = document.querySelector('.contact__mail').textContent.replace('↗', '').trim();
  cp.addEventListener('click', () => navigator.clipboard.writeText(mail).then(() => { cp.textContent = 'Copied ✓'; setTimeout(() => cp.textContent = 'Copy email', 1800); }, () => { cp.textContent = mail; }));
})();

// GamerHeadlines screens
(() => {
  const gh = document.getElementById('gh'); if (!gh) return;
  const tabs = [...gh.querySelectorAll('.gh__tabs button')];
  const br = document.getElementById('gh-browser'), ph = document.getElementById('gh-phone');
  const img = document.getElementById('gh-img'), url = document.getElementById('gh-url'), sc = gh.querySelector('.gh__scroll');
  const names = { home: 'front page', reviews: 'reviews', gamedb: 'game database', gta6: 'GTA 6 hub' };
  const dims = { home: [1440, 4200], reviews: [1440, 3173], gamedb: [1440, 3316], gta6: [1440, 3240] };
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
    const s = b.dataset.s;
    if (s === 'mobile') { br.hidden = true; ph.hidden = false; ph.querySelector('.phone__screen').scrollTop = 0; return; }
    ph.hidden = true; br.hidden = false;
    img.src = `assets/gh/${s}.jpg`; img.width = dims[s][0]; img.height = dims[s][1];
    img.alt = `GamerHeadlines ${names[s]} design`; url.textContent = `gamerheadlines — ${names[s]}`; sc.scrollTop = 0;
  }));
})();

// RapidBit screens
(() => {
  const rb = document.getElementById('rb'); if (!rb) return;
  const tabs = [...rb.querySelectorAll('.gh__tabs button')];
  const br = document.getElementById('rb-browser'), ph = document.getElementById('rb-phone');
  const img = document.getElementById('rb-img'), url = document.getElementById('rb-url');
  const names = { newsfeed: 'newsfeed', heatmap: 'market heatmap', liquidations: 'liquidations', screener: 'density screener', rektwall: 'rekt wall', monthly: 'monthly performance', wallet: 'wallet' };
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-selected', on); });
    const s = b.dataset.s;
    if (s === 'mobile') { br.hidden = true; ph.hidden = false; return; }
    ph.hidden = true; br.hidden = false;
    img.src = `assets/rb/${s}.jpg`; img.alt = `RapidBit ${names[s]} design`; url.textContent = `rapidbit — ${names[s]}`;
  }));
})();
