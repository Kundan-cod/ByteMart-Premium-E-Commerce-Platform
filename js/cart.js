// ByteMart Cart Management

let cart = [];

const initCart = () => {
  const savedCart = localStorage.getItem('bytemart_cart');
  if (savedCart) cart = JSON.parse(savedCart);
  updateCartBadge();
  return cart;
};

const saveCart = () => {
  localStorage.setItem('bytemart_cart', JSON.stringify(cart));
  updateCartBadge();
};

const updateCartBadge = () => {
  const badges = document.querySelectorAll('.navbar-cart-badge');
  badges.forEach(badge => {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
    badge.style.display = totalItems > 0 ? 'flex' : 'none';
  });
};

const bounceCartBadge = () => {
  const badges = document.querySelectorAll('.navbar-cart-badge');
  badges.forEach(badge => {
    badge.classList.remove('badge-bounce');
    // Force reflow to restart animation
    void badge.offsetWidth;
    badge.classList.add('badge-bounce');
  });
};

const addToCart = (productId, quantity = 1) => {
  const product = getProductById(productId);
  if (!product) { showNotification('Product not found', 'danger'); return false; }

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) { existingItem.quantity += quantity; }
  else { cart.push({ id: product.id, name: product.name, brand: product.brand, price: product.price, image: product.image, quantity: quantity }); }

  saveCart();
  bounceCartBadge();
  showNotification(product.name + ' added to cart!', 'success');
  return true;
};

const removeFromCart = (productId) => {
  const index = cart.findIndex(item => item.id === productId);
  if (index > -1) { cart.splice(index, 1); saveCart(); return true; }
  return false;
};

const updateQuantity = (productId, quantity) => {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) return removeFromCart(productId);
    item.quantity = quantity;
    saveCart();
    return true;
  }
  return false;
};

const getCartTotal = () => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
const getCartItemCount = () => cart.reduce((sum, item) => sum + item.quantity, 0);
const calculateTax = (subtotal) => Math.round(subtotal * 0.18);
const calculateShipping = (subtotal) => subtotal >= 500 ? 0 : 50;

const getCartSummary = () => {
  const subtotal = getCartTotal();
  const tax = calculateTax(subtotal);
  const shipping = calculateShipping(subtotal);

  // Apply coupon discount if available
  const appliedCoupon = getAppliedCoupon();
  const discount = appliedCoupon ? calculateDiscount(appliedCoupon, subtotal) : 0;

  return {
    subtotal,
    tax,
    shipping,
    discount,
    total: subtotal + tax + shipping - discount,
    itemCount: getCartItemCount()
  };
};

const clearCart = () => { cart = []; saveCart(); showNotification('Cart cleared', 'info'); };

const renderCartItems = () => {
  const cartItemsContainer = document.getElementById('cart-items');
  if (!cartItemsContainer) return;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><h3 class="cart-empty-title">Your cart is empty</h3><p class="cart-empty-text">Looks like you haven\'t added any items to your cart yet.</p><a href="products.html" class="btn btn-primary">Shop Now</a></div>';
    return;
  }

  let html = '<div class="cart-header"><span>Product</span><span>Price</span><span>Quantity</span><span>Total</span></div>';
  cart.forEach(item => {
    html += '<div class="cart-item" data-item-id="' + item.id + '"><div class="cart-item-product"><img src="' + item.image + '" alt="' + item.name + '" class="cart-item-image"><div class="cart-item-details"><span class="cart-item-brand">' + item.brand + '</span><h4 class="cart-item-name">' + item.name + '</h4></div></div><div class="cart-item-price">' + formatPrice(item.price) + '</div><div class="cart-item-quantity"><div class="quantity-selector"><button class="quantity-btn" onclick="updateCartQuantity(' + item.id + ',' + (item.quantity - 1) + ')">−</button><span class="quantity-value">' + item.quantity + '</span><button class="quantity-btn" onclick="updateCartQuantity(' + item.id + ',' + (item.quantity + 1) + ')">+</button></div></div><div class="cart-item-total"><span class="cart-item-price">' + formatPrice(item.price * item.quantity) + '</span><span class="cart-item-remove" onclick="removeFromCartPage(' + item.id + ')">Remove</span></div></div>';
  });
  cartItemsContainer.innerHTML = html;
};

const updateCartQuantity = (productId, newQuantity) => { updateQuantity(productId, newQuantity); renderCartItems(); renderOrderSummary(); };
const removeFromCartPage = (productId) => { removeFromCart(productId); renderCartItems(); renderOrderSummary(); };

const renderOrderSummary = () => {
  const summaryContainer = document.getElementById('order-summary');
  if (!summaryContainer) return;
  const summary = getCartSummary();

  if (cart.length === 0) {
    summaryContainer.innerHTML = '<h3 class="order-summary-title">Order Summary</h3><p class="text-secondary">Your cart is empty</p>';
    return;
  }

  let discountRow = '';
  if (summary.discount > 0) {
    discountRow = '<div class="summary-row discount"><span>Discount</span><span>-' + formatPrice(summary.discount) + '</span></div>';
  }

  summaryContainer.innerHTML = '<h3 class="order-summary-title">Order Summary</h3><div class="summary-row"><span>Subtotal (' + summary.itemCount + ' items)</span><span>' + formatPrice(summary.subtotal) + '</span></div>' + discountRow + '<div class="summary-row"><span>Tax (18% GST)</span><span>' + formatPrice(summary.tax) + '</span></div><div class="summary-row"><span>Shipping</span><span>' + (summary.shipping === 0 ? 'FREE' : formatPrice(summary.shipping)) + '</span></div>' + (summary.subtotal < 500 ? '<div class="text-sm text-muted mb-base">Add ' + formatPrice(500 - summary.subtotal) + ' more for free shipping!</div>' : '') + '<div class="summary-row total"><span>Total</span><span class="summary-value">' + formatPrice(summary.total) + '</span></div><a href="checkout.html" class="btn btn-primary btn-lg btn-block mt-lg">Proceed to Checkout</a>';
};

document.addEventListener('DOMContentLoaded', initCart);