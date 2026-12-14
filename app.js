/* Feshii Christmas shop: cart, checkout and decorations */
{
/* ---------- SHOPIFY SETTINGS: fill these in after creating products in Shopify ---------- */
const SHOP = {
  domain: "kebkyd-td.myshopify.com",
  variants: {            // Shopify variant ID for each cake
    rum: "68322604581094", brandy: "68322604646630", coco: "68322605007078", abc: "68322605039846"
  }
};
const WA = "919752490044";

/* Each cake needs egg:true (contains egg -> non-veg mark) or egg:false (eggless -> veg mark).
   The FSSAI mark on the photo and in the cart is drawn from this automatically.
   grams = weight of one cake for the price shown (shown on the card, in the cart and in WhatsApp orders). */
const P = [
  {id:"rum", grams:500, name:"Feshii Plum Cake with Rum", mrp:925, price:850, imgs:4, alt:"plum cake with rum",
   d:"Our classic Christmas plum cake with rum-soaked dried fruit, crowned with almond and pistachio slivers.", note:"Contains rum-soaked fruit.", egg:true},
  {id:"brandy", grams:500, name:"Feshii Plum Cake with Brandy", mrp:960, price:875, imgs:4, alt:"plum cake with brandy",
   d:"A rich, dark plum cake with brandy-soaked fruit, topped with whole roasted cashews.", note:"Contains brandy-soaked fruit.", egg:true},
  {id:"coco", grams:500, name:"Feshii Plum Cake with Coco", mrp:950, price:860, imgs:2, alt:"cocoa plum cake in a Christmas tin",
   d:"Deep cocoa plum cake studded with berries and cashews, packed in a Merry Christmas gift tin.", note:"Comes in a gift tin, ready to give.", egg:true},
  {id:"abc", grams:500, name:"Feshii ABC Cake", mrp:720, price:650, imgs:4, alt:"ABC cake",
   d:"Soft, moist apple, beetroot and carrot cake, golden outside and dotted with fruit inside.", note:"A lighter tea-time cake for the family.", egg:true}
];
const $=s=>document.querySelector(s);
const wt=p=>p.grams?(p.grams>=1000?`${p.grams/1000} kg`:`${p.grams} g`):"";
/* FSSAI food marks: veg = green square + dot, non-veg = brown square + triangle */
const fssai=egg=>`<svg class="fssai" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><rect x="1" y="1" width="18" height="18" rx="2" fill="#fff" stroke="${egg?"#7a3b12":"#178a3a"}" stroke-width="2"/>${egg?`<path d="M10 4.5 15.5 14.5h-11z" fill="#7a3b12"/>`:`<circle cx="10" cy="10" r="4.6" fill="#178a3a"/>`}</svg>`;
const diet=p=>p.egg===true?{cls:"nv",mark:fssai(true),label:"Contains egg"}:p.egg===false?{cls:"v",mark:fssai(false),label:"Eggless"}:null;
P.filter(p=>!diet(p)).forEach(p=>console.warn(`Feshii: set egg:true or egg:false for "${p.name}" to show its veg/non-veg mark`));
const inr=n=>"₹"+n.toLocaleString("en-IN");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* fairy lights */
const L=$("#lights");const cols=["#ff4d6d","#ffb703","#2ec4b6","#7a5cff","#ff8fab","#3a86ff","#80ed99"];
const drawLights=()=>{const W=L.clientWidth||1200,n=Math.max(8,Math.round(W/46));let s=`<path d="M0 6 ${Array.from({length:n},(_,i)=>`Q ${(i+.5)*W/n} 22 ${(i+1)*W/n} 6`).join(" ")}" fill="none" stroke="#5b6b4f" stroke-width="1.5"/>`;
  for(let i=0;i<n;i++){const x=(i+.5)*W/n,c=cols[i%cols.length];s+=`<g class="bulb" style="animation-delay:${(i%5)*.35}s"><rect x="${x-3}" y="12" width="6" height="5" rx="1" fill="#6b705c"/><ellipse cx="${x}" cy="24" rx="5.5" ry="8" fill="${c}"/><ellipse cx="${x-1.8}" cy="21" rx="1.6" ry="3" fill="#fff" opacity=".7"/></g>`}
  L.setAttribute("viewBox",`0 0 ${W} 34`);L.innerHTML=s};
const lro=new ResizeObserver(drawLights);lro.observe(L);

/* products */
$("#grid").innerHTML=P.map(p=>`
<article class="card glass" data-id="${p.id}">
  <div class="gal">
    <span class="tag">Save ${inr(p.mrp-p.price)}</span>${diet(p)?`<span class="diet ${diet(p).cls}">${diet(p).mark}<span>${diet(p).label}</span></span>`:""}
    <div class="slides" tabindex="0" aria-label="${esc(p.name)} photos">${Array.from({length:p.imgs},(_,i)=>`<img src="images/products/${p.id}-${i+1}.jpg" alt="${esc(p.alt)}, photo ${i+1}" loading="lazy">`).join("")}</div>
    <div class="arrows"><button data-dir="-1" aria-label="Previous photo">‹</button><button data-dir="1" aria-label="Next photo">›</button></div>
  </div>
  <div class="dots">${Array.from({length:p.imgs},(_,i)=>`<span class="${i?"":"on"}"></span>`).join("")}</div>
  <h3>${esc(p.name)}</h3>
  <p class="d">${esc(p.d)}</p>
  <div class="price"><b>${inr(p.price)}</b>${wt(p)?`<span class="wt">/ ${wt(p)}</span>`:""}<s>MRP ${inr(p.mrp)}</s><em>${Math.round((1-p.price/p.mrp)*100)}% off</em><small class="dx">+ delivery charges extra</small></div>
  <div class="buy"><div class="qty"><button data-q="-1" aria-label="Less">−</button><output>1</output><button data-q="1" aria-label="More">+</button></div><button class="btn btn-red add">Add to cart</button></div>
  <p class="note">${esc(p.note)}</p>
</article>`).join("");

document.querySelectorAll(".card").forEach(c=>{
  const sl=c.querySelector(".slides"),dots=[...c.querySelectorAll(".dots span")],o=c.querySelector("output");
  const go=d=>{const i=Math.round(sl.scrollLeft/sl.clientWidth)+d;sl.scrollTo({left:Math.max(0,Math.min(dots.length-1,i))*sl.clientWidth,behavior:"smooth"})};
  c.querySelectorAll(".arrows button").forEach(b=>b.onclick=()=>go(+b.dataset.dir));
  sl.addEventListener("keydown",e=>{if(e.key==="ArrowRight")go(1);if(e.key==="ArrowLeft")go(-1)});
  sl.addEventListener("scroll",()=>{const i=Math.round(sl.scrollLeft/sl.clientWidth);dots.forEach((d,k)=>d.classList.toggle("on",k===i))},{passive:true});
  c.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{o.value=Math.max(1,Math.min(MAXQ,+o.value+ +b.dataset.q))});
  c.querySelector(".add").onclick=()=>{add(c.dataset.id,+o.value);o.value=1};
});

/* cart */
const MAXQ=10; /* most cakes allowed in one order, all cakes together */
const LIMIT_MSG=`Up to ${MAXQ} cakes per order. Message us on WhatsApp for bigger orders`;
const byId=id=>P.find(p=>p.id===id);
const count=c=>Object.values(c).reduce((s,q)=>s+q,0);
/* keep only cakes we still sell, whole-number quantities, and at most MAXQ cakes in total (a saved cart may be from an older visit) */
const clean=c=>{let left=MAXQ;return Object.fromEntries(Object.entries(c&&typeof c==="object"?c:{})
  .filter(([id,q])=>byId(id)&&Number.isInteger(q)&&q>0)
  .map(([id,q])=>{const k=Math.min(q,left);left-=k;return[id,k]}).filter(([,q])=>q>0))};
let cart={};try{cart=clean(JSON.parse(localStorage.getItem("feshiiCart")||"{}"))}catch(e){}
const save=()=>{try{localStorage.setItem("feshiiCart",JSON.stringify(cart))}catch(e){}};
const toast=t=>{const el=$("#toast");el.textContent=t;el.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("on"),1800)};
function add(id,q){const take=Math.min(q,MAXQ-count(cart));
  if(take<=0){toast(LIMIT_MSG);return}
  cart[id]=(cart[id]||0)+take;save();render();
  toast(take<q?`Added ${take}. ${LIMIT_MSG}`:`${byId(id).name} added`)}
function waText(){const lines=Object.entries(cart).map(([id,q])=>`• ${byId(id).name}${wt(byId(id))?` (${wt(byId(id))})`:""} × ${q} = ${inr(byId(id).price*q)}`);
  const t=lines.length?`Hello Feshii! I'd like to order:\n${lines.join("\n")}\nSubtotal: ${inr(sum())} (delivery charges extra)\n\nMy delivery address:`:"Hello Feshii! I'd like to order a Christmas cake.";
  return `https://wa.me/${WA}?text=${encodeURIComponent(t)}`}
const sum=()=>Object.entries(cart).reduce((s,[id,q])=>s+byId(id).price*q,0);
function render(){
  const e=Object.entries(cart).filter(([id,q])=>byId(id)&&q>0);
  $("#count").textContent=e.reduce((s,[,q])=>s+q,0);
  $("#items").innerHTML=e.length?e.map(([id,q])=>{const p=byId(id);return`<div class="item"><img src="images/products/${id}-1.jpg" alt=""><div><b>${diet(p)?`<span class="dm" title="${diet(p).label}" aria-label="${diet(p).label}" role="img">${diet(p).mark}</span>`:""}${esc(p.name)}</b><small>${inr(p.price)} each${wt(p)?` · ${wt(p)}`:""}</small></div><div class="qty"><button data-id="${id}" data-d="-1" aria-label="Less">−</button><output>${q}</output><button data-id="${id}" data-d="1" aria-label="More">+</button></div></div>`}).join(""):`<p class="empty">Your cart is empty.<br>Pick a Christmas cake to begin.</p>`;
  $("#foot").style.display=e.length?"":"none";
  $("#total").textContent=inr(sum());
  document.querySelectorAll("#waHero,#waVisit,#waCart,#waModal").forEach(a=>a.href=waText());
}
$("#items").onclick=ev=>{const b=ev.target.closest("button[data-id]");if(!b)return;const d=+b.dataset.d;if(d>0&&count(cart)>=MAXQ){toast(LIMIT_MSG);return}cart[b.dataset.id]=Math.max(0,(cart[b.dataset.id]||0)+d);if(!cart[b.dataset.id])delete cart[b.dataset.id];save();render()};
const open=on=>{$("#drawer").classList.toggle("on",on);$("#scrim").classList.toggle("on",on);$("#drawer").setAttribute("aria-hidden",!on)};
$("#openCart").onclick=()=>open(true);$("#closeCart").onclick=()=>open(false);
$("#scrim").onclick=()=>{open(false);$("#modal").classList.remove("on")};
$("#mOk").onclick=()=>{$("#modal").classList.remove("on");$("#scrim").classList.remove("on")};
document.addEventListener("keydown",e=>{if(e.key==="Escape"){open(false);$("#modal").classList.remove("on")}});
/* Checkout: Shopify cart permalink → Shopify's own secure checkout */
$("#checkout").onclick=()=>{
  if(count(cart)>MAXQ){toast(LIMIT_MSG);return}
  const e=Object.entries(cart);const ready=SHOP.domain&&e.every(([id])=>SHOP.variants[id]);
  if(ready){location.href=`https://${SHOP.domain}/cart/${e.map(([id,q])=>`${SHOP.variants[id]}:${q}`).join(",")}`}
  else{open(false);$("#modal").classList.add("on");$("#scrim").classList.add("on")}
};

/* safety list */
const tick=`<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#dff6ea"/><path d="M7 12.5l3.2 3L17 9" fill="none" stroke="#1d8a5a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
$("#safeList").innerHTML=["Only name, phone number and delivery address are asked for","Payments by UPI, cards and net banking through Shopify's PCI-DSS certified checkout","HTTPS padlock on every page, with no passwords or accounts needed to order","Your phone number is shared only with our delivery partner, for your delivery"].map(t=>`<li>${tick}<span>${t}</span></li>`).join("");

render();

/* gentle snowfall */
const cv=$("#snow"),cx=cv.getContext("2d");let fl=[];
const rs=()=>{cv.width=innerWidth;cv.height=innerHeight;fl=Array.from({length:Math.min(70,Math.round(innerWidth/18))},(_,i)=>({c:["rgba(255,120,150,.55)","rgba(120,170,255,.55)","rgba(140,220,180,.6)","rgba(190,160,255,.55)","rgba(255,200,110,.6)"][i%5],x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*2.6,s:.3+Math.random()*.8,w:Math.random()*6}))};
rs();addEventListener("resize",rs);
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const tickSnow=()=>{cx.clearRect(0,0,cv.width,cv.height);for(const f of fl){f.y+=f.s;f.w+=.01;f.x+=Math.sin(f.w)*.4;if(f.y>cv.height){f.y=-5;f.x=Math.random()*cv.width}cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fillStyle=f.c;cx.fill()}if(!still)requestAnimationFrame(tickSnow)};
tickSnow();
}
