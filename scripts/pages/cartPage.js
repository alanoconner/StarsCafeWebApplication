import { API_BASE_URL } from '../config/index.js';
import { clearCart, getCartItems, removeCartItemAt } from '../storage/cartStorage.js';
import { generateOrderId } from '../utils/orderUtils.js';
import { parsePrice } from '../utils/numberFormat.js';

const itemsContainer = document.getElementById('items');
const totalContainer = document.getElementById('total');
const orderPlaceContainer = document.getElementById('order-place');
const orderButton = document.getElementById('order-button');
const cancelButton = document.getElementById('cancel-button');

const renderEmptyState = () => {
  if (itemsContainer) {
    itemsContainer.innerHTML = '<p>カートに商品がありません。</p>';
  }

  if (totalContainer) {
    totalContainer.innerHTML = '';
  }

  if (orderPlaceContainer) {
    orderPlaceContainer.innerHTML = '';
  }

  orderButton?.setAttribute('disabled', 'disabled');
};

const calculateTotalPrice = (cartItems) =>
  cartItems.reduce((total, item) => total + parsePrice(item.price) * Number.parseInt(item.quantity, 10), 0);

const renderCartItems = (cartItems) => {
  if (!itemsContainer) {
    return;
  }

  itemsContainer.innerHTML = '';

  cartItems.forEach((item, index) => {
    const itemElement = document.createElement('div');
    itemElement.classList.add('item');
    itemElement.innerHTML = `
      <div class="item-content">
        <img src="${item.image || '../components/coffee-icon.svg'}" alt="${item.name}">
        <div class="item-info">
          <h3>${item.name}</h3>
          <p>温度: ${item.temp}</p>
          <p>サイズ: ${item.size}</p>
          <p>数量: ${item.quantity}</p>
          <p>小計: ${parsePrice(item.price) * Number.parseInt(item.quantity, 10)} 円</p>
        </div>
      </div>
      <button class="delete-button" data-index="${index}">削除</button>
    `;
    itemsContainer.appendChild(itemElement);
  });

  const deleteButtons = itemsContainer.querySelectorAll('.delete-button');
  deleteButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const index = Number.parseInt(button.getAttribute('data-index'), 10);
      const updated = removeCartItemAt(index);
      if (updated.length === 0) {
        renderEmptyState();
      } else {
        renderCartItems(updated);
        renderSummary(updated);
      }
    });
  });
};

const renderSummary = (cartItems) => {
  if (!totalContainer) {
    return;
  }

  const totalPrice = calculateTotalPrice(cartItems);
  totalContainer.innerHTML = `
    <div class="total">
      <h2>合計:&nbsp;</h2>
      <h2>&nbsp; ${totalPrice} 円</h2>
    </div>
  `;
};

const renderOrderPlaceSelector = () => {
  if (!orderPlaceContainer) {
    return;
  }

  orderPlaceContainer.innerHTML = `
    <label for="place-select">受け取りオプション選択:</label>
    <select name="places" id="place-select" required>
      <option value="takeout">Take Out</option>
      <option value="cafe">Cafeteria</option>
    </select>
  `;
};

const submitOrder = async (cartItems) => {
  const orderId = generateOrderId();
  const placeSelect = document.getElementById('place-select');
  const place = placeSelect ? placeSelect.value : 'takeout';
  const totalPrice = calculateTotalPrice(cartItems);

  const payload = {
    orderId,
    place,
    totalPrice,
    items: cartItems.map((item) => ({
      id: item.id,
      itemName: item.name,
      temp: item.temp,
      size: item.size,
      quantity: Number.parseInt(item.quantity, 10),
      price: parsePrice(item.price),
    })),
  };

  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '注文に失敗しました。' }));
    throw new Error(error.message || '注文に失敗しました。');
  }

  return orderId;
};

const initializePage = () => {
  const cartItems = getCartItems();

  if (!cartItems || cartItems.length === 0) {
    renderEmptyState();
    return;
  }

  renderCartItems(cartItems);
  renderSummary(cartItems);
  renderOrderPlaceSelector();
  orderButton?.removeAttribute('disabled');

  orderButton?.addEventListener('click', async () => {
    try {
      const orderId = await submitOrder(getCartItems());
      alert(`注文を受け付けました。注文番号：${orderId}`);
      clearCart();
      window.location.href = './index.html';
    } catch (error) {
      alert(error.message);
    }
  });

  cancelButton?.addEventListener('click', () => {
    clearCart();
    window.location.href = './index.html';
  });
};

document.addEventListener('DOMContentLoaded', initializePage);
