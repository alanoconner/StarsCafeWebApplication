import { CART_STORAGE_KEY } from '../config/index.js';

const readCart = () => {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_error) {
    return [];
  }
};

const writeCart = (items) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

export const getCartItems = () => readCart();

export const addCartItem = (item) => {
  const cart = readCart();
  cart.push(item);
  writeCart(cart);
  return cart;
};

export const removeCartItemAt = (index) => {
  const cart = readCart();
  if (index >= 0 && index < cart.length) {
    cart.splice(index, 1);
    writeCart(cart);
  }
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem(CART_STORAGE_KEY);
};

export const setCartItems = (items) => {
  writeCart(items);
};
