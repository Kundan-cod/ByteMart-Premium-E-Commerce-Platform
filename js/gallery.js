// ByteMart Interactive Product Gallery

const initProductGallery = () => {
  const mainImage = document.getElementById('main-product-image');
  const zoomContainer = document.querySelector('.product-image-zoom-container');
  if (!mainImage || !zoomContainer) return;

  // === ZOOM ON HOVER ===
  zoomContainer.addEventListener('mousemove', (e) => {
    const rect = zoomContainer.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    mainImage.style.transformOrigin = `${x}% ${y}%`;
  });

  zoomContainer.addEventListener('mouseleave', () => {
    mainImage.style.transformOrigin = 'center center';
  });

  // === LIGHTBOX ON CLICK ===
  zoomContainer.addEventListener('click', () => {
    openLightbox(mainImage.src);
  });

  // === THUMBNAIL CLICKS ===
  const thumbnails = document.querySelectorAll('.product-thumbnail');
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', () => {
      // Update main image
      mainImage.src = thumb.src;
      mainImage.alt = thumb.alt;
      
      // Update active state
      thumbnails.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // === KEYBOARD NAV ===
  document.addEventListener('keydown', (e) => {
    if (!document.querySelector('.lightbox-overlay.active')) return;

    if (e.key === 'Escape') {
      closeLightbox();
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const activeThumbnail = document.querySelector('.product-thumbnail.active');
      const allThumbnails = Array.from(thumbnails);
      const currentIndex = allThumbnails.indexOf(activeThumbnail);
      let nextIndex;

      if (e.key === 'ArrowLeft') {
        nextIndex = currentIndex > 0 ? currentIndex - 1 : allThumbnails.length - 1;
      } else {
        nextIndex = currentIndex < allThumbnails.length - 1 ? currentIndex + 1 : 0;
      }

      allThumbnails[nextIndex].click();
      const lightboxImg = document.querySelector('.lightbox-overlay img');
      if (lightboxImg) lightboxImg.src = allThumbnails[nextIndex].src;
    }
  });
};

// === LIGHTBOX ===
const openLightbox = (imageSrc) => {
  let overlay = document.querySelector('.lightbox-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <button class="lightbox-close" aria-label="Close">✕</button>
      <img src="" alt="Product image fullscreen">
    `;
    document.body.appendChild(overlay);
    
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.classList.contains('lightbox-close')) {
        closeLightbox();
      }
    });
  }

  overlay.querySelector('img').src = imageSrc;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  const overlay = document.querySelector('.lightbox-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
};

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.id === 'product-page') {
    initProductGallery();
  }
});
