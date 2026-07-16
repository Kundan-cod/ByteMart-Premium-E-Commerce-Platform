// ByteMart Product Reviews System

const REVIEWS_KEY = 'bytemart_reviews';

// Get all reviews from localStorage
const getAllReviews = () => {
  try {
    return JSON.parse(localStorage.getItem(REVIEWS_KEY)) || [];
  } catch {
    return [];
  }
};

// Get reviews for a specific product
const getProductReviews = (productId) => {
  const allReviews = getAllReviews();
  return allReviews.filter(r => r.productId === parseInt(productId));
};

// Save reviews to localStorage
const saveReviews = (reviews) => {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
};

// Add a new review
const addReview = (productId, reviewData) => {
  const allReviews = getAllReviews();

  const newReview = {
    id: Date.now(),
    productId: parseInt(productId),
    userName: reviewData.userName || 'Anonymous',
    userEmail: reviewData.userEmail || '',
    rating: parseInt(reviewData.rating),
    title: reviewData.title || '',
    comment: reviewData.comment,
    date: new Date().toISOString(),
    verified: false
  };

  allReviews.push(newReview);
  saveReviews(allReviews);

  return newReview;
};

// Get average rating for a product
const getProductAverageRating = (productId) => {
  const reviews = getProductReviews(productId);
  if (reviews.length === 0) return 0;

  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

// Get rating distribution for a product
const getProductRatingDistribution = (productId) => {
  const reviews = getProductReviews(productId);
  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

  reviews.forEach(r => {
    if (distribution[r.rating] !== undefined) {
      distribution[r.rating]++;
    }
  });

  return distribution;
};

// Render reviews section on product page
const renderProductReviews = (productId) => {
  const reviewsContainer = document.getElementById('product-reviews-list');
  if (!reviewsContainer) return;

  const reviews = getProductReviews(productId);
  const product = getProductById(productId);

  if (reviews.length === 0) {
    reviewsContainer.innerHTML = `
      <div class="reviews-empty">
        <p>No reviews yet. Be the first to review this product!</p>
      </div>
    `;
    return;
  }

  const html = reviews.slice(0, 10).map(review => `
    <div class="review-item">
      <div class="review-header">
        <div class="review-author">${review.userName}</div>
        <div class="review-date">${formatReviewDate(review.date)}</div>
      </div>
      <div class="review-rating">${generateStarRating(review.rating)}</div>
      ${review.title ? `<div class="review-title">${review.title}</div>` : ''}
      <div class="review-comment">${review.comment}</div>
    </div>
  `).join('');

  reviewsContainer.innerHTML = html;
};

// Format review date
const formatReviewDate = (dateString) => {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-IN', options);
};

// Initialize review form submission
const initReviewForm = () => {
  const reviewForm = document.getElementById('review-form');
  if (!reviewForm) return;

  const params = getQueryParams();
  const productId = params.id;

  reviewForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const ratingInput = document.querySelector('input[name="rating"]:checked');
    const titleInput = document.getElementById('review-title');
    const commentInput = document.getElementById('review-comment');

    if (!ratingInput) {
      showNotification('Please select a rating', 'warning');
      return;
    }

    if (!commentInput.value.trim()) {
      showNotification('Please write a review', 'warning');
      return;
    }

    const user = getUser();
    const reviewData = {
      userName: user ? user.name : 'Guest User',
      userEmail: user ? user.email : '',
      rating: ratingInput.value,
      title: titleInput.value,
      comment: commentInput.value
    };

    addReview(productId, reviewData);

    // Clear form
    reviewForm.reset();

    // Re-render reviews
    renderProductReviews(productId);
    renderReviewSummary(productId);

    showNotification('Thank you for your review! 🌟', 'success');
  });
};

// Render review summary section
const renderReviewSummary = (productId) => {
  const avgRating = getProductAverageRating(productId);
  const reviews = getProductReviews(productId);
  const distribution = getProductRatingDistribution(productId);

  // Update average rating display
  const avgRatingEl = document.querySelector('.reviews-score');
  if (avgRatingEl) {
    avgRatingEl.textContent = avgRating;
  }

  // Update reviews count
  const reviewsCountEl = document.querySelector('.reviews-count');
  if (reviewsCountEl) {
    reviewsCountEl.textContent = `Based on ${reviews.length} reviews`;
  }

  // Update rating bars
  [5, 4, 3, 2, 1].forEach(star => {
    const bar = document.querySelector(`.rating-bar-${star}`);
    if (bar && reviews.length > 0) {
      const percent = (distribution[star] / reviews.length) * 100;
      bar.style.width = `${percent}%`;
    }
  });
};

// Make functions globally available
window.getProductReviews = getProductReviews;
window.addReview = addReview;
window.getProductAverageRating = getProductAverageRating;
window.renderProductReviews = renderProductReviews;
window.renderReviewSummary = renderReviewSummary;

document.addEventListener('DOMContentLoaded', initReviewForm);