
/* ==========================================
   CELEBRATION CAKE ZONE 2.0
   Updated Demo Website - Local Storage
========================================== */

"use strict";

const WHATSAPP_NUMBER = "917974449510";
const DEMO_OTP = "123456";
const ADMIN_PIN = "2468";

const KEYS = {
  user: "ccz2_user",
  products: "ccz2_products",
  cart: "ccz2_cart",
  orders: "ccz2_orders"
};

const $ = id => document.getElementById(id);

function readData(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

/* ==========================================
   1. PRODUCT CATALOGUE
   All image paths use images/images/
========================================== */

const DEFAULT_PRODUCTS = [

  // CAKES
  {id:"anniversary-cake",name:"Anniversary Cake",category:"cakes",price:899,unit:"kg",image:"images/images/cakes/anniversary-cake.jpg",description:"Beautiful cake for special anniversaries",label:"Special"},
  {id:"blueberry-cake",name:"Blueberry Cake",category:"cakes",price:699,unit:"kg",image:"images/images/cakes/blueberry-cake.jpg",description:"Blueberry cream and soft sponge"},
  {id:"chocolate-cake",name:"Chocolate Cake",category:"cakes",price:499,unit:"kg",image:"images/images/cakes/chocolate-cake.jpg",description:"Classic chocolate cream cake",label:"Bestseller"},
  {id:"coffee-cake",name:"Coffee Cake",category:"cakes",price:599,unit:"kg",image:"images/images/cakes/coffee-cake.jpg",description:"Coffee flavoured cream cake"},
  {id:"ferrero-cake",name:"Ferrero Rocher Cake",category:"cakes",price:999,unit:"kg",image:"images/images/cakes/ferrero-cake.jpg",description:"Rich chocolate and hazelnut cake"},
  {id:"fruit-cake",name:"Fresh Fruit Cake",category:"cakes",price:649,unit:"kg",image:"images/images/cakes/fruit-cake.jpg",description:"Fresh seasonal fruits and cream"},
  {id:"kitkat-cake",name:"KitKat Cake",category:"cakes",price:699,unit:"kg",image:"images/images/cakes/kitkat-cake.jpg",description:"Chocolate cake with KitKat"},
  {id:"mango-cake",name:"Mango Cake",category:"cakes",price:599,unit:"kg",image:"images/images/cakes/mango-cake.jpg",description:"Delicious mango cream cake"},
  {id:"oreo-cake",name:"Oreo Cake",category:"cakes",price:599,unit:"kg",image:"images/images/cakes/oreo-cake.jpg",description:"Chocolate and Oreo cream"},
  {id:"photo-cake",name:"Photo Cake",category:"cakes",price:899,unit:"kg",image:"images/images/cakes/photo-cake.jpg",description:"Personalized photo celebration cake",label:"Custom"},
  {id:"strawberry-cake",name:"Strawberry Cake",category:"cakes",price:549,unit:"kg",image:"images/images/cakes/strawberry-cake.jpg",description:"Strawberry flavoured cream cake"},
  {id:"theme-cake",name:"Theme Cake",category:"cakes",price:1199,unit:"kg",image:"images/images/cakes/theme-cake.jpg",description:"Special themed celebration cake",label:"Special"},
  {id:"vanilla-cake",name:"Vanilla Cake",category:"cakes",price:449,unit:"kg",image:"images/images/cakes/vanilla-cake.jpg",description:"Classic vanilla cream cake"},
  {id:"wedding-cake",name:"Wedding Cake",category:"cakes",price:1499,unit:"kg",image:"images/images/cakes/wedding-cake.jpg",description:"Elegant cake for wedding celebrations"},

  // PASTRIES
  {id:"black-forest-pastry",name:"Black Forest Pastry",category:"pastries",price:70,unit:"piece",image:"images/images/pastries/black-forest-pastry.jpg",description:"Classic black forest pastry"},
  {id:"butterscotch-pastry",name:"Butterscotch Pastry",category:"pastries",price:70,unit:"piece",image:"images/images/pastries/butterscotch-pastry.jpg",description:"Crunchy butterscotch pastry"},
  {id:"chocolate-pastry",name:"Chocolate Pastry",category:"pastries",price:80,unit:"piece",image:"images/images/pastries/chocolate-pastry.jpg",description:"Rich chocolate pastry"},
  {id:"coffee-pastry",name:"Coffee Pastry",category:"pastries",price:80,unit:"piece",image:"images/images/pastries/coffee-pastry.jpg",description:"Coffee flavoured pastry"},
  {id:"fruit-pastry",name:"Fruit Pastry",category:"pastries",price:90,unit:"piece",image:"images/images/pastries/fruit-pastry.jpg",description:"Fresh fruit pastry"},
  {id:"mango-pastry",name:"Mango Pastry",category:"pastries",price:80,unit:"piece",image:"images/images/pastries/mango-pastry.jpg",description:"Mango flavoured pastry"},
  {id:"pineapple-pastry",name:"Pineapple Pastry",category:"pastries",price:60,unit:"piece",image:"images/images/pastries/pineapple-pastry.jpg",description:"Fresh pineapple pastry"},
  {id:"red-velvet-pastry",name:"Red Velvet Pastry",category:"pastries",price:90,unit:"piece",image:"images/images/pastries/red-velvet-pastry.jpg",description:"Soft red velvet pastry"},
  {id:"strawberry-pastry",name:"Strawberry Pastry",category:"pastries",price:80,unit:"piece",image:"images/images/pastries/strawberry-pastry.jpg",description:"Strawberry cream pastry"},
  {id:"white-forest-pastry",name:"White Forest Pastry",category:"pastries",price:80,unit:"piece",image:"images/images/pastries/white-forest-pastry.jpg",description:"White chocolate pastry"},

  // CUPCAKES
  {id:"vanilla-cupcake",name:"Vanilla Cupcake",category:"cupcakes",price:40,unit:"piece",image:"images/images/cupcakes/vanilla-cupcake.jpg",description:"Soft vanilla cupcake"},
  {id:"chocolate-cupcake",name:"Chocolate Cupcake",category:"cupcakes",price:50,unit:"piece",image:"images/images/cupcakes/chocolate-cupcake.jpg",description:"Chocolate topped cupcake"},
  {id:"red-velvet-cupcake",name:"Red Velvet Cupcake",category:"cupcakes",price:60,unit:"piece",image:"images/images/cupcakes/red-velvet-cupcake.jpg",description:"Red velvet cream cupcake"},
  {id:"oreo-cupcake",name:"Oreo Cupcake",category:"cupcakes",price:60,unit:"piece",image:"images/images/cupcakes/oreo-cupcake.jpg",description:"Oreo topped cupcake"},
  {id:"strawberry-cupcake",name:"Strawberry Cupcake",category:"cupcakes",price:50,unit:"piece",image:"images/images/cupcakes/strawberry-cupcake.jpg",description:"Strawberry cream cupcake"},
  {id:"butterscotch-cupcake",name:"Butterscotch Cupcake",category:"cupcakes",price:50,unit:"piece",image:"images/images/cupcakes/butterscotch-cupcake.jpg",description:"Butterscotch cupcake"},
  {id:"coffee-cupcake",name:"Coffee Cupcake",category:"cupcakes",price:55,unit:"piece",image:"images/images/cupcakes/coffee-cupcake.jpg",description:"Coffee flavoured cupcake"},
  {id:"choco-chip-cupcake",name:"Choco Chip Cupcake",category:"cupcakes",price:55,unit:"piece",image:"images/images/cupcakes/choco-chip-cupcake.jpg",description:"Vanilla with chocolate chips"},

  // SWEETS
  {id:"motichoor-ladoo",name:"Motichoor Ladoo",category:"sweets",price:300,unit:"kg",image:"images/images/sweets/motichoor-ladoo.jpg",description:"Traditional motichoor ladoo"},
  {id:"besan-ladoo",name:"Besan Ladoo",category:"sweets",price:350,unit:"kg",image:"images/images/sweets/besan-ladoo.jpg",description:"Traditional gram flour ladoo"},
  {id:"kaju-katli",name:"Kaju Katli",category:"sweets",price:800,unit:"kg",image:"images/images/sweets/kaju-katli.jpg",description:"Classic cashew sweet"},
  {id:"gulab-jamun",name:"Gulab Jamun",category:"sweets",price:300,unit:"kg",image:"images/images/sweets/gulab-jamun.jpg",description:"Soft syrup soaked gulab jamun"},
  {id:"rasgulla",name:"Rasgulla",category:"sweets",price:280,unit:"kg",image:"images/images/sweets/rasgulla.jpg",description:"Soft Bengali rasgulla"},
  {id:"soan-papdi",name:"Soan Papdi",category:"sweets",price:350,unit:"kg",image:"images/images/sweets/soan-papdi.jpg",description:"Flaky traditional sweet"},
  {id:"milk-peda",name:"Milk Peda",category:"sweets",price:400,unit:"kg",image:"images/images/sweets/milk-peda.jpg",description:"Traditional milk peda"},
  {id:"kalakand",name:"Kalakand",category:"sweets",price:450,unit:"kg",image:"images/images/sweets/kalakand.jpg",description:"Rich milk based sweet"},
  {id:"kaju-roll",name:"Kaju Roll",category:"sweets",price:850,unit:"kg",image:"images/images/sweets/kaju-roll.jpg",description:"Cashew based sweet"},
  {id:"chocolate-barfi",name:"Chocolate Barfi",category:"sweets",price:450,unit:"kg",image:"images/images/sweets/chocolate-barfi.jpg",description:"Delicious chocolate barfi"},
  {id:"coconut-barfi",name:"Coconut Barfi",category:"sweets",price:350,unit:"kg",image:"images/images/sweets/coconut-barfi.jpg",description:"Traditional coconut barfi"},
  {id:"dry-fruit-ladoo",name:"Dry Fruit Ladoo",category:"sweets",price:650,unit:"kg",image:"images/images/sweets/dry-fruit-ladoo.jpg",description:"Rich dry fruit ladoo"},
  {id:"moong-dal-halwa",name:"Moong Dal Halwa",category:"sweets",price:500,unit:"kg",image:"images/images/sweets/moong-dal-halwa.jpg",description:"Traditional moong dal halwa"},
  {id:"plain-barfi",name:"Plain Barfi",category:"sweets",price:400,unit:"kg",image:"images/images/sweets/plain-barfi.jpg",description:"Classic Indian milk barfi"},
  {id:"rasmalai",name:"Rasmalai",category:"sweets",price:400,unit:"kg",image:"images/images/sweets/rasmalai.jpg",description:"Soft rasmalai in creamy milk"},

  // DESSERTS
  {id:"chocolate-mousse",name:"Chocolate Mousse",category:"desserts",price:120,unit:"piece",image:"images/images/desserts/chocolate-mousse.jpg",description:"Smooth creamy chocolate mousse"},
  {id:"brownie",name:"Chocolate Brownie",category:"desserts",price:100,unit:"piece",image:"images/images/desserts/brownie.jpg",description:"Rich chocolate brownie"},
  {id:"cheesecake",name:"Cheesecake",category:"desserts",price:150,unit:"piece",image:"images/images/desserts/cheesecake.jpg",description:"Creamy cheesecake"},
  {id:"tiramisu",name:"Tiramisu",category:"desserts",price:150,unit:"piece",image:"images/images/desserts/tiramisu.jpg",description:"Coffee flavoured dessert"},
  {id:"cup-dessert",name:"Cup Dessert",category:"desserts",price:100,unit:"piece",image:"images/images/desserts/cup-dessert.jpg",description:"Layered dessert cup"},
  {id:"chocolate-pudding",name:"Chocolate Pudding",category:"desserts",price:100,unit:"piece",image:"images/images/desserts/chocolate-pudding.jpg",description:"Smooth chocolate pudding"},
  {id:"fruit-custard",name:"Fruit Custard",category:"desserts",price:90,unit:"piece",image:"images/images/desserts/fruit-custard.jpg",description:"Fresh fruit custard"},

  // DECORATIONS - DEMO PRICES
  {id:"birthday-balloons",name:"Birthday Balloons",category:"decorations",price:99,unit:"piece",image:"images/images/decorations/birthday-balloons.jpg",description:"Colourful birthday balloons"},
  {id:"birthday-decoration-kit",name:"Birthday Decoration Kit",category:"decorations",price:299,unit:"piece",image:"images/images/decorations/birthday-decoration-kit.jpg",description:"Complete birthday decoration kit"},
  {id:"decoration-lights",name:"Decoration Lights",category:"decorations",price:199,unit:"piece",image:"images/images/decorations/decoration-lights.jpg",description:"Decorative lights for celebrations"},
  {id:"foil-curtains",name:"Foil Curtains",category:"decorations",price:149,unit:"piece",image:"images/images/decorations/foil-curtains.jpg",description:"Shiny party backdrop curtains"},
  {id:"happy-birthday-banner",name:"Happy Birthday Banner",category:"decorations",price:99,unit:"piece",image:"images/images/decorations/happy-birthday-banner.jpg",description:"Birthday celebration banner"},
  {id:"led-balloons",name:"LED Balloons",category:"decorations",price:149,unit:"piece",image:"images/images/decorations/led-balloons.jpg",description:"Decorative LED balloons"},
  {id:"number-balloons",name:"Number Balloons",category:"decorations",price:99,unit:"piece",image:"images/images/decorations/number-balloons.jpg",description:"Number balloons for birthdays"},

  // CAKE ACCESSORIES - DEMO PRICES
  {id:"birthday-letter-candles",name:"Birthday Letter Candles",category:"cake-accessories",price:99,unit:"piece",image:"images/images/cake-accessories/birthday-letter-candles.jpg",description:"Letter candles for birthday cakes"},
  {id:"cake-board",name:"Cake Board",category:"cake-accessories",price:50,unit:"piece",image:"images/images/cake-accessories/cake-board.jpg",description:"Strong cake presentation board"},
  {id:"cake-decoration-topper",name:"Cake Decoration Topper",category:"cake-accessories",price:99,unit:"piece",image:"images/images/cake-accessories/cake-decoration-topper.jpg",description:"Decorative cake topper"},
  {id:"cake-knife",name:"Cake Knife",category:"cake-accessories",price:79,unit:"piece",image:"images/images/cake-accessories/cake-knife.jpg",description:"Cake cutting knife"},
  {id:"cake-server",name:"Cake Server",category:"cake-accessories",price:99,unit:"piece",image:"images/images/cake-accessories/cake-server.jpg",description:"Cake serving tool"},
  {id:"happy-birthday-topper",name:"Happy Birthday Topper",category:"cake-accessories",price:79,unit:"piece",image:"images/images/cake-accessories/happy-birthday-topper.jpg",description:"Happy birthday cake topper"},
  {id:"musical-candle",name:"Musical Candle",category:"cake-accessories",price:149,unit:"piece",image:"images/images/cake-accessories/musical-candle.jpg",description:"Musical birthday cake candle"},
  {id:"number-candles",name:"Number Candles",category:"cake-accessories",price:49,unit:"piece",image:"images/images/cake-accessories/number-candles.jpg",description:"Number candles for cakes"}
];

/* Update built-in catalogue while preserving admin-added products. */
const savedProducts = readData(KEYS.products, []);
const customProducts = Array.isArray(savedProducts)
  ? savedProducts.filter(product =>
      product && String(product.id).startsWith("custom-"))
  : [];

let PRODUCTS = [...DEFAULT_PRODUCTS, ...customProducts];
saveData(KEYS.products, PRODUCTS);

let cart = readData(KEYS.cart, []);
if (!Array.isArray(cart)) cart = [];

let orders = readData(KEYS.orders, []);
if (!Array.isArray(orders)) orders = [];

let currentUser = readData(KEYS.user, null);
let activeCategory = "all";
let searchText = "";

/* ==========================================
   2. HELPERS
========================================== */

function money(amount) {
  return "₹" + Number(amount || 0).toFixed(2);
}

function getProduct(id) {
  return PRODUCTS.find(product => product.id === id);
}

function itemPrice(product, grams) {
  return product.unit === "kg"
    ? product.price * grams / 1000
    : product.price;
}

function cartTotal() {
  return cart.reduce((sum, item) => {
    const product = getProduct(item.id);
    return sum + (product
      ? itemPrice(product, item.grams) * item.qty
      : 0);
  }, 0);
}

function saveCart() {
  saveData(KEYS.cart, cart);
}

function toast(message) {
  const old = document.querySelector(".toast");
  if (old) old.remove();

  const element = document.createElement("div");
  element.className = "toast";
  element.textContent = message;
  document.body.appendChild(element);

  setTimeout(() => element.remove(), 2500);
}

function makeId() {
  return "CCZ" + Date.now().toString().slice(-9);
}

function imageFallback(img) {
  img.onerror = null;
  img.src = "https://placehold.co/700x600/fff3e3/70483c?text=Cake+Zone";
}

/* ==========================================
   3. LOGIN SYSTEM - DEMO ONLY
========================================== */

function renderLogin() {
  $("app").innerHTML = `
    <div class="page-center">
      <div class="auth-card">
        <div class="auth-logo">🎂</div>
        <h2>Welcome to Celebration Cake Zone</h2>
        <p>Login with your mobile number to discover something sweet.</p>

        <form id="login-form">
          <div class="form-group">
            <label>Mobile Number</label>
            <input class="form-control" id="mobile-number"
              type="tel" inputmode="numeric" maxlength="10"
              placeholder="Enter 10 digit mobile number" required>
          </div>
          <button class="btn btn-primary full-width" type="submit">
            Get Demo OTP
          </button>
        </form>

        <div id="otp-area"></div>

        <div class="demo-note">
          Demo mode: Use OTP <strong>123456</strong>.
          No real SMS will be sent.
        </div>
      </div>
    </div>
  `;

  $("login-form").addEventListener("submit", event => {
    event.preventDefault();

    const mobile = $("mobile-number").value.trim();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      toast("Please enter a valid 10 digit mobile number.");
      return;
    }

    $("otp-area").innerHTML = `
      <form id="verify-form" style="margin-top:20px">
        <div class="form-group">
          <label>Enter OTP</label>
          <input class="form-control" id="otp-input"
            type="text" inputmode="numeric" maxlength="6"
            placeholder="Enter 123456" required>
        </div>
        <button class="btn btn-primary full-width" type="submit">
          Verify OTP
        </button>
      </form>
    `;

    $("verify-form").addEventListener("submit", event => {
      event.preventDefault();

      if ($("otp-input").value.trim() !== DEMO_OTP) {
        toast("Incorrect demo OTP.");
        return;
      }

      currentUser = {
        mobile,
        name: "",
        address: "",
        loggedIn: true
      };

      saveData(KEYS.user, currentUser);
      toast("Login successful!");
      renderHome();
    });
  });
}

function logout() {
  localStorage.removeItem(KEYS.user);
  currentUser = null;
  toast("Logged out successfully.");
  renderLogin();
}

/* ==========================================
   4. HOME PAGE
========================================== */

const CATEGORIES = [
  {id:"cakes",name:"Cakes",icon:"🎂"},
  {id:"pastries",name:"Pastries",icon:"🥐"},
  {id:"cupcakes",name:"Cupcakes",icon:"🧁"},
  {id:"sweets",name:"Sweets",icon:"🍬"},
  {id:"desserts",name:"Desserts",icon:"🍮"},
  {id:"decorations",name:"Decorations",icon:"🎈"},
  {id:"cake-accessories",name:"Cake Accessories",icon:"🕯️"}
];

function renderHome() {
  if (!currentUser || !currentUser.loggedIn) {
    renderLogin();
    return;
  }

  $("app").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand">
          <div class="brand-logo">🎂</div>
          <div>
            <div class="brand-name">Celebration Cake Zone</div>
            <div class="brand-tagline">Make Every Moment Sweeter</div>
          </div>
        </div>

        <div class="header-actions">
          <button class="header-btn" onclick="showCart()">
            🛒 Cart (${cart.reduce((sum,item)=>sum+item.qty,0)})
          </button>
          <button class="header-btn" onclick="showOrders()">Orders</button>
          <button class="header-btn" onclick="showAdmin()">Admin</button>
          <button class="header-btn" onclick="logout()">Logout</button>
        </div>
      </div>
    </header>

    <main>
      <section class="hero">
        <div class="container">
          <div class="hero-inner">
            <div class="hero-content">
              <span class="hero-tag">BAKED WITH LOVE ❤️</span>
              <h1>Make Your Moments <span>Extra Sweet</span></h1>
              <p>
                Delicious cakes, pastries, cupcakes, sweets, desserts
                and celebration accessories for every occasion.
              </p>
              <button class="btn btn-primary"
                onclick="document.getElementById('shop').scrollIntoView({behavior:'smooth'})">
                Explore Our Menu →
              </button>
            </div>
            <div class="hero-art">🎂</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-heading">
            <h2>Explore Categories</h2>
            <p>Find something delicious for every occasion.</p>
          </div>

          <div class="category-grid">
            ${CATEGORIES.map(category => `
              <div class="category-card"
                onclick="filterCategory('${category.id}')">
                <div class="category-icon">${category.icon}</div>
                <h3>${category.name}</h3>
              </div>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section" id="shop">
        <div class="container">
          <div class="section-heading">
            <h2>Our Delicious Collection</h2>
            <p>Choose your favourite treat.</p>
          </div>

          <div class="shop-toolbar">
            <div class="search-box">
              <input id="product-search" type="search"
                placeholder="Search products...">
            </div>

            <div class="filter-list">
              <button class="filter-btn active" data-category="all">All</button>
              ${CATEGORIES.map(category => `
                <button class="filter-btn"
                  data-category="${category.id}">${category.name}</button>
              `).join("")}
            </div>
          </div>

          <div class="product-grid" id="product-grid"></div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-heading">
            <h2>Custom Celebration Cakes</h2>
            <p>Share your design idea and discuss your custom cake with us.</p>
            <button class="btn btn-primary"
              onclick="contactWhatsApp('Hello! I want to discuss a custom cake design.')">
              Discuss My Custom Cake
            </button>
          </div>
        </div>
      </section>

      <section class="section" id="crackers-info">
        <div class="container">
          <div class="panel-card">
            <h2>🎆 Crackers Information</h2>
            <p style="color:var(--muted);margin-top:10px;line-height:1.8">
              This section provides general firework safety information
              and legal notices. It does not support online purchase or checkout.
            </p>
            <p style="margin-top:12px">
              Always follow local rules and official safety instructions.
            </p>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container">
        <div class="footer-inner">
          <div>
            <h2 style="font-family:'Playfair Display',serif;margin-bottom:12px">
              🎂 Celebration Cake Zone
            </h2>
            <p>Freshly made happiness for every celebration.</p>
            <p>Achholi, Raipur, Chhattisgarh</p>
          </div>
          <div>
            <h3 style="margin-bottom:12px">Contact Us</h3>
            <p>WhatsApp: +91 7974449510</p>
            <button class="btn btn-primary" style="margin-top:12px"
              onclick="contactWhatsApp('Hello Celebration Cake Zone!')">
              Chat on WhatsApp
            </button>
          </div>
        </div>
        <div class="footer-bottom">
          © 2026 Celebration Cake Zone. Demo Website.
        </div>
      </div>
    </footer>

    <a class="whatsapp-float"
      href="https://wa.me/${WHATSAPP_NUMBER}"
      target="_blank" rel="noopener" aria-label="WhatsApp">☏</a>
  `;

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      document.querySelectorAll(".filter-btn").forEach(item =>
        item.classList.toggle("active", item === button)
      );
      renderProducts();
    });
  });

  $("product-search").addEventListener("input", event => {
    searchText = event.target.value.toLowerCase().trim();
    renderProducts();
  });

  renderProducts();
}

function filterCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.category === category
    );
  });

  renderProducts();
  $("shop").scrollIntoView({behavior:"smooth"});
}

/* ==========================================
   5. PRODUCT DISPLAY
========================================== */

function renderProducts() {
  const grid = $("product-grid");
  if (!grid) return;

  const filtered = PRODUCTS.filter(product => {
    const categoryMatch = activeCategory === "all" ||
      product.category === activeCategory;

    const searchMatch =
      product.name.toLowerCase().includes(searchText) ||
      String(product.description || "").toLowerCase().includes(searchText);

    return categoryMatch && searchMatch;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1">
        <h3>No products found</h3>
        <p>Try another search.</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          loading="lazy"
          onerror="imageFallback(this)">
        ${product.label
          ? `<span class="product-badge">${escapeHTML(product.label)}</span>`
          : ""}
      </div>

      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>

        <div class="product-bottom">
          <span class="product-price">
            ${money(product.price)}
            <small style="font-size:10px;color:#82736d">
              / ${product.unit === "kg" ? "kg" : "piece"}
            </small>
          </span>
          <button class="add-cart-btn"
            onclick="addToCart('${escapeHTML(product.id)}')">
            + Add
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

/* ==========================================
   6. ADD TO CART
========================================== */

function addToCart(id) {
  const product = getProduct(id);
  if (!product) return;

  const defaultGrams = product.unit === "kg" ? 500 : 0;

  const existing = cart.find(item =>
    item.id === id && item.grams === defaultGrams
  );

  if (existing) {
    existing.qty++;
  } else {
    cart.push({
      id,
      grams: defaultGrams,
      qty: 1
    });
  }

  saveCart();
  toast(product.name + " added to cart!");
}

/* ==========================================
   7. CART PAGE
========================================== */

function showCart() {
  if (!currentUser) return renderLogin();

  const validCart = cart.filter(item => getProduct(item.id));
  cart = validCart;
  saveCart();

  const itemsHTML = cart.map((item, index) => {
    const product = getProduct(item.id);
    const price = itemPrice(product, item.grams) * item.qty;

    const weightText = product.unit === "kg"
      ? `${item.grams} g`
      : "Per piece";

    return `
      <div class="cart-item">
        <img src="${escapeHTML(product.image)}"
          alt="${escapeHTML(product.name)}"
          onerror="imageFallback(this)">

        <div class="cart-item-details">
          <h3>${escapeHTML(product.name)}</h3>
          <p>${weightText} · ${money(price)}</p>

          <div class="cart-controls">
            ${product.unit === "kg"
              ? `<button onclick="editWeight(${index})">Edit grams</button>`
              : ""}
            <button onclick="changeQty(${index},-1)">−</button>
            <strong>${item.qty}</strong>
            <button onclick="changeQty(${index},1)">+</button>
            <button onclick="removeCartItem(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  $("app").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand-name">🛒 Your Shopping Cart</div>
        <button class="header-btn" onclick="renderHome()">← Continue Shopping</button>
      </div>
    </header>

    <main class="section">
      <div class="container">
        <div class="cart-layout">
          <div>
            ${cart.length ? itemsHTML : `
              <div class="empty-state">
                <h3>Your cart is empty</h3>
                <p>Add something delicious!</p>
                <button class="btn btn-primary"
                  onclick="renderHome()" style="margin-top:15px">
                  Explore Products
                </button>
              </div>
            `}
          </div>

          <div class="summary-card">
            <h3>Order Summary</h3>
            <div class="summary-row">
              <span>Subtotal</span><strong>${money(cartTotal())}</strong>
            </div>
            <div class="summary-row">
              <span>Delivery</span><span>Calculated at checkout</span>
            </div>
            <div class="summary-row summary-total">
              <span>Total</span><strong>${money(cartTotal())}</strong>
            </div>
            <button class="btn btn-primary full-width"
              onclick="showCheckout()" style="margin-top:20px"
              ${cart.length ? "" : "disabled"}>
              Proceed to Checkout →
            </button>
          </div>
        </div>
      </div>
    </main>
  `;
}

function editWeight(index) {
  const item = cart[index];
  const product = getProduct(item.id);
  if (!product || product.unit !== "kg") return;

  const newWeight = prompt(
    "Enter new weight in grams (minimum 100):",
    item.grams
  );

  if (newWeight === null) return;

  const grams = Number(newWeight);

  if (!Number.isInteger(grams) || grams < 100 || grams > 10000) {
    toast("Enter a whole number between 100 and 10000 grams.");
    return;
  }

  item.grams = grams;
  saveCart();
  showCart();
}

function changeQty(index, amount) {
  if (!cart[index]) return;

  cart[index].qty += amount;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  showCart();
}

function removeCartItem(index) {
  cart.splice(index, 1);
  saveCart();
  showCart();
}

/* ==========================================
   8. CHECKOUT
========================================== */

function showCheckout() {
  if (!cart.length) {
    toast("Your cart is empty.");
    return showCart();
  }

  $("app").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand-name">Checkout</div>
        <button class="header-btn" onclick="showCart()">← Back to Cart</button>
      </div>
    </header>

    <main class="section">
      <div class="container" style="max-width:700px">
        <div class="panel-card">
          <h2 style="margin-bottom:20px">Delivery Details</h2>

          <form id="checkout-form">
            <div class="form-group">
              <label>Customer Name</label>
              <input class="form-control" id="customer-name"
                value="${escapeHTML(currentUser.name || "")}" required>
            </div>

            <div class="form-group">
              <label>Mobile Number</label>
              <input class="form-control"
                value="${escapeHTML(currentUser.mobile)}" disabled>
            </div>

            <div class="form-group">
              <label>Full Delivery Address</label>
              <textarea class="form-control" id="customer-address"
                rows="3" required>${escapeHTML(currentUser.address || "")}</textarea>
            </div>

            <div class="form-group">
              <label>Delivery Instructions (Optional)</label>
              <textarea class="form-control" id="delivery-notes"
                rows="2" placeholder="Any special instructions?"></textarea>
            </div>

            <h3 style="margin:20px 0 12px">
              Order Total: ${money(cartTotal())}
            </h3>

            <p style="color:var(--muted);font-size:12px;margin-bottom:20px">
              Demo checkout only. No online payment is processed.
            </p>

            <button class="btn btn-primary full-width" type="submit">
              Place Demo Order
            </button>
          </form>
        </div>
      </div>
    </main>
  `;

  $("checkout-form").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("customer-name").value.trim();
    const address = $("customer-address").value.trim();
    const notes = $("delivery-notes").value.trim();

    if (!name || !address) {
      toast("Please complete your delivery details.");
      return;
    }

    currentUser.name = name;
    currentUser.address = address;
    saveData(KEYS.user, currentUser);

    const order = {
      id: makeId(),
      customer: name,
      mobile: currentUser.mobile,
      address,
      notes,
      items: cart.map(item => ({...item})),
      total: cartTotal(),
      status: "Received",
      date: new Date().toLocaleString("en-IN")
    };

    orders.unshift(order);
    saveData(KEYS.orders, orders);

    cart = [];
    saveCart();

    showOrderSuccess(order);
  });
}

/* ==========================================
   9. ORDER SUCCESS + WHATSAPP
========================================== */

function orderMessage(order) {
  const lines = order.items.map(item => {
    const product = getProduct(item.id);
    if (!product) return "";

    const quantity = product.unit === "kg"
      ? `${item.grams}g × ${item.qty}`
      : `${item.qty} pieces`;

    return `• ${product.name} - ${quantity} - ${money(itemPrice(product,item.grams)*item.qty)}`;
  });

  return [
    "Hello Celebration Cake Zone!",
    "",
    "I want to confirm my order:",
    `Order ID: ${order.id}`,
    ...lines,
    "",
    `Total: ${money(order.total)}`,
    `Name: ${order.customer}`,
    `Mobile: ${order.mobile}`,
    `Address: ${order.address}`,
    `Instructions: ${order.notes || "None"}`,
    "",
    "Please confirm availability and delivery."
  ].join("\n");
}

function contactWhatsApp(message) {
  const url = "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank", "noopener");
}

function contactWhatsAppForOrder(orderId) {
  const order = orders.find(item => item.id === orderId);
  if (!order) return toast("Order not found.");
  contactWhatsApp(orderMessage(order));
}

function showOrderSuccess(order) {
  $("app").innerHTML = `
    <main class="page-center">
      <div class="auth-card" style="text-align:center">
        <div class="auth-logo">🎉</div>
        <h2>Thank You!</h2>
        <p>Your demo order has been saved in this browser.</p>

        <div class="panel-card">
          <h3>Order ID: ${escapeHTML(order.id)}</h3>
          <h2 style="color:var(--primary);margin-top:12px">
            ${money(order.total)}
          </h2>
        </div>

        <button class="btn btn-primary full-width"
          onclick="contactWhatsAppForOrder('${escapeHTML(order.id)}')">
          Send Order on WhatsApp
        </button>

        <button class="btn btn-outline full-width"
          style="margin-top:12px" onclick="showOrders()">
          View My Orders
        </button>

        <button class="btn btn-outline full-width"
          style="margin-top:12px" onclick="renderHome()">
          Back to Home
        </button>
      </div>
    </main>
  `;
}

/* ==========================================
   10. CUSTOMER ORDER HISTORY
========================================== */

function showOrders() {
  if (!currentUser) return renderLogin();

  const myOrders = orders.filter(order =>
    order.mobile === currentUser.mobile
  );

  $("app").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand-name">My Orders</div>
        <button class="header-btn" onclick="renderHome()">← Home</button>
      </div>
    </header>

    <main class="section">
      <div class="container">
        ${myOrders.length ? myOrders.map(order => `
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap">
              <h3>${escapeHTML(order.id)}</h3>
              <strong style="color:var(--primary)">
                ${escapeHTML(order.status)}
              </strong>
            </div>

            <p style="color:var(--muted);margin:10px 0">
              ${escapeHTML(order.date)}
            </p>

            <h3>${money(order.total)}</h3>

            <button class="btn btn-outline" style="margin-top:15px"
              onclick="contactWhatsAppForOrder('${escapeHTML(order.id)}')">
              Contact on WhatsApp
            </button>
          </div>
        `).join("") : `
          <div class="empty-state">
            <h3>No orders yet</h3>
            <p>Your orders will appear here.</p>
          </div>
        `}
      </div>
    </main>
  `;
}

/* ==========================================
   11. DEMO ADMIN PANEL
========================================== */

function showAdmin() {
  const pin = prompt("Enter demo admin PIN:");

  if (pin !== ADMIN_PIN) {
    toast("Incorrect demo admin PIN.");
    return;
  }

  renderAdmin();
}

function renderAdmin() {
  const totalSales = orders.reduce((sum, order) => sum + order.total, 0);

  $("app").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <div class="brand-name">⚙️ Demo Admin Panel</div>
        <button class="header-btn" onclick="renderHome()">← Storefront</button>
      </div>
    </header>

    <main class="section">
      <div class="container">

        <div class="admin-stats">
          <div class="stat-card">
            <p>Total Products</p>
            <h3>${PRODUCTS.length}</h3>
          </div>
          <div class="stat-card">
            <p>Total Orders</p>
            <h3>${orders.length}</h3>
          </div>
          <div class="stat-card">
            <p>Demo Order Value</p>
            <h3>${money(totalSales)}</h3>
          </div>
        </div>

        <div class="panel-card" style="margin-top:25px">
          <h2>Manage Orders</h2>

          ${orders.length ? orders.map(order => `
            <div class="cart-item" style="margin-top:15px">
              <div class="cart-item-details">
                <h3>${escapeHTML(order.id)} — ${escapeHTML(order.customer)}</h3>
                <p>${escapeHTML(order.mobile)} · ${money(order.total)}</p>
                <p>${escapeHTML(order.address)}</p>

                <div class="cart-controls">
                  <select class="form-control" style="width:auto"
                    onchange="updateOrderStatus('${escapeHTML(order.id)}',this.value)">
                    ${["Received","Preparing","Ready","Out for Delivery","Delivered","Cancelled"].map(status =>
                      `<option value="${status}" ${order.status===status?"selected":""}>${status}</option>`
                    ).join("")}
                  </select>
                </div>
              </div>
            </div>
          `).join("") : "<p>No demo orders yet.</p>"}
        </div>

        <div class="panel-card" style="margin-top:25px">
          <h2>Add New Product</h2>

          <form id="new-product-form" style="margin-top:18px">
            <div class="form-group">
              <label>Product Name</label>
              <input class="form-control" id="new-name" required>
            </div>

            <div class="form-group">
              <label>Category</label>
              <select class="form-control" id="new-category">
                ${CATEGORIES.map(category =>
                  `<option value="${category.id}">${category.name}</option>`
                ).join("")}
              </select>
            </div>

            <div class="form-group">
              <label>Price (₹)</label>
              <input class="form-control" id="new-price"
                type="number" min="1" required>
            </div>

            <div class="form-group">
              <label>Unit</label>
              <select class="form-control" id="new-unit">
                <option value="kg">Per kg</option>
                <option value="piece">Per piece</option>
              </select>
            </div>

            <div class="form-group">
              <label>Image Path</label>
              <input class="form-control" id="new-image"
                placeholder="images/images/cakes/my-cake.jpg" required>
            </div>

            <div class="form-group">
              <label>Description</label>
              <input class="form-control" id="new-description"
                placeholder="Product description">
            </div>

            <button class="btn btn-primary" type="submit">
              Add Product
            </button>
          </form>
        </div>

        <div class="panel-card" style="margin-top:25px">
          <h2>Manage Product Prices</h2>
          <p style="color:var(--muted);margin:8px 0 15px">
            Change demo prices whenever required.
          </p>

          <div class="admin-product-list">
            ${PRODUCTS.map(product => `
              <div class="cart-item">
                <div class="cart-item-details">
                  <h3>${escapeHTML(product.name)}</h3>
                  <p>${escapeHTML(product.category)} · ${money(product.price)} / ${product.unit}</p>
                  <button class="btn btn-outline"
                    style="margin-top:8px"
                    onclick="editProductPrice('${escapeHTML(product.id)}')">
                    Edit Price
                  </button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

      </div>
    </main>
  `;

  $("new-product-form").addEventListener("submit", event => {
    event.preventDefault();

    const name = $("new-name").value.trim();
    const category = $("new-category").value;
    const price = Number($("new-price").value);
    const unit = $("new-unit").value;
    const image = $("new-image").value.trim();
    const description = $("new-description").value.trim();

    if (!name || !Number.isFinite(price) || price <= 0 || !image) {
      toast("Please enter valid product details.");
      return;
    }

    PRODUCTS.push({
      id: "custom-" + Date.now(),
      name,
      category,
      price,
      unit,
      image,
      description: description || "Freshly prepared at Celebration Cake Zone"
    });

    saveData(KEYS.products, PRODUCTS);
    toast("Product added successfully!");
    renderAdmin();
  });
}

function editProductPrice(productId) {
  const product = getProduct(productId);
  if (!product) return;

  const newPrice = prompt(
    "Enter new price for " + product.name,
    product.price
  );

  if (newPrice === null) return;

  const price = Number(newPrice);

  if (!Number.isFinite(price) || price <= 0) {
    toast("Please enter a valid price.");
    return;
  }

  product.price = price;
  saveData(KEYS.products, PRODUCTS);

  toast("Product price updated!");
  renderAdmin();
}

function updateOrderStatus(orderId, status) {
  const order = orders.find(item => item.id === orderId);
  if (!order) return;

  order.status = status;
  saveData(KEYS.orders, orders);
  toast("Order status updated.");
}

/* ==========================================
   12. START WEBSITE
========================================== */

function startApp() {
  if (currentUser && currentUser.loggedIn) {
    renderHome();
  } else {
    renderLogin();
  }
}

startApp();
