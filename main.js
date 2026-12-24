// Draws the page from content.js. No need to edit this file to change photos or words.
const s = window.site, $ = q => document.querySelector(q);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const out = (text, href) => el('a', { textContent: text + ' ↗', href, target: '_blank', rel: 'noopener' });
const photo = (file, alt) => {
  const img = el('img', { alt });
  img.onerror = () => img.classList.add('missing');
  img.src = 'photos/' + file;
  return img;
};

// Links appear only when there is somewhere to go.
const ask = text => s.commissionsOpen ? [out(text, s.commissionForm)] : [];
const shop = () => s.shop ? [out('Shop on Etsy', s.shop)] : [];
$('[data-links=nav]').append(...shop(), ...(s.commissionsOpen ? ask('Commissions') : [out('Instagram', s.instagram)]));
$('[data-links=about]').append(out('Instagram', s.instagram), ...shop(), ...ask('Commissions'));

// Shelf
const setCaption = i => {
  $('#caption').textContent = s.shelf[i].caption;
  [...$('#shelf').children].forEach((b, j) => b.setAttribute('aria-pressed', i === j));
};
s.shelf.forEach((p, i) => {
  const b = el('button', { type: 'button' }, photo(p.photo, p.caption));
  b.style.setProperty('--h', p.height / 100);
  b.onclick = () => setCaption(i);
  $('#shelf').append(b);
});
if (s.shelf.length) setCaption(Math.min(1, s.shelf.length - 1));

// Work
const work = s.work.filter(p => p.show !== false);
let at = 0;
const open = i => {
  at = (i + work.length) % work.length;
  const p = work[at];
  $('#v-photo').classList.remove('missing');
  $('#v-photo').onerror = () => $('#v-photo').classList.add('missing');
  $('#v-photo').src = 'photos/' + p.photo;
  $('#v-photo').alt = p.title;
  $('#v-title').textContent = p.title;
  $('#v-note').textContent = p.note || '';
  $('#v-size').textContent = p.size || '';
  $('#v-links').replaceChildren(...(p.shopLink ? [out('Buy on Etsy', p.shopLink)] : []), ...ask('Ask about a piece like this'));
  $('.step').hidden = work.length < 2;
  if (!$('#viewer').open) $('#viewer').showModal();
};
work.forEach((p, i) => {
  const b = el('button', { type: 'button' }, photo(p.photo, ''), el('span', { textContent: p.title }));
  b.onclick = () => open(i);
  $('#grid').append(b);
});
if (!work.length) $('#grid').append(el('p', {}, 'New work is on Instagram. ', out('Take a look', s.instagram)));
$('#close').onclick = () => $('#viewer').close();
$('#prev').onclick = () => open(at - 1);
$('#next').onclick = () => open(at + 1);
$('#viewer').onclick = e => { if (e.target === $('#viewer')) $('#viewer').close(); };
document.addEventListener('keydown', e => {
  if (!$('#viewer').open || work.length < 2) return;
  if (e.key === 'ArrowRight') open(at + 1);
  if (e.key === 'ArrowLeft') open(at - 1);
});

// Commissions
$('#ask-body').append(...(s.commissionsOpen
  ? [el('p', { textContent: 'Tell Sascha which shape caught your eye, roughly what size you want, and what the hands should be doing.' }),
     el('p', { className: 'links' }, out('Open the commission form', s.commissionForm))]
  : [el('p', { textContent: s.pausedNote }), el('p', { className: 'links' }, out('Instagram', s.instagram))]));

// About
$('#tagline').textContent = s.tagline;
$('#about-text').textContent = s.about;
$('#about-photo').onerror = e => e.target.classList.add('missing');
$('#about-photo').src = 'photos/' + s.aboutPhoto;
