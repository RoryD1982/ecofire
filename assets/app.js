/* Ecofire concept: shared header, footer, cart and quote basket */
const ICON = {
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',
  quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  caret: '<svg class="caret" viewBox="0 0 10 10"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 22c4 0 7-2.7 7-6.8 0-4.5-4-6.7-4.6-11.2C11.8 6 10 8.6 10 11c-1.3-.7-2-2-2.2-3.4C6.2 9 5 11.4 5 14.2 5 18.6 8 22 12 22z"/></svg>',
  tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L22 13.6 13.6 22l-2.3-2.3a4 4 0 0 0-5-5L4 12.4 12.4 4z"/></svg>',
  card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
  store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18M9 20v-6h6v6"/></svg>'
};

const R = n => 'R' + Math.round(n).toLocaleString('en-ZA').replace(/,/g, ' ').replace(/ /g, ' ');
const byId = id => PRODUCTS.find(p => p.id === id);
const qs = new URLSearchParams(location.search);

/* storage (wrapped: some browsers block it) */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (e) { return mem[k] || []; } },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const mem = {};
let cart = store.get('ef_cart');   // [{id, qty}]
let quote = store.get('ef_quote'); // [id]

function navHTML() {
  const megas = CATEGORIES.map(c => `
    <div class="ni"><a href="shop.html?cat=${c.id}">${c.name}${c.subs.length ? ICON.caret : ''}</a>
      ${c.subs.length ? `<div class="mega"><div class="mega-in"><ul>
        ${c.subs.map(s => `<li><a href="shop.html?cat=${c.id}&sub=${s[0]}">${s[1]}</a></li>`).join('')}
        <li><a class="all" href="shop.html?cat=${c.id}">Shop all ${c.name.toLowerCase()} →</a></li></ul>
        <a class="mega-card" href="shop.html?cat=${c.id}"><img src="${c.img}" alt=""><span>${c.blurb}</span></a></div></div>` : ''}
    </div>`).join('');
  return `
  <div class="concept">Design concept for client approval · Nines Media · not the live site</div>
  <div class="topbar"><div class="wrap">
    <div class="tb-left"><span><span class="dot"></span>New showroom open at Fourways Crossing</span><span class="hide-m">Expert advice · Installation · Financing</span></div>
    <a href="${STORE.tel}"><b>${STORE.phone}</b></a>
  </div></div>
  <header class="hdr"><div class="wrap">
    <button class="icon-btn burger" aria-label="Menu" data-open="mnav">${ICON.menu}</button>
    <a class="logo" href="index.html"><img src="assets/img/logo-dark.png" alt="Ecofire"></a>
    <nav class="nav">
      ${megas}
      <div class="ni"><a href="shop.html?cat=specials">Specials</a></div>
      <div class="ni"><a href="catalogues.html">Catalogues</a></div>
      <div class="ni"><a href="showroom.html">Visit us</a></div>
    </nav>
    <div class="hdr-act">
      <a class="icon-btn hide-s" href="shop.html" aria-label="Search">${ICON.search}</a>
      <button class="icon-btn" aria-label="Quote list" data-open="qdrawer">${ICON.quote}<span class="badge" id="qbadge">0</span></button>
      <button class="icon-btn" aria-label="Cart" data-open="cdrawer">${ICON.cart}<span class="badge" id="cbadge">0</span></button>
      <a class="btn btn-ember btn-sm hide-s" href="quote.html">Get a quote</a>
    </div>
  </div></header>
  <nav class="mnav" id="mnav">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><img src="assets/img/logo-dark.png" alt="Ecofire" style="height:30px"><button class="icon-btn" data-close>${ICON.close}</button></div>
    ${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}">${c.name}</a><div class="sub">${c.subs.map(s => `<a href="shop.html?cat=${c.id}&sub=${s[0]}">${s[1]}</a>`).join('')}</div>`).join('')}
    <a href="shop.html?cat=specials">Specials</a><a href="catalogues.html">Catalogues</a><a href="showroom.html">Visit the showroom</a><a href="quote.html">Get a quote</a>
    <a href="${STORE.tel}" class="btn btn-dark btn-block" style="margin-top:20px;color:#fff">${ICON.phone} Call ${STORE.phone}</a>
  </nav>`;
}

function footHTML() {
  return `
  <footer class="ftr"><div class="wrap">
    <div class="cols">
      <div><a class="logo" href="index.html"><img src="assets/img/logo-light.png" alt="Ecofire"></a>
        <p>Fireplaces, braais, firepits and pizza ovens, supplied and installed by specialists. Visit the new showroom at Fourways Crossing.</p>
        <form class="news" onsubmit="event.preventDefault();toast('Thanks! You’re on the list.')"><input type="email" placeholder="Email for specials" required><button class="btn btn-ember btn-sm">Join</button></form>
      </div>
      <div><h4>Shop</h4><ul>${CATEGORIES.map(c => `<li><a href="shop.html?cat=${c.id}">${c.name}</a></li>`).join('')}<li><a href="shop.html?cat=specials">Specials</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="quote.html">Get a quote</a></li><li><a href="catalogues.html">Catalogues</a></li><li><a href="#">Installation</a></li><li><a href="#">Financing</a></li><li><a href="#">Architects & designers</a></li></ul></div>
      <div><h4>Showroom</h4><p>${STORE.address}</p>
        <div class="hours">${STORE.hours.map(h => `<span>${h[0]}</span><span>${h[1]}</span>`).join('')}</div>
        <a href="${STORE.tel}" style="color:#fff;font-weight:700">${STORE.phone}</a><br><a href="mailto:${STORE.email}">${STORE.email}</a></div>
    </div>
    <div class="base"><span>© 2026 Ecofire South Africa</span><span>Design concept by Nines Media</span></div>
  </div></footer>
  <a class="btn btn-ember fab" href="quote.html">${ICON.quote} Get a quote</a>
  <div class="mbar"><a class="btn btn-dark" href="${STORE.tel}" style="color:#fff">${ICON.phone} Call</a><a class="btn btn-ghost" href="showroom.html">Visit</a><a class="btn btn-ember" href="quote.html">Get quote</a></div>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="cdrawer" aria-label="Cart"><div class="dh"><h3>Your cart</h3><button class="icon-btn" data-close>${ICON.close}</button></div><div class="db" id="cbody"></div><div class="df" id="cfoot"></div></aside>
  <aside class="drawer" id="qdrawer" aria-label="Quote list"><div class="dh"><h3>Your quote list</h3><button class="icon-btn" data-close>${ICON.close}</button></div><div class="db" id="qbody"></div><div class="df" id="qfoot"></div></aside>
  <div class="toast" id="toast"></div>`;
}

function card(p) {
  return `<article class="card">
    <a class="ph" href="product.html?id=${p.id}"><img loading="lazy" src="${p.img}" alt="${p.name}">${p.tag ? `<span class="tag ${p.tag}">${p.tag}</span>` : ''}</a>
    <div class="bd"><span class="br">${p.brand}</span>
      <a href="product.html?id=${p.id}"><h3>${p.name}</h3></a>
      <div class="price">${R(p.price)}${p.was ? `<s>${R(p.was)}</s>` : ''}</div>
      <div class="acts"><button class="btn btn-dark" onclick="addCart('${p.id}')">Add to cart</button><button class="btn btn-ghost" onclick="addQuote('${p.id}')">Get quote</button></div>
    </div></article>`;
}

function addCart(id) {
  const l = cart.find(x => x.id === id);
  l ? l.qty++ : cart.push({ id, qty: 1 });
  store.set('ef_cart', cart); render();
  toast(`<span>Added <b>${byId(id).name}</b> to your cart</span><a href="#" onclick="openD('cdrawer');return false">View cart</a>`);
}
function addQuote(id) {
  if (!quote.includes(id)) quote.push(id);
  store.set('ef_quote', quote); render();
  toast(`<span><b>${byId(id).name}</b> is on your quote list</span><a href="quote.html">Request quote</a>`);
}
function setQty(id, d) {
  const l = cart.find(x => x.id === id); if (!l) return;
  l.qty += d; if (l.qty < 1) cart = cart.filter(x => x.id !== id);
  store.set('ef_cart', cart); render();
}
function rmQuote(id) { quote = quote.filter(x => x !== id); store.set('ef_quote', quote); render(); if (window.renderQuoteForm) renderQuoteForm(); }

function render() {
  const n = cart.reduce((a, l) => a + l.qty, 0);
  document.getElementById('cbadge').textContent = n; document.getElementById('cbadge').dataset.n = n;
  document.getElementById('qbadge').textContent = quote.length; document.getElementById('qbadge').dataset.n = quote.length;
  const total = cart.reduce((a, l) => a + byId(l.id).price * l.qty, 0);
  document.getElementById('cbody').innerHTML = cart.length ? cart.map(l => { const p = byId(l.id); return `
    <div class="line"><img src="${p.img}" alt=""><div class="t"><b>${p.name}</b><span class="muted">${R(p.price)}</span><br>
    <span class="qty"><button onclick="setQty('${p.id}',-1)">−</button><span>${l.qty}</span><button onclick="setQty('${p.id}',1)">+</button></span></div></div>`; }).join('')
    : '<p class="empty">Your cart is empty.<br><a href="shop.html" style="color:var(--ember-2);font-weight:700">Start shopping</a></p>';
  document.getElementById('cfoot').innerHTML = cart.length ? `<div class="total"><span>Subtotal</span><span>${R(total)}</span></div>
    <p class="muted" style="font-size:13px">Delivery and installation are quoted separately. Financing available.</p>
    <button class="btn btn-ember btn-block" onclick="toast('Checkout is part of the WordPress / WooCommerce build')">Checkout</button>
    <button class="btn btn-ghost btn-block" onclick="cart.forEach(l=>{if(!quote.includes(l.id))quote.push(l.id)});store.set('ef_quote',quote);location.href='quote.html'">Rather get a quote with installation</button>` : '';
  document.getElementById('qbody').innerHTML = quote.length ? quote.map(id => { const p = byId(id); return `
    <div class="line"><img src="${p.img}" alt=""><div class="t"><b>${p.name}</b><span class="muted">${p.brand}</span></div><button class="rm" onclick="rmQuote('${id}')">Remove</button></div>`; }).join('')
    : '<p class="empty">No products yet.<br>Tap “Get quote” on any product, or just tell us what you need.</p>';
  document.getElementById('qfoot').innerHTML = `<a class="btn btn-ember btn-block" href="quote.html">Request my free quote</a><a class="btn btn-ghost btn-block" href="${STORE.tel}">${ICON.phone} Call ${STORE.phone}</a>`;
}

function openD(id) { document.getElementById(id).classList.add('on'); document.getElementById('scrim').classList.add('on'); }
function closeD() { document.querySelectorAll('.drawer.on,.mnav.on,.scrim.on').forEach(e => e.classList.remove('on')); }
let tt;
function toast(html) { const t = document.getElementById('toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3200); }

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('top').innerHTML = navHTML();
  document.getElementById('bottom').innerHTML = footHTML();
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { openD(o.dataset.open); }
    if (e.target.closest('[data-close]') || e.target.id === 'scrim') closeD();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeD(); });
  render();
  if (window.page) page();
});
