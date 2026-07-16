// ByteMart App - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
  // === GLOBAL INITIALIZATION ===
  initAnnouncementBar();
  initMobileMenu();
  initProductCardClicks();
  initDarkMode();
  initBackToTop();

  // === PAGE-SPECIFIC INITIALIZATION ===
  const pageId = document.body.id;

  switch (pageId) {
    case 'home-page':
      initHomePage();
      break;
    case 'products-page':
      initProductsPage();
      break;
    case 'product-page':
      initProductDetailsPage();
      break;
    case 'cart-page':
      initCartPage();
      break;
    case 'checkout-page':
      initCheckoutPage();
      break;
    case 'success-page':
      initSuccessPage();
      break;
  }
});

// ============================================
// GLOBAL COMPONENTS
// ============================================

/**
 * Announcement bar close button
 */
const initAnnouncementBar = () => {
  const closeBtn = document.querySelector('.announcement-bar-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      const bar = document.querySelector('.announcement-bar');
      if (bar) {
        bar.style.transition = 'all 0.3s ease';
        bar.style.maxHeight = bar.scrollHeight + 'px';
        requestAnimationFrame(() => {
          bar.style.maxHeight = '0';
          bar.style.padding = '0';
          bar.style.overflow = 'hidden';
        });
        setTimeout(() => bar.remove(), 300);
      }
    });
  }
};

/**
 * Mobile hamburger menu toggle
 */
const initMobileMenu = () => {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
      menuBtn.classList.toggle('active');
    });

    // Close on link click
    mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        menuBtn.classList.remove('active');
      });
    });
  }
};

/**
 * Make product cards clickable → navigate to product details
 */
const initProductCardClicks = () => {
  document.addEventListener('click', (e) => {
    // Don't navigate if clicking the "Add to Cart" button, overlay buttons, or links
    if (e.target.closest('.btn') || e.target.closest('.product-card-overlay-btn')) return;

    const card = e.target.closest('.product-card');
    if (card) {
      const productId = card.dataset.productId;
      if (productId) {
        window.location.href = `product.html?id=${productId}`;
      }
    }
  });
};

// ============================================
// DARK MODE
// ============================================

const initDarkMode = () => {
  const toggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('bytemart_theme') || 'light';

  // Apply saved theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (toggle) {
    toggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('bytemart_theme', next);
      toggle.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }
};

// ============================================
// BACK TO TOP
// ============================================

const initBackToTop = () => {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// ============================================
// HOME PAGE
// ============================================

const initHomePage = () => {
  renderCategoriesGrid();
  renderFeaturedProducts();
  renderDealsGrid();
  initDealCountdown();
  renderTestimonials();
  initTestimonialCarousel();
};

/**
 * Render the 6 category cards
 */
const renderCategoriesGrid = () => {
  const grid = document.getElementById('categories-grid');
  if (!grid) return;

  grid.innerHTML = categories.map(cat => `
    <a href="products.html?category=${cat.id}" class="category-card">
      <div class="category-card-icon">${cat.icon}</div>
      <h3 class="category-card-title">${cat.name}</h3>
      <span class="category-card-count">${cat.count} Products</span>
    </a>
  `).join('');
};

/**
 * Render 8 featured products in a 4x2 grid
 */
const renderFeaturedProducts = () => {
  const grid = document.getElementById('featured-products-grid');
  if (!grid) return;

  const featured = getFeaturedProducts().slice(0, 8);
  grid.innerHTML = featured.map(product => createProductCard(product)).join('');
};

/**
 * Render today's deals section
 */
const renderDealsGrid = () => {
  const grid = document.getElementById('deals-grid');
  if (!grid) return;

  // Pick products with highest discounts
  const deals = products
    .filter(p => p.originalPrice && p.originalPrice !== p.price)
    .map(p => ({ ...p, discountPercent: Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100) }))
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 4);

  grid.innerHTML = deals.map(deal => `
    <div class="deal-card" data-product-id="${deal.id}" style="cursor:pointer" onclick="window.location.href='product.html?id=${deal.id}'">
      <img src="${deal.image}" alt="${deal.name}" class="deal-card-image" loading="lazy">
      <h3 class="deal-card-title">${deal.name}</h3>
      <div>
        <span class="deal-card-price">${formatPrice(deal.price)}</span>
        <span class="deal-card-original">${formatPrice(deal.originalPrice)}</span>
      </div>
      <span class="badge badge-danger mt-sm">${deal.discountPercent}% OFF</span>
    </div>
  `).join('');
};

// ============================================
// DEAL COUNTDOWN TIMER
// ============================================

const initDealCountdown = () => {
  const container = document.getElementById('deals-countdown');
  if (!container) return;

  // Set deal end time to midnight tonight
  const now = new Date();
  const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);

  const updateCountdown = () => {
    const now = new Date();
    const diff = endOfDay - now;

    if (diff <= 0) {
      container.innerHTML = '<span class="countdown-label">Deals have ended! Check back tomorrow.</span>';
      return;
    }

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    container.innerHTML = `
      <span class="countdown-label">⏰ Ends in</span>
      <div class="countdown-timer">
        <div class="countdown-block">
          <span class="countdown-number">${String(hours).padStart(2, '0')}</span>
          <span class="countdown-unit">Hours</span>
        </div>
        <div class="countdown-block">
          <span class="countdown-number">${String(minutes).padStart(2, '0')}</span>
          <span class="countdown-unit">Min</span>
        </div>
        <div class="countdown-block">
          <span class="countdown-number">${String(seconds).padStart(2, '0')}</span>
          <span class="countdown-unit">Sec</span>
        </div>
      </div>
    `;
  };

  updateCountdown();
  setInterval(updateCountdown, 1000);
};

// ============================================
// TESTIMONIAL CAROUSEL
// ============================================

let testimonialCurrentSlide = 0;
let testimonialAutoplay = null;

const renderTestimonials = () => {
  const grid = document.getElementById('testimonials-grid');
  if (!grid) return;

  grid.innerHTML = testimonials.map(t => `
    <div class="testimonial-card">
      <p class="testimonial-card-text">"${t.text}"</p>
      <div class="flex items-center gap-base">
        <img src="${t.avatar}" alt="${t.name}" style="width:48px;height:48px;border-radius:50%;object-fit:cover;">
        <div>
          <div class="testimonial-card-author">${t.name}</div>
          <div class="testimonial-card-role">${t.role}</div>
        </div>
      </div>
    </div>
  `).join('');
};

const initTestimonialCarousel = () => {
  const dotsContainer = document.getElementById('carousel-dots');
  const grid = document.getElementById('testimonials-grid');
  if (!dotsContainer || !grid) return;

  const cards = grid.querySelectorAll('.testimonial-card');
  if (cards.length === 0) return;

  // Calculate how many cards to show per view
  const getCardsPerView = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  let cardsPerView = getCardsPerView();
  let totalSlides = Math.ceil(cards.length / cardsPerView);

  const renderDots = () => {
    cardsPerView = getCardsPerView();
    totalSlides = Math.ceil(cards.length / cardsPerView);
    
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `carousel-dot${i === testimonialCurrentSlide ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToTestimonialSlide(i));
      dotsContainer.appendChild(dot);
    }
  };

  const goToTestimonialSlide = (index) => {
    cardsPerView = getCardsPerView();
    totalSlides = Math.ceil(cards.length / cardsPerView);
    testimonialCurrentSlide = Math.max(0, Math.min(index, totalSlides - 1));

    // Hide all cards, show only current group
    cards.forEach((card, i) => {
      const start = testimonialCurrentSlide * cardsPerView;
      const end = start + cardsPerView;
      if (i >= start && i < end) {
        card.style.display = '';
        card.style.animation = 'fadeInUp 0.5s ease forwards';
        card.style.animationDelay = `${(i - start) * 0.1}s`;
      } else {
        card.style.display = 'none';
      }
    });

    // Update dots
    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === testimonialCurrentSlide);
    });
  };

  // Arrow buttons
  const prevArrow = document.getElementById('carousel-prev');
  const nextArrow = document.getElementById('carousel-next');
  
  if (prevArrow) {
    prevArrow.addEventListener('click', () => {
      const prev = testimonialCurrentSlide > 0 ? testimonialCurrentSlide - 1 : totalSlides - 1;
      goToTestimonialSlide(prev);
    });
  }
  
  if (nextArrow) {
    nextArrow.addEventListener('click', () => {
      const next = testimonialCurrentSlide < totalSlides - 1 ? testimonialCurrentSlide + 1 : 0;
      goToTestimonialSlide(next);
    });
  }

  renderDots();
  goToTestimonialSlide(0);

  // Autoplay every 5s
  testimonialAutoplay = setInterval(() => {
    const next = testimonialCurrentSlide < totalSlides - 1 ? testimonialCurrentSlide + 1 : 0;
    goToTestimonialSlide(next);
  }, 5000);

  // Recalculate on resize
  window.addEventListener('resize', debounce(() => {
    renderDots();
    goToTestimonialSlide(0);
  }, 250));
};

// ============================================
// PRODUCTS PAGE
// ============================================

const initProductsPage = () => {
  // Check URL for category filter
  const params = getQueryParams();
  if (params.category) {
    const checkbox = document.querySelector(`.filter-category[value="${params.category}"]`);
    if (checkbox) {
      checkbox.checked = true;
      window.activeFilters.categories = [params.category];
    }
  }

  // Render initial product grid
  const results = getFilteredProducts();
  renderProductResults(results);

  // Initialize pagination
  initPagination();
};

// ============================================
// PAGINATION
// ============================================

const PRODUCTS_PER_PAGE = 6;
let currentPage = 1;

const initPagination = () => {
  // Pagination is handled dynamically after filtering
  updatePagination();
};

const updatePagination = () => {
  const paginationContainer = document.querySelector('.pagination');
  if (!paginationContainer) return;

  const results = getFilteredProducts();
  const totalPages = Math.ceil(results.length / PRODUCTS_PER_PAGE);

  if (totalPages <= 1) {
    paginationContainer.style.display = 'none';
    return;
  }

  paginationContainer.style.display = 'flex';
  let html = `<button class="pagination-btn" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>‹</button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }

  html += `<button class="pagination-btn" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>›</button>`;
  paginationContainer.innerHTML = html;
};

const goToPage = (page) => {
  const results = getFilteredProducts();
  const totalPages = Math.ceil(results.length / PRODUCTS_PER_PAGE);

  if (page < 1 || page > totalPages) return;
  currentPage = page;

  // Render paginated results
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const paginatedResults = results.slice(start, start + PRODUCTS_PER_PAGE);
  renderProductResults(paginatedResults);
  updatePagination();

  // Scroll to top of product grid
  const grid = document.getElementById('product-grid');
  if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

// Override updateProductGrid to include pagination
const _originalUpdateProductGrid = typeof updateProductGrid !== 'undefined' ? updateProductGrid : null;
window.updateProductGrid = () => {
  currentPage = 1; // Reset to page 1 on filter/sort/search change
  const results = getFilteredProducts();
  const totalPages = Math.ceil(results.length / PRODUCTS_PER_PAGE);

  if (totalPages > 1) {
    const start = 0;
    const paginatedResults = results.slice(start, start + PRODUCTS_PER_PAGE);
    renderProductResults(paginatedResults);
  } else {
    renderProductResults(results);
  }

  updatePagination();
};

// ============================================
// PRODUCT DETAILS PAGE
// ============================================

const initProductDetailsPage = () => {
  const params = getQueryParams();
  const productId = params.id;

  if (!productId) {
    showNotification('Product not found', 'danger');
    return;
  }

  const product = getProductById(productId);
  if (!product) {
    showNotification('Product not found', 'danger');
    return;
  }

  // Update page title
  document.title = `${product.name} | ByteMart`;

  // Populate product details
  populateProductDetails(product);

  // Initialize tabs
  initProductTabs();

  // Initialize quantity selector
  initQuantitySelector(product);

  // Initialize Add to Cart
  initAddToCartButton(product);

  // Initialize Buy Now
  const buyNowBtn = document.getElementById('buy-now-btn');
  if (buyNowBtn) {
    buyNowBtn.addEventListener('click', () => {
      const qtyInput = document.getElementById('quantity-input');
      const quantity = parseInt(qtyInput?.value) || 1;
      addToCart(product.id, quantity);
      window.location.href = 'checkout.html';
    });
  }

  // Render related products
  renderRelatedProducts(product);
};

const populateProductDetails = (product) => {
  // Breadcrumb
  const breadcrumb = document.getElementById('breadcrumb-product');
  if (breadcrumb) breadcrumb.textContent = product.name;

  // Main image
  const mainImage = document.getElementById('main-product-image');
  if (mainImage) {
    mainImage.src = product.image;
    mainImage.alt = product.name;
  }

  // Generate multiple thumbnails (using same image but simulating gallery)
  const thumbnailsContainer = document.querySelector('.product-thumbnails');
  if (thumbnailsContainer) {
    // Create 3-4 thumbnail variations
    let thumbHtml = `<img src="${product.image}" alt="${product.name}" class="product-thumbnail active">`;
    // Add slight URL variations for demo (different crop params)
    const variations = ['&q=70', '&q=60', '&q=80'];
    variations.forEach(v => {
      thumbHtml += `<img src="${product.image}${v}" alt="${product.name} view" class="product-thumbnail">`;
    });
    thumbnailsContainer.innerHTML = thumbHtml;
  }

  // Brand
  const brand = document.getElementById('product-brand');
  if (brand) brand.textContent = product.brand;

  // Title
  const title = document.getElementById('product-title');
  if (title) title.textContent = product.name;

  // Rating
  const rating = document.getElementById('product-rating');
  if (rating) {
    rating.innerHTML = generateStarRating(product.rating) +
      `<span class="text-sm text-secondary">(${product.reviews} reviews)</span>`;
  }

  // Price
  const price = document.getElementById('product-price');
  if (price) price.textContent = formatPrice(product.price);

  const originalPrice = document.getElementById('product-original-price');
  if (originalPrice && product.originalPrice && product.originalPrice !== product.price) {
    originalPrice.textContent = formatPrice(product.originalPrice);
  }

  const discount = document.getElementById('product-discount');
  if (discount && product.originalPrice && product.originalPrice !== product.price) {
    const discountPercent = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    discount.textContent = `-${discountPercent}%`;
  }

  // Description
  const description = document.getElementById('product-description');
  if (description) description.textContent = product.description;

  // SKU & Warranty
  const sku = document.getElementById('product-sku');
  if (sku) sku.textContent = product.sku || 'N/A';
  
  const warranty = document.getElementById('product-warranty');
  if (warranty) warranty.textContent = product.warranty || 'No Warranty';

  // Colors
  const colorsContainer = document.getElementById('product-colors');
  const colorOptions = document.getElementById('color-options');
  if (colorsContainer && colorOptions) {
    if (product.colors && product.colors.length > 0) {
      colorsContainer.style.display = 'block';
      colorOptions.innerHTML = product.colors.map(color => 
        `<span class="badge" style="background: var(--background-secondary); color: var(--text-primary); border: 1px solid var(--border);">${color}</span>`
      ).join('');
    } else {
      colorsContainer.style.display = 'none';
    }
  }

  // Stock status
  const stock = document.getElementById('product-stock');
  if (stock) {
    stock.innerHTML = product.inStock
      ? '<span class="stock-badge">✓ In Stock</span>'
      : '<span class="stock-badge out-of-stock">✗ Out of Stock</span>';
  }

  // Tab description
  const tabDescription = document.getElementById('tab-description');
  if (tabDescription) tabDescription.textContent = product.description;

  // Specifications table
  const specsTable = document.getElementById('specs-table');
  if (specsTable && product.specs) {
    specsTable.innerHTML = Object.entries(product.specs).map(([key, value]) =>
      `<tr><td>${key}</td><td>${value}</td></tr>`
    ).join('');
  }

  // Features
  const featuresContainer = document.getElementById('tab-features');
  const featuresList = document.getElementById('features-list');
  if (featuresContainer && featuresList) {
    if (product.features && product.features.length > 0) {
      featuresContainer.style.display = 'block';
      featuresList.innerHTML = product.features.map(feature => 
        `<li class="mb-xs">• ${feature}</li>`
      ).join('');
    } else {
      featuresContainer.style.display = 'none';
    }
  }

  // Reviews
  const reviewsScore = document.querySelector('.reviews-score');
  if (reviewsScore) reviewsScore.textContent = product.rating;

  const reviewsCount = document.querySelector('.reviews-count');
  if (reviewsCount) reviewsCount.textContent = `Based on ${product.reviews} reviews`;
};

const initProductTabs = () => {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Remove active from all
      tabButtons.forEach(b => b.classList.remove('active'));
      tabPanels.forEach(p => p.classList.remove('active'));

      // Activate clicked tab
      btn.classList.add('active');
      const panel = document.getElementById(`${targetTab}-panel`);
      if (panel) panel.classList.add('active');
    });
  });
};

const initQuantitySelector = (product) => {
  const minusBtn = document.getElementById('qty-minus');
  const plusBtn = document.getElementById('qty-plus');
  const qtyInput = document.getElementById('quantity-input');

  if (minusBtn && qtyInput) {
    minusBtn.addEventListener('click', () => {
      const current = parseInt(qtyInput.value) || 1;
      if (current > 1) qtyInput.value = current - 1;
    });
  }

  if (plusBtn && qtyInput) {
    plusBtn.addEventListener('click', () => {
      const current = parseInt(qtyInput.value) || 1;
      qtyInput.value = current + 1;
    });
  }
};

const initAddToCartButton = (product) => {
  const addBtn = document.getElementById('add-to-cart-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      const qtyInput = document.getElementById('quantity-input');
      const quantity = parseInt(qtyInput?.value) || 1;
      addToCart(product.id, quantity);
    });
  }
};

const renderRelatedProducts = (product) => {
  const grid = document.getElementById('related-products');
  if (!grid) return;

  const related = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // If not enough in same category, fill with other products
  if (related.length < 4) {
    const others = products
      .filter(p => p.id !== product.id && !related.find(r => r.id === p.id))
      .slice(0, 4 - related.length);
    related.push(...others);
  }

  grid.innerHTML = related.map(p => createProductCard(p)).join('');
};

// ============================================
// CART PAGE
// ============================================

const initCartPage = () => {
  renderCartItems();
  renderOrderSummary();

  // Clear cart button
  const clearCartBtn = document.getElementById('clear-cart-btn');
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      clearCart();
      renderCartItems();
      renderOrderSummary();
    });
  }
};

// ============================================
// CHECKOUT PAGE
// ============================================

const initCheckoutPage = () => {
  renderCheckoutSummary();
  initCheckoutForm();

  // Redirect to cart if empty
  if (cart.length === 0) {
    showNotification('Your cart is empty. Add items before checking out.', 'danger');
  }
};

const renderCheckoutSummary = () => {
  const summaryContainer = document.getElementById('checkout-summary');
  if (!summaryContainer) return;

  const summary = getCartSummary();

  if (cart.length === 0) {
    summaryContainer.innerHTML = `
      <h3 class="order-summary-title">Order Summary</h3>
      <p class="text-secondary">Your cart is empty</p>
      <a href="products.html" class="btn btn-primary btn-block mt-lg">Shop Now</a>
    `;
    return;
  }

  let itemsHtml = cart.map(item => `
    <div class="flex items-center gap-base mb-base">
      <img src="${item.image}" alt="${item.name}" style="width:48px;height:48px;object-fit:cover;border-radius:var(--border-radius);">
      <div style="flex:1">
        <div class="text-sm font-medium">${item.name}</div>
        <div class="text-xs text-muted">Qty: ${item.quantity}</div>
      </div>
      <div class="font-semibold">${formatPrice(item.price * item.quantity)}</div>
    </div>
  `).join('');

  let discountRow = '';
  if (summary.discount > 0) {
    discountRow = `
    <div class="summary-row discount">
      <span>Discount</span>
      <span>-${formatPrice(summary.discount)}</span>
    </div>
    `;
  }

  summaryContainer.innerHTML = `
    <h3 class="order-summary-title">Order Summary</h3>
    <div class="mb-lg" style="max-height:300px;overflow-y:auto;">
      ${itemsHtml}
    </div>
    <div class="summary-row">
      <span>Subtotal (${summary.itemCount} items)</span>
      <span>${formatPrice(summary.subtotal)}</span>
    </div>
    ${discountRow}
    <div class="summary-row">
      <span>Tax (18% GST)</span>
      <span>${formatPrice(summary.tax)}</span>
    </div>
    <div class="summary-row">
      <span>Shipping</span>
      <span>${summary.shipping === 0 ? 'FREE' : formatPrice(summary.shipping)}</span>
    </div>
    <div class="summary-row total">
      <span>Total</span>
      <span class="summary-value">${formatPrice(summary.total)}</span>
    </div>
  `;
};

const initCheckoutForm = () => {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      showNotification('Your cart is empty!', 'danger');
      return;
    }

    // Validate all fields
    const isValid = validateCheckoutForm(form);
    if (!isValid) return;

    // Generate order
    const orderId = generateOrderId();
    const orderData = {
      orderId: orderId,
      items: [...cart],
      summary: getCartSummary(),
      shipping: {
        name: form.querySelector('#full-name').value,
        email: form.querySelector('#email').value,
        address: form.querySelector('#address').value,
        city: form.querySelector('#city').value,
        state: form.querySelector('#state').value,
        zip: form.querySelector('#zip-code').value,
        phone: form.querySelector('#phone').value
      },
      payment: {
        method: 'Cash on Delivery'
      }
    };

    // Create order in orders history
    createOrder(orderData);

    // Save last order for success page
    localStorage.setItem('bytemart_last_order', JSON.stringify(orderData));

    // Clear applied coupon
    removeCoupon();

    // Clear cart
    cart = [];
    saveCart();

    // Redirect to success page
    window.location.href = `success.html?order=${orderId}`;
  });
};

const validateCheckoutForm = (form) => {
  let isValid = true;

  // Clear previous errors
  form.querySelectorAll('.form-input, .form-select').forEach(input => {
    input.classList.remove('error');
  });
  form.querySelectorAll('.form-error').forEach(err => err.remove());

  // Required fields
  const requiredFields = [
    { id: 'full-name', label: 'Full name is required', minLength: 2 },
    { id: 'email', label: 'Valid email is required', validator: validateEmail },
    { id: 'address', label: 'Address is required', minLength: 5 },
    { id: 'city', label: 'City is required', minLength: 2 },
    { id: 'state', label: 'State is required', minLength: 2 },
    { id: 'zip-code', label: 'Valid ZIP code is required', pattern: /^\d{6}$/ },
    { id: 'phone', label: 'Valid phone number is required', validator: validatePhone }
  ];

  requiredFields.forEach(field => {
    const input = form.querySelector(`#${field.id}`);
    if (!input) return;

    const value = input.value.trim();
    let fieldValid = true;

    if (!value) {
      fieldValid = false;
    } else if (field.validator && !field.validator(value)) {
      fieldValid = false;
    } else if (field.minLength && value.length < field.minLength) {
      fieldValid = false;
    } else if (field.pattern && !field.pattern.test(value)) {
      fieldValid = false;
    }

    if (!fieldValid) {
      isValid = false;
      input.classList.add('error');
      const errorDiv = document.createElement('div');
      errorDiv.className = 'form-error';
      errorDiv.textContent = field.label;
      input.parentNode.appendChild(errorDiv);
    }
  });

  if (!isValid) {
    showNotification('Please fix the errors in the form', 'danger');
  }

  return isValid;
};

// ============================================
// SUCCESS PAGE
// ============================================

const initSuccessPage = () => {
  const params = getQueryParams();
  const orderId = params.order;

  // Display order ID
  const orderIdEl = document.getElementById('order-id');
  if (orderIdEl && orderId) {
    orderIdEl.textContent = orderId;
  }

  // Optionally show order details
  const lastOrder = localStorage.getItem('bytemart_last_order');
  if (lastOrder) {
    try {
      const order = JSON.parse(lastOrder);
      const detailsEl = document.getElementById('order-details');
      if (detailsEl) {
        detailsEl.innerHTML = `
          <p class="text-secondary">Items: ${order.summary.itemCount} | Total: ${formatPrice(order.summary.total)}</p>
        `;
      }
    } catch (e) {
      // Silently fail
    }
  }
};
