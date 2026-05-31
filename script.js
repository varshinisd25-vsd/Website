const inventory = [
  { name: "Rice", halfKg: 32, oneKg: 64 },
  { name: "Sona Masoori Rice", halfKg: 36, oneKg: 72 },
  { name: "Basmati Rice", halfKg: 62, oneKg: 124 },
  { name: "Wheat Flour", halfKg: 28, oneKg: 56 },
  { name: "Maida", halfKg: 24, oneKg: 48 },
  { name: "Rava", halfKg: 25, oneKg: 50 },
  { name: "Poha", halfKg: 30, oneKg: 60 },
  { name: "Sugar", halfKg: 24, oneKg: 48 },
  { name: "Jaggery", halfKg: 34, oneKg: 68 },
  { name: "Salt", halfKg: 10, oneKg: 20 },
  { name: "Toor Dal", halfKg: 78, oneKg: 156 },
  { name: "Moong Dal", halfKg: 64, oneKg: 128 },
  { name: "Chana Dal", halfKg: 48, oneKg: 96 },
  { name: "Urad Dal", halfKg: 70, oneKg: 140 },
  { name: "Masoor Dal", halfKg: 55, oneKg: 110 },
  { name: "Green Gram", halfKg: 60, oneKg: 120 },
  { name: "Kabuli Chana", halfKg: 68, oneKg: 136 },
  { name: "Groundnut", halfKg: 75, oneKg: 150 },
  { name: "Cashew", halfKg: 430, oneKg: 860 },
  { name: "Almonds", halfKg: 455, oneKg: 910 },
  { name: "Raisins", halfKg: 160, oneKg: 320 },
  { name: "Cooking Oil", halfKg: 78, oneKg: 156 },
  { name: "Sunflower Oil", halfKg: 82, oneKg: 164 },
  { name: "Groundnut Oil", halfKg: 98, oneKg: 196 },
  { name: "Ghee", halfKg: 295, oneKg: 590 },
  { name: "Tea Powder", halfKg: 180, oneKg: 360 },
  { name: "Coffee Powder", halfKg: 240, oneKg: 480 },
  { name: "Turmeric Powder", halfKg: 95, oneKg: 190 },
  { name: "Red Chilli Powder", halfKg: 150, oneKg: 300 },
  { name: "Coriander Powder", halfKg: 80, oneKg: 160 },
  { name: "Cumin Seeds", halfKg: 210, oneKg: 420 },
  { name: "Mustard Seeds", halfKg: 65, oneKg: 130 },
  { name: "Fenugreek Seeds", halfKg: 58, oneKg: 116 },
  { name: "Pepper", halfKg: 330, oneKg: 660 },
  { name: "Cardamom", halfKg: 900, oneKg: 1800 },
  { name: "Cloves", halfKg: 520, oneKg: 1040 },
  { name: "Cinnamon", halfKg: 260, oneKg: 520 },
  { name: "Tamarind", halfKg: 75, oneKg: 150 },
  { name: "Dry Coconut", halfKg: 95, oneKg: 190 },
  { name: "Vermicelli", halfKg: 42, oneKg: 84 },
  { name: "Besan", halfKg: 46, oneKg: 92 },
  { name: "Corn Flour", halfKg: 38, oneKg: 76 },
  { name: "Sago", halfKg: 44, oneKg: 88 },
  { name: "Flattened Rice", halfKg: 31, oneKg: 62 },
  { name: "Idli Rava", halfKg: 26, oneKg: 52 },
  { name: "Dosa Rice", halfKg: 34, oneKg: 68 },
  { name: "Soap", halfKg: 60, oneKg: 120 },
  { name: "Detergent Powder", halfKg: 58, oneKg: 116 },
  { name: "Dishwash Powder", halfKg: 45, oneKg: 90 },
  { name: "Toothpaste", halfKg: 95, oneKg: 190 },
  { name: "Shampoo", halfKg: 145, oneKg: 290 },
  { name: "Biscuits", halfKg: 70, oneKg: 140 },
  { name: "Noodles", halfKg: 90, oneKg: 180 },
  { name: "Papad", halfKg: 110, oneKg: 220 },
  { name: "Pickle", halfKg: 85, oneKg: 170 },
  { name: "Honey", halfKg: 185, oneKg: 370 }
];

const input = document.querySelector("#item-input");
const searchButton = document.querySelector("#search-btn");
const clearButton = document.querySelector("#clear-btn");
const result = document.querySelector("#result");
const cartList = document.querySelector("#cart-list");
const cartTotal = document.querySelector("#cart-total");
const catalogGrid = document.querySelector("#catalog-grid");
const itemCount = document.querySelector("#item-count");
const checkoutForm = document.querySelector("#checkout-form");
const phoneInput = document.querySelector("#customer-phone");
const addressInput = document.querySelector("#customer-address");
const orderMessage = document.querySelector("#order-message");

const cart = [];
let nextCartId = 1;

function rupees(amount) {
  return `Rs. ${amount}`;
}

function normalize(text) {
  return text.trim().toLowerCase();
}

function escapeHtml(text) {
  const container = document.createElement("div");
  container.textContent = text;
  return container.innerHTML;
}

function findItem(query) {
  const cleanedQuery = normalize(query);

  return inventory.find((item) => normalize(item.name) === cleanedQuery)
    || inventory.find((item) => normalize(item.name).includes(cleanedQuery));
}

function getCartTotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function showMessage(message, type) {
  orderMessage.textContent = message;
  orderMessage.className = `order-message ${type}`;
}

function showResult(item, originalQuery) {
  if (!originalQuery.trim()) {
    result.innerHTML = '<span class="muted">Please enter an item name.</span>';
    return;
  }

  if (!item) {
    result.innerHTML = `
      <p class="not-found">Sorry, "${escapeHtml(originalQuery)}" is not available in the store.</p>
      <p class="muted">Please try another item name.</p>
    `;
    return;
  }

  result.innerHTML = `
    <div class="price-result">
      <div class="item-title">${item.name}</div>
      <div class="price-grid">
        <div class="price-card">
          <span>Half kg price</span>
          <strong>${rupees(item.halfKg)}</strong>
        </div>
        <div class="price-card">
          <span>1 kg price</span>
          <strong>${rupees(item.oneKg)}</strong>
        </div>
      </div>
      <div class="add-controls">
        <div class="field-group">
          <label for="weight-select">Select quantity type</label>
          <select id="weight-select">
            <option value="halfKg">Half kg - ${rupees(item.halfKg)}</option>
            <option value="oneKg">1 kg - ${rupees(item.oneKg)}</option>
          </select>
        </div>
        <div class="field-group">
          <label for="unit-count">Count</label>
          <input id="unit-count" type="number" min="1" value="1">
        </div>
        <button id="add-cart-btn" type="button">Add to Cart</button>
      </div>
    </div>
  `;

  document.querySelector("#add-cart-btn").addEventListener("click", () => {
    const weightType = document.querySelector("#weight-select").value;
    const quantity = Math.max(1, Number(document.querySelector("#unit-count").value) || 1);
    addToCart(item, weightType, quantity);
  });
}

function addToCart(item, weightType, quantity) {
  const label = weightType === "halfKg" ? "Half kg" : "1 kg";
  const price = weightType === "halfKg" ? item.halfKg : item.oneKg;
  const existing = cart.find((cartItem) => cartItem.name === item.name && cartItem.weightType === weightType);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: String(nextCartId),
      name: item.name,
      weightType,
      label,
      price,
      quantity
    });
    nextCartId += 1;
  }

  renderCart();
  showMessage(`${item.name} added to cart.`, "success");
  input.value = "";
  input.focus();
}

function renderCart() {
  if (cart.length === 0) {
    cartList.innerHTML = '<p class="empty-state">No items added yet.</p>';
  } else {
    cartList.innerHTML = cart
      .map((item) => `
        <div class="cart-item">
          <div>
            <strong>${item.name}</strong>
            <span>${item.label} x ${item.quantity} = ${rupees(item.price * item.quantity)}</span>
          </div>
          <button class="ghost-btn remove-btn" type="button" data-id="${item.id}">Remove</button>
        </div>
      `)
      .join("");
  }

  cartTotal.textContent = rupees(getCartTotal());

  document.querySelectorAll(".remove-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const index = cart.findIndex((item) => item.id === button.dataset.id);
      if (index > -1) {
        cart.splice(index, 1);
        renderCart();
      }
    });
  });
}

function checkItem() {
  const query = input.value;
  const item = findItem(query);

  showResult(item, query);
}

function renderCatalog() {
  itemCount.textContent = `${inventory.length} items`;
  catalogGrid.innerHTML = inventory
    .map((item) => `
      <div class="catalog-item">
        <strong>${item.name}</strong>
        <span>Half kg ${rupees(item.halfKg)} | 1 kg ${rupees(item.oneKg)}</span>
      </div>
    `)
    .join("");
}

searchButton.addEventListener("click", checkItem);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    checkItem();
  }
});

clearButton.addEventListener("click", () => {
  cart.length = 0;
  renderCart();
  showMessage("", "");
  result.innerHTML = '<span class="muted">Start by typing an item name. Available items can be added to your cart.</span>';
  input.focus();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const phone = phoneInput.value.trim();
  const address = addressInput.value.trim();
  const payment = new FormData(checkoutForm).get("payment");

  if (cart.length === 0) {
    showMessage("Please add at least one item to the cart before placing the order.", "error");
    return;
  }

  if (!/^[6-9]\d{9}$/.test(phone)) {
    showMessage("Please enter a valid 10 digit mobile number.", "error");
    phoneInput.focus();
    return;
  }

  if (address.length < 10) {
    showMessage("Please enter a complete delivery address.", "error");
    addressInput.focus();
    return;
  }

  showMessage(`Order placed successfully. Total: ${rupees(getCartTotal())}. Payment: ${payment}.`, "success");
});

renderCatalog();
