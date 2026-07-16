// ByteMart Wishlist Management

const WISHLIST_KEY = 'bytemart_wishlist';

const getWishlist = () => {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY)) || [];
  } catch {
    return [];
  }
};

const saveWishlist = (wishlist) => {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
};

const isWishlisted = (productId) => {
  return getWishlist().includes(productId);
};

const toggleWishlist = (productId, event) => {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  const wishlist = getWishlist();
  const index = wishlist.indexOf(productId);
  const product = getProductById(productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showNotification(`${product?.name || 'Item'} removed from wishlist`, 'info');
  } else {
    wishlist.push(productId);
    showNotification(`${product?.name || 'Item'} added to wishlist ❤️`, 'success');
  }

  saveWishlist(wishlist);
  updateWishlistButtons(productId);
};

const updateWishlistButtons = (productId) => {
  const buttons = document.querySelectorAll(`.wishlist-btn[data-product-id="${productId}"]`);
  const wishlisted = isWishlisted(productId);
  
  buttons.forEach(btn => {
    btn.classList.toggle('wishlisted', wishlisted);
    btn.innerHTML = wishlisted ? '❤️' : '🤍';
    if (wishlisted) {
      btn.classList.add('heart-beat');
      setTimeout(() => btn.classList.remove('heart-beat'), 600);
    }
  });
};
