
const products = [
  {id:1,name:"Ceramic Brake Pad Set",category:"Brakes",price:28500,fit:"Toyota Corolla",icon:"▤"},
  {id:2,name:"Engine Oil Filter",category:"Filters",price:8500,fit:"Toyota and Honda",icon:"◉"},
  {id:3,name:"Alternator Assembly",category:"Electrical",price:67500,fit:"Selected Toyota models",icon:"⚡"},
  {id:4,name:"Air Filter",category:"Filters",price:12000,fit:"Honda Civic",icon:"▥"},
  {id:5,name:"Engine Mount",category:"Engine",price:19500,fit:"Toyota Camry",icon:"⚙"},
  {id:6,name:"Spark Plug Set",category:"Engine",price:16000,fit:"Multiple vehicles",icon:"✦"},
  {id:7,name:"Headlamp Assembly",category:"Electrical",price:48000,fit:"Confirm vehicle fitment",icon:"◐"},
  {id:8,name:"Brake Disc Rotor",category:"Brakes",price:36000,fit:"Toyota and Honda",icon:"◎"}
];

let cart = [];

const money = n => "₦" + n.toLocaleString("en-NG");

function renderProducts(list = products) {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  grid.innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-visual">${p.icon}</div>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="fitment">${p.fit}</p>
        <div class="product-bottom">
          <span class="price">${money(p.price)}</span>
          <button class="add-button" data-add="${p.id}">Add +</button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-add]").forEach(button => {
    button.onclick = () => addToCart(Number(button.dataset.add));
  });

  const count = document.getElementById("resultCount");
  if (count) count.textContent = `${list.length} items`;
}

function renderCategories() {
  const categories = [
    ["Engine","⚙","Engine components"],
    ["Brakes","◉","Pads and discs"],
    ["Electrical","⚡","Lighting and charging"],
    ["Filters","▥","Oil and air filters"]
  ];

  const grid = document.getElementById("categoryGrid");
  if (!grid) return;

  grid.innerHTML = categories.map(([name,icon,description]) => `
    <button class="category-card" data-category="${name}">
      <span class="category-icon">${icon}</span>
      <strong>${name}</strong>
      <small>${description}</small>
    </button>
  `).join("");

  document.querySelectorAll("[data-category]").forEach(button => {
    button.onclick = () => {
      renderProducts(products.filter(p => p.category === button.dataset.category));
    };
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(p => p.id === id);

  if (existing) existing.qty++;
  else cart.push({...product,qty:1});

  renderCart();
}

function renderCart() {
  const count = document.getElementById("cartCount");
  const items = document.getElementById("cartItems");
  const total = document.getElementById("cartTotal");

  if (count) count.textContent = cart.reduce((sum,p) => sum + p.qty,0);

  if (items) {
    items.innerHTML = cart.length
      ? cart.map(p => `
        <div class="cart-line">
          <div>${p.name}<small>${p.qty} × ${money(p.price)}</small></div>
          <button class="remove-item" data-remove="${p.id}">Remove</button>
        </div>
      `).join("")
      : '<p class="empty-cart">Your cart is empty.</p>';

    document.querySelectorAll("[data-remove]").forEach(button => {
      button.onclick = () => {
        cart = cart.filter(p => p.id !== Number(button.dataset.remove));
        renderCart();
      };
    });
  }

  if (total) {
    total.textContent = money(cart.reduce((sum,p) => sum + p.price*p.qty,0));
  }
}

function searchProducts() {
  const query = document.getElementById("searchInput")?.value.toLowerCase() || "";
  const brand = document.getElementById("brandInput")?.value.toLowerCase() || "";
  const model = document.getElementById("modelInput")?.value.toLowerCase() || "";

  const results = products.filter(p =>
    (!query || (p.name + " " + p.category).toLowerCase().includes(query)) &&
    (!brand || p.fit.toLowerCase().includes(brand)) &&
    (!model || p.fit.toLowerCase().includes(model))
  );

  renderProducts(results);
}

document.getElementById("searchButton")?.addEventListener("click",searchProducts);
document.getElementById("openCart")?.addEventListener("click",() => {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("overlay")?.classList.add("show");
});

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("overlay")?.classList.remove("show");
}

document.getElementById("closeCart")?.addEventListener("click",closeCart);
document.getElementById("overlay")?.addEventListener("click",closeCart);

document.getElementById("checkoutButton")?.addEventListener("click",() => {
  alert("Online checkout will be connected in the next development stage.");
});

document.getElementById("menuToggle")?.addEventListener("click",() => {
  document.getElementById("mainNav")?.classList.toggle("show");
});

document.getElementById("year").textContent = new Date().getFullYear();

renderCategories();
renderProducts();
renderCart();

