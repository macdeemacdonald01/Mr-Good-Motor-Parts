

const products = [
  {id: 1, name: "Wheel Hub GK3", category: "Wheel Parts", price: 35},
  {id: 2, name: "Cab Cleaner", category: "Cleaning Products", price: 2},
  {id: 3, name: "Fleetline ATF", category: "Lubricants", price: 80},
  {id: 4, name: "Runx Allion Bubble", category: "Accessories", price: 4},
  {id: 5, name: "Toyota Pump", category: "Fuel Pumps", price: 7},
  {id: 6, name: "Sheen Spray", category: "Cleaning Products", price: 3.5},
  {id: 7, name: "Toyota Motor Oil", category: "Lubricants", price: 8},
  {id: 8, name: "Stanley SAE 90", category: "Lubricants", price: 50},
  {id: 9, name: "Stanley ATF Type A", category: "Lubricants", price: 50},
  {id: 10, name: "Stanley SAE 50", category: "Lubricants", price: 85},
  {id: 11, name: "Syntrol ATF CVT", category: "Lubricants", price: 45},
  {id: 12, name: "Bosch Fuel Pump", category: "Fuel Pumps", price: 7},
  {id: 13, name: "Rika Fuel Pump", category: "Fuel Pumps", price: 7},
  {id: 14, name: "Quick Start", category: "Accessories", price: 2},
  {id: 15, name: "Stanley Oil", category: "Lubricants", price: 83},
  {id: 16, name: "Stanley Gear Oil", category: "Lubricants", price: 50},
  {id: 17, name: "Stanley ATF", category: "Lubricants", price: 50},
  {id: 18, name: "Syntrol CVT", category: "Lubricants", price: 45},
  {id: 19, name: "Plugs (per box)", category: "Spark Plugs", price: 6, priceLabel: "From $6"},
  {id: 20, name: "Nissan 14mm", category: "Spark Plugs", price: 15},
  {id: 21, name: "Toyota 14mm", category: "Spark Plugs", price: 15},
  {id: 22, name: "Toyota 16mm", category: "Spark Plugs", price: 15},
  {id: 23, name: "High Pressure", category: "Accessories", price: 7}
];


const productTypes = [
  "Wheel hub bearing",
  "Cab cleaner",
  "ATF",
  "Allion bubble",
  "Fuel Pumps",
  "Gear oil",
  "Diesel oil",
  "Gaskets",
  "Sheen spray",
  "Motor oil",
  "Ball joint",
  "Spark plugs",
  "CVT",
  "Gasket shellac",
  "Engine bearings",
  "Piston rings",
  "Starting fluid",
  "Miscellaneous Items"
];

let cart = [];
let activeCategory = "";

const money = n => "$" + Number(n).toLocaleString("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  if (!list.length) {
    grid.innerHTML = `
      <div class="empty-cart">
        No products available yet.
        Please check back later.
      </div>`;
  } else {
    grid.innerHTML = list.map(p => `
      <article class="product-card">
        <div class="product-visual">${p.icon || "⚙"}</div>
        <div class="product-info">
          <span class="product-category">${p.category}</span>
          <h3>${p.name}</h3>
          <p class="fitment">${p.fit || ""}</p>
          <div class="product-bottom">
            <span class="price">${money(p.price)}</span>
            ${(() => {
  const item = cart.find(x => x.id === p.id);

  return item
    ? `<div class="quantity-control">
        <button class="qty-minus" data-minus="${p.id}">−</button>
        <span>${item.qty}</span>
        <button class="qty-plus" data-plus="${p.id}">+</button>
      </div>`
    : `<button class="add-button" data-add="${p.id}">Add to Cart</button>`;
})()}
              
        
          </div>
        </div>
      </article>
    `).join("");
  }

  grid.querySelectorAll("[data-add]").forEach(button => {
  button.onclick = () => {
    addToCart(Number(button.dataset.add));
    renderProducts(list);
  };
});

grid.querySelectorAll("[data-plus]").forEach(button => {
  button.onclick = () => {
    changeQuantity(Number(button.dataset.plus), 1);
    renderProducts(list);
  };
});

grid.querySelectorAll("[data-minus]").forEach(button => {
  button.onclick = () => {
    changeQuantity(Number(button.dataset.minus), -1);
    renderProducts(list);
  };
});

  const count = document.getElementById("resultCount");
  if (count) count.textContent = `${list.length} items`;
}

function renderCategories() {
  const grid = document.getElementById("categoryGrid");
  if (!grid) return;

  grid.innerHTML = productTypes.map(name => `
    <button class="category-card"
      data-category="${name}">
      <span class="category-icon">⚙</span>
      <strong>${name}</strong>
      <small>View products</small>
    </button>
  `).join("");

  grid.querySelectorAll("[data-category]").forEach(button => {
    button.onclick = () => {
      activeCategory = button.dataset.category;
      const results = products.filter(p =>
        p.category.toLowerCase() === activeCategory.toLowerCase()
      );
      renderProducts(results);
      document.getElementById("productGrid")
        ?.scrollIntoView({ behavior: "smooth" });
    };
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(p => p.id === id);

  if (existing) existing.qty++;
  else cart.push({ ...product, qty: 1 });

  renderCart();
}

function renderCart() {
  const count = document.getElementById("cartCount");
  const items = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");

  if (count) {
    count.textContent = cart.reduce((sum, p) => sum + p.qty, 0);
  }

  if (items) {
    items.innerHTML = cart.length
      ? cart.map(p => `
          <div class="cart-line">
            <div>
              ${p.name}
              <small>${p.qty} × ${money(p.price)}</small>
            </div>
            <button class="remove-item" data-remove="${p.id}">
              Remove
            </button>
          </div>
        `).join("")
      : '<p class="empty-cart">Your cart is empty.</p>';

    items.querySelectorAll("[data-remove]").forEach(button => {
      button.onclick = () => {
        cart = cart.filter(
          p => p.id !== Number(button.dataset.remove)
        );
        renderCart();
      };
    });
  }

  if (total) {
    total.textContent = money(
      cart.reduce((sum, p) => sum + p.price * p.qty, 0)
    );
  }
}

function searchProducts() {
  const query = document.getElementById("searchInput")
    ?.value.trim().toLowerCase() || "";

  activeCategory = "";

  const results = products.filter(p =>
    !query || p.name.toLowerCase().includes(query)
  );

  renderProducts(results);
}

document.getElementById("searchButton")
  ?.addEventListener("click", searchProducts);

document.getElementById("searchInput")
  ?.addEventListener("keydown", event => {
    if (event.key === "Enter") searchProducts();
  });

document.getElementById("openCart")
  ?.addEventListener("click", () => {
    document.getElementById("cartDrawer")?.classList.add("open");
    document.getElementById("overlay")?.classList.add("show");
  });

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("show");
}

document.getElementById("closeCart")
  ?.addEventListener("click", closeCart);

document.getElementById("overlay")
  ?.addEventListener("click", closeCart);

document.getElementById("checkoutButton")
  ?.addEventListener("click", () => {
    if (!cart.length) {
      alert("Your cart is empty.");
      return;
    }
    alert("Online checkout will be connected in the next development stage.");
  });

document.getElementById("menuToggle")
  ?.addEventListener("click", () => {
    document.getElementById("mainNav")?.classList.toggle("show");
  });

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

renderCategories();
renderProducts();
renderCart();

const searchInput = document.getElementById("searchInput");

if (searchInput) {
  const dropdown = document.createElement("div");
  dropdown.id = "searchSuggestions";

  dropdown.style.cssText = `
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    color: #222;
    z-index: 999;
    border-radius: 8px;
    box-shadow: 0 4px 15px rgba(0,0,0,.15);
    max-height: 250px;
    overflow-y: auto;
    display: none;
  `;

  const wrapper = searchInput.parentElement;
  wrapper.style.position = "relative";
  wrapper.appendChild(dropdown);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      dropdown.style.display = "none";
      return;
    }

    const matches = productTypes.filter(name =>
      name.toLowerCase().includes(query)
    );

    dropdown.innerHTML = matches.length
      ? matches.map(name => `
          <div class="search-suggestion"
            style="padding:12px;cursor:pointer;border-bottom:1px solid #eee;">
            ${name}
          </div>
        `).join("")
      : `<div style="padding:12px;">No matching product types</div>`;

    dropdown.style.display = "block";

    dropdown.querySelectorAll(".search-suggestion")
      .forEach(item => {
        item.addEventListener("click", () => {
          searchInput.value = item.textContent.trim();
          dropdown.style.display = "none";
          searchProducts();
        });
      });
  });
}
