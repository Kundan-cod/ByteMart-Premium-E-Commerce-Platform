// ByteMart Sort Functionality

// Current sort state
window.currentSort = 'featured';

/**
 * Sort products by the given criteria
 * @param {Array} productList - Products to sort
 * @param {string} sortBy - Sort criteria
 * @returns {Array} Sorted products
 */
const sortProducts = (productList, sortBy) => {
  const sorted = [...productList];

  switch (sortBy) {
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      sorted.sort((a, b) => (b.new === a.new ? 0 : b.new ? 1 : -1));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => (b.featured === a.featured ? 0 : b.featured ? 1 : -1));
      break;
  }

  return sorted;
};

/**
 * Handle sort selection change
 */
const handleSortChange = (e) => {
  window.currentSort = e.target.value;
  updateProductGrid();
};

/**
 * Initialize sort event listener
 */
const initSort = () => {
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', handleSortChange);
  }
};

document.addEventListener('DOMContentLoaded', initSort);
