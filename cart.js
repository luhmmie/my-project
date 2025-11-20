document.addEventListener("DOMContentLoaded", () => {

  
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  if (addToCartButtons.length > 0) {
    addToCartButtons.forEach(button => {
      button.addEventListener("click", (e) => {
        const card = e.target.closest(".product-card");
        const name = card.querySelector("h3")?.innerText.trim() || "Product";
        const priceText = card.querySelector(".price")?.innerText || "$0";
        const price = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
        const image = card.querySelector("img")?.src || "";

        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({ name, price, image, quantity: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartBadge();
        alert(`${name} added to cart!`);
      });
    });
  }

  
  function updateCartBadge() {
    const badge = document.querySelector(".cart-count");
    if (!badge) return;
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems;
  }
  updateCartBadge();

  
  const cartContainer = document.getElementById("cart-items");
  const totalElement = document.getElementById("cart-total");

  if (cartContainer && totalElement) {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartContainer.innerHTML = "";

    let total = 0;
    cart.forEach((item, index) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}" width="80">
        <div>
          <h4>${item.name}</h4>
          <p>$${item.price.toLocaleString()}</p>
          <p>Quantity: ${item.quantity}</p>
        </div>
        <button class="remove-btn btn btn-danger" data-index="${index}">Remove</button>
      `;
      cartContainer.appendChild(div);
      total += item.price * item.quantity;
    });

    totalElement.textContent = total.toLocaleString();

    
    cartContainer.addEventListener("click", (e) => {
      if (e.target.classList.contains("remove-btn")) {
        const index = e.target.dataset.index;
        const updatedCart = JSON.parse(localStorage.getItem("cart")) || [];
        updatedCart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(updatedCart));
        location.reload();
      }
    });

  
    localStorage.setItem("cartTotal", total);
  }

});
