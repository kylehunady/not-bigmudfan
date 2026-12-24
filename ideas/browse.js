const main=document.querySelector('main'),$=s=>document.querySelector(s),ig='<a href="https://www.instagram.com/bigmudfan/" target="_blank" rel="noopener">Instagram ↗</a>',ask='<a href="https://forms.gle/RcmBThPvnmqTceUt9" target="_blank" rel="noopener">Commissions ↗</a>';
const idx=studies.findIndex(s=>location.pathname.includes('/'+s+'/'));
document.title=num(idx+1)+' · '+titles[idx]+' — Big Mud Fan';
const url=n=>'../'+studies[(n+studies.length)%studies.length]+'/index.html';

const pick=validChoice(location.hash.slice(1))?location.hash.slice(1):((idx<0?'1':idx+1)+'11');
const pathTo=(page)=>'../'+(page==='home'?studies[parts(pick)[0]-1]:page)+'/index.html#'+pick;
const work='<a href="'+pathTo('work')+'">Work</a>',about='<a href="'+pathTo('about')+'">About</a>',homeLink='<a href="'+pathTo('home')+'">Big Mud Fan</a>',links='<nav>'+work+about+ask+'</nav>';
const review='../index.html#'+pick;
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.target.matches('input,textarea'))return;if(e.key==='Escape'&&self===top)location.href=review;if(e.key==='['||e.key===']'){let n=((idx<0?parts(pick)[0]-1:idx)+(e.key==='['?-1:1)+studies.length)%studies.length;location.href=url(n)+'#'+(n+1)+pick.slice(-2)}});
