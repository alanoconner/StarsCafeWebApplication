import { API_BASE_URL } from '../config/index.js';

const orderTableBody = document.getElementById('order-table');

const renderEmptyState = () => {
  if (!orderTableBody) {
    return;
  }
  const row = document.createElement('tr');
  const cell = document.createElement('td');
  cell.colSpan = 11;
  cell.textContent = '現在注文はありません。';
  row.appendChild(cell);
  orderTableBody.appendChild(row);
};

const renderOrders = (orders) => {
  if (!orderTableBody) {
    return;
  }

  orderTableBody.innerHTML = '';

  orders.forEach((order) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${order.id ?? ''}</td>
      <td>${order.orderId}</td>
      <td>${order.itemName}</td>
      <td>${order.temp ?? ''}</td>
      <td>${order.size ?? ''}</td>
      <td>${order.quantity}</td>
      <td>${order.price}</td>
      <td>${order.totalPrice}</td>
      <td>${order.place}</td>
      <td>${order.orderTime}</td>
      <td><button class="complete" data-id="${order.id}" data-time="${encodeURIComponent(order.orderTime)}">注文完了</button></td>
    `;
    orderTableBody.appendChild(row);
  });

  const completeButtons = orderTableBody.querySelectorAll('.complete');
  completeButtons.forEach((button) => {
    button.addEventListener('click', async () => {
      const id = button.getAttribute('data-id');
      const orderTime = button.getAttribute('data-time');

      const response = await fetch(`${API_BASE_URL}/orders/${id}/${orderTime}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        button.closest('tr')?.remove();
        if (orderTableBody.children.length === 0) {
          renderEmptyState();
        }
      } else {
        alert('注文の削除に失敗しました。');
      }
    });
  });
};

const loadOrders = async () => {
  const response = await fetch(`${API_BASE_URL}/orders`);
  if (!response.ok) {
    throw new Error('注文の取得に失敗しました。');
  }
  const data = await response.json();
  return data.orders || [];
};

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const orders = await loadOrders();
    if (orders.length === 0) {
      renderEmptyState();
    } else {
      renderOrders(orders);
    }
  } catch (error) {
    console.error(error);
    renderEmptyState();
  }
});
