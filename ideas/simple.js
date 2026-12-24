// Fills the gallery on the simple layouts. Add or remove a photo here.
const pieces = [['pair', 'Two hand-held vessels'], ['bridge', 'Two hands joining stacked vessels'], ['cradle', 'A pot held by a palm'], ['palms', 'Clay hand coasters'], ['grip', 'Clay knuckles, close up'], ['stack', 'A stacked vessel on the wheel']];
const grid = document.querySelector('.grid');
if (grid) grid.innerHTML = pieces.map(([file, alt]) => `<a href="study/${file}.jpg"><img src="study/${file}.jpg" alt="${alt}"></a>`).join('');
document.querySelectorAll('main > button').forEach(b => b.onclick = () => b.classList.toggle('up'));
