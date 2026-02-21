/* ============================================================
   BatchBatter — theme.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Cart State ──────────────────────────────────────────────
  let cart = JSON.parse(localStorage.getItem('bb_cart') || '[]');

  function saveCart() {
    localStorage.setItem('bb_cart', JSON.stringify(cart));
    updateCartUI();
  }

  function updateCartUI() {
    const total = cart.reduce((sum, i) => sum + i.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
      el.textContent = total;
      el.style.display = total > 0 ? 'flex' : 'none';
    });
    renderCartItems();
  }

  function renderCartItems() {
    const body = document.querySelector('.cart-body');
    if (!body) return;

    if (cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🛒</div>
          <p>Your cart is empty</p>
          <p style="font-size:0.85rem;margin-top:0.4rem;color:var(--muted)">Add some fresh batter!</p>
        </div>`;
      document.querySelector('.cart-footer').style.display = 'none';
      return;
    }

    document.querySelector('.cart-footer').style.display = 'block';
    let html = '';
    let subtotal = 0;

    cart.forEach((item, idx) => {
      subtotal += item.price * item.qty;
      html += `
        <div class="cart-item">
          <div class="cart-item-img">🫙</div>
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-variant">${item.variant}</div>
            <div class="cart-item-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
            <div class="cart-qty">
              <button class="qty-btn" onclick="updateQty(${idx}, -1)">−</button>
              <span class="qty-num">${item.qty}</span>
              <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
            </div>
          </div>
        </div>`;
    });

    body.innerHTML = html;
    const subtotalEl = document.querySelector('.cart-subtotal span:last-child');
    if (subtotalEl) subtotalEl.textContent = '₹' + subtotal.toLocaleString('en-IN');
  }

  window.updateQty = function(idx, delta) {
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveCart();
  };

  // ── Add to Cart ─────────────────────────────────────────────
  window.addToCart = function(name, variant, price) {
    const existing = cart.find(i => i.name === name && i.variant === variant);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ name, variant, price: parseInt(price), qty: 1 });
    }
    saveCart();
    openCart();
    showToast('🛒 Added to cart!');
  };

  // ── Cart Drawer ─────────────────────────────────────────────
  function openCart() {
    document.querySelector('.cart-drawer')?.classList.add('open');
    document.querySelector('.cart-overlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.querySelector('.cart-drawer')?.classList.remove('open');
    document.querySelector('.cart-overlay')?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', openCart);
  });
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.cart-overlay')?.addEventListener('click', closeCart);

  // Checkout redirect
  document.querySelector('.cart-checkout')?.addEventListener('click', () => {
    if (cart.length === 0) return;
    showToast('Redirecting to checkout...');
    setTimeout(() => window.location.href = '/checkout', 1000);
  });

  // ── Size Selector ───────────────────────────────────────────
  document.querySelectorAll('.size-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.size-options');
      group.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // update price display
      const priceEl = btn.closest('.product-body')?.querySelector('.product-price');
      if (priceEl && btn.dataset.price) {
        priceEl.textContent = '₹' + parseInt(btn.dataset.price).toLocaleString('en-IN');
      }
    });
  });

  // ── Add to Cart button ──────────────────────────────────────
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const card    = btn.closest('.product-card');
      const name    = card.querySelector('.product-body h3')?.textContent || 'Dosa Batter';
      const active  = card.querySelector('.size-btn.active');
      const variant = active?.textContent || '1 kg';
      const price   = active?.dataset.price || 159;
      addToCart(name, variant, price);
    });
  });

  // ── Mobile Menu ─────────────────────────────────────────────
  const hamburger  = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  hamburger?.addEventListener('click', () => {
    mobileMenu?.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (mobileMenu?.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  mobileMenu?.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // ── Smooth Scroll ───────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── Toast ───────────────────────────────────────────────────
  let toastTimeout;
  window.showToast = function(msg) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = msg;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
  };

  // ── Scroll Animations ───────────────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.how-card, .blog-card, .product-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // ── Contact Form ────────────────────────────────────────────
  document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = this.querySelector('[name="name"]')?.value;
    const kg   = this.querySelector('[name="quantity"]')?.value;
    const msg  = this.querySelector('[name="message"]')?.value;

    // Build WhatsApp message
    const waMsg = encodeURIComponent(
      `Hi BatchBatter! I'm ${name} and I'd like to order ${kg}kg of dosa batter.\n\n${msg}`
    );
    window.open(`https://wa.me/919999999999?text=${waMsg}`, '_blank');
    showToast('✅ Opening WhatsApp...');
    this.reset();
  });

  // ── Init ────────────────────────────────────────────────────
  updateCartUI();
});
