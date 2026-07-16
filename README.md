# ByteMart 🛒 - Premium E-Commerce Experience

A professional, modern e-commerce platform built with vanilla HTML, CSS, and JavaScript. ByteMart offers a complete, highly interactive online shopping experience featuring a sleek design system, dark mode, smooth animations, and robust functionality without the overhead of external frameworks.

## ✨ Modern Features & Interactivity

- **Premium Design System** — Utilizes Google Fonts (`Inter` for body, `Outfit` for headings), vibrant gradients, and glassmorphism (frosted glass) effects for a state-of-the-art feel.
- **Dark Mode Support** — Seamless light/dark mode switching via a `[data-theme="dark"]` attribute, with user preferences saved in `localStorage`.
- **Interactive Product Gallery** — Product detail pages feature hover-to-zoom on main images, click-to-switch thumbnails, and a full-screen lightbox with keyboard navigation.
- **Wishlist Functionality** — Save favorite products with a heartbeat animation; data is persisted across sessions via `localStorage`.
- **Quick View Modal** — Preview product details, read descriptions, and add to cart directly from the product catalog using a sleek, glassmorphic modal.
- **Dynamic Animations** — Intersection Observer-powered scroll reveals (fade-ins, slide-ups), bouncy cart badges, skeleton loading states, and smooth hover transitions.
- **Engaging UI Elements** — Features an auto-rotating testimonial carousel with swipe/dot navigation, a live countdown timer for deals, and modern animated toast notifications.

## 🛍️ Core E-Commerce Functionality

- **Responsive Design** — Desktop-first approach, gracefully adapting to all screen sizes (1280px → 375px).
- **Product Catalog** — Browse products with real-time, debounced search and comprehensive filtering (category, price, brand, rating, stock status).
- **Shopping Cart** — Complete cart management (add, remove, update quantities) with localized order summaries and automatic tax/shipping calculation.
- **Checkout Flow** — Secure checkout page with thorough form validation and order confirmation page.

## 📂 Project Structure

```
ByteMart/
├── index.html          # Home page with hero, categories, deals, and carousel
├── products.html       # Product listing with advanced filters
├── product.html        # Product details with interactive gallery
├── cart.html           # Shopping cart
├── checkout.html       # Checkout with form validation
├── success.html        # Order confirmation
├── README.md
├── assets/             # Images, icons, and mock data
├── css/
│   ├── variables.css   # Design tokens (colors, gradients, glassmorphism, dark mode)
│   ├── base.css        # Reset & global defaults
│   ├── typography.css  # Font sizes and weights
│   ├── animations.css  # Keyframe animations (scroll reveal, lightbox, toast, etc.)
│   ├── components.css  # Buttons, cards, modals, toast notifications
│   ├── layout.css      # Navbar, footer, hero, carousels, timers
│   ├── pages.css       # Page-specific layouts (gallery zoom, filters)
│   └── responsive.css  # Media queries
└── js/
    ├── data.js         # Mock product catalog data
    ├── utils.js        # Toast notifications, card rendering, scroll reveal
    ├── wishlist.js     # Wishlist state management
    ├── gallery.js      # Image zoom and lightbox logic
    ├── cart.js         # Cart operations & badge animations
    ├── search.js       # Real-time search logic
    ├── filter.js       # Multi-criteria filtering
    ├── sort.js         # Sorting logic
    └── app.js          # Initialization, dark mode, carousel, countdown timers
```

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible markup.
- **CSS3** — Custom properties (CSS variables), Grid, Flexbox, backdrop-filters, and advanced keyframe animations.
- **JavaScript (ES6+)** — Pure Vanilla JS handling DOM manipulation, Intersection Observers, and state management without external dependencies.
- **Web Storage API** — `localStorage` for persisting Cart data, Wishlist items, and Theme preferences.

## 🎨 Design System Overview

| Token | Value |
|-------|-------|
| Primary Color | `#6366f1` (Indigo) |
| Gradients | Vibrant linear and radial gradients (`--gradient-hero`, `--gradient-btn`) |
| Typography | Headings: `Outfit` / Body: `Inter` |
| Glassmorphism | `rgba(255, 255, 255, 0.8)` with `blur(20px)` |
| Shadows | Multi-layered soft shadows with hover states (`--shadow-card-hover`) |
| Base Font Size | 16px |
| Max Width | 1280px |

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/ByteMart.git
   ```

2. **Serve the project:**
   Since the project uses modern ES6 modules (if configured) or relies on CORS for certain local interactions, it is highly recommended to run it through a local development server rather than just opening the HTML files directly.
   
   Using Node.js:
   ```bash
   npx serve .
   ```
   
   Using Python:
   ```bash
   python -m http.server 5500
   ```
   
   Or use the **Live Server** extension in VS Code.

3. Navigate to `http://localhost:5000` (or the port specified by your server) to view the application.

## 📱 Responsive Breakpoints

| Breakpoint | Layout Behavior |
|-----------|-----------------|
| **Desktop (1024px+)** | 3-4 column grids, full sticky navigation |
| **Tablet (768px - 1024px)**| 2 column grids, sidebar filters stack, adjusted padding |
| **Mobile (< 768px)** | 1 column layouts, hamburger menu, touch-friendly modals, full-width cards |

## 📄 License

© 2026 ByteMart. Built as an advanced front-end engineering project demonstrating modern web capabilities with vanilla technologies.
