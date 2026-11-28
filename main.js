(() => {
  document.documentElement.classList.add('js');

  // filters
  const bento = document.getElementById('bento');
  const tiles = [...bento.querySelectorAll('.tile')];
  const fbtn = [...document.querySelectorAll('.filters button')];
  fbtn.forEach(b => b.addEventListener('click', () => {
    fbtn.forEach(x => { const on = x === b; x.classList.toggle('is-active', on); x.setAttribute('aria-pressed', on); });
    const f = b.dataset.f;
    bento.classList.toggle('filtered', f !== 'all');
    tiles.forEach(t => t.hidden = !(f === 'all' || t.dataset.cat === f));
  }));

  // lightbox
  const lb = document.getElementById('lb'), img = lb.querySelector('img'), cap = lb.querySelector('figcaption');
  let list = [], idx = 0, opener = null;
  const show = i => { idx = (i + list.length) % list.length; const im = list[idx]; img.src = im.src; img.alt = im.alt; cap.textContent = im.alt; };
  const open = (im, group, from) => { list = group; opener = from; show(list.indexOf(im)); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb__close').focus(); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; if (opener) opener.focus(); };
  tiles.forEach(t => t.querySelector('.tile__open').addEventListener('click', e => {
    const group = tiles.filter(x => !x.hidden).map(x => x.querySelector('img'));
    open(t.querySelector('img'), group, e.currentTarget);
  }));
  const bo = document.querySelector('.browser__open');
  bo.addEventListener('click', () => open(bo.querySelector('img'), [bo.querySelector('img')], bo));
  lb.querySelector('.lb__close').addEventListener('click', close);
  lb.querySelector('.lb__prev').addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb__next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(idx + 1);
    if (e.key === 'ArrowLeft') show(idx - 1);
  });

  // copy email
  const cp = document.getElementById('copy'), mail = document.querySelector('.contact__mail').textContent.trim();
  cp.addEventListener('click', () => navigator.clipboard.writeText(mail).then(
    () => { cp.textContent = 'Copied'; setTimeout(() => cp.textContent = 'Copy email', 1800); },
    () => { cp.textContent = mail; }));
})();
