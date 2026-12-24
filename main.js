// Draws the page from content.js. No need to edit this file to change photos or words.
const s = window.site, $ = q => document.querySelector(q);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const out = (text, href) => el('a', { textContent: text + ' ↗', href, target: '_blank', rel: 'noopener' });
const svg = (w, h, inside) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inside}</svg>`);
// Stand-ins shown when a photo has not been uploaded yet: a plain vase on the shelf, a labeled panel elsewhere.
const vase = svg(200, 400, '<path fill="#8fb0cc" d="M72 6h56l-8 66c4 34 66 62 66 150 0 80-34 120-44 172H58c-10-52-44-92-44-172 0-88 62-116 66-150z"/>');
const panel = svg(800, 800, '<path fill="#a9c4da" d="M0 0h800v800H0z"/><text x="400" y="412" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="44" fill="#1b2c5e">Photo to come</text>');
const load = (img, file, standIn = panel) => {
  img.classList.remove('missing');
  img.onerror = () => { img.onerror = null; img.classList.add('missing'); img.src = standIn; };
  img.src = 'photos/' + file;
  return img;
};
const photo = (file, alt, standIn) => load(el('img', { alt }), file, standIn);

// Links appear only when there is somewhere to go.
const ask = text => s.commissionsOpen ? [out(text, s.commissionForm)] : [];
const links = s.links.filter(l => l.url && (s.commissionsOpen || l.url !== s.commissionForm));
$('#quick').append(...links.map(l => out(l.label, l.url)));
if (!s.commissionsOpen) $('#quick').after(el('p', { className: 'paused', textContent: s.pausedNote }));
$('[data-links=nav]').append(...(s.commissionsOpen ? ask('Commissions') : [out('Instagram', s.instagram)]));
$('[data-links=about]').append(...links.map(l => out(l.label, l.url)));

// Shelf: the bounce on hover is in style.css.
s.shelf.forEach(p => {
  const pot = el('div', {}, photo(p.photo, p.describe, vase));
  pot.style.setProperty('--h', p.height / 100);
  $('#shelf').append(pot);
});

// Work
const work = s.work.filter(p => p.show !== false);
let at = 0;
const open = i => {
  at = (i + work.length) % work.length;
  const p = work[at];
  load($('#v-photo'), p.photo);
  $('#v-photo').alt = p.title;
  $('#v-title').textContent = p.title;
  $('#v-note').textContent = p.note || '';
  $('#v-size').textContent = p.size || '';
  $('#v-links').replaceChildren(...(p.shopLink ? [out('Buy on Etsy', p.shopLink)] : []), ...ask('Ask me about one like this'));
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

// About
$('#tagline').textContent = s.tagline;
$('#about-text').textContent = s.about;
load($('#about-photo'), s.aboutPhoto);

if (s.portrait) $('.hello').prepend(Object.assign(photo(s.portrait, 'Me, kicking up sand'), { className: 'portrait' }));
