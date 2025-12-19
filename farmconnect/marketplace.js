document.addEventListener("DOMContentLoaded", () => {
  redirectIfNotLoggedIn("consumer");
  handleLogout();

  const viewCartBtn = document.getElementById("viewCartBtn");
  const user = getLoggedInUser();

  if (!user || user.role !== "consumer") {
    viewCartBtn.style.display = "none";
  }

  viewCartBtn?.addEventListener("click", () => {
    window.location.href = "cart.html";
  });

  const productGrid = document.getElementById("productGrid");
  const products = JSON.parse(localStorage.getItem("products")) || [];

  products.forEach((product, index) => {
    const div = document.createElement("div");
    div.className = "bg-white p-4 rounded shadow";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="w-full h-40 object-cover rounded mb-2" />
      <h3 class="text-lg font-semibold">${product.name}</h3>
      <p class="text-gray-600">₹${product.price}</p>
      <p class="text-gray-500 text-sm">Available: ${product.quantity}</p>
      <button class="add-to-cart mt-2 bg-green-600 hover:bg-green-700 text-white px-4 py-1 rounded w-full" data-index="${index}">
        Add to Cart
      </button>
    `;
    productGrid.appendChild(div);
  });

  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", e => {
      const index = e.target.dataset.index;
      const selectedProduct = products[index];

      if (selectedProduct.quantity <= 0) {
        alert("Product out of stock.");
        return;
      }

      selectedProduct.quantity--;
      products[index] = selectedProduct;
      localStorage.setItem("products", JSON.stringify(products));

      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push({ ...selectedProduct, addedBy: user.email });
      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Added to cart.");
      location.reload();
    });
  });
});
