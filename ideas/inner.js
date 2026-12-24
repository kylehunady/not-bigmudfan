const gallery=location.pathname.includes('/work/');
const mode=parts(pick)[gallery?1:2];
document.body.className='m'+mode;
document.title=(gallery?'Work':'About')+' · Big Mud Fan';
function displayStudio(data){
const escapeText=value=>String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const items=data.items.filter(x=>x.visible);
const works=items.map(item=>[item.photo,escapeText(item.title),escapeText(item.description)]);
const art=(k,i)=>k.startsWith('data:image/jpeg;base64,')?'<img src="'+escapeText(k)+'" alt="'+works[i][1]+'">':photo(k);
main.innerHTML='<header><b>'+homeLink+'</b><nav>'+(gallery?'<a href="'+pathTo('home')+'">Home</a>'+about:work+'<a href="'+pathTo('home')+'">Home</a>')+ask+'</nav></header>';
if(gallery){
main.innerHTML+=`<section><div class="row"><h1>Selected work</h1><small>Studio studies<br>Sascha Goldsmith</small></div><div class="walls">${works.map(([k,title],i)=>'<button data-i="'+i+'">'+art(k,i)+'<span><small>'+num(i+1)+'</small> '+title+' ↗</span></button>').join('')}</div></section><dialog><button id="close">Close ×</button><div id="piece"></div><div class="row"><button id="prev">← Previous</button><button id="next">Next →</button></div></dialog>`;
if(mode>=4){
const heading=$('section>.row'),grid=$('.walls'),tiles=[...grid.children];
if(mode===4){
heading.innerHTML='<h1>Browse by form</h1><div class="filters"><button>All</button><button>Vessels</button><button>Coasters</button><button>Process</button></div>';
const filters=[...document.querySelectorAll('.filters button')];
filters.forEach((b,i)=>b.hidden=i>0&&!items.some(a=>a.category===i));function filter(k){tiles.forEach((b,i)=>b.hidden=k>0&&items[i].category!==k);filters.forEach((b,i)=>b.ariaPressed=k===i)}
filters.forEach((b,i)=>b.onclick=()=>filter(i));filter(0);
grid.insertAdjacentHTML('afterend','<p>Curious about a piece? '+ask.replace('Commissions','Ask me')+'</p>')
}
if(mode===5){
heading.outerHTML='<div class="door"><div><small>Boston, MA / Big Mud Fan</small><h1>From the<br>studio</h1><p>Follow the making, or ask about a piece of your own.</p><nav>'+ig+ask+'</nav></div>'+photo('pair')+'</div><h2>Explore the work</h2>';
}
if(mode===6){
heading.outerHTML='<div class="guide"><div><small>Commission ideas</small><h1>Start with a shape</h1></div><p>Pick a reference below. In the form, tell me which details you like, the size you have in mind and any colors you love.</p></div>';
grid.replaceChildren(...tiles.filter((b,i)=>items[i].example));$('#piece').setAttribute('aria-live','polite');
grid.insertAdjacentHTML('afterend','<div class="end">'+ask.replace('Commissions','Describe your idea')+'</div>')
}
}
let i=0;function openPiece(j){i=(j+works.length)%works.length;const [k,title,desc]=works[i];$('#piece').innerHTML=art(k,i)+'<aside><small>Studio view / '+num(i+1)+'</small><h2>'+title+'</h2><p>'+desc+'</p>'+ask+'</aside>';if(!$('dialog').open)$('dialog').showModal()}
if(!items.length) $('.walls').textContent='For current studio work, send me a message.';document.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>openPiece(+b.dataset.i));$('#close').onclick=()=>$('dialog').close();function movePiece(delta){const ids=[...document.querySelectorAll('.walls button:not([hidden])')].map(b=>+b.dataset.i);openPiece(ids[(ids.indexOf(i)+delta+ids.length)%ids.length])}$('#prev').onclick=()=>movePiece(-1);$('#next').onclick=()=>movePiece(1);document.addEventListener('keydown',e=>{if($('dialog').open){if(e.key==='ArrowRight')movePiece(1);if(e.key==='ArrowLeft')movePiece(-1)}})
}else if(mode>=4){
const portrait='<img class="portrait" src="../study/profile-'+mode+'.jpg" alt="Sascha Goldsmith">';
const bio='<p>I’m Sascha, a mechanical engineer and ceramic artist in Boston. I make vessels held up, pulled together and sometimes almost pulled apart by sculpted hands.</p>';
const connect='<nav>'+ask+ig+'</nav>';
if(mode===7) main.innerHTML+='<section class="red"><div class="duo"><img src="../study/profile-7.jpg" alt="Me in red light">'+photo('grip')+'</div><div class="layout"><h1>Sascha<br><i>Goldsmith</i></h1><div>'+bio+connect+'</div></div></section>';
if(mode===8) main.innerHTML+='<section class="air"><figure><img src="../study/profile-8.jpg" alt="Me with my arms outstretched against the sky"><h1>Sascha<br>Goldsmith</h1></figure><div class="layout">'+bio+connect+'</div></section>';
if(mode===9) main.innerHTML+='<section class="touch"><figure>'+photo('grip')+'</figure><div><small>Sculptural ceramics / Boston</small><h1>Sascha<br>Goldsmith</h1>'+bio+connect+'</div></section>';
if(mode===4) main.innerHTML+='<article class="profile">'+photo('wheel')+'<div>'+portrait+'<h1>Sascha<br>Goldsmith</h1>'+bio+connect+'</div></article>';
if(mode===5) main.innerHTML+='<section class="sand"><div><small>About me</small><h1>Sascha '+portrait+'<br>Goldsmith</h1><blockquote>“makin weird things out of mud”</blockquote>'+bio+connect+'</div>'+form('bud')+'</section>';
if(mode===6) main.innerHTML+='<section class="signed"><figure>'+photo('pair')+photo('grip')+photo('palms')+'</figure><div class="signature">'+portrait+'<h1>Sascha Goldsmith</h1></div><div class="words">'+bio+connect+'</div></section>';
}else{
main.innerHTML+=`<article>${photo(['wheel','clay','grip'][mode-1])}<div><small>Big Mud Fan &nbsp; / &nbsp; Boston, MA</small><h1>Sascha<br>Goldsmith</h1><p>I’m Sascha, a mechanical engineer and ceramic artist in Boston. In my studio, a hand can be a handle, a pedestal, or the only thing holding two vessels together.</p><h2>Have a piece in mind?</h2><p>Use the commission form to share an idea, or send me a message on Instagram.</p><nav>${ask}${ig}</nav></div></article>`}
main.insertAdjacentHTML('beforeend','<footer>'+homeLink+(gallery?ig:work)+'</footer>');

if(!gallery) document.querySelector('main p').textContent=data.bio;
if(gallery&&mode===5){const lead=document.querySelector('.door img');if(items.length)lead.outerHTML=art(works[0][0],0);else lead.remove()}
}
displayStudio(window.studio);
