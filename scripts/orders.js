import { orders } from '../data/order.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { formatCurrency } from './utils/money.js';
import { getProduct, loadProductsFetch } from '../data/products.js';

async function renderOrderSummaryPage() {
  await loadProductsFetch();

  let orderSummaryHTML = '';

  orders.forEach((order) => {
    const orderPlacedDate = dayjs(order.orderTime).format('MMMM D');

    orderSummaryHTML += `
      <div class="order-container">  
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderPlacedDate}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">${getOrderDetails(order.products)}</div>
      </div>
    `;
  });

  function getOrderDetails(products) {
    let productDetailsHTML = '';

    products.forEach((product) => {
      const matchingProduct = getProduct(product.productId);
      productDetailsHTML += `
        <div class="product-image-container">
          <img src="${matchingProduct.image}">
        </div>

        <div class="product-details">
          <div class="product-name">
            ${matchingProduct.name}
          </div>
          <div class="product-delivery-date">
            Arriving on: ${dayjs(product.estimatedDeliveryTime).format('MMMM D')}
          </div>
          <div class="product-quantity">
            Quantity: ${product.quantity}
          </div>
          <button class="buy-again-button button-primary">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderId=123&productId=456">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      `;
    });

    return productDetailsHTML;
  }

  document.querySelector('.js-orders-grid').innerHTML = orderSummaryHTML;
}

renderOrderSummaryPage();