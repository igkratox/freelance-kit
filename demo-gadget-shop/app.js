const WHATSAPP_NUMBER = '8801700000000'

const PRODUCTS = [
  { id: 'earbuds', name: 'QCY T13 ANC Earbuds', cat: 'audio', price: 1890, icon: '🎧', desc: 'Active noise cancellation, 30h battery, USB-C fast charge.' },
  { id: 'watch', name: 'Amazfit Bip 5 Smart Watch', cat: 'wearables', price: 4250, icon: '⌚', desc: '1.91" HD display, Bluetooth calling, 10-day battery.' },
  { id: 'powerbank', name: 'Anker 10000mAh 22.5W', cat: 'power', price: 2150, icon: '🔋', desc: 'Compact fast-charging power bank with USB-C PD.' },
  { id: 'cable', name: 'Baseus 100W Braided Cable', cat: 'power', price: 490, icon: '🔌', desc: '2m durable nylon USB-C to USB-C fast data & charge.' },
  { id: 'speaker', name: 'JBL Go 4 Mini Speaker', cat: 'audio', price: 3650, icon: '🔊', desc: 'IP67 waterproof pocket Bluetooth speaker, punchy bass.' },
  { id: 'band', name: 'Xiaomi Smart Band 8', cat: 'wearables', price: 3100, icon: '📱', desc: '60Hz AMOLED fitness tracker, 150+ sports modes.' }
]

const state = {
  category: 'all',
  query: '',
  cart: []
}

const gridEl = document.getElementById('product-grid')
const cartCountEl = document.getElementById('cart-count')
const cartDrawerEl = document.getElementById('cart-drawer')
const cartItemsEl = document.getElementById('cart-items')
const subtotalEl = document.getElementById('subtotal-text')
const totalEl = document.getElementById('total-text')
const deliveryEl = document.getElementById('delivery-zone')
const trxBoxEl = document.getElementById('trx-box')
const trxInputEl = document.getElementById('trx-id')
const toastEl = document.getElementById('toast')

function showToast(msg) {
  toastEl.textContent = msg
  toastEl.classList.remove('hidden')
  clearTimeout(showToast.timer)
  showToast.timer = setTimeout(() => toastEl.classList.add('hidden'), 2200)
}

function renderProducts() {
  const q = state.query.trim().toLowerCase()
  const items = PRODUCTS.filter((p) => {
    const catOk = state.category === 'all' || p.cat === state.category
    const qOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
    return catOk && qOk
  })

  if (!items.length) {
    gridEl.innerHTML = '<p class="muted">No gadgets matched your search.</p>'
    return
  }

  gridEl.innerHTML = items.map((p) => `
    <article class="card">
      <div class="thumb">${p.icon}</div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="card-foot">
        <span class="price">৳${p.price.toLocaleString()}</span>
        <button class="add-btn" data-id="${p.id}" type="button">Add to Cart</button>
      </div>
    </article>
  `).join('')
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0)
  cartCountEl.textContent = totalQty

  if (!state.cart.length) {
    cartItemsEl.innerHTML = '<p class="muted">Your cart is empty. Add a gadget to order.</p>'
  } else {
    cartItemsEl.innerHTML = state.cart.map((item) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div class="muted">৳${item.price.toLocaleString()} each</div>
        </div>
        <div class="qty-controls">
          <button type="button" data-act="dec" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" data-act="inc" data-id="${item.id}">+</button>
        </div>
      </div>
    `).join('')
  }

  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const delivery = state.cart.length ? Number(deliveryEl.value) : 0
  subtotalEl.textContent = `৳${subtotal.toLocaleString()}`
  totalEl.textContent = `৳${(subtotal + delivery).toLocaleString()}`
}

function addToCart(id) {
  const product = PRODUCTS.find((p) => p.id === id)
  if (!product) return
  const existing = state.cart.find((c) => c.id === id)
  if (existing) existing.qty += 1
  else state.cart.push({ ...product, qty: 1 })
  renderCart()
  showToast(`${product.name} added to cart`)
}

function toggleDrawer(open) {
  cartDrawerEl.classList.toggle('hidden', !open)
  cartDrawerEl.setAttribute('aria-hidden', String(!open))
}

gridEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn')
  if (btn) addToCart(btn.dataset.id)
})

document.getElementById('category-filters').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip')
  if (!chip) return
  document.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'))
  chip.classList.add('active')
  state.category = chip.dataset.cat
  renderProducts()
})

document.getElementById('search-input').addEventListener('input', (e) => {
  state.query = e.target.value
  renderProducts()
})

document.getElementById('cart-toggle').addEventListener('click', () => toggleDrawer(true))
document.getElementById('cart-close').addEventListener('click', () => toggleDrawer(false))
document.getElementById('drawer-backdrop').addEventListener('click', () => toggleDrawer(false))
deliveryEl.addEventListener('change', renderCart)

cartItemsEl.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-act]')
  if (!btn) return
  const item = state.cart.find((c) => c.id === btn.dataset.id)
  if (!item) return
  if (btn.dataset.act === 'inc') item.qty += 1
  else item.qty -= 1
  if (item.qty <= 0) state.cart = state.cart.filter((c) => c.id !== item.id)
  renderCart()
})

document.querySelectorAll('input[name="payment"]').forEach((radio) => {
  radio.addEventListener('change', () => {
    const manual = radio.value !== 'COD' && radio.checked
    trxBoxEl.classList.toggle('hidden', !manual)
    trxInputEl.required = manual
  })
})

document.getElementById('checkout-form').addEventListener('submit', (e) => {
  e.preventDefault()
  if (!state.cart.length) {
    showToast('Please add at least 1 product first.')
    return
  }

  const name = document.getElementById('cust-name').value.trim()
  const phone = document.getElementById('cust-phone').value.trim()
  const address = document.getElementById('cust-address').value.trim()
  const payment = document.querySelector('input[name="payment"]:checked').value
  const trx = trxInputEl.value.trim()
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  const delivery = Number(deliveryEl.value)
  const total = subtotal + delivery

  const lines = [
    `*New Order — Dhaka Gadget Hub*`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Address: ${address}`,
    `Payment: ${payment}${trx ? ` (TrxID: ${trx})` : ''}`,
    ``,
    `*Items:*`,
    ...state.cart.map((i) => `- ${i.name} x${i.qty} = ৳${(i.price * i.qty).toLocaleString()}`),
    `Delivery: ৳${delivery}`,
    `*Total: ৳${total.toLocaleString()}*`
  ]

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
  window.open(url, '_blank', 'noopener')
  showToast('Order summary opened in WhatsApp!')
})

renderProducts()
renderCart()
