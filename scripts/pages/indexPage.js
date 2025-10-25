import { addCartItem, getCartItems } from '../storage/cartStorage.js';

const popupContainer = document.getElementById('insert-cart-container');
const popupContent = popupContainer?.querySelector('.insert-cart-content');
const quantityInput = popupContainer?.querySelector('#quantity');
const addToCartButton = popupContainer?.querySelector('#add-to-cart');
const closeButton = popupContainer?.querySelector('#close-button');
const cartButton = document.getElementById('cart-button');
const itemCounter = document.querySelector('.item-counter');
const temperatureRadios = popupContainer?.querySelectorAll('input[name="select"]');
const sizeRadios = popupContainer?.querySelectorAll('input[name="size"]');

const state = {
  selectedProduct: null,
};

const getSelectedRadioValue = (radios) => {
  const checked = Array.from(radios || []).find((radio) => radio.checked);
  return checked ? checked.value : undefined;
};

const openPopup = (product) => {
  if (!popupContainer || !popupContent || !quantityInput) {
    return;
  }

  state.selectedProduct = product;
  popupContent.setAttribute('data-item-id', product.id);
  popupContent.setAttribute('data-price', product.price);

  popupContainer.querySelector('#set-pop-up-header').textContent = product.name;
  popupContainer.querySelector('img').setAttribute('src', product.image);
  quantityInput.value = 1;
  popupContainer.style.display = 'flex';
};

const closePopup = () => {
  if (popupContainer) {
    popupContainer.style.display = 'none';
  }
  state.selectedProduct = null;
};

const updateCartCounter = () => {
  if (!itemCounter) {
    return;
  }

  const cart = getCartItems();
  itemCounter.textContent = cart.length;
};

const handleAddToCart = () => {
  if (!state.selectedProduct || !quantityInput) {
    return;
  }

  const quantity = Number.parseInt(quantityInput.value, 10) || 1;
  const temp = getSelectedRadioValue(temperatureRadios) || 'hot';
  const size = getSelectedRadioValue(sizeRadios) || 'grand';

  addCartItem({
    id: state.selectedProduct.id,
    name: state.selectedProduct.name,
    temp,
    size,
    quantity,
    price: state.selectedProduct.price,
    image: state.selectedProduct.image,
  });

  updateCartCounter();
  closePopup();
};

const incrementQuantity = () => {
  if (quantityInput) {
    quantityInput.value = Number.parseInt(quantityInput.value, 10) + 1;
  }
};

const decrementQuantity = () => {
  if (quantityInput) {
    const current = Number.parseInt(quantityInput.value, 10) || 1;
    quantityInput.value = Math.max(current - 1, 1);
  }
};

const attachProductHandlers = () => {
  const productButtons = document.querySelectorAll("[id^='product-button-']");

  productButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const itemContainer = button.querySelector('.item-id');
      const product = {
        id: itemContainer?.getAttribute('item-id'),
        name: button.querySelector('.pop-up-header')?.textContent?.trim() || 'Coffee',
        price: button.querySelector('.price')?.textContent?.replace(/[^0-9]/g, '') || '0',
        image: button.querySelector('img')?.getAttribute('src') || '',
      };

      openPopup(product);
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  attachProductHandlers();
  updateCartCounter();

  if (popupContainer) {
    popupContainer.addEventListener('click', (event) => {
      if (event.target === popupContainer) {
        closePopup();
      }
    });
  }

  popupContainer?.querySelector('.increment-btn')?.addEventListener('click', incrementQuantity);
  popupContainer?.querySelector('.decrement-btn')?.addEventListener('click', decrementQuantity);
  closeButton?.addEventListener('click', closePopup);
  addToCartButton?.addEventListener('click', handleAddToCart);
  cartButton?.addEventListener('click', () => {
    window.location.href = './cart.html';
  });
});
