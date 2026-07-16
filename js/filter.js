// ByteMart Filter Functionality

// Active filters state
window.activeFilters = {
  categories: [],
  brands: [],
  priceRange: null,
  rating: null,
  inStock: false
};

/**
 * Apply all active filters to a product list
 * @param {Array} productList - Products to filter
 * @returns {Array} Filtered products
 */
const applyAllFilters = (productList) => {
  let results = [...productList];

  // Category filter (multi-select)
  if (window.activeFilters.categories.length > 0) {
    results = results.filter(product =>
      window.activeFilters.categories.includes(product.category)
    );
  }

  // Brand filter (multi-select)
  if (window.activeFilters.brands.length > 0) {
    results = results.filter(product =>
      window.activeFilters.brands.includes(product.brand)
    );
  }

  // Price range filter
  if (window.activeFilters.priceRange) {
    const [min, max] = window.activeFilters.priceRange.split('-').map(Number);
    results = results.filter(product =>
      product.price >= min && product.price <= max
    );
  }

  // Rating filter
  if (window.activeFilters.rating) {
    const minRating = parseInt(window.activeFilters.rating);
    results = results.filter(product => product.rating >= minRating);
  }

  // In-stock filter
  if (window.activeFilters.inStock) {
    results = results.filter(product => product.inStock);
  }

  return results;
};

/**
 * Get filtered and optionally searched/sorted products
 * @returns {Array} Final filtered product list
 */
const getFilteredProducts = () => {
  // Start with search results or all products
  let results = searchQuery ? searchProducts(searchQuery) : [...products];

  // Apply filters
  results = applyAllFilters(results);

  // Apply sort
  if (window.currentSort) {
    results = sortProducts(results, window.currentSort);
  }

  return results;
};

/**
 * Handle category checkbox changes
 */
const handleCategoryFilter = () => {
  const checkboxes = document.querySelectorAll('.filter-category');
  window.activeFilters.categories = [];

  checkboxes.forEach(checkbox => {
    if (checkbox.checked) {
      window.activeFilters.categories.push(checkbox.value);
    }
  });

  updateProductGrid();
};

/**
 * Handle brand checkbox changes
 */
const handleBrandFilter = () => {
  const checkboxes = document.querySelectorAll('.filter-brand');
  window.activeFilters.brands = [];

  checkboxes.forEach(checkbox => {
    if (checkbox.checked) {
      window.activeFilters.brands.push(checkbox.value);
    }
  });

  updateProductGrid();
};

/**
 * Handle price range radio changes
 */
const handlePriceFilter = () => {
  const selected = document.querySelector('.filter-price:checked');
  window.activeFilters.priceRange = selected ? selected.value : null;
  updateProductGrid();
};

/**
 * Handle rating radio changes
 */
const handleRatingFilter = () => {
  const selected = document.querySelector('.filter-rating:checked');
  window.activeFilters.rating = selected ? selected.value : null;
  updateProductGrid();
};

/**
 * Handle in-stock checkbox change
 */
const handleStockFilter = () => {
  const checkbox = document.getElementById('filter-stock');
  window.activeFilters.inStock = checkbox ? checkbox.checked : false;
  updateProductGrid();
};

/**
 * Clear all active filters and reset UI
 */
const clearAllFilters = () => {
  // Reset state
  window.activeFilters = {
    categories: [],
    brands: [],
    priceRange: null,
    rating: null,
    inStock: false
  };

  // Reset checkboxes
  document.querySelectorAll('.filter-category').forEach(cb => cb.checked = false);
  document.querySelectorAll('.filter-brand').forEach(cb => cb.checked = false);
  document.querySelectorAll('.filter-price').forEach(rb => rb.checked = false);
  document.querySelectorAll('.filter-rating').forEach(rb => rb.checked = false);
  const stockCheckbox = document.getElementById('filter-stock');
  if (stockCheckbox) stockCheckbox.checked = false;

  updateProductGrid();
};

/**
 * Update the product grid with current filters/search/sort
 */
const updateProductGrid = () => {
  const results = getFilteredProducts();
  renderProductResults(results);
};

/**
 * Initialize filter event listeners
 */
const initFilters = () => {
  // Categories
  document.querySelectorAll('.filter-category').forEach(cb => {
    cb.addEventListener('change', handleCategoryFilter);
  });

  // Brands
  document.querySelectorAll('.filter-brand').forEach(cb => {
    cb.addEventListener('change', handleBrandFilter);
  });

  // Price Range radios
  document.querySelectorAll('.filter-price').forEach(radio => {
    radio.addEventListener('change', handlePriceFilter);
  });

  // Rating radios
  document.querySelectorAll('.filter-rating').forEach(radio => {
    radio.addEventListener('change', handleRatingFilter);
  });

  // In-stock checkbox
  const stockCheckbox = document.getElementById('filter-stock');
  if (stockCheckbox) {
    stockCheckbox.addEventListener('change', handleStockFilter);
  }

  // Clear filters button
  const clearBtn = document.getElementById('clear-filters');
  if (clearBtn) {
    clearBtn.addEventListener('click', clearAllFilters);
  }
};

document.addEventListener('DOMContentLoaded', initFilters);
