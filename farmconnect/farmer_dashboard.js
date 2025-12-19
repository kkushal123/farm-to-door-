const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
if (!loggedInUser || loggedInUser.role !== 'farmer') {
  alert('Please login as Farmer.');
  window.location.href = 'login.html';
}

const form = document.getElementById("productForm");
const farmerProductsContainer = document.getElementById("farmerProducts");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    const product = {
      name: form.name.value.trim(),
      price: parseFloat(form.price.value).toFixed(2),
      quantity: form.quantity.value.trim(),
      image: form.image.value.trim(),
      owner: loggedInUser.email,
    };
    if (!product.name || !product.price || !product.quantity || !product.image) {
      alert("Please fill all fields.");
      return;
    }
    const products = JSON.parse(localStorage.getItem("products")) || [];
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    alert("Product added successfully!");
    form.reset();
    displayFarmerProducts();
  });
}

function displayFarmerProducts() {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const myProducts = products.filter(p => p.owner === loggedInUser.email);
  farmerProductsContainer.innerHTML = myProducts.length === 0
    ? "<p class='text-gray-600'>No products added yet.</p>"
    : "";
  myProducts.forEach((product, index) => {
    const div = document.createElement("div");
    div.className = "border p-3 rounded flex items-center space-x-4";
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="w-16 h-16 object-cover rounded" />
      <div>
        <h4 class="font-semibold">${product.name}</h4>
        <p>Price: ₹${product.price}</p>
        <p>Qty: ${product.quantity}</p>
      </div>
      <button data-index="${index}" class="ml-auto px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 btn-delete">Delete</button>
    `;
    farmerProductsContainer.appendChild(div);
  });

  document.querySelectorAll(".btn-delete").forEach(btn => {
    btn.addEventListener("click", e => {
      const idx = parseInt(e.target.dataset.index);
      const allProducts = JSON.parse(localStorage.getItem("products")) || [];
      const myProducts = allProducts.filter(p => p.owner === loggedInUser.email);
      const productToDelete = myProducts[idx];
      const updatedProducts = allProducts.filter(p => p !== productToDelete);
      localStorage.setItem("products", JSON.stringify(updatedProducts));
      displayFarmerProducts();
    });
  });
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
});

displayFarmerProducts();
