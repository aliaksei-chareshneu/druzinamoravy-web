(function(){
var page=(location.pathname.split('/').pop()||'index.html');
var art={'index.html':'hero-spilberk','treninky.html':'training','hodnosti.html':'ranks','prochazky.html':'hike-babi-lom','prochazky-vylety-brno.html':'hike-babi-lom','zapojeni.html':'hall-spilberk','komunita-brno.html':'hall-spilberk'};
var a=art[page]||'hall-spilberk';
document.body.classList.add('dm-page-'+page.replace(/\.html$/,''));
document.body.style.setProperty('--dm-art','url("assets/'+a+'.svg")');
/* Inline concept art -> page background; caption stays (ui.css). */
document.querySelectorAll('img[src*="training.svg"],img[src*="ranks.svg"],img[src*="hike-babi-lom.svg"],img[src*="hall-spilberk.svg"],img[src*="hero-spilberk.svg"]').forEach(function(im){var f=im.closest('figure')||im;f.classList.add('dm-inline-art');});
var header=document.querySelector('header');if(!header)return;
var stored=null;try{stored=localStorage.getItem('dm-lang');}catch(e){}
var cur=new URLSearchParams(location.search).get('lang')||stored||'cs';
if(!['cs','en','ru','uk'].includes(cur))cur='cs';
try{localStorage.setItem('dm-lang',cur);}catch(e){}
var tools=document.createElement('span');tools.className='dm-tools';
var sel=document.createElement('select');sel.className='dm-lang';sel.setAttribute('aria-label','Language / Jazyk');
[['cs','CZ'],['en','EN'],['ru','RU'],['uk','UA']].forEach(function(o){var op=document.createElement('option');op.value=o[0];op.textContent=o[1];sel.appendChild(op);});
sel.value=cur;
sel.onchange=function(){try{localStorage.setItem('dm-lang',sel.value);}catch(e){}var u=new URL(location.href);u.searchParams.set('lang',sel.value);location.href=u;};
var burger=document.createElement('button');burger.className='dm-burger';burger.type='button';burger.textContent='☰';
burger.setAttribute('aria-label','Menu');burger.setAttribute('aria-expanded','false');
var nav=header.querySelector('nav');if(nav){if(!nav.id)nav.id='dm-nav';burger.setAttribute('aria-controls',nav.id);}
burger.addEventListener('click',function(ev){ev.preventDefault();ev.stopPropagation();
 var open=header.classList.toggle('dm-open');burger.setAttribute('aria-expanded',open?'true':'false');});
document.addEventListener('keydown',function(ev){if(ev.key==='Escape'){header.classList.remove('dm-open');
 burger.setAttribute('aria-expanded','false');}});
header.querySelectorAll('nav a').forEach(function(link){link.addEventListener('click',function(){header.classList.remove('dm-open');burger.setAttribute('aria-expanded','false');});});
tools.appendChild(sel);tools.appendChild(burger);header.appendChild(tools);
})();
