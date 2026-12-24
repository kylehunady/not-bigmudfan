// Try colors and lettering on the real site. To keep a color set, copy the line shown into style.css.
const colors = {
  'Wheel blue': ['#c5d9ea', '#8fb0cc', '#1b2c5e', '#a5371b', '#fbf9f3'],
  'Butter': ['#f3dd9b', '#d9b75f', '#3a2117', '#2b4c94', '#fffaf0'],
  'Slip': ['#ecdccb', '#cfae93', '#4a1f14', '#2b4c94', '#fffaf3'],
  'Blush': ['#f2c4bd', '#d99488', '#3b1a24', '#2b4c94', '#fff7f5'],
  'Moss': ['#d4ddc7', '#afbaa3', '#253624', '#a13a1e', '#f8f8f0'],
  'Kiln': ['#1d1917', '#4a3d35', '#f4e3cf', '#ff9a66', '#2b2522']
};
const lettering = {
  'Elegant': 'font-family:soft;font-weight:360',
  'Storybook': 'font-family:book;font-size:min(16vw,23svh)',
  'Loud': 'font-family:fat;font-weight:400;letter-spacing:-.02em;font-size:min(10vw,15svh)',
  'Tall': 'font-family:block;font-weight:800;text-transform:uppercase;letter-spacing:-.01em;font-size:min(17vw,25svh);line-height:.85',
  'Handwritten': 'font-family:pen;font-weight:700;font-size:min(17vw,24svh);line-height:.85',
  'Plain': 'font-family:dm;font-weight:700;letter-spacing:-.06em;font-size:min(12vw,18svh)'
};
const tag = document.head.appendChild(document.createElement('style'));
const now = new URLSearchParams(location.hash.slice(1));
let color = colors[now.get('color')] ? now.get('color') : 'Wheel blue', type = lettering[now.get('type')] ? now.get('type') : 'Elegant';
if (now.has('bare')) document.body.classList.add('bare');
function apply() {
  const names = ['--page', '--ledge', '--ink', '--accent', '--panel'], line = names.map((n, i) => n + ':' + colors[color][i]).join(';');
  tag.textContent = `:root{${line}} .hero h1{${lettering[type]}} h2{${lettering[type].split(';').filter(r => !/size|height/.test(r)).join(';')}}`;
  document.querySelector('#mix-note').textContent = `${color} + ${type}. Colors for style.css: ${line}`;
  document.querySelectorAll('#mix button').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === color || b.dataset.n === type));
}
const add = (box, name, go) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.n = name; b.textContent = name; b.onclick = () => { go(name); apply(); }; document.querySelector(box).append(b); return b; };
Object.keys(colors).forEach(n => { const i = document.createElement('i'); i.style.background = colors[n][0]; add('#mix-colors', n, v => color = v).prepend(i); });
Object.keys(lettering).forEach(n => add('#mix-type', n, v => type = v));
apply();
// This page lives one folder down, so in-page links are handled here.
document.querySelectorAll('a[href^="#"]').forEach(a => a.onclick = e => { e.preventDefault(); document.querySelector(a.getAttribute('href')).scrollIntoView(); });
