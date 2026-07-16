// ByteMart Search Functionality

let searchQuery = '';

const searchProducts = (query) => {
  if (!query || query.trim() === '') return products;
  const searchTerm = query.toLowerCase().trim();
  return products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm)
  );
};

const initSearch = () => {
  const searchInput = document.getElementById('search-input');
  const searchForm = document.getElementById('search-form');
  if (!searchInput) return;

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (query) performSearch(query);
    });
  }

  // Real-time search with debounce
  searchInput.addEventListener('input', debounce((e) => {
    const query = e.target.value.trim();
    if (query.length >= 2) performSearch(query);
    else if (query.length === 0) performSearch('');
  }, 300));

  // Check URL for search query
  const params = getQueryParams();
  if (params.search) {
    searchInput.value = params.search;
    performSearch(params.search);
  }
};

const performSearch = (query) => {
  searchQuery = query;
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('search', query);
  else url.searchParams.delete('search');
  window.history.replaceState({}, '', url);

  let results = searchProducts(query);
  if (window.activeFilters) results = applyAllFilters(results);
  if (window.currentSort) results = sortProducts(results, window.currentSort);
  renderProductResults(results);
};

const renderProductResults = (results) => {
  const productGrid = document.getElementById('product-grid');
  const productsCount = document.getElementById('products-count');
  if (!productGrid) return;

  if (results.length === 0) {
    productGrid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3 class="no-results-title">No products found</h3>
        <p class="no-results-text">Try adjusting your search or filters.</p>
        <button class="btn btn-outline" onclick="clearSearch()">Clear Search</button>
      </div>
    `;
    if (productsCount) productsCount.textContent = '0 Products';
    return;
  }

  if (productsCount) productsCount.textContent = `${results.length} Product${results.length !== 1 ? 's' : ''}`;
  productGrid.innerHTML = results.map(product => createProductCard(product)).join('');
};

const clearSearch = () => {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  searchQuery = '';
  const url = new URL(window.location.href);
  url.searchParams.delete('search');
  window.history.replaceState({}, '', url);
  let results = [...products];
  if (window.activeFilters) results = applyAllFilters(results);
  if (window.currentSort) results = sortProducts(results, window.currentSort);
  renderProductResults(results);
};

document.addEventListener('DOMContentLoaded', initSearch);