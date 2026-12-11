const FALLBACK_IMG = 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=500&q=80'

const DEFAULT_PRODUCTS = [
  { id: 'p1', title: 'QCY T13 ANC Wireless Earbuds', cat: 'electronics', price: 1850, oldPrice: 2890, rating: 4.9, sold: 1420, stockPct: 78, flash: true, img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=500&q=80', variants: ['Matte Black', 'Pearl White'], desc: '30-hour playback, 4-mic ENC call clarity, USB-C fast charge.' },
  { id: 'p2', title: 'Amazfit Bip 5 Bluetooth Calling Watch', cat: 'watches', price: 4250, oldPrice: 5990, rating: 4.8, sold: 610, stockPct: 64, flash: true, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80', variants: ['Graphite', 'Cream', 'Pink'], desc: '1.91" ultra-large display, 120+ sports modes, 10-day battery.' },
  { id: 'p3', title: 'Sony WH-CH720N Noise Canceling Headphones', cat: 'electronics', price: 7490, oldPrice: 9500, rating: 4.9, sold: 420, stockPct: 82, flash: true, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80', variants: ['Black', 'Blue'], desc: 'Ultra-lightweight wireless over-ear headphones with 35h battery.' },
  { id: 'p4', title: 'Keychron K2 65% Mechanical Keyboard', cat: 'gaming', price: 2990, oldPrice: 3800, rating: 4.8, sold: 540, stockPct: 70, flash: true, img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=500&q=80', variants: ['White/Grey', 'Black RGB'], desc: 'Hot-swappable mechanical switches, detachable USB-C cable.' },
  { id: 'p5', title: 'Urban Runner Breathable Sneakers', cat: 'fashion', price: 1490, oldPrice: 2400, rating: 4.6, sold: 890, stockPct: 50, flash: false, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80', variants: ['Size 41', 'Size 42', 'Size 43'], desc: 'Lightweight EVA sole built for daily Dhaka commute.' },
  { id: 'p6', title: 'Anker 100W USB-C Fast Charger & Cable', cat: 'electronics', price: 1290, oldPrice: 1750, rating: 4.9, sold: 2310, stockPct: 90, flash: false, img: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=500&q=80', variants: ['Black 2m', 'White 1m'], desc: 'Supports laptop & phone fast charging with smart power chip.' },
  { id: 'p7', title: 'Nordic Minimalist LED Desk Lamp', cat: 'home', price: 890, oldPrice: 1350, rating: 4.7, sold: 760, stockPct: 45, flash: false, img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=500&q=80', variants: ['Warm White', 'Cool Daylight'], desc: '3 brightness levels, eye-care diffuser, rechargeable 8h backup.' },
  { id: 'p8', title: 'Logitech G102 Lightsync Gaming Mouse', cat: 'gaming', price: 1790, oldPrice: 2300, rating: 4.9, sold: 1150, stockPct: 60, flash: false, img: 'https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=500&q=80', variants: ['Black', 'White'], desc: '8000 DPI sensor, customizable RGB, crisp tactile clicks.' },
  { id: 'p9', title: 'Arctic Water-Resistant Laptop Backpack', cat: 'fashion', price: 1650, oldPrice: 2500, rating: 4.7, sold: 430, stockPct: 55, flash: false, img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=500&q=80', variants: ['Charcoal', 'Olive'], desc: 'Fits 15.6" laptop, hidden anti-theft pocket, USB port.' },
  { id: 'p10', title: 'Classic Chronograph Minimalist Watch', cat: 'watches', price: 3100, oldPrice: 3990, rating: 4.8, sold: 820, stockPct: 68, flash: false, img: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=500&q=80', variants: ['Silver Mesh', 'Leather Brown'], desc: 'Scratch-resistant mineral glass, 3ATM water resistance.' }
]

const load = (k, fallback) => {
  try { return JSON.parse(localStorage.getItem(k)) ?? fallback } catch { return fallback }
}
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v))

const state = {
  products: load('dm_products_v2', DEFAULT_PRODUCTS),
  cart: load('dm_cart', []),
  wishlist: load('dm_wish', []),
  orders: load('dm_orders', []),
  cat: 'all',
  query: '',
  priceFilter: 'all',
  sort: 'popular',
  wishOnly: false,
  voucher: null,
  slide: 0
}

const el = (id) => document.getElementById(id)
const toast = (msg) => {
  const t = el('toast')
  t.textContent = msg
  t.classList.remove('hidden')
  clearTimeout(toast.t)
  toast.t = setTimeout(() => t.classList.add('hidden'), 2200)
}

/* Carousel */
const slidesEl = el('carousel-slides')
const dotsEl = el('car-dots')
const totalSlides = slidesEl.children.length
for (let i = 0; i < totalSlides; i++) {
  const b = document.createElement('button')
  b.type = 'button'
  b.onclick = () => goSlide(i)
  dotsEl.appendChild(b)
}
function goSlide(idx) {
  state.slide = (idx + totalSlides) % totalSlides
  slidesEl.style.transform = `translateX(-${state.slide * 100}%)`
  ;[...dotsEl.children].forEach((d, i) => d.classList.toggle('active', i === state.slide))
}
goSlide(0)
el('car-prev').onclick = () => goSlide(state.slide - 1)
el('car-next').onclick = () => goSlide(state.slide + 1)
setInterval(() => goSlide(state.slide + 1), 4500)

/* Flash Countdown */
let secsLeft = 4 * 3600 + 32 * 60 + 18
setInterval(() => {
  if (secsLeft <= 0) secsLeft = 5 * 3600
  secsLeft -= 1
  el('t-hr').textContent = String(Math.floor(secsLeft / 3600)).padStart(2, '0')
  el('t-min').textContent = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0')
  el('t-sec').textContent = String(secsLeft % 60).padStart(2, '0')
}, 1000)

/* Product Card */
function cardHTML(p, isFlash = false) {
  const disc = Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)
  const wished = state.wishlist.includes(p.id)
  return `
    <article class="p-card">
      ${disc > 0 ? `<span class="disc-tag">-${disc}%</span>` : ''}
      <button class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" type="button" title="Wishlist">&#9829;</button>
      <div class="p-thumb-wrap" data-open="${p.id}">
        <img class="p-thumb-img" src="${p.img || FALLBACK_IMG}" alt="${p.title}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
      </div>
      <h3 class="p-title" data-open="${p.id}">${p.title}</h3>
      <div class="p-price-row num">
        <span class="p-price">৳${p.price.toLocaleString()}</span>
        ${p.oldPrice > p.price ? `<span class="p-old">৳${p.oldPrice.toLocaleString()}</span>` : ''}
      </div>
      <div class="p-meta num">
        <span>&#9733; ${p.rating}</span>
        <span>${p.sold.toLocaleString()} sold</span>
      </div>
      ${isFlash ? `<div class="stock-bar"><div class="stock-fill" style="width:${p.stockPct}%"></div></div>` : ''}
      <button class="btn-accent full" data-add="${p.id}" type="button">Add to cart</button>
    </article>
  `
}

function renderAll() {
  const flashItems = state.products.filter((p) => p.flash)
  el('flash-grid').innerHTML = flashItems.map((p) => cardHTML(p, true)).join('')

  const q = state.query.trim().toLowerCase()
  let list = state.products.filter((p) => {
    if (state.wishOnly && !state.wishlist.includes(p.id)) return false
    if (state.cat !== 'all' && p.cat !== state.cat) return false
    if (q && !p.title.toLowerCase().includes(q) && !p.desc.toLowerCase().includes(q)) return false
    if (state.priceFilter === 'under1000' && p.price >= 1000) return false
    if (state.priceFilter === '1000to3000' && (p.price < 1000 || p.price > 3000)) return false
    if (state.priceFilter === 'over3000' && p.price <= 3000) return false
    return true
  })

  if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price)
  else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price)
  else if (state.sort === 'rating') list.sort((a, b) => b.rating - a.rating)
  else list.sort((a, b) => b.sold - a.sold)

  el('catalog-grid').innerHTML = list.length
    ? list.map((p) => cardHTML(p, false)).join('')
    : '<p class="muted">No products match your filter. Try clearing search or category.</p>'

  el('wish-count').textContent = state.wishlist.length
  renderCart()
}

function addToCart(id, variant = null, openDrawer = false) {
  const p = state.products.find((x) => x.id === id)
  if (!p) return
  const chosen = variant || (p.variants && p.variants[0]) || 'Standard'
  const existing = state.cart.find((c) => c.id === id && c.variant === chosen)
  if (existing) existing.qty += 1
  else state.cart.push({ id: p.id, title: p.title, price: p.price, variant: chosen, qty: 1 })
  save('dm_cart', state.cart)
  renderCart()
  const badge = el('cart-count')
  badge.classList.remove('pop')
  void badge.offsetWidth
  badge.classList.add('pop')
  toast(`Added ${p.title}`)
  if (openDrawer) toggleCart(true)
}

function renderCart() {
  el('cart-count').textContent = state.cart.reduce((s, i) => s + i.qty, 0)

  const box = el('cart-items')
  if (!state.cart.length) {
    box.innerHTML = '<p class="muted">Your cart is empty.</p>'
  } else {
    box.innerHTML = state.cart.map((item, idx) => `
      <div class="cart-row">
        <div>
          <strong>${item.title}</strong>
          <div class="muted">${item.variant} · ৳${item.price.toLocaleString()}</div>
        </div>
        <div class="qty-box">
          <button type="button" data-cact="dec" data-idx="${idx}">-</button>
          <span>${item.qty}</span>
          <button type="button" data-cact="inc" data-idx="${idx}">+</button>
        </div>
      </div>
    `).join('')
  }

  const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0)
  let disc = 0
  let del = state.cart.length ? Number(el('zone-select').value) : 0
  if (state.voucher === 'DESH100' && sub >= 1000) disc = 100
  if (state.voucher === 'FREEDEL' || (sub >= 1500 && state.cart.length)) del = 0

  el('sub-val').textContent = `৳${sub.toLocaleString()}`
  el('disc-val').textContent = `-৳${disc.toLocaleString()}`
  el('grand-val').textContent = `৳${Math.max(0, sub - disc + del).toLocaleString()}`
}

function openDetail(id) {
  const p = state.products.find((x) => x.id === id)
  if (!p) return
  let selectedVar = (p.variants && p.variants[0]) || 'Standard'
  const body = el('modal-detail-body')
  body.innerHTML = `
    <div class="detail-grid">
      <img class="detail-img" src="${p.img || FALLBACK_IMG}" alt="${p.title}" onerror="this.src='${FALLBACK_IMG}'" />
      <div>
        <span class="mall-badge">DeshMall Verified</span>
        <h3 style="margin:8px 0 4px">${p.title}</h3>
        <div class="p-meta" style="margin-bottom:8px"><span>&#9733; ${p.rating} (${p.sold} sold)</span><span>In Stock</span></div>
        <div style="margin-bottom:10px">
          <span class="p-price" style="font-size:1.4rem">৳${p.price.toLocaleString()}</span>
          <span class="p-old">৳${p.oldPrice.toLocaleString()}</span>
        </div>
        <p class="muted">${p.desc}</p>
        <div style="margin-top:10px;font-size:0.85rem;font-weight:700">Select Option:</div>
        <div class="variant-row" id="detail-vars">
          ${(p.variants || ['Standard']).map((v, i) => `<button type="button" class="var-chip ${i === 0 ? 'active' : ''}" data-v="${v}">${v}</button>`).join('')}
        </div>
        <div class="two-col" style="margin-top:12px">
          <button id="d-add" class="btn-dark" type="button">Add to cart</button>
          <button id="d-buy" class="btn-accent" type="button">Buy now</button>
        </div>
      </div>
    </div>
  `
  el('detail-vars').onclick = (e) => {
    const b = e.target.closest('.var-chip')
    if (!b) return
    selectedVar = b.dataset.v
    body.querySelectorAll('.var-chip').forEach((x) => x.classList.remove('active'))
    b.classList.add('active')
  }
  el('d-add').onclick = () => { addToCart(p.id, selectedVar, false); toggleModal('product-modal', false) }
  el('d-buy').onclick = () => { addToCart(p.id, selectedVar, true); toggleModal('product-modal', false) }
  toggleModal('product-modal', true)
}

function toggleModal(id, show) {
  const m = el(id)
  m.classList.toggle('hidden', !show)
  m.setAttribute('aria-hidden', String(!show))
}
function toggleCart(show) {
  const d = el('cart-drawer')
  d.classList.toggle('hidden', !show)
  d.setAttribute('aria-hidden', String(!show))
}

document.addEventListener('click', (e) => {
  const addId = e.target.closest('[data-add]')?.dataset.add
  if (addId) return addToCart(addId)

  const openId = e.target.closest('[data-open]')?.dataset.open
  if (openId) return openDetail(openId)

  const wishId = e.target.closest('[data-wish]')?.dataset.wish
  if (wishId) {
    if (state.wishlist.includes(wishId)) state.wishlist = state.wishlist.filter((x) => x !== wishId)
    else state.wishlist.push(wishId)
    save('dm_wish', state.wishlist)
    renderAll()
    return
  }

  const closeId = e.target.closest('[data-close]')?.dataset.close
  if (closeId) toggleModal(closeId, false)
})

el('cat-sidebar').onclick = (e) => {
  const b = e.target.closest('.cat-item')
  if (!b) return
  state.cat = b.dataset.cat
  state.wishOnly = false
  document.querySelectorAll('.cat-item').forEach((x) => x.classList.remove('active'))
  b.classList.add('active')
  renderAll()
}

el('search-form').onsubmit = (e) => { e.preventDefault(); state.query = el('search-input').value; renderAll() }
el('search-input').oninput = (e) => { state.query = e.target.value; renderAll() }
el('price-filter').onchange = (e) => { state.priceFilter = e.target.value; renderAll() }
el('sort-select').onchange = (e) => { state.sort = e.target.value; renderAll() }

el('btn-wishlist').onclick = () => {
  state.wishOnly = !state.wishOnly
  toast(state.wishOnly ? 'Showing Wishlist items' : 'Showing all products')
  renderAll()
}

el('btn-cart').onclick = () => toggleCart(true)
el('cart-close').onclick = () => toggleCart(false)
el('cart-backdrop').onclick = () => toggleCart(false)
el('zone-select').onchange = renderCart

el('cart-items').onclick = (e) => {
  const b = e.target.closest('button[data-cact]')
  if (!b) return
  const idx = Number(b.dataset.idx)
  if (b.dataset.cact === 'inc') state.cart[idx].qty += 1
  else state.cart[idx].qty -= 1
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1)
  save('dm_cart', state.cart)
  renderCart()
}

const claimVoucher = () => {
  el('voucher-input').value = 'DESH100'
  state.voucher = 'DESH100'
  renderCart()
  toast('Voucher DESH100 applied (৳100 off on ৳1000+)')
}
el('claim-voucher-btn').onclick = claimVoucher
el('copy-voucher-side').onclick = claimVoucher
el('apply-voucher').onclick = () => {
  const code = el('voucher-input').value.trim().toUpperCase()
  if (code === 'DESH100' || code === 'FREEDEL') {
    state.voucher = code
    renderCart()
    toast(`Voucher ${code} applied!`)
  } else {
    toast('Invalid code. Try DESH100 or FREEDEL')
  }
}

document.querySelectorAll('input[name="pay"]').forEach((r) => {
  r.onchange = () => {
    const manual = r.value !== 'COD' && r.checked
    el('c-trx').classList.toggle('hidden', !manual)
    el('c-trx').required = manual
  }
})

el('checkout-form').onsubmit = (e) => {
  e.preventDefault()
  if (!state.cart.length) return toast('Add products to cart first!')

  const order = {
    id: `DM-${Math.floor(10000 + Math.random() * 90000)}`,
    name: el('c-name').value.trim(),
    phone: el('c-phone').value.trim(),
    address: el('c-addr').value.trim(),
    pay: document.querySelector('input[name="pay"]:checked').value,
    total: el('grand-val').textContent,
    items: [...state.cart],
    status: 'Order Confirmed · Preparing Parcel',
    date: new Date().toLocaleString()
  }
  state.orders.unshift(order)
  save('dm_orders', state.orders)
  state.cart = []
  save('dm_cart', state.cart)
  renderCart()
  toggleCart(false)
  renderOrders()
  toggleModal('track-modal', true)
  toast(`Order ${order.id} placed!`)
}

function renderOrders() {
  const box = el('orders-list')
  if (!state.orders.length) {
    box.innerHTML = '<p class="muted">No orders yet. Place an order from the cart to test live tracking!</p>'
    return
  }
  box.innerHTML = state.orders.map((o) => `
    <div class="order-card">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong>${o.id}</strong>
        <span class="status-pill">${o.status}</span>
      </div>
      <div class="muted">${o.date} · ${o.pay} · Total: <strong>${o.total}</strong></div>
      <div>${o.items.map((i) => `${i.title} (${i.variant}) x${i.qty}`).join(', ')}</div>
    </div>
  `).join('')
}

el('btn-track-order').onclick = () => { renderOrders(); toggleModal('track-modal', true) }
el('btn-seller-mode').onclick = () => toggleModal('seller-modal', true)

el('seller-form').onsubmit = (e) => {
  e.preventDefault()
  const newProd = {
    id: `p-${Date.now()}`,
    title: el('s-title').value.trim(),
    price: Number(el('s-price').value),
    oldPrice: Number(el('s-old').value),
    cat: el('s-cat').value,
    img: el('s-img').value.trim() || FALLBACK_IMG,
    rating: 5.0,
    sold: 1,
    stockPct: 95,
    flash: false,
    variants: ['Standard'],
    desc: 'Added live via Seller Center.'
  }
  state.products.unshift(newProd)
  save('dm_products_v2', state.products)
  renderAll()
  e.target.reset()
  toggleModal('seller-modal', false)
  toast('Product published live!')
}

renderAll()
