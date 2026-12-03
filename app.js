const sampleProducts = [
  { id: 1, name: 'Nil Dheu', type: 'orna', detail: 'Jamdani weave · indigo', price: 1450, badge: 'AABHA PICK', image: 'https://img.drz.lazcdn.com/static/bd/p/b6a9abed9f690d7faff43693e9b9e43e.jpg_720x720q80.jpg' },
  { id: 2, name: 'Shada Jaal', type: 'orna', detail: 'Natural dye · soft ivory', price: 1650, badge: 'JUST IN', image: 'https://themuslinbd.com/assets/uploads/media-uploader/dsc-21441726563135.jpg' },
  { id: 3, name: 'Meghla Neel', type: 'orna', detail: 'Jamdani weave · indigo', price: 1550, image: 'https://img.drz.lazcdn.com/static/bd/p/b6a9abed9f690d7faff43693e9b9e43e.jpg_720x720q80.jpg' },
  { id: 4, name: 'Shobuj Rekha', type: 'orna', detail: 'Floral embroidery · leaf', price: 1350, image: 'https://img.drz.lazcdn.com/static/bd/p/2d1b1f93e057062e7b81f8cf7b175f1c.jpg_960x960q80.jpg_.webp' },
  { id: 5, name: 'Jamrul Phool', type: 'orna', detail: 'Floral embroidery · leaf', price: 1750, badge: 'AABHA PICK', image: 'https://img.drz.lazcdn.com/static/bd/p/2d1b1f93e057062e7b81f8cf7b175f1c.jpg_960x960q80.jpg_.webp' },
  { id: 6, name: 'Dhushor Dheu', type: 'orna', detail: 'Natural dye · soft ivory', price: 1450, image: 'https://themuslinbd.com/assets/uploads/media-uploader/dsc-21441726563135.jpg' },
  { id: 7, name: 'Everyday Ease Bra', type: 'innerwear', detail: 'Cotton modal · warm sand', price: 1250, image: 'https://images.unsplash.com/photo-1564257577-7a9d9e5d53e8?auto=format&fit=crop&w=850&q=82' },
  { id: 8, name: 'Cloud Soft Set', type: 'innerwear', detail: 'Seamless set · dusty rose', price: 1850, badge: 'SOFT FAVOURITE', image: 'https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&w=850&q=82' },
  { id: 9, name: 'Second Skin Briefs', type: 'innerwear', detail: 'Cotton stretch · 3 pack', price: 990, image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?auto=format&fit=crop&w=850&q=82' },
  { id: 10, name: 'Sundays Lounge Set', type: 'innerwear', detail: 'Ribbed cotton · olive', price: 2250, badge: 'JUST IN', image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=850&q=82' }
];
const stored = key => {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); }
  catch { return []; }
};
const products = [...stored('aabha-products'), ...sampleProducts];
const taka = amount => '৳' + Number(amount).toLocaleString('en-BD');
const escapeHtml = value => String(value).replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]));
let cart = stored('aabha-cart');
let orders = stored('aabha-orders');
let filter = 'all';
const productsEl = document.querySelector('#products');
const overlay = document.querySelector('#overlay');
const drawer = document.querySelector('#cart-drawer');
const toastEl = document.querySelector('#toast');

function save() {
  localStorage.setItem('aabha-cart', JSON.stringify(cart));
  localStorage.setItem('aabha-orders', JSON.stringify(orders));
  renderCart();
}
function renderProducts() {
  const items = products.filter(product => filter === 'all' || product.type === filter);
  productsEl.innerHTML = items.map(product =>
    '<article class="product-card"><div class="product-visual">' +
    '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + '" loading="lazy">' +
    (product.badge ? '<span class="product-badge">' + escapeHtml(product.badge) + '</span>' : '') +
    '<button class="quick-add" data-add="' + escapeHtml(product.id) + '">Add to bag · ' + taka(product.price) + '</button></div>' +
    '<div class="product-meta"><div><div class="product-name">' + escapeHtml(product.name) + '</div>' +
    '<div class="product-sub">' + escapeHtml(product.detail) + (product.itemNo ? ' · ' + escapeHtml(product.itemNo) : '') +
    '</div></div><div class="product-price">' + taka(product.price) + '</div></div></article>'
  ).join('');
}
function renderCart() {
  const count = cart.reduce((total, item) => total + item.qty, 0);
  const sum = cart.reduce((total, item) => total + item.price * item.qty, 0);
  document.querySelector('#bag-count').textContent = count;
  document.querySelector('#drawer-count').textContent = '(' + count + ')';
  document.querySelector('#subtotal').textContent = taka(sum);
  document.querySelector('#checkout-total').textContent = taka(sum + 100);
  document.querySelector('#cart-items').innerHTML = cart.length ? cart.map(item =>
    '<div class="cart-row"><img src="' + escapeHtml(item.image) + '" alt=""><div><strong>' + escapeHtml(item.name) +
    '</strong><small>' + taka(item.price) + '</small><div class="quantity"><button data-qty="' + escapeHtml(item.id) +
    '" data-delta="-1">−</button>' + item.qty + '<button data-qty="' + escapeHtml(item.id) +
    '" data-delta="1">+</button></div></div><button class="remove-item" data-remove="' + escapeHtml(item.id) +
    '">Remove</button></div>'
  ).join('') : '<div class="empty-bag">Your bag is waiting for a little something.</div>';
}
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), 2300);
}
function openPanel(panel) {
  overlay.classList.add('open');
  panel.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closePanels() {
  overlay.classList.remove('open');
  document.querySelectorAll('.drawer.open,.modal.open').forEach(panel => panel.classList.remove('open'));
  document.body.style.overflow = '';
}
function addToCart(id) {
  const product = products.find(item => String(item.id) === String(id));
  if (!product) return;
  const existing = cart.find(item => String(item.id) === String(product.id));
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  save();
  showToast(product.name + ' added to your bag');
}
function renderOrders() {
  const target = document.querySelector('#account-orders');
  target.innerHTML = orders.length
    ? '<h3>Your recent orders</h3>' + orders.slice().reverse().map(order =>
      '<div class="order-mini"><div>' + escapeHtml(order.id) + ' · ' + new Date(order.date).toLocaleDateString() +
      '<br><small>' + order.items.map(item => escapeHtml(item.name)).join(', ') +
      '</small></div><span>' + escapeHtml(order.status) + '</span></div>'
    ).join('')
    : '<h3>Your orders will find a home here.</h3>';
}
function renderFeedback() {
  const examples = [
    { name: 'Nusrat A.', text: 'The colour is so lovely in person. It made my everyday outfit feel special.', sample: true },
    { name: 'Maliha R.', text: 'Light, soft, and easy to style. I already know I’ll reach for it a lot.', sample: true },
    { name: 'Samira K.', text: 'Such a thoughtful little find from Chattogram. The details are beautiful.', sample: true }
  ];
  const notes = [...stored('aabha-feedback').slice().reverse(), ...examples];
  document.querySelector('#feedback-list').innerHTML = notes.map(note =>
    '<article class="feedback-card"><div class="feedback-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“' +
    escapeHtml(note.text) + '”</blockquote><div class="feedback-by"><span>' + escapeHtml(note.name) +
    '</span><small>' + (note.sample ? 'SAMPLE REVIEW' : 'A NOTE FROM OUR COMMUNITY') +
    '</small></div></article>'
  ).join('');
}

document.addEventListener('click', event => {
  const target = event.target;
  const addButton = target.closest('[data-add]');
  const quantityButton = target.closest('[data-qty]');
  const removeButton = target.closest('[data-remove]');
  const filterButton = target.closest('[data-filter]');
  const categoryLink = target.closest('[data-category]');
  if (addButton) addToCart(addButton.dataset.add);
  if (quantityButton) {
    const item = cart.find(entry => String(entry.id) === quantityButton.dataset.qty);
    if (item) {
      item.qty += Number(quantityButton.dataset.delta);
      if (item.qty < 1) cart = cart.filter(entry => entry !== item);
      save();
    }
  }
  if (removeButton) {
    cart = cart.filter(item => String(item.id) !== removeButton.dataset.remove);
    save();
  }
  if (filterButton || categoryLink) {
    filter = (filterButton || categoryLink).dataset.filter || categoryLink.dataset.category;
    document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === filter));
    renderProducts();
  }
  if (target.closest('.bag-button')) openPanel(drawer);
  if (target.closest('.account-toggle')) {
    renderOrders();
    openPanel(document.querySelector('#account-modal'));
  }
  if (target.closest('.close-button') || target === overlay || target.closest('.continue-shopping')) closePanels();
  if (target.closest('.checkout-button')) {
    if (!cart.length) showToast('Your bag is empty');
    else {
      closePanels();
      openPanel(document.querySelector('#checkout-modal'));
    }
  }
  if (target.closest('.search-toggle')) {
    const term = prompt('Search Aabha pieces');
    if (term) {
      const found = products.find(product => product.name.toLowerCase().includes(term.toLowerCase()));
      if (found) {
        filter = found.type;
        renderProducts();
        document.querySelector('#shop').scrollIntoView();
        showToast('Showing ' + found.type + ' pieces');
      } else showToast('No pieces found. Try another search.');
    }
  }
});
document.querySelectorAll('.modal-close').forEach(button => button.addEventListener('click', closePanels));
overlay.addEventListener('click', closePanels);
document.querySelector('.account-track').addEventListener('click', () => {
  closePanels();
  openPanel(document.querySelector('#tracking-modal'));
});
document.querySelector('#account-form').addEventListener('submit', event => {
  event.preventDefault();
  localStorage.setItem('aabha-customer', event.target.querySelector('input').value);
  renderOrders();
  showToast('You’re all set — welcome to Aabha');
});

const paymentSelect = document.querySelector('#payment-select');
function showPaymentNote() {
  const payment = paymentSelect.value;
  const note = document.querySelector('#payment-method-note');
  note.textContent = payment === 'Cash on delivery'
    ? 'Pay your delivery partner when your order arrives.'
    : payment === 'bKash'
      ? 'bKash selected · a secure merchant checkout link will appear here after gateway setup.'
      : 'Card selected · secure card checkout will appear here after gateway setup.';
}
paymentSelect.addEventListener('change', showPaymentNote);
document.querySelector('#checkout-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const id = 'AAB-' + Math.floor(100000 + Math.random() * 900000);
  const method = form.get('payment');
  orders.push({
    id, date: new Date().toISOString(),
    status: method === 'Cash on delivery' ? 'Order received' : 'Payment setup required · demo order',
    items: cart.map(({ id: itemId, name, price, qty }) => ({ id: itemId, name, price, qty })),
    total: cart.reduce((sum, item) => sum + item.price * item.qty, 0) + 100,
    customer: form.get('name'), phone: form.get('phone'), address: form.get('address'), payment: method
  });
  cart = [];
  save();
  event.target.reset();
  showPaymentNote();
  closePanels();
  showToast('Order placed · ' + id);
  alert('Thank you for shopping with Aabha!\nYour order number is ' + id + '. This demo saved your order locally and did not process payment.');
});
document.querySelector('#tracking-form').addEventListener('submit', event => {
  event.preventDefault();
  const id = new FormData(event.target).get('order').trim().toUpperCase();
  const order = orders.find(item => item.id === id);
  document.querySelector('#tracking-result').innerHTML = order
    ? '<div class="track-card"><strong>' + escapeHtml(order.id) + '</strong><br>Status: ' + escapeHtml(order.status) +
      '<br>Placed ' + new Date(order.date).toLocaleDateString() + ' · ' + taka(order.total) +
      '<br>We’ll contact you at ' + escapeHtml(order.phone) + ' with delivery updates.</div>'
    : '<div class="track-card">We couldn’t find that order. Please check the number and try again.</div>';
});
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletter-msg').textContent = 'You’re on the list. Keep an eye on your inbox!';
  event.target.reset();
});
document.querySelector('#share-feedback').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.target);
  const notes = stored('aabha-feedback');
  notes.push({ name: String(form.get('name')).trim(), text: String(form.get('text')).trim() });
  localStorage.setItem('aabha-feedback', JSON.stringify(notes));
  event.target.reset();
  renderFeedback();
  showToast('Thank you for leaving Aabha a note');
});
document.querySelector('.sort-button').addEventListener('click', () => {
  const byPrice = productsEl.dataset.sort !== 'price';
  productsEl.dataset.sort = byPrice ? 'price' : 'featured';
  const cards = [...productsEl.children];
  cards.sort((a, b) => byPrice
    ? Number(a.querySelector('.product-price').textContent.replace(/\D/g, '')) - Number(b.querySelector('.product-price').textContent.replace(/\D/g, ''))
    : products.findIndex(product => product.name === a.querySelector('.product-name').textContent) -
      products.findIndex(product => product.name === b.querySelector('.product-name').textContent));
  cards.forEach(card => productsEl.append(card));
  document.querySelector('.sort-button').textContent = 'Sort: ' + (byPrice ? 'Price low to high' : 'Featured') + '⌄';
});
renderProducts();
renderCart();
renderFeedback();

