/* Build product cards from products.js (same markup as the original design) */
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
Object.entries(PRODUCTS).forEach(([sec,list])=>{
  const g=document.querySelector('#'+sec+' .grid');if(!g)return;
  g.innerHTML=list.map(p=>`<article data-id="${p.id}"><div class="pic"><img src="${p.image}" alt="${p.name}"><button class="heart" aria-label="Save ${p.name}" aria-pressed="false">♡</button></div><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><div class="cardbuy best"><b>${money(p.price)}</b><button class="qa" aria-label="Buy ${p.name} now">Buy now</button></div></article>`).join('');
});
document.addEventListener('click',e=>{const p=e.target.closest('article .pic');if(!p||e.target.closest('.heart'))return;const a=p.closest('article').querySelector('h3 a');if(a)location.href=a.href});
const nav=document.querySelector('nav'),menu=document.getElementById('menu');
menu.onclick=()=>{const o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',o)};
nav.onclick=()=>nav.classList.remove('open');
document.querySelectorAll('#new .grid,#best .grid').forEach(g=>{const first=[...g.children];g.classList.add('scroll');for(let i=0;i<2;i++)first.forEach(c=>g.append(c.cloneNode(true)))});
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('output').textContent='Sign-up isn’t connected yet.'});
const sf=document.getElementById('search'),si=sf.querySelector('input'),so=sf.querySelector('output');
document.querySelector('[aria-label=Search]').onclick=()=>{sf.hidden=!sf.hidden;if(!sf.hidden)si.focus()};
sf.onkeydown=e=>{if(e.key==='Escape')sf.hidden=true};
si.oninput=()=>so.textContent='';
sf.onsubmit=e=>{e.preventDefault();const q=si.value.trim().toLowerCase();if(!q)return;const hit=[...document.querySelectorAll('article')].find(a=>a.querySelector('h3').textContent.toLowerCase().includes(q));if(hit){sf.hidden=true;hit.scrollIntoView({behavior:'smooth',block:'center'})}else so.textContent='No products match “'+si.value.trim()+'”.'};
document.querySelectorAll('#new .arrows,#best .arrows').forEach(box=>{const g=box.closest('section').querySelector('.grid'),w=document.createElement('div'),b=box.firstElementChild;w.style.position='relative';g.before(w);w.append(g,box);
const place=()=>box.style.top=g.querySelector('.pic').offsetHeight/2+'px';place();addEventListener('load',place);addEventListener('resize',place);
b.onclick=()=>{if(g.scrollLeft+g.clientWidth>=g.scrollWidth-5)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:g.clientWidth*.8,behavior:'smooth'})}});
(()=>{const r=document.querySelector('.cats'),set=[...r.children],n=set.length;
set.forEach(c=>r.append(c.cloneNode(true)));[...set].reverse().forEach(c=>r.prepend(c.cloneNode(true)));
const cards=[...r.children],step=()=>cards[1].offsetLeft-cards[0].offsetLeft,pos=c=>c.offsetLeft+c.offsetWidth/2-r.clientWidth/2;
const paint=()=>cards.forEach(c=>{const d=Math.max(-2,Math.min(2,(pos(c)-r.scrollLeft)/step())),a=Math.abs(d),y=a<1?12*(1-a):5*(a-1);c.style.transform=`translateY(${y}%) perspective(900px) rotateY(${-d*14}deg)`});
const go=(c,b)=>r.scrollTo({left:pos(c),behavior:b});let t;
r.onscroll=()=>{requestAnimationFrame(paint);clearTimeout(t);t=setTimeout(()=>{const w=step()*n,m=pos(cards[n]);if(r.scrollLeft<m-step()/2)r.scrollLeft+=w;else if(r.scrollLeft>m+w-step()/2)r.scrollLeft-=w},160)};
const start=()=>{go(cards[n+2],'instant');paint()};r.style.position='relative';start();addEventListener('load',start);addEventListener('resize',paint)})();

/* ---- Shop by the look: tiles, hover/click video, quick view ---- */
(()=>{const row=document.querySelector('.looks'),qv=document.getElementById('qv');
row.innerHTML=LOOKS.map((l,i)=>`<div class="look" data-i="${i}"><div class="vid"><img src="${l.poster}" alt="${l.name}" draggable="false">${l.video?`<video src="${l.video}" muted loop playsinline preload="none"></video>`:''}<span class="play" aria-hidden="true">▶</span>${l.reel?`<a class="ig" href="${l.reel}" target="_blank" rel="noopener" aria-label="Watch ${l.name} on Instagram">↗</a>`:''}</div><button class="pinfo" aria-label="View ${l.name}"><h3>${l.name}</h3><b>${money(l.price)}</b></button></div>`).join('');
const play=v=>{const x=v.querySelector('video');if(!x)return;v.classList.add('on');x.play().catch(()=>{})};
const stop=v=>{const x=v.querySelector('video');v.classList.remove('on');if(x){x.pause();x.currentTime=0}};
const canHover=matchMedia('(hover:hover)').matches;
row.querySelectorAll('.vid').forEach(v=>{
 if(canHover){v.onmouseenter=()=>play(v);v.onmouseleave=()=>stop(v)}
 v.onclick=e=>{if(e.target.closest('.ig'))return;v.classList.contains('on')?stop(v):(row.querySelectorAll('.vid.on').forEach(stop),play(v))}});
row.querySelectorAll('.pinfo').forEach(b=>b.onclick=()=>{const l=LOOKS[b.closest('.look').dataset.i],a=qv.querySelector('a');
 qv.querySelector('img').src=l.image;qv.querySelector('img').alt=l.name;qv.querySelector('h3').textContent=l.name;qv.querySelector('b').textContent=money(l.price);
 a.hidden=!l.reel;a.href=l.reel||'#';qv.showModal()});
qv.querySelector('.qx').onclick=()=>qv.close();qv.onclick=e=>{if(e.target===qv)qv.close()};
let down=0,sx=0,sl=0,moved=0;
row.onmousedown=e=>{down=1;moved=0;sx=e.pageX;sl=row.scrollLeft};
addEventListener('mousemove',e=>{if(!down)return;const d=e.pageX-sx;if(Math.abs(d)>5){moved=1;row.style.scrollSnapType='none';row.style.cursor='grabbing'}if(moved)row.scrollLeft=sl-d});
addEventListener('mouseup',()=>{if(!down)return;down=0;row.style.cursor='';row.style.scrollSnapType=''});
row.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=0}},true);
})();

/* ---- Shop by category: slow automatic drift (pauses only while touching on phones) ---- */
(()=>{const r=document.querySelector('.cats'),cards=[...r.children],n=cards.length/3;
const SPEED=35,pos=c=>c.offsetLeft+c.offsetWidth/2-r.clientWidth/2;
let x=r.scrollLeft,last=x,t0=0,hold=0,vis=true,tm;
const pause=()=>{hold=1;clearTimeout(tm)},resume=()=>{clearTimeout(tm);tm=setTimeout(()=>hold=0,1200)};
r.addEventListener('touchstart',pause,{passive:true});r.addEventListener('touchend',resume,{passive:true});
new IntersectionObserver(e=>vis=e[0].isIntersecting).observe(r);
const tick=t=>{const dt=Math.min(.05,(t-t0)/1000||0);t0=t;
 if(Math.abs(r.scrollLeft-last)>2)x=r.scrollLeft;           /* user/click moved it: follow */
 if(vis&&!hold&&!document.hidden){const step=cards[1].offsetLeft-cards[0].offsetLeft,m=pos(cards[n]),w=step*n;
  x+=SPEED*dt;if(x>=m+w)x-=w;r.scrollLeft=x}
 last=r.scrollLeft;requestAnimationFrame(tick)};
requestAnimationFrame(tick)})();

/* ---- Buy now from the product cards ---- */
document.addEventListener('click',e=>{const b=e.target.closest('.qa');if(b)BAG.buy(b.closest('article').dataset.id,'index.html')});
