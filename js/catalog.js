// Product cards on index.html (#featured) and products.html (#product-list).
function productCard(product) {
  const card = document.createElement("article");
  card.className = "product";
  card.dataset.id = product.id;
  card.innerHTML = `
    <h3>${product.name}</h3>
    <p class="category">${product.category}</p>
    <p class="price">${formatPrice(product.price)}</p>
    <button class="button" type="button">Add to cart</button>`;
  card.querySelector("button").addEventListener("click", (event) => {
      addToCart(product.id);
      showAdded(event.currentTarget);
    });
  return card;
}

const featured = document.getElementById("featured");
if (featured) featured.append(...PRODUCTS.filter((p) => p.featured).map(productCard));

const productList = document.getElementById("product-list");
if (productList) {
  const categorySelect = document.getElementById("category");
  for (const category of new Set(PRODUCTS.map((p) => p.category))) {
    categorySelect.add(new Option(category, category));
  }

  const renderProducts = () => {
    const category = categorySelect.value;
    const matches = PRODUCTS.filter((p) => !category || p.category === category);
    productList.replaceChildren(...matches.map(productCard));
    document.getElementById("result-count").textContent = `${matches.length} products`;
  };

  categorySelect.addEventListener("change", renderProducts);
  renderProducts();
}
