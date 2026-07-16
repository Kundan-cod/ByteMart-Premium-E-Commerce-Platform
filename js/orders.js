// ByteMart Order History & Tracking System

const ORDERS_KEY = 'bytemart_orders';

// Order statuses
const ORDER_STATUS = {
  PENDING: { label: 'Pending', color: 'warning', icon: '⏳' },
  PROCESSING: { label: 'Processing', color: 'info', icon: '📦' },
  SHIPPED: { label: 'Shipped', color: 'primary', icon: '🚚' },
  OUT_FOR_DELIVERY: { label: 'Out for Delivery', color: 'primary', icon: '🏃' },
  DELIVERED: { label: 'Delivered', color: 'success', icon: '✅' },
  CANCELLED: { label: 'Cancelled', color: 'danger', icon: '❌' }
};

// Get all orders from localStorage
const getAllOrders = () => {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch {
    return [];
  }
};

// Save orders to localStorage
const saveOrders = (orders) => {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
};

// Create a new order
const createOrder = (orderData) => {
  const orders = getAllOrders();

  const newOrder = {
    id: orderData.orderId,
    items: orderData.items,
    summary: orderData.summary,
    shipping: orderData.shipping,
    payment: orderData.payment || { method: 'COD' },
    status: 'PENDING',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    timeline: [
      {
        status: 'PENDING',
        timestamp: new Date().toISOString(),
        message: 'Order placed successfully'
      }
    ]
  };

  // Simulate order progression (in real app, this would be handled by backend)
  setTimeout(() => updateOrderStatus(newOrder.id, 'PROCESSING'), 5000);
  setTimeout(() => updateOrderStatus(newOrder.id, 'SHIPPED'), 15000);
  setTimeout(() => updateOrderStatus(newOrder.id, 'OUT_FOR_DELIVERY'), 30000);
  setTimeout(() => updateOrderStatus(newOrder.id, 'DELIVERED'), 60000);

  orders.unshift(newOrder);
  saveOrders(orders);

  return newOrder;
};

// Update order status
const updateOrderStatus = (orderId, newStatus) => {
  const orders = getAllOrders();
  const order = orders.find(o => o.id === orderId);

  if (!order) return null;

  order.status = newStatus;
  order.updatedAt = new Date().toISOString();

  const statusInfo = ORDER_STATUS[newStatus];
  order.timeline.push({
    status: newStatus,
    timestamp: new Date().toISOString(),
    message: `Order ${statusInfo.label.toLowerCase()}`
  });

  saveOrders(orders);

  return order;
};

// Get order by ID
const getOrderById = (orderId) => {
  const orders = getAllOrders();
  return orders.find(o => o.id === orderId);
};

// Format order date
const formatOrderDate = (dateString) => {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
  return date.toLocaleDateString('en-IN', options);
};

// Render orders list
const renderOrdersList = () => {
  const list = document.getElementById('orders-list');
  const empty = document.getElementById('orders-empty');

  if (!list) return;

  const orders = getAllOrders();

  if (orders.length === 0) {
    list.style.display = 'none';
    empty.style.display = 'flex';
    return;
  }

  list.style.display = 'block';
  empty.style.display = 'none';

  list.innerHTML = orders.map(order => {
    const statusInfo = ORDER_STATUS[order.status];
    const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

    return `
      <div class="order-card" data-order-id="${order.id}">
        <div class="order-card-header">
          <div class="order-id">
            <span class="order-id-label">Order ID</span>
            <span class="order-id-value">${order.id}</span>
          </div>
          <div class="order-status order-status-${statusInfo.color}">
            <span class="order-status-icon">${statusInfo.icon}</span>
            <span class="order-status-label">${statusInfo.label}</span>
          </div>
        </div>

        <div class="order-card-body">
          <div class="order-items-preview">
            ${order.items.slice(0, 3).map(item => `
              <div class="order-item-mini">
                <img src="${item.image}" alt="${item.name}" class="order-item-mini-image">
                <div class="order-item-mini-details">
                  <span class="order-item-mini-name">${item.name}</span>
                  <span class="order-item-mini-qty">Qty: ${item.quantity}</span>
                </div>
              </div>
            `).join('')}
            ${order.items.length > 3 ? `<div class="order-items-more">+${order.items.length - 3} more items</div>` : ''}
          </div>

          <div class="order-details">
            <div class="order-detail">
              <span class="order-detail-label">Order Date</span>
              <span class="order-detail-value">${formatOrderDate(order.createdAt)}</span>
            </div>
            <div class="order-detail">
              <span class="order-detail-label">Items</span>
              <span class="order-detail-value">${itemCount} items</span>
            </div>
            <div class="order-detail">
              <span class="order-detail-label">Total</span>
              <span class="order-detail-value order-total">${formatPrice(order.summary.total)}</span>
            </div>
          </div>
        </div>

        <div class="order-card-footer">
          <button class="btn btn-outline btn-sm" onclick="viewOrderDetails('${order.id}')">
            View Details
          </button>
          ${order.status !== 'DELIVERED' && order.status !== 'CANCELLED' ? `
            <button class="btn btn-outline btn-sm" onclick="trackOrder('${order.id}')">
              Track Order
            </button>
          ` : ''}
          ${order.status === 'DELIVERED' ? `
            <button class="btn btn-primary btn-sm" onclick="reorder('${order.id}')">
              Buy Again
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
};

// View order details
const viewOrderDetails = (orderId) => {
  const order = getOrderById(orderId);
  if (!order) {
    showNotification('Order not found', 'danger');
    return;
  }

  const statusInfo = ORDER_STATUS[order.status];

  // Create modal
  const modal = document.createElement('div');
  modal.className = 'order-modal-overlay';
  modal.innerHTML = `
    <div class="order-modal">
      <button class="order-modal-close" onclick="closeOrderModal()">✕</button>

      <div class="order-modal-header">
        <h2>Order Details</h2>
        <div class="order-status order-status-${statusInfo.color}">
          <span class="order-status-icon">${statusInfo.icon}</span>
          <span class="order-status-label">${statusInfo.label}</span>
        </div>
      </div>

      <div class="order-modal-body">
        <div class="order-info-section">
          <h3>Order Information</h3>
          <div class="order-info-grid">
            <div class="order-info-item">
              <span class="order-info-label">Order ID</span>
              <span class="order-info-value">${order.id}</span>
            </div>
            <div class="order-info-item">
              <span class="order-info-label">Order Date</span>
              <span class="order-info-value">${formatOrderDate(order.createdAt)}</span>
            </div>
            <div class="order-info-item">
              <span class="order-info-label">Payment Method</span>
              <span class="order-info-value">${order.payment?.method || 'Cash on Delivery'}</span>
            </div>
          </div>
        </div>

        <div class="order-info-section">
          <h3>Shipping Address</h3>
          <div class="shipping-address">
            <p><strong>${order.shipping.name}</strong></p>
            <p>${order.shipping.address}</p>
            <p>${order.shipping.city}, ${order.shipping.state} - ${order.shipping.zip}</p>
            <p>📞 ${order.shipping.phone}</p>
          </div>
        </div>

        <div class="order-info-section">
          <h3>Order Items</h3>
          <div class="order-items-list">
            ${order.items.map(item => `
              <div class="order-item-detail">
                <img src="${item.image}" alt="${item.name}" class="order-item-detail-image">
                <div class="order-item-detail-info">
                  <span class="order-item-detail-name">${item.name}</span>
                  <span class="order-item-detail-qty">Qty: ${item.quantity} × ${formatPrice(item.price)}</span>
                </div>
                <span class="order-item-detail-total">${formatPrice(item.price * item.quantity)}</span>
              </div>
            `).join('')}
          </div>

          <div class="order-summary-detail">
            <div class="summary-row">
              <span>Subtotal</span>
              <span>${formatPrice(order.summary.subtotal)}</span>
            </div>
            ${order.summary.discount > 0 ? `
              <div class="summary-row discount">
                <span>Discount</span>
                <span>-${formatPrice(order.summary.discount)}</span>
              </div>
            ` : ''}
            <div class="summary-row">
              <span>Tax</span>
              <span>${formatPrice(order.summary.tax)}</span>
            </div>
            <div class="summary-row">
              <span>Shipping</span>
              <span>${order.summary.shipping === 0 ? 'FREE' : formatPrice(order.summary.shipping)}</span>
            </div>
            <div class="summary-row total">
              <span>Total</span>
              <span>${formatPrice(order.summary.total)}</span>
            </div>
          </div>
        </div>

        <div class="order-info-section">
          <h3>Order Timeline</h3>
          <div class="order-timeline">
            ${order.timeline.map((event, index) => {
              const eventStatus = ORDER_SIZE[event.status];
              return `
                <div class="timeline-item ${index === 0 ? 'current' : ''}">
                  <div class="timeline-marker"></div>
                  <div class="timeline-content">
                    <span class="timeline-status">${ORDER_STATUS[event.status]?.label || event.status}</span>
                    <span class="timeline-message">${event.message}</span>
                    <span class="timeline-date">${formatOrderDate(event.timestamp)}</span>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';

  setTimeout(() => modal.classList.add('active'), 10);
};

const closeOrderModal = () => {
  const modal = document.querySelector('.order-modal-overlay');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
    document.body.style.overflow = '';
  }
};

// Track order (open tracking modal)
const trackOrder = (orderId) => {
  viewOrderDetails(orderId);
};

// Reorder - add items to cart
const reorder = (orderId) => {
  const order = getOrderById(orderId);
  if (!order) return;

  order.items.forEach(item => {
    addToCart(item.id, item.quantity);
  });

  showNotification('Items added to cart!', 'success');
  setTimeout(() => window.location.href = 'cart.html', 1000);
};

// Initialize orders page
const initOrdersPage = () => {
  renderOrdersList();
};

// Make functions globally available
window.viewOrderDetails = viewOrderDetails;
window.trackOrder = trackOrder;
window.reorder = reorder;
window.closeOrderModal = closeOrderModal;
window.createOrder = createOrder;
window.getOrderById = getOrderById;
window.getAllOrders = getAllOrders;

document.addEventListener('DOMContentLoaded', initOrdersPage);