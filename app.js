// ========== LocalStorage Sign In / Sign Up System + Product Store ==========

// Elements
const signupSection = document.getElementById("signup-section");
const signinSection = document.getElementById("signin-section");
const storeSection = document.getElementById("store-section");
const goToLogin = document.getElementById("go-to-login");
const goToSignup = document.getElementById("go-to-signup");
const logoutBtn = document.getElementById("logout-btn");
const darkModeBtn = document.getElementById("dark-mode-btn");

const signupForm = document.getElementById("signup-form");
const signinForm = document.getElementById("signin-form");

const productsGrid = document.getElementById("products-grid");
const categoryFilter = document.getElementById("category-filter");
const brandFilter = document.getElementById("brand-filter");
const priceFilter = document.getElementById("price-filter");
const searchInput = document.getElementById("search-input");

let products = [];

// Switch between forms
goToLogin.addEventListener("click", () => {
  signupSection.classList.add("hidden");
  signinSection.classList.remove("hidden");
});

goToSignup.addEventListener("click", () => {
  signinSection.classList.add("hidden");
  signupSection.classList.remove("hidden");
});

// Sign Up
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signup-email").value;
  const pass = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", pass);
  console.log("User Registered:", email);
  alert("Account Created! Please Sign In.");

  signupSection.classList.add("hidden");
  signinSection.classList.remove("hidden");
});

// Sign In
signinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("signin-email").value;
  const pass = document.getElementById("signin-password").value;

  const savedEmail = localStorage.getItem("userEmail");
  const savedPass = localStorage.getItem("userPassword");

  if (email === savedEmail && pass === savedPass) {
    console.log("Login Success:", email);
    signinSection.classList.add("hidden");
    storeSection.classList.remove("hidden");
    loadProducts();
  } else {
    console.log("Login Failed:", email);
    alert("Invalid email or password!");
  }
});

// Logout
logoutBtn.addEventListener("click", () => {
  storeSection.classList.add("hidden");
  signinSection.classList.remove("hidden");
  console.log("User Logged Out");
});

// Dark Mode Toggle
darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  console.log("Dark mode toggled");
});

// Fetch Products
async function loadProducts() {
  console.log("Fetching products...");
  const res = await fetch("https://dummyjson.com/products?limit=100");
  const data = await res.json();
  products = data.products;
  console.log("Products Fetched:", products.length);
  showProducts(products);
  populateFilters(products);
}

// Display Products
function showProducts(list) {
  productsGrid.innerHTML = "";
  list.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.thumbnail}" alt="${p.title}">
      <div class="card-content">
        <h3>${p.title}</h3>
        <p>${p.brand} | ${p.category}</p>
        <p class="price">$${p.price}</p>
      </div>
    `;
    productsGrid.appendChild(card);
  });
  console.log("Displayed products:", list.length);
}

// Populate Filters
function populateFilters(list) {
  const categories = [...new Set(list.map((p) => p.category))];
  const brands = [...new Set(list.map((p) => p.brand))];

  categoryFilter.innerHTML = `<option value="">All Categories</option>`;
  brandFilter.innerHTML = `<option value="">All Brands</option>`;

  categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryFilter.appendChild(opt);
  });

  brands.forEach((b) => {
    const opt = document.createElement("option");
    opt.value = b;
    opt.textContent = b;
    brandFilter.appendChild(opt);
  });
}

// Filters
function applyFilters() {
  const search = searchInput.value.toLowerCase();
  const cat = categoryFilter.value;
  const brand = brandFilter.value;
  const price = parseFloat(priceFilter.value);

  let filtered = products.filter((p) => {
    return (
      (!cat || p.category === cat) &&
      (!brand || p.brand === brand) &&
      (!price || p.price <= price) &&
      (p.title.toLowerCase().includes(search) ||
        p.brand.toLowerCase().includes(search))
    );
  });

  showProducts(filtered);
}

searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
brandFilter.addEventListener("change", applyFilters);
priceFilter.addEventListener("input", applyFilters);
