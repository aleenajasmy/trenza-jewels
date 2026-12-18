/* Product detail page: reads ?id= from the URL and fills the template from products.js.
   Extra details (sizes, extra photos, copy) live in DETAILS below. */
const money=n=>'₹'+Number(n).toLocaleString('en-IN');
const ALL=Object.values(PRODUCTS).flat();
const DETAILS={
 'pearl-ring-new':{
  gallery:[{src:'images/new-1.webp'},{src:'images/pearl-1.webp',cover:true},{src:'images/pearl-2.webp',cover:true},{src:'images/pearl-3.webp',cover:true}],
  desc:'A domed gold band with a row of small pearls set along its edge. Wear it alone for a quiet shine, or stack it with thin bands for a fuller hand.',
  weight:'4 g each',width:'7 mm',sizes:['5','6','7','8','9'],
  warranty:'Covered for 12 months against manufacturing defects. Keep your order email as proof of purchase.',
  ship:'Free shipping on orders above ₹3,999, and we ship worldwide. Unworn pieces can be returned within 14 days of delivery.',
  details:'Gold-plated brass band with a row of cultured pearls. Handcrafted, nickel free.',
  care:'Take it off before swimming, showering or workouts. Wipe with a soft dry cloth and store it in the pouch.'}
};
const base=ALL.find(p=>p.id===new URLSearchParams(location.search).get('id'))||ALL[0];
const key=base.id==='pearl-ring-new'?'pearl-ring-new':null;
const d=DETAILS[key]||{gallery:[{src:base.image}],desc:'Handcrafted in gold tones and made to wear every day.',warranty:'Covered for 12 months against manufacturing defects.',ship:'Free shipping on orders above ₹3,999, and we ship worldwide. Unworn pieces can be returned within 14 days of delivery.',details:'Handcrafted, nickel free.',care:'Wipe with a soft dry cloth and store it in the pouch.'};
document.title=base.name+' – Lune Jewels';document.getElementById('crumb').textContent=base.name;{const c=document.querySelector('.crumbs a:nth-of-type(2)');if(base.id.endsWith('-best')){c.textContent='Best sellers';c.href='index.html#best'}else if(!base.id.endsWith('-new')){c.textContent='Shop';c.href='collections.html'}}
const $=s=>document.querySelector(s),pd=$('#pd');
const specs=d.weight?`<div class="specs"><span><b>Weight:</b> ${d.weight}</span><span><b>Width:</b> ${d.width}</span></div>`:'';
const sizes=d.sizes?`<div class="opt"><span><b>Ring size:</b> US</span><div class="sizes" role="radiogroup" aria-label="Ring size">${d.sizes.map(s=>`<span><input type="radio" name="size" id="s${s}" value="${s}"><label for="s${s}">${s}</label></span>`).join('')}</div><div class="err" role="alert" id="err"></div></div>`:'';
pd.innerHTML=`<div><div class="gal-main"><img id="main" src="${d.gallery[0].src}" alt="${base.name}"></div>${d.gallery.length>1?`<div class="thumbs">${d.gallery.map((g,i)=>`<button aria-label="Show photo ${i+1}" aria-current="${i==0}" data-i="${i}"><img src="${g.src}" alt="" class="${g.cover?'cover':''}"></button>`).join('')}</div>`:''}</div>
<div class="info"><h1>${base.name}</h1><span class="price">${money(base.price)}</span><p>${d.desc}</p>${specs}
<div class="opt"><span><b>Color:</b></span><div class="swatch"><i></i>Gold</div></div>${sizes}
<div class="qty"><button aria-label="Decrease quantity" id="minus">−</button><output id="q" aria-live="polite">1</output><button aria-label="Increase quantity" id="plus">+</button></div>
<div class="buy"><button class="add" id="buy">Buy now</button><button class="wl" id="add">Add to cart</button></div><div class="msg" id="msg" role="status"></div>
<div class="acc"><details><summary>Warranty</summary><p>${d.warranty}</p></details><details><summary>Shipping &amp; returns</summary><p>${d.ship}</p></details><details><summary>Details</summary><p>${d.details}</p></details><details><summary>Maintenance</summary><p>${d.care}</p></details></div></div>`;
const main=$('#main');
pd.querySelectorAll('.thumbs button').forEach(b=>b.onclick=()=>{const g=d.gallery[b.dataset.i];main.src=g.src;main.className=g.cover?'cover':'';pd.querySelectorAll('.thumbs button').forEach(x=>x.setAttribute('aria-current',x===b))});
let q=1;const qo=$('#q');
$('#minus').onclick=()=>qo.textContent=q=Math.max(1,q-1);$('#plus').onclick=()=>qo.textContent=q=Math.min(10,q+1);
pd.addEventListener('change',e=>{if(e.target.name==='size')$('#err').textContent=''});
$('#add').onclick=()=>{const s=document.querySelector('input[name=size]:checked');if(d.sizes&&!s){$('#err').textContent='Choose a ring size to add this to your cart.';return}
 BAG.add(base.id,q,s?s.value:'');$('#msg').textContent='Added to cart: '+base.name+(s?', size '+s.value:'')+' × '+q+'.'};
$('#buy').onclick=()=>{const s=document.querySelector('input[name=size]:checked');if(d.sizes&&!s){$('#err').textContent='Choose a ring size to buy this.';return}
try{localStorage.setItem('lune-buy',JSON.stringify({back:'product.html?id='+base.id,items:[{id:base.id,q,size:s?s.value:''}]}))}catch(e){}const a=document.createElement('a');a.href='checkout.html';document.body.append(a);a.click()};
/* related products: everything except this product (and its duplicate in another section) */
const seen=new Set([base.name]),rel=ALL.filter(p=>!seen.has(p.name)&&seen.add(p.name)).slice(0,4);
$('#rel .grid').innerHTML=rel.map(p=>`<article><a class="pic" href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><b>${money(p.price)}</b></article>`).join('');
/* header search + newsletter */
const sf=$('#search'),si=sf.querySelector('input'),so=sf.querySelector('output');
$('[aria-label=Search]').onclick=()=>{sf.hidden=!sf.hidden;if(!sf.hidden)si.focus()};sf.onkeydown=e=>{if(e.key==='Escape')sf.hidden=true};si.oninput=()=>so.textContent='';
sf.onsubmit=e=>{e.preventDefault();const t=si.value.trim().toLowerCase();if(!t)return;const h=ALL.find(p=>p.name.toLowerCase().includes(t));if(h)location.href='product.html?id='+h.id;else so.textContent='No products match “'+si.value.trim()+'”.'};
document.querySelectorAll('footer form').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('output').textContent='Sign-up isn’t connected yet.'});
