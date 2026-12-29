// The table and totals on cart.html.
const TAX_PERCENT = 8;

function renderCart() {
  const cart = getCart();
  const items = PRODUCTS.filter((p) => cart[p.id]);
  document.getElementById("cart-empty").hidden = items.length > 0;
  document.getElementById("cart-contents").hidden = items.length === 0;

  const rows = items.map((product) => {
    const row = document.createElement("tr");
    row.dataset.id = product.id;
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${formatPrice(product.price)}</td>
      <td class="qty">${cart[product.id]}</td>
      <td class="line-total">${formatPrice(product.price * cart[product.id])}</td>
      <td><button class="remove" type="button">Remove</button></td>`;
    row.querySelector(".remove").addEventListener("click", () => {
      setQuantity(product.id, 0);
      renderCart();
    });
    return row;
  });
  document.getElementById("cart-rows").replaceChildren(...rows);

  const subtotal = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const tax = Math.round((subtotal * TAX_PERCENT) / 100);
  document.getElementById("cart-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("cart-tax").textContent = formatPrice(tax);
  document.getElementById("cart-total").textContent = formatPrice(subtotal + tax);
}

renderCart();
