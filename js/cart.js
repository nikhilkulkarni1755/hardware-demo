// Cart state, stored in localStorage as { productId: quantity }. Loaded on every page.
const CART_KEY = "ridgeline-cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function setQuantity(id, quantity) {
  const cart = getCart();
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  setQuantity(id, (getCart()[id] || 0) + 1);
}

function updateCartCount() {
  const count = Object.values(getCart()).reduce((sum, n) => sum + n, 0);
  document.getElementById("cart-count").textContent = count;
}

updateCartCount();
