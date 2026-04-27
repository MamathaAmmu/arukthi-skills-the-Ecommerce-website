/* ═══════════════════════════════════════════════
   Arukthi Silks — Main JavaScript
═══════════════════════════════════════════════ */

// ── STATE ──────────────────────────────────────
let cart      = JSON.parse(localStorage.getItem('arukthi_cart'))      || [];
let wishlist  = JSON.parse(localStorage.getItem('arukthi_wishlist'))  || [];
let currentFilter = 'all';
let visibleCount  = 8;
const PAGE_SIZE   = 4;

// ── INIT ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderReviews();
  updateBadges();
  bindNav();
  bindSearch();
  bindCart();
  bindWishlist();
  bindFilters();
  bindModal();
  bindForms();
  bindCategoryCards();
  bindFooterFilterLinks();
  observeSections();
});

// ── HELPERS ────────────────────────────────────
function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }
function savePersist() {
  localStorage.setItem('arukthi_cart',     JSON.stringify(cart));
  localStorage.setItem('arukthi_wishlist', JSON.stringify(wishlist));
}
function toast(msg, type = 'success') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i> ${msg}`;
  document.getElementById('toast-container').appendChild(el);
  setTimeout(() => {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 350);
  }, 2800);
}
function starHTML(rating) {
  let s = '';
  for (let i = 1; i <= 5; i++) {
    if (rating >= i)       s += '<i class="fas fa-star"></i>';
    else if (rating > i-1) s += '<i class="fas fa-star-half-alt"></i>';
    else                   s += '<i class="far fa-star"></i>';
  }
  return s;
}
function getDiscount(p, op) { return Math.round((1 - p / op) * 100); }
function isWishlisted(id)   { return wishlist.some(w => w.id === id); }

// ── NAVBAR ─────────────────────────────────────
function bindNav() {
  const header  = document.getElementById('main-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer  = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('drawer-overlay');
  const closeBtn= document.getElementById('drawer-close-btn');

  // Scroll shadow
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 2px 16px rgba(0,0,0,.12)' : '';
  });

  // Mobile drawer
  function openDrawer() { drawer.classList.add('open'); overlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawer.classList.remove('open'); overlay.classList.remove('active'); document.body.style.overflow = ''; }
  menuBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);

  // Close drawer on nav link click
  document.querySelectorAll('#mobile-nav-links a').forEach(a => {
    a.addEventListener('click', () => { closeDrawer(); });
  });

  // Active nav on scroll
  const sections = ['hero','categories','collections','about','reviews','contact'];
  const navLinks = document.querySelectorAll('#nav-links a:not(.dropdown > a)');
  const onScroll = () => {
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) current = id;
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ── SEARCH ─────────────────────────────────────
function bindSearch() {
  const toggleBtn  = document.getElementById('search-toggle-btn');
  const searchBar  = document.getElementById('search-bar');
  const input      = document.getElementById('search-input');
  const closeBtn   = document.getElementById('search-close-btn');
  const results    = document.getElementById('search-results');

  toggleBtn.addEventListener('click', () => {
    searchBar.classList.toggle('active');
    if (searchBar.classList.contains('active')) input.focus();
    else { input.value = ''; results.innerHTML = ''; }
  });
  closeBtn.addEventListener('click', () => {
    searchBar.classList.remove('active');
    input.value = '';
    results.innerHTML = '';
  });

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    results.innerHTML = '';
    if (!q) return;
    const matches = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.includes(q))
    ).slice(0, 6);
    matches.forEach(p => {
      const li = document.createElement('li');
      li.innerHTML = `
        <img src="${p.image}" alt="${p.name}" />
        <div>
          <p class="sr-name">${p.name}</p>
          <p class="sr-price">${formatPrice(p.price)}</p>
        </div>`;
      li.addEventListener('click', () => {
        searchBar.classList.remove('active');
        input.value = '';
        results.innerHTML = '';
        openProductModal(p.id);
      });
      results.appendChild(li);
    });
    if (!matches.length) {
      results.innerHTML = '<li style="padding:.8rem;color:var(--warm-grey)">No sarees found for that search.</li>';
    }
  });
}

// ── RENDER PRODUCTS ────────────────────────────
function renderProducts() {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  let filtered = currentFilter === 'all'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === currentFilter);
  const toShow  = filtered.slice(0, visibleCount);
  const loadBtn = document.getElementById('load-more-btn');

  toShow.forEach((p, i) => {
    const discPct  = getDiscount(p.price, p.originalPrice);
    const wl       = isWishlisted(p.id);
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.id = p.id;
    card.innerHTML = `
      <div class="product-img-wrap" data-id="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <span class="product-badge ${p.badge === 'Bestseller' || p.badge === 'Heritage' ? 'gold-badge' : ''}">${p.badge}</span>
        <div class="product-actions">
          <button class="action-btn wishlist-toggle ${wl ? 'wishlisted' : ''}" data-id="${p.id}" aria-label="Add to wishlist">
            <i class="${wl ? 'fas' : 'far'} fa-heart"></i>
          </button>
          <button class="action-btn quick-view" data-id="${p.id}" aria-label="Quick view">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name" data-id="${p.id}">${p.name}</h3>
        <div class="product-rating">
          <span class="stars">${starHTML(p.rating)}</span>
          <span>${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price-new">${formatPrice(p.price)}</span>
          <span class="price-old">${formatPrice(p.originalPrice)}</span>
          <span class="price-save">${discPct}% off</span>
        </div>
        <button class="btn-add-cart" data-id="${p.id}">
          <i class="fas fa-shopping-bag"></i> Add to Cart
        </button>
      </div>`;
    grid.appendChild(card);
  });

  // Load more button visibility
  loadBtn.style.display = filtered.length > visibleCount ? 'inline-flex' : 'none';

  // Bind events on new cards
  grid.querySelectorAll('.product-img-wrap, .product-name').forEach(el => {
    el.addEventListener('click', e => openProductModal(+el.dataset.id));
  });
  grid.querySelectorAll('.quick-view').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); openProductModal(+btn.dataset.id); });
  });
  grid.querySelectorAll('.wishlist-toggle').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); toggleWishlist(+btn.dataset.id); });
  });
  grid.querySelectorAll('.btn-add-cart').forEach(btn => {
    btn.addEventListener('click', e => { e.stopPropagation(); addToCart(+btn.dataset.id); });
  });
}

// ── FILTER TABS ────────────────────────────────
function bindFilters() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      visibleCount  = PAGE_SIZE * 2;
      renderProducts();
    });
  });

  document.getElementById('load-more-btn').addEventListener('click', () => {
    visibleCount += PAGE_SIZE;
    renderProducts();
  });
}

function bindCategoryCards() {
  document.querySelectorAll('[data-filter]').forEach(el => {
    el.addEventListener('click', e => {
      const f = el.dataset.filter;
      if (!f) return;
      // Set active tab
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === f);
      });
      currentFilter = f;
      visibleCount = PAGE_SIZE * 2;
      renderProducts();
    });
  });
}

function bindFooterFilterLinks() {
  document.querySelectorAll('.footer-links-col a[data-filter], #mobile-nav-links a[data-filter]').forEach(a => {
    a.addEventListener('click', () => {
      const f = a.dataset.filter;
      if (!f) return;
      document.querySelectorAll('.filter-tab').forEach(t => {
        t.classList.toggle('active', t.dataset.filter === f);
      });
      currentFilter = f;
      visibleCount = PAGE_SIZE * 2;
      renderProducts();
    });
  });
}

// ── CART ───────────────────────────────────────
function addToCart(id, qty = 1) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id, qty, name: product.name, price: product.price, image: product.image, category: product.category });
  }
  savePersist();
  updateBadges();
  renderCartItems();
  toast(`"${product.name}" added to cart!`);
}
function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  savePersist();
  updateBadges();
  renderCartItems();
}
function updateQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  savePersist();
  renderCartItems();
}
function renderCartItems() {
  const container = document.getElementById('cart-items-container');
  const footer    = document.getElementById('cart-footer');
  const empty     = document.getElementById('cart-empty');
  if (cart.length === 0) {
    container.style.display = 'none';
    footer.style.display    = 'none';
    empty.style.display     = 'flex';
    return;
  }
  container.style.display = 'block';
  footer.style.display    = 'flex';
  empty.style.display     = 'none';
  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    subtotal += item.price * item.qty;
    return `
      <div class="cart-item" data-id="${item.id}">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
          <span class="cart-item-price">${formatPrice(item.price)}</span>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.id}" data-action="dec">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" data-id="${item.id}" data-action="inc">+</button>
            <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
          </div>
        </div>
      </div>`;
  }).join('');
  // Qty buttons
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updateQty(+btn.dataset.id, btn.dataset.action === 'inc' ? 1 : -1);
      updateBadges();
    });
  });
  container.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(+btn.dataset.id));
  });
  const shipping = subtotal >= 2999 ? 0 : 199;
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Free' : formatPrice(shipping);
  document.getElementById('cart-total').textContent    = formatPrice(subtotal + shipping);
}
function bindCart() {
  const btn       = document.getElementById('cart-btn');
  const drawer    = document.getElementById('cart-drawer');
  const closeBtn  = document.getElementById('cart-close-btn');
  const overlay   = document.getElementById('side-overlay');
  const contBtn   = document.getElementById('continue-shopping-btn');
  const checkout  = document.getElementById('checkout-btn');
  const emptyLink = document.querySelector('#cart-empty a');

  function openCart()  { drawer.classList.add('open');  overlay.classList.add('active');  document.body.style.overflow = 'hidden'; renderCartItems(); }
  function closeCart() { drawer.classList.remove('open'); closeOverlay(); }

  btn.addEventListener('click', openCart);
  closeBtn.addEventListener('click', closeCart);
  contBtn.addEventListener('click', closeCart);
  if (emptyLink) emptyLink.addEventListener('click', closeCart);
  checkout.addEventListener('click', () => {
    toast('Redirecting to checkout… (Demo mode)', 'info');
  });
  overlay.addEventListener('click', () => { closeCart(); closeWishlistDrawer(); });
  renderCartItems();
}

function closeOverlay() {
  const overlay = document.getElementById('side-overlay');
  const cart    = document.getElementById('cart-drawer');
  const wish    = document.getElementById('wishlist-drawer');
  if (!cart.classList.contains('open') && !wish.classList.contains('open')) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ── WISHLIST ───────────────────────────────────
function toggleWishlist(id) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;
  const idx = wishlist.findIndex(w => w.id === id);
  if (idx > -1) {
    wishlist.splice(idx, 1);
    toast(`Removed from wishlist`, 'info');
  } else {
    wishlist.push({ id, name: product.name, price: product.price, image: product.image, category: product.category });
    toast(`"${product.name}" added to wishlist!`);
  }
  savePersist();
  updateBadges();
  renderProducts();
  renderWishlistItems();
}
function renderWishlistItems() {
  const container = document.getElementById('wishlist-items-container');
  const empty     = document.getElementById('wishlist-empty');
  if (wishlist.length === 0) {
    container.style.display = 'none';
    empty.style.display     = 'flex';
    return;
  }
  container.style.display = 'block';
  empty.style.display     = 'none';
  container.innerHTML = wishlist.map(item => `
    <div class="wishlist-item" data-id="${item.id}">
      <img src="${item.image}" alt="${item.name}" />
      <div class="wishlist-item-info">
        <h4>${item.name}</h4>
        <p>${item.category.charAt(0).toUpperCase() + item.category.slice(1)}</p>
        <span class="cart-item-price">${formatPrice(item.price)}</span>
      </div>
      <div class="wishlist-item-actions">
        <button class="btn-add-to-cart-small" data-id="${item.id}">Add to Cart</button>
        <button class="remove-btn" data-id="${item.id}"><i class="fas fa-trash-alt"></i></button>
      </div>
    </div>`).join('');
  container.querySelectorAll('.btn-add-to-cart-small').forEach(btn => {
    btn.addEventListener('click', () => addToCart(+btn.dataset.id));
  });
  container.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlist(+btn.dataset.id));
  });
}
function closeWishlistDrawer() {
  document.getElementById('wishlist-drawer').classList.remove('open');
  closeOverlay();
}
function bindWishlist() {
  const btn      = document.getElementById('wishlist-btn');
  const drawer   = document.getElementById('wishlist-drawer');
  const closeBtn = document.getElementById('wishlist-close-btn');

  btn.addEventListener('click', () => {
    drawer.classList.add('open');
    document.getElementById('side-overlay').classList.add('active');
    document.body.style.overflow = 'hidden';
    renderWishlistItems();
  });
  closeBtn.addEventListener('click', closeWishlistDrawer);
  renderWishlistItems();
}

// ── BADGES ────────────────────────────────────
function updateBadges() {
  document.getElementById('cart-count').textContent     = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('wishlist-count').textContent = wishlist.length;
}

// ── PRODUCT MODAL ─────────────────────────────
function openProductModal(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const modal   = document.getElementById('product-modal');
  const bg      = document.getElementById('modal-bg');
  const content = document.getElementById('modal-content');
  const discPct = getDiscount(p.price, p.originalPrice);
  content.innerHTML = `
    <div class="modal-body">
      <div class="modal-img">
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="modal-info">
        <span class="modal-badge">${p.badge}</span>
        <h2 class="modal-title">${p.name}</h2>
        <div class="modal-rating">
          <span class="stars">${starHTML(p.rating)}</span>
          <span>${p.rating} · ${p.reviews} reviews</span>
        </div>
        <div class="modal-price">
          <span class="price-new">${formatPrice(p.price)}</span>
          <span class="price-old">${formatPrice(p.originalPrice)}</span>
          <span class="price-save">${discPct}% off</span>
        </div>
        <p class="modal-desc">${p.description}</p>
        <div class="modal-specs">
          <div class="modal-spec-row"><span>Fabric</span><span>${p.fabric}</span></div>
          <div class="modal-spec-row"><span>Colour</span><span>${p.color}</span></div>
          <div class="modal-spec-row"><span>Occasion</span><span>${p.occasion}</span></div>
          <div class="modal-spec-row"><span>Blouse Piece</span><span>${p.blouse}</span></div>
          <div class="modal-spec-row"><span>Care</span><span>${p.care}</span></div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary modal-add-cart" data-id="${p.id}">
            <i class="fas fa-shopping-bag"></i> Add to Cart
          </button>
          <button class="btn btn-outline-dark modal-wishlist" data-id="${p.id}">
            <i class="${isWishlisted(p.id) ? 'fas' : 'far'} fa-heart"></i>
            ${isWishlisted(p.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
          </button>
        </div>
      </div>
    </div>`;
  modal.classList.add('open');
  bg.classList.add('open');
  document.body.style.overflow = 'hidden';

  content.querySelector('.modal-add-cart').addEventListener('click', () => {
    addToCart(+content.querySelector('.modal-add-cart').dataset.id);
    closeProductModal();
  });
  content.querySelector('.modal-wishlist').addEventListener('click', () => {
    toggleWishlist(+content.querySelector('.modal-wishlist').dataset.id);
    closeProductModal();
  });
}
function closeProductModal() {
  document.getElementById('product-modal').classList.remove('open');
  document.getElementById('modal-bg').classList.remove('open');
  document.body.style.overflow = '';
}
function bindModal() {
  document.getElementById('modal-close-btn').addEventListener('click', closeProductModal);
  document.getElementById('modal-bg').addEventListener('click', closeProductModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeProductModal(); } });
}

// ── REVIEWS ───────────────────────────────────
function renderReviews() {
  const grid = document.getElementById('reviews-carousel');
  grid.innerHTML = REVIEWS_DATA.map(r => `
    <article class="review-card">
      <div class="review-header">
        <div class="reviewer-avatar">${r.avatar}</div>
        <div class="reviewer-info">
          <h4>${r.name}</h4>
          <span>${r.location}</span>
        </div>
      </div>
      <div class="review-stars">${starHTML(r.rating)}</div>
      <p class="review-text">"${r.review}"</p>
      <p class="review-saree">Purchased: ${r.saree}</p>
      <p class="review-date">${r.date}</p>
    </article>`).join('');
}

// ── FORMS ─────────────────────────────────────
function bindForms() {
  // Newsletter
  document.getElementById('newsletter-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('nl-email').value.trim();
    if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      toast('Please enter a valid email address.', 'info');
      return;
    }
    document.getElementById('newsletter-form').style.display = 'none';
    document.getElementById('nl-success').style.display = 'block';
    toast('Subscribed successfully! 🎉');
  });

  // Contact
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();
    if (!name || !email || !message) {
      toast('Please fill in all required fields.', 'info');
      return;
    }
    document.getElementById('cf-success').style.display = 'block';
    document.getElementById('contact-form').querySelector('.btn').disabled = true;
    toast('Message sent successfully!');
    setTimeout(() => {
      document.getElementById('cf-success').style.display = 'none';
      document.getElementById('contact-form').reset();
      document.getElementById('contact-form').querySelector('.btn').disabled = false;
    }, 5000);
  });
}

// ── SECTION ANIMATIONS ────────────────────────
function observeSections() {
  const style = document.createElement('style');
  style.textContent = `
    .fade-up { opacity: 0; transform: translateY(30px); transition: opacity .6s ease, transform .6s ease; }
    .fade-up.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  const targets = document.querySelectorAll(
    '.category-card, .product-card, .feature-card, .review-card, .about-inner > *, .contact-grid > *'
  );
  targets.forEach(el => el.classList.add('fade-up'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 60);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
}
