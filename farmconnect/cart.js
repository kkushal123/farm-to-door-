document.addEventListener("DOMContentLoaded", () => {
  redirectIfNotLoggedIn("consumer");
  handleLogout();

  const user = getLoggedInUser();
  const cartItemsDiv = document.getElementById("cartItems");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart = cart.filter(item => item.addedBy === user.email);

  renderCart(cart);

  function renderCart(cartData) {
    cartItemsDiv.innerHTML = "";

    if (cartData.length === 0) {
      cartItemsDiv.innerHTML = "<p class='text-gray-600'>Your cart is empty.</p>";
      checkoutBtn.disabled = true;
      clearCartBtn.disabled = true;
      return;
    }

    cartData.forEach((item, index) => {
      const div = document.createElement("div");
      div.className = "border rounded p-4 flex items-center gap-4";

      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded" />
        <div class="flex-1">
          <h3 class="text-lg font-semibold">${item.name}</h3>
          <p class="text-gray-600">Price: ₹${item.price}</p>
        </div>
        <button data-index="${index}" class="remove-btn bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded">Remove</button>
      `;

      cartItemsDiv.appendChild(div);
    });

    document.querySelectorAll(".remove-btn").forEach(button => {
      button.addEventListener("click", e => {
        const index = parseInt(e.target.dataset.index);
        const removedItem = cart[index];
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));

        const allProducts = JSON.parse(localStorage.getItem("products")) || [];
        const productIndex = allProducts.findIndex(p => p.name === removedItem.name && p.price === removedItem.price);
        if (productIndex > -1) {
          allProducts[productIndex].quantity++;
          localStorage.setItem("products", JSON.stringify(allProducts));
        }

        renderCart(cart.filter(item => item.addedBy === user.email));
      });
    });
  }

  clearCartBtn.addEventListener("click", () => {
    const updatedCart = (JSON.parse(localStorage.getItem("cart")) || []).filter(
      item => item.addedBy !== user.email
    );
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    cart = [];
    renderCart(cart);
    alert("Cart cleared.");
  });

  checkoutBtn.addEventListener("click", () => {
    alert("✅ Purchase completed!");
    clearCartBtn.click();
  });
});
