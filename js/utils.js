// ByteMart Utility Functions

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);
};

const getQueryParams = () => {
  const params = new URLSearchParams(window.location.search);
  return Object.fromEntries(params.entries());
};

const getProductById = (id) => {
  return products.find(p => p.id === parseInt(id));
};

const getProductsByCategory = (categoryId) => {
  return products.filter(p => p.category === categoryId);
};

const getFeaturedProducts = () => {
  return products.filter(p => p.featured);
};

const getCategoryById = (id) => {
  return categories.find(c => c.id === id);
};

const generateStarRating = (rating) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  let html = '<div class="star-rating"><div class="star-rating-stars">';
  for (let i = 0; i < fullStars; i++) html += '<span class="star-rating-star">★</span>';
  if (hasHalfStar) html += '<span class="star-rating-star">★</span>';
  for (let i = 0; i < emptyStars; i++) html += '<span class="star-rating-star empty">★</span>';
  html += '</div><span class="star-rating-value">' + rating + '</span></div>';
  return html;
};

const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => { clearTimeout(timeout); func(...args); };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Create a product card with modern overlay (wishlist + quick view)
 */
const createProductCard = (product) => {
  const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;
  const wishlisted = typeof isWishlisted === 'function' ? isWishlisted(product.id) : false;

  return `
    <article class="product-card" data-product-id="${product.id}">
      <div class="product-card-image-wrapper">
        <img src="${product.image}" alt="${product.name}" class="product-card-image" loading="lazy">
        ${discount > 0 ? `<span class="badge badge-danger">-${discount}%</span>` : ''}
        ${product.new ? `<span class="badge badge-primary">New</span>` : ''}
        <div class="product-card-overlay">
          <button class="product-card-overlay-btn wishlist-btn ${wishlisted ? 'wishlisted' : ''}" 
                  data-product-id="${product.id}" 
                  onclick="toggleWishlist(${product.id}, event)" 
                  aria-label="Toggle wishlist">${wishlisted ? '❤️' : '🤍'}</button>
          <button class="product-card-overlay-btn quick-view-btn" 
                  data-product-id="${product.id}" 
                  onclick="openQuickView(${product.id}, event)" 
                  aria-label="Quick view">👁️</button>
        </div>
      </div>
      <div class="product-card-body">
        <span class="product-card-brand">${product.brand}</span>
        <h3 class="product-card-title">${product.name}</h3>
        <div class="product-card-rating">${generateStarRating(product.rating)}</div>
        <div class="product-card-price-container">
          <span class="product-card-price">${formatPrice(product.price)}</span>
          ${product.originalPrice && product.originalPrice !== product.price ? `<span class="product-card-original-price">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <button class="btn btn-primary btn-sm btn-block" onclick="addToCart(${product.id})">Add to Cart</button>
      </div>
    </article>
  `;
};

// === TOAST NOTIFICATION SYSTEM ===
const ensureToastContainer = () => {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
};

const showNotification = (message, type = 'success') => {
  const container = ensureToastContainer();

  const icons = { success: '✓', danger: '✕', info: 'ℹ', warning: '⚠' };
  const toastType = type === 'warning' ? 'info' : type;

  const toast = document.createElement('div');
  toast.className = `toast toast-${toastType}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.info}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close" aria-label="Close">&times;</button>
    <div class="toast-progress"></div>
  `;

  container.appendChild(toast);

  // Close button
  toast.querySelector('.toast-close').addEventListener('click', () => dismissToast(toast));

  // Auto-dismiss after 3s
  setTimeout(() => dismissToast(toast), 3000);
};

const dismissToast = (toast) => {
  if (!toast || toast.classList.contains('toast-exit')) return;
  toast.classList.add('toast-exit');
  setTimeout(() => toast.remove(), 300);
};

// === SCROLL REVEAL ===
const initScrollReveal = () => {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (revealElements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observer.observe(el));
};

// === QUICK VIEW MODAL ===
const openQuickView = (productId, event) => {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  const product = getProductById(productId);
  if (!product) return;

  let overlay = document.querySelector('.quick-view-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'quick-view-overlay';
    overlay.innerHTML = `
      <div class="quick-view-modal">
        <button class="quick-view-close" aria-label="Close">✕</button>
        <img class="quick-view-image" src="" alt="">
        <div class="quick-view-info">
          <span class="quick-view-brand"></span>
          <h2 class="quick-view-title"></h2>
          <div class="quick-view-rating"></div>
          <div class="quick-view-price"></div>
          <p class="quick-view-desc"></p>
          <div class="quick-view-actions" style="display:flex;gap:12px;margin-top:auto;"></div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeQuickView();
    });
    overlay.querySelector('.quick-view-close').addEventListener('click', closeQuickView);
  }

  // Populate
  overlay.querySelector('.quick-view-image').src = product.image;
  overlay.querySelector('.quick-view-image').alt = product.name;
  overlay.querySelector('.quick-view-brand').textContent = product.brand;
  overlay.querySelector('.quick-view-title').textContent = product.name;
  overlay.querySelector('.quick-view-rating').innerHTML = generateStarRating(product.rating) + `<span style="font-size:13px;color:var(--text-muted);margin-left:8px;">(${product.reviews} reviews)</span>`;
  overlay.querySelector('.quick-view-price').innerHTML = `<span style="font-size:28px;font-weight:700;color:var(--primary);">${formatPrice(product.price)}</span>${product.originalPrice && product.originalPrice !== product.price ? `<span style="font-size:16px;color:var(--text-muted);text-decoration:line-through;margin-left:12px;">${formatPrice(product.originalPrice)}</span>` : ''}`;
  overlay.querySelector('.quick-view-desc').textContent = product.description;
  overlay.querySelector('.quick-view-actions').innerHTML = `
    <button class="btn btn-primary btn-lg" style="flex:1" onclick="addToCart(${product.id}); closeQuickView();">Add to Cart</button>
    <a href="product.html?id=${product.id}" class="btn btn-outline btn-lg" style="flex:1">View Details</a>
  `;

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeQuickView = () => {
  const overlay = document.querySelector('.quick-view-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

// Close quick view on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeQuickView();
  }
});

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone);
const generateOrderId = () => 'BM' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();

// Initialize scroll reveal on DOM ready
document.addEventListener('DOMContentLoaded', initScrollReveal);