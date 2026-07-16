// ByteMart Coupon/Promo Code System

const COUPONS_KEY = 'bytemart_applied_coupon';

// Valid coupon codes
const COUPON_CODES = {
  'BYTE20': {
    code: 'BYTE20',
    type: 'percent',
    value: 20,
    minOrder: 500,
    description: '20% off on orders above ₹500',
    validUntil: null // No expiration
  },
  'FIRST50': {
    code: 'FIRST50',
    type: 'flat',
    value: 500,
    minOrder: 1000,
    description: '₹500 off on orders above ₹1000',
    validUntil: null
  },
  'MART10': {
    code: 'MART10',
    type: 'percent',
    value: 10,
    minOrder: 0,
    description: '10% off on any order',
    validUntil: null
  },
  'TECH100': {
    code: 'TECH100',
    type: 'flat',
    value: 1000,
    minOrder: 5000,
    description: '₹1000 off on orders above ₹5000',
    validUntil: null
  },
  'WELCOME': {
    code: 'WELCOME',
    type: 'percent',
    value: 15,
    minOrder: 300,
    description: '15% off for new users',
    validUntil: null
  }
};

// Get currently applied coupon
const getAppliedCoupon = () => {
  try {
    return JSON.parse(localStorage.getItem(COUPONS_KEY));
  } catch {
    return null;
  }
};

// Save applied coupon
const saveAppliedCoupon = (coupon) => {
  if (coupon) {
    localStorage.setItem(COUPONS_KEY, JSON.stringify(coupon));
  } else {
    localStorage.removeItem(COUPONS_KEY);
  }
};

// Validate a coupon code
const validateCoupon = (code, orderTotal) => {
  const couponCode = code.toUpperCase().trim();
  const coupon = COUPON_CODES[couponCode];

  if (!coupon) {
    return { valid: false, error: 'Invalid coupon code' };
  }

  if (coupon.minOrder && orderTotal < coupon.minOrder) {
    return { valid: false, error: `Minimum order of ${formatPrice(coupon.minOrder)} required` };
  }

  if (coupon.validUntil) {
    const now = new Date();
    const validUntil = new Date(coupon.validUntil);
    if (now > validUntil) {
      return { valid: false, error: 'This coupon has expired' };
    }
  }

  return { valid: true, coupon: coupon };
};

// Apply a coupon to the order
const applyCoupon = (code, orderTotal) => {
  const result = validateCoupon(code, orderTotal);

  if (result.valid) {
    saveAppliedCoupon(result.coupon);
    return { success: true, coupon: result.coupon };
  } else {
    return { success: false, error: result.error };
  }
};

// Remove applied coupon
const removeCoupon = () => {
  saveAppliedCoupon(null);
};

// Calculate discount amount
const calculateDiscount = (coupon, subtotal) => {
  if (!coupon) return 0;

  if (coupon.type === 'percent') {
    return Math.round(subtotal * (coupon.value / 100));
  } else if (coupon.type === 'flat') {
    return Math.min(coupon.value, subtotal); // Don't exceed subtotal
  }

  return 0;
};

// Initialize coupon input functionality
const initCouponInput = () => {
  const couponInput = document.getElementById('coupon-code');
  const applyBtn = document.getElementById('apply-coupon-btn');
  const errorMsg = document.getElementById('coupon-error');
  const appliedMsg = document.getElementById('coupon-applied');
  const discountRow = document.getElementById('discount-row');

  if (!couponInput || !applyBtn) return;

  applyBtn.addEventListener('click', () => {
    const code = couponInput.value.trim();
    const summary = getCartSummary();
    const result = applyCoupon(code, summary.subtotal);

    if (result.success) {
      if (errorMsg) errorMsg.style.display = 'none';
      if (appliedMsg) {
        appliedMsg.style.display = 'block';
        appliedMsg.textContent = `${result.coupon.description} applied!`;
      }

      // Update order summary
      if (typeof renderOrderSummary === 'function') {
        renderOrderSummary();
      }
      if (typeof renderCheckoutSummary === 'function') {
        renderCheckoutSummary();
      }

      showNotification('Coupon applied successfully! 🎉', 'success');

      // Disable input and change button
      couponInput.disabled = true;
      applyBtn.disabled = true;
      applyBtn.textContent = 'Applied';

      // Add remove button
      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'btn btn-outline btn-sm';
      removeBtn.textContent = 'Remove';
      removeBtn.style.marginLeft = '8px';
      removeBtn.addEventListener('click', () => {
        removeCoupon();
        couponInput.disabled = false;
        couponInput.value = '';
        applyBtn.disabled = false;
        applyBtn.textContent = 'Apply';
        removeBtn.remove();
        if (appliedMsg) appliedMsg.style.display = 'none';

        if (typeof renderOrderSummary === 'function') {
          renderOrderSummary();
        }
        if (typeof renderCheckoutSummary === 'function') {
          renderCheckoutSummary();
        }

        showNotification('Coupon removed', 'info');
      });

      applyBtn.parentNode.appendChild(removeBtn);
    } else {
      if (errorMsg) {
        errorMsg.style.display = 'block';
        errorMsg.textContent = result.error;
      }
      showNotification(result.error, 'danger');
    }
  });

  // Handle enter key
  couponInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      applyBtn.click();
    }
  });
};

// Make functions globally available
window.applyCoupon = applyCoupon;
window.removeCoupon = removeCoupon;
window.calculateDiscount = calculateDiscount;
window.getAppliedCoupon = getAppliedCoupon;
window.COUPON_CODES = COUPON_CODES;

document.addEventListener('DOMContentLoaded', initCouponInput);