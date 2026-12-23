/* ============================================================
   ZD Global — shared logic
   Cart · Currency · Scroll-reveal · Marquee · 360 viewer · WhatsApp
   ============================================================ */
const CUR_KEY="nl_currency", CART_KEY="nl_cart", REF_KEY="nl_ref";

/* ---------- Currency ---------- */
function getCurrency(){return localStorage.getItem(CUR_KEY)||STORE.baseCurrency;}
function setCurrency(c){localStorage.setItem(CUR_KEY,c);location.reload();}
function money(usd){const c=getCurrency();const v=usd*(STORE.rates[c]||1);if(c==='PKR')return STORE.symbols.PKR+Math.round(v).toLocaleString('en-US');return STORE.symbols[c]+v.toFixed(usd%1===0?0:2);}
function mPKR(usd){return STORE.symbols.PKR+Math.round(usd*STORE.rates.PKR).toLocaleString('en-US');}
function cartHasPakOnly(){return getCart().some(i=>{const p=PRODUCTS.find(p=>p.id===i.id);return p&&p.pakistanOnly;});}
function cartHasMixedPak(){const cart=getCart();let pak=false,other=false;for(const i of cart){const p=PRODUCTS.find(p=>p.id===i.id);if(p&&p.pakistanOnly)pak=true;else other=true;}return pak&&other;}
function thumbInner(p){
  if(p && p.image && (p.image.indexOf("/")>-1 || p.image.indexOf("http")>-1))
    return `<img src="${p.image}" alt="${p.name}" style="max-width:82%;max-height:82%;object-fit:contain;filter:drop-shadow(0 8px 16px rgba(0,0,0,.12))">`;
  return `<span class="emoji">${p?p.image:""}</span>`;
}
function moneyWS(usd){const c=getCurrency();return STORE.symbols[c]+(usd*(STORE.rates[c]||1)).toFixed(usd%1===0?0:2)+" /pc";}

/* ---------- Cart ---------- */
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||[];}catch{return[];}}
function saveCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));}
function cartCount(){return getCart().reduce((n,i)=>n+i.qty,0);}
function addToCart(item){
  const cart=getCart();
  const key=item.id+"|"+(item.size||"")+"|"+(item.color||"")+"|"+(item.mode||"retail");
  const f=cart.find(i=>i.key===key);
  if(f)f.qty+=item.qty||1; else cart.push({...item,key,qty:item.qty||1});
  saveCart(cart);renderCartCount();toast("Added to cart ✓");
}
function changeQty(key,d){
  const cart=getCart();const it=cart.find(i=>i.key===key);if(!it)return;
  const min=it.mode==="wholesale"?(PRODUCTS.find(p=>p.id===it.id)?.minWholesale||STORE.wholesaleMin):1;
  if(it.qty+d<min){toast(`Minimum ${min} pieces for wholesale. Use Remove to delete.`);return;}
  it.qty+=d;
  saveCart(cart);if(typeof renderCart==="function")renderCart();renderCartCount();
}
function removeItem(key){saveCart(getCart().filter(i=>i.key!==key));if(typeof renderCart==="function")renderCart();renderCartCount();}
function cartSubtotal(){return getCart().reduce((s,i)=>s+i.price*i.qty,0);}
function renderCartCount(){const el=document.getElementById("cartCount");if(el){const n=cartCount();el.style.display=n?"grid":"none";el.textContent=n;}}

/* ---------- Toast ---------- */
function toast(msg){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t);}t.textContent=msg;t.classList.add("show");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("show"),1700);}

/* ---------- Header / Footer ---------- */
function injectHeader(){
  const el=document.getElementById("siteHeader");if(!el)return;
  el.innerHTML=`<a class="sale-strip" href="products.html?category=pakistan-only" aria-label="Big sale — up to 60% off — shop the Pakistan Only collection"><span class="sale-strip-track"><span class="sale-strip-text">BIG SALE ✳ UP TO 60% OFF ✳ HOODIES &amp; SWEATSHIRT <s>Rs 3,200</s> → RS 1,499 ✳ 🇵🇰 PAKISTAN ONLY ✳ RS 280 DELIVERY ANYWHERE IN PAKISTAN ✳&nbsp;</span><span class="sale-strip-text" aria-hidden="true">BIG SALE ✳ UP TO 60% OFF ✳ HOODIES &amp; SWEATSHIRT <s>Rs 3,200</s> → RS 1,499 ✳ 🇵🇰 PAKISTAN ONLY ✳ RS 280 DELIVERY ANYWHERE IN PAKISTAN ✳&nbsp;</span></span></a><div class="container nav">
    <a href="index.html" class="logo brand-logo" aria-label="ZD Global home"><span class="brand-image"><svg class="brand-draw-symbol" viewBox="0 0 390 310" aria-hidden="true" focusable="false">
      <defs><mask id="brand-line-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="390" height="310">
        <path class="brand-trace trace-d" pathLength="1" d="M35 90 H285 C370 90 370 215 285 215 H30 M75 90 V215" />
        <path class="brand-trace trace-z" pathLength="1" d="M75 50 V30 H265 L75 275 H268 V250" />
        <circle class="brand-star-reveal" cx="265" cy="154" r="28" />
      </mask></defs>
      <image href="assets/img/branding/zd-logo-symbol.png" width="390" height="310" mask="url(#brand-line-mask)" />
      <image class="brand-symbol-finish" href="assets/img/branding/zd-logo-symbol.png" width="390" height="310" />
    </svg><img class="brand-image-wordmark" src="assets/img/branding/zd-logo-wordmark-clothing.png" alt=""></span></a>
    <nav class="nav-links" id="siteNavigation" aria-label="Main navigation">
      <a href="products.html">Shop</a>
      <a href="wholesale.html">Wholesale</a>
      <a href="reseller.html">Sell With Us</a>
      <a href="request.html">Request Item</a>
      <a href="about.html">About</a>
    </nav>
    <div class="spacer"></div>
    <select class="curr-select" onchange="setCurrency(this.value)" title="Currency" aria-label="Currency">
      ${Object.keys(STORE.rates).map(c=>`<option value="${c}" ${c===getCurrency()?"selected":""}>${c}</option>`).join("")}
    </select>
    <a class="icon-btn" href="cart.html" title="Cart" aria-label="Shopping cart"><svg class="cart-svg" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 5h2l2.1 11.2a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 2-1.5L20 9H7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 22h.01M16 22h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg> <span id="cartCount" class="cart-count" style="display:none">0</span></a>
    <button class="mobile-menu-toggle" type="button" aria-label="Open menu" aria-controls="siteNavigation" aria-expanded="false">☰</button>
  </div>`;
  const toggle=el.querySelector('.mobile-menu-toggle'), nav=el.querySelector('#siteNavigation');
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');nav.classList.toggle('mobile-open',open);});
  document.addEventListener('click',event=>{if(!nav.classList.contains('mobile-open')||el.contains(event.target))return;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');nav.classList.remove('mobile-open');});
  document.addEventListener('keydown',event=>{if(event.key!=='Escape'||!nav.classList.contains('mobile-open'))return;toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open menu');nav.classList.remove('mobile-open');toggle.focus();});
}
function injectFooter(){
  const el=document.getElementById("siteFooter");if(!el)return;
  el.innerHTML=`<div class="container"><div class="foot-grid">
    <div><div class="logo" style="color:#fff">ZD <span style="color:var(--brand)">GLOBAL</span></div>
      <p style="margin:12px 0;max-width:300px;font-size:14px">${STORE.tagline}. Based in the UAE, reaching wardrobes worldwide.</p>
      <p class="foot-sale"><a href="products.html?category=pakistan-only">✳ BIG SALE — up to 60% off · sale items ship 🇵🇰 anywhere in Pakistan for Rs 280 ↗</a></p>
      <p class="footer-contact"><a class="footer-contact-link" href="mailto:${STORE.email}">Email: ${STORE.email}</a><br><a class="footer-contact-link" href="${STORE.waLink()}" target="_blank" rel="noopener">WhatsApp: +${STORE.whatsapp}</a><br><a class="footer-contact-link" href="https://wa.me/${STORE.whatsappSecond}" target="_blank" rel="noopener">WhatsApp: +${STORE.whatsappSecond}</a></p></div>
    <div><h4>Shop</h4><a href="products.html">All Products</a><a href="wholesale.html">Wholesale / Bulk</a><a href="products.html">T-Shirts</a><a href="products.html">Trousers</a></div>
    <div><h4>Partner</h4><a href="reseller.html">Sell With Us</a><a href="request.html">Request an Item</a><a href="about.html">Size Guide</a><a href="about.html">FAQ</a></div>
    <div><h4>Company</h4><a href="about.html">About Us</a><a href="about.html#delivery">Delivery Information</a><a href="about.html">Returns</a><a href="about.html">Contact</a></div>
  </div>
  <div class="foot-bottom">© ${new Date().getFullYear()} ZD Global. All rights reserved. Based in the UAE.</div></div>`;
}

/* ---------- WhatsApp order ---------- */
function waOrderText(){
  const cart=getCart();if(!cart.length)return "Hello ZD Global, I'd like to place an order.";
  const pak=cartHasPakOnly();
  let lines="Hello ZD Global, I'd like to place this order:%0A";
  for(const i of cart){lines+=`%0A- ${i.qty}x ${i.name}${i.size?(" ("+i.size+")"):""}${i.color?(" | "+i.color):""}`;}
  if(pak){
    lines+=`%0A*Subtotal:* ${mPKR(cartSubtotal())}%0A*Pakistan delivery (Rs 280):* Rs 280%0A*Total:* ${mPKR(cartSubtotal()+STORE.pkrDelivery)}%0A%0AThese items are sold and delivered within Pakistan only. Delivery is Rs 280 anywhere in Pakistan; we confirm on WhatsApp and dispatch after confirmation.%0A%0AName:%0APhone:%0APakistan delivery address:%0ADestination country: Pakistan`;
  }else{
    lines+=`%0A*Subtotal:* ${money(cartSubtotal())}%0A*UAE delivery (30 AED):* ${money(STORE.uaeDelivery)}%0A*Total (excluding onward cargo):* ${money(cartSubtotal()+STORE.uaeDelivery)}%0A%0AFor destinations outside the UAE, my UAE cargo agent handles onward delivery and I pay their cargo charges separately.%0A%0AName:%0APhone:%0AUAE delivery address or cargo agent details:%0ADestination country:`;
  }
  return lines;
}
function checkoutWhatsApp(){if(cartHasMixedPak()){toast("Pakistan Only items can\u2019t be combined with other products. Please order them separately (Pakistan delivery Rs 280).");return;}if(getCart().some(i=>i.mode==="wholesale" && i.qty<(PRODUCTS.find(p=>p.id===i.id)?.minWholesale||STORE.wholesaleMin))){toast("Wholesale orders require at least 10 pieces per item");return;}location.href=STORE.waLink()+"?text="+waOrderText();}

/* ---------- Scroll reveal ---------- */
function initReveal(){
  const els=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("in"));return;}
  const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}});},{threshold:.12});
  els.forEach(e=>io.observe(e));
}

/* ---------- Marquee builder ---------- */
function buildMarquee(){
  const el=document.getElementById("marquee");if(!el)return;
  const items=[...PRODUCTS,...PRODUCTS]; // duplicate for seamless loop
  el.innerHTML=items.map(p=>`<div class="mq-item" style="background:${p.imageBg}">${p.image}<small>${p.name}</small></div>`).join("");
}

/* ---------- 360 viewer (drag to rotate) ---------- */
(function(){
  let dragging=false,startX=0,frame=0;
  const framesNow=()=>window._FRAMES_||[];
  const spinNow=()=>{const v=document.getElementById("viewer");return v?v.querySelector(".spin"):null;};
  const apply=d=>{const frames=framesNow();if(!frames.length)return;const spin=spinNow();if(!spin)return;frame=(frame+d)%frames.length;if(frame<0)frame+=frames.length;spin.style.backgroundImage=`url(${frames[frame]})`;};
  window.addEventListener("mousedown",e=>{const v=document.getElementById("viewer");if(v&&v.contains(e.target)){dragging=true;startX=e.clientX;frame=0;}});
  window.addEventListener("mouseup",()=>dragging=false);
  window.addEventListener("mousemove",e=>{if(!dragging)return;const dx=e.clientX-startX;if(Math.abs(dx)<8)return;const steps=Math.trunc(dx/8);startX+=steps*8;apply(steps);});
  window.addEventListener("touchstart",e=>{const v=document.getElementById("viewer");if(v&&v.contains(e.target)){dragging=true;startX=e.touches[0].clientX;frame=0;}},{passive:true});
  window.addEventListener("touchend",()=>dragging=false);
  window.addEventListener("touchmove",e=>{if(!dragging)return;const dx=e.touches[0].clientX-startX;if(Math.abs(dx)<8)return;const steps=Math.trunc(dx/8);startX+=steps*8;apply(steps);},{passive:true});
})();
function init360(){}

/* ---------- Reseller referral ---------- */
function getRef(){return localStorage.getItem(REF_KEY)||"";}
function setRef(code){localStorage.setItem(REF_KEY,code);}
function genRefCode(){return "NL"+Math.random().toString(36).slice(2,8).toUpperCase();}

document.addEventListener("DOMContentLoaded",()=>{injectHeader();injectFooter();renderCartCount();initReveal();buildMarquee();init360();
  // capture ?ref= from URL for reseller attribution
  const r=new URLSearchParams(location.search).get("ref");if(r)setRef(r);
});
