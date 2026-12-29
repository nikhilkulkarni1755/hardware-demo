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

// Plays the "added" animation on the clicked button and the header cart count.
function showAdded(button) {
  for (const el of [button, document.getElementById("cart-count")]) {
    el.classList.remove("added");
    void el.offsetWidth; // Restarts the animation on repeat clicks.
    el.classList.add("added");
  }
}

function updateCartCount() {
  const count = Object.values(getCart()).reduce((sum, n) => sum + n, 0);
  document.getElementById("cart-count").textContent = count;
}

updateCartCount();
