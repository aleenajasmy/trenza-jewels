/* Wishlist: saved in the browser and shared by every page. WL.get() returns the saved product ids. */
const WL={get(){let a=[];try{a=JSON.parse(localStorage.getItem('lune-wish'))||[]}catch(e){}return a.filter(id=>Object.values(PRODUCTS).flat().some(p=>p.id===id))},
has(id){return WL.get().includes(id)},
toggle(id){const a=WL.get(),i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);try{localStorage.setItem('lune-wish',JSON.stringify(a))}catch(e){}WL.ui();return i<0},
ui(){const a=WL.get(),n=document.getElementById('wish');if(n)n.textContent=a.length||'';
 document.querySelectorAll('article[data-id] .heart').forEach(h=>{const on=a.includes(h.closest('article').dataset.id);h.textContent=on?'♥':'♡';h.setAttribute('aria-pressed',on)})}};
document.addEventListener('click',e=>{const h=e.target.closest('.heart');if(h){WL.toggle(h.closest('article').dataset.id);if(window.drawWL)drawWL()}});
WL.ui();
