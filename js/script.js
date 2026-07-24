/**
 * Noor Collections - Premium Fashion E-commerce
 * Main JavaScript - Cart, Wishlist, UI & Page Logic
 */

/* ============================================
   PRODUCT DATA (22 Fashion Products)
   ============================================ */
const PRODUCTS = [
  { id: 1, name: "Elegant Silk Blouse", category: "women", price: 89.99, originalPrice: null, rating: 4.8, badge: null, description: "Luxurious silk blouse with delicate draping. Perfect for office elegance or evening sophistication.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg-LI4J66vywZ4IHmCzU3JFpXfH_gpXoU50JDJLozYUW6jU5J5efSFB6km&s=10", colors: ["Ivory", "Black", "Blush"], sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 2, name: "Classic Denim Jacket", category: "women", price: 129.99, originalPrice: null, rating: 4.7, badge: "Bestseller", description: "Timeless denim jacket with premium stitching and a flattering cropped silhouette.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGVkGDUu560QvqEAi2ySqWZBORLiGEy7BD7gfnyySbwV8zJykEvzFqrI8&s=10p", colors: ["Indigo", "Light Wash"], sizes: ["XS", "S", "M", "L"] },
  { id: 3, name: "Cashmere Sweater", category: "women", price: 149.99, originalPrice: null, rating: 4.9, badge: "Premium", description: "100% pure cashmere knit sweater. Ultra-soft warmth for the discerning wardrobe.", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=600&h=800&fit=crop", colors: ["Camel", "Grey", "Navy"], sizes: ["S", "M", "L", "XL"] },
  { id: 4, name: "Floral Maxi Dress", category: "women", price: 119.99, originalPrice: null, rating: 4.6, badge: "New", description: "Flowing maxi dress with hand-painted floral motifs. A statement piece for any occasion.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3NO_qNt2uXd73SOpUlZeH8i77GMJlvEZuC2DW4g7JahJYTBePjxX5EmU1&s=10", colors: ["Floral Print", "Navy Floral"], sizes: ["XS", "S", "M", "L"] },
  { id: 5, name: "High-Waist Trousers", category: "women", price: 79.99, originalPrice: null, rating: 4.5, badge: null, description: "Tailored high-waist trousers in premium stretch fabric. Effortlessly chic.", image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMiHZreHFAnUT_SCc4IKv3nUu4HpA5yKaPrX7tWAg4IaUlTyim3IkTzhTc&s=10", colors: ["Black", "Beige", "Olive"], sizes: ["XS", "S", "M", "L", "XL"] },
  { id: 6, name: "Leather Handbag", category: "accessories", price: 199.99, originalPrice: null, rating: 4.9, badge: "Premium", description: "Handcrafted Italian leather handbag with gold hardware. Timeless luxury.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKZRI2MRhgdFTiBCzJR710t0B30KYzuA88ajD6cZuEFwe0oVnRjE07xK0&s=10", colors: ["Tan", "Black", "Burgundy"], sizes: ["One Size"] },
  { id: 7, name: "Premium Wool Coat", category: "women", price: 299.99, originalPrice: null, rating: 4.9, badge: "Bestseller", description: "Double-breasted wool coat with satin lining. The ultimate winter essential.", image: "https://saimwearofficialstore.myshopify.com/cdn/shop/files/Image_Editor_68.png?v=1733432959&width=533", colors: ["Camel", "Black", "Charcoal"], sizes: ["S", "M", "L", "XL"] },
  { id: 8, name: "Silk Scarf", category: "accessories", price: 49.99, originalPrice: null, rating: 4.4, badge: null, description: "Pure silk scarf with abstract gold print. Elevate any outfit instantly.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQC6TtQdxnNTqgJQNeTE55CIwtez9KSi50cAjgKydy6ORhto_q_Z3t6OTwE&s=10", colors: ["Gold Print", "Navy Print"], sizes: ["One Size"] },
  { id: 9, name: "Classic Oxford Shirt", category: "men", price: 69.99, originalPrice: null, rating: 4.6, badge: null, description: "Crisp cotton Oxford shirt. A wardrobe staple for the modern gentleman.", image: "https://luxire.com/cdn/shop/files/mens-custom-oxford-shirt-maroon-stripes.png?v=1713024334&width=480", colors: ["White", "Light Blue", "Pink"], sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: 10, name: "Slim Fit Blazer", category: "men", price: 189.99, originalPrice: null, rating: 4.8, badge: "Bestseller", description: "Italian-cut slim blazer in premium wool blend. Sharp, refined, unforgettable.", image: "https://img.magnific.com/free-photo/fashion-businessman-model-dressed-elegant-checkered-suit-posing-near-gray-wall-street-background-metrosexual-with-luxury-watch-wrist_158538-14230.jpg?semt=ais_hybrid&w=740&q=80", colors: ["Navy", "Charcoal", "Black"], sizes: ["S", "M", "L", "XL"] },
  { id: 11, name: "Linen Shirt", category: "men", price: 59.99, originalPrice: null, rating: 4.5, badge: null, description: "Breathable pure linen shirt. Relaxed luxury for warm days.", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=800&fit=crop", colors: ["White", "Sand", "Sky Blue"], sizes: ["S", "M", "L", "XL"] },
  { id: 12, name: "Wool Trousers", category: "men", price: 99.99, originalPrice: null, rating: 4.7, badge: null, description: "Flat-front wool trousers with perfect drape. Boardroom to dinner ready.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT57aAAiUFTE3AV6oqIaSGZmSb0vCPfZwGBdC-1vbkOmGSTWa0BBFeSaos&s=10", colors: ["Charcoal", "Navy", "Black"], sizes: ["30", "32", "34", "36", "38"] },
  { id: 13, name: "Leather Belt", category: "men", price: 45.99, originalPrice: null, rating: 4.4, badge: null, description: "Full-grain leather belt with brushed gold buckle. Understated elegance.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0ZpBWfjyxX3Bem8bhGvhRuIRVcl6dSHIzVoZD7UCxNN0MLLS67yjA59A&s=10", colors: ["Brown", "Black"], sizes: ["S", "M", "L"] },
  { id: 14, name: "Cashmere Hoodie", category: "men", price: 159.99, originalPrice: null, rating: 4.8, badge: "Premium", description: "Luxury cashmere hoodie. Comfort meets sophistication.", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=800&fit=crop", colors: ["Grey", "Navy", "Black"], sizes: ["S", "M", "L", "XL"] },
  { id: 15, name: "Kids Cotton Tee", category: "kids", price: 24.99, originalPrice: null, rating: 4.5, badge: null, description: "Soft organic cotton tee for little ones. Gentle on skin, playful in design.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf2TW2HP_njMe6c1frsZTmF2KZ8BvP50SuiZ6K0yRsPSM15KorP2YN2Rs4&s=10", colors: ["White", "Blue", "Pink"], sizes: ["2Y", "4Y", "6Y", "8Y"] },
  { id: 16, name: "Kids Denim Overalls", category: "kids", price: 39.99, originalPrice: null, rating: 4.6, badge: "New", description: "Adorable denim overalls with adjustable straps. Durable and stylish.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpAXaoXhxMkNcqgbtFcdfLWdXXaHlQYrNOb4AO77--vdxKXkNFXb_ksnVX&s=10", colors: ["Light Denim", "Dark Denim"], sizes: ["2Y", "4Y", "6Y", "8Y"] },
  { id: 17, name: "Kids Winter Jacket", category: "kids", price: 59.99, originalPrice: null, rating: 4.7, badge: null, description: "Warm padded jacket with faux fur hood. Keeps little explorers cozy.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw-qKN04fp3SkT6K_Xq6GVCb8NLAG3ZqTdnYqkBZyfqSbTNP3c5C6W8zjt&s=10", colors: ["Red", "Navy", "Pink"], sizes: ["2Y", "4Y", "6Y", "8Y", "10Y"] },
  { id: 18, name: "Kids Party Dress", category: "kids", price: 44.99, originalPrice: null, rating: 4.8, badge: null, description: "Sparkling party dress with tulle layers. Every little princess deserves this.", image: "https://image.made-in-china.com/2f0j00voCVzhmMCYRp/Children-Clothes-Flower-Kids-Party-Wear-Baby-Dress.webp", colors: ["Pink", "Gold", "Lavender"], sizes: ["2Y", "4Y", "6Y", "8Y"] },
  { id: 19, name: "Summer Sale Dress", category: "sale", price: 49.99, originalPrice: 99.99, rating: 4.5, badge: "-50%", description: "Lightweight summer dress now at half price. Limited stock available.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs5BYt2F4OD9HE_bHNr6akUR7TCMQehY17KWyQezd7051DJ1JUdFRdvwLx&s=10", colors: ["Yellow", "White", "Coral"], sizes: ["XS", "S", "M", "L"], isSale: true },
  { id: 20, name: "Sale Polo Shirt", category: "sale", price: 34.99, originalPrice: 69.99, rating: 4.3, badge: "-50%", description: "Classic polo at an unbeatable price. Premium cotton, limited time offer.", image: "https://m.media-amazon.com/images/I/61eDqtn5t+L._AC_UY1000_.jpg", colors: ["Navy", "White", "Green"], sizes: ["S", "M", "L", "XL"], isSale: true },
  { id: 21, name: "Velvet Evening Blazer", category: "new-arrivals", price: 219.99, originalPrice: null, rating: 4.9, badge: "New", description: "Rich velvet blazer with satin lapels. Red carpet ready.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgfWIJDabuwY7VBl2uC897BAezEDiZpqBb3dptwfC4enMvWFPIbFrDZtsx&s=10", colors: ["Burgundy", "Emerald", "Black"], sizes: ["XS", "S", "M", "L"], isNew: true },
  { id: 22, name: "Merino Turtleneck", category: "new-arrivals", price: 89.99, originalPrice: null, rating: 4.7, badge: "New", description: "Fine merino wool turtleneck. Layered luxury for the season ahead.", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR94P5gNzMvkmzohCMYpTetKVmdGMZyEHByBrYdqqxsCEh4Tqchh7GzHSs&s=10", colors: ["Black", "Cream", "Forest"], sizes: ["S", "M", "L", "XL"], isNew: true }
];

const STORAGE_KEYS = {
  cart: "noor_cart",
  wishlist: "noor_wishlist",
  theme: "noor_theme"
};

const CATEGORY_LABELS = {
  women: "Women's Collection",
  men: "Men's Collection",
  kids: "Kids Collection",
  accessories: "Accessories",
  "new-arrivals": "New Arrivals",
  sale: "Sale Items"
};

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */
function $(selector, parent = document) {
  return parent.querySelector(selector);
}

function $$(selector, parent = document) {
  return [...parent.querySelectorAll(selector)];
}

function formatPrice(price) {
  return "$" + price.toFixed(2);
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === parseInt(id, 10));
}

function getDiscountPercent(product) {
  if (product.originalPrice && product.originalPrice > product.price) {
    return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  }
  return 0;
}

function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  let stars = "";
  for (let i = 0; i < full; i++) stars += "★";
  if (half) stars += "½";
  while (stars.length < 5) stars += "☆";
  return stars.substring(0, 5);
}

/* ============================================
   LOCAL STORAGE - CART
   ============================================ */
function getCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.cart)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, quantity = 1, size = "M", color = "Default") {
  const product = getProductById(productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(
    (item) => item.id === productId && item.size === size && item.color === color
  );

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      size,
      color
    });
  }

  saveCart(cart);
  showToast(`${product.name} added to cart`, "success");
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  showToast("Item removed from cart", "info");
}

function updateCartQuantity(index, quantity) {
  const cart = getCart();
  if (quantity < 1) {
    removeFromCart(index);
    return;
  }
  cart[index].quantity = quantity;
  saveCart(cart);
}

function getCartTotal() {
  return getCart().reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

function updateCartCount() {
  const count = getCartCount();
  $$(".cart-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* ============================================
   LOCAL STORAGE - WISHLIST
   ============================================ */
function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.wishlist)) || [];
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(list));
  updateWishlistCount();
}

function toggleWishlist(productId) {
  const list = getWishlist();
  const index = list.indexOf(productId);
  if (index > -1) {
    list.splice(index, 1);
    saveWishlist(list);
    showToast("Removed from wishlist", "info");
    return false;
  }
  list.push(productId);
  saveWishlist(list);
  showToast("Added to wishlist", "success");
  return true;
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function removeFromWishlist(productId) {
  const list = getWishlist().filter((id) => id !== productId);
  saveWishlist(list);
  showToast("Removed from wishlist", "info");
}

function updateWishlistCount() {
  const count = getWishlist().length;
  $$(".wishlist-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "flex" : "none";
  });
}

/* ============================================
   TOAST NOTIFICATIONS
   ============================================ */
function showToast(message, type = "success") {
  let container = $("#toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type}`;
  toast.innerHTML = `<span class="toast__icon">${type === "success" ? "✓" : type === "error" ? "✕" : "ℹ"}</span><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("toast--visible"));

  setTimeout(() => {
    toast.classList.remove("toast--visible");
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ============================================
   DARK MODE
   ============================================ */
function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEYS.theme);
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  updateThemeIcon();
}

function toggleTheme() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem(STORAGE_KEYS.theme, "light");
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem(STORAGE_KEYS.theme, "dark");
  }
  updateThemeIcon();
}

function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  $$(".theme-toggle").forEach((btn) => {
    btn.textContent = isDark ? "☀" : "🌙";
    btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  });
}

/* ============================================
   LOADING ANIMATION
   ============================================ */
function showLoader() {
  if ($("#page-loader")) return;
  const loader = document.createElement("div");
  loader.id = "page-loader";
  loader.innerHTML = '<div class="loader"><div class="loader__ring"></div><p>Noor Collections</p></div>';
  document.body.prepend(loader);
}

function hideLoader() {
  const loader = $("#page-loader");
  if (loader) {
    loader.classList.add("loader--hidden");
    setTimeout(() => loader.remove(), 500);
  }
}

/* ============================================
   SCROLL TO TOP
   ============================================ */
function initScrollToTop() {
  const btn = document.createElement("button");
  btn.className = "scroll-top";
  btn.setAttribute("aria-label", "Scroll to top");
  btn.innerHTML = "↑";
  document.body.appendChild(btn);

  window.addEventListener("scroll", () => {
    btn.classList.toggle("scroll-top--visible", window.scrollY > 400);
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ============================================
   STICKY HEADER & MOBILE MENU
   ============================================ */
function initHeader() {
  const header = $(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.classList.toggle("site-header--scrolled", window.scrollY > 50);
  });

  const toggle = $(".nav-toggle");
  const nav = $(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("main-nav--open");
      toggle.classList.toggle("nav-toggle--active", open);
      toggle.setAttribute("aria-expanded", open);
      document.body.classList.toggle("nav-open", open);
    });

    $$(".main-nav a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("main-nav--open");
        toggle.classList.remove("nav-toggle--active");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  const themeBtn = $(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  updateCartCount();
  updateWishlistCount();
}

/* ============================================
   PRODUCT CARD RENDERING
   ============================================ */
function renderProductCard(product, options = {}) {
  const { showQuickView = true, showWishlist = true } = options;
  const discount = getDiscountPercent(product);
  const inWishlist = isInWishlist(product.id);

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-card__image-wrap">
        ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ""}
        ${showWishlist ? `<button class="product-card__wishlist ${inWishlist ? "active" : ""}" data-wishlist="${product.id}" aria-label="Add to wishlist">♥</button>` : ""}
        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-card__img">
        </a>
        <div class="product-card__overlay">
          ${showQuickView ? `<button class="btn btn--outline btn--sm quick-view-btn" data-id="${product.id}">Quick View</button>` : ""}
          <button class="btn btn--gold btn--sm add-cart-btn" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
      <div class="product-card__info">
        <span class="product-card__category">${CATEGORY_LABELS[product.category] || product.category}</span>
        <h3 class="product-card__title"><a href="product.html?id=${product.id}">${product.name}</a></h3>
        <div class="product-card__rating" title="${product.rating} stars">${generateStars(product.rating)} <span>(${product.rating})</span></div>
        <div class="product-card__price">
          <span class="price">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price--original">${formatPrice(product.originalPrice)}</span>` : ""}
          ${discount ? `<span class="price--discount">-${discount}%</span>` : ""}
        </div>
      </div>
    </article>
  `;
}

function bindProductCardEvents(container) {
  container.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(parseInt(btn.dataset.id, 10));
    });
  });

  container.querySelectorAll("[data-wishlist]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = parseInt(btn.dataset.wishlist, 10);
      const added = toggleWishlist(id);
      btn.classList.toggle("active", added);
    });
  });

  container.querySelectorAll(".quick-view-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openQuickView(parseInt(btn.dataset.id, 10));
    });
  });
}

/* ============================================
   QUICK VIEW MODAL
   ============================================ */
function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  let modal = $("#quick-view-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quick-view-modal";
    modal.className = "modal";
    modal.innerHTML = '<div class="modal__backdrop"></div><div class="modal__content"></div>';
    document.body.appendChild(modal);
    modal.querySelector(".modal__backdrop").addEventListener("click", closeQuickView);
  }

  const content = modal.querySelector(".modal__content");
  content.innerHTML = `
    <button class="modal__close" aria-label="Close">&times;</button>
    <div class="quick-view">
      <div class="quick-view__image">
        <img src="${product.image}" alt="${product.name}">
      </div>
      <div class="quick-view__details">
        <span class="product-card__category">${CATEGORY_LABELS[product.category] || product.category}</span>
        <h2>${product.name}</h2>
        <div class="product-card__rating">${generateStars(product.rating)} (${product.rating})</div>
        <div class="product-card__price">
          <span class="price price--lg">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price--original">${formatPrice(product.originalPrice)}</span>` : ""}
        </div>
        <p>${product.description}</p>
        <div class="quick-view__actions">
          <a href="product.html?id=${product.id}" class="btn btn--outline">View Details</a>
          <button class="btn btn--gold" id="qv-add-cart" data-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `;

  content.querySelector(".modal__close").addEventListener("click", closeQuickView);
  content.querySelector("#qv-add-cart").addEventListener("click", () => {
    addToCart(product.id);
    closeQuickView();
  });

  modal.classList.add("modal--open");
  document.body.style.overflow = "hidden";
}

function closeQuickView() {
  const modal = $("#quick-view-modal");
  if (modal) {
    modal.classList.remove("modal--open");
    document.body.style.overflow = "";
  }
}

/* ============================================
   COUNTDOWN TIMER
   ============================================ */
function initCountdown() {
  const el = $("#deal-countdown");
  if (!el) return;

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 3);
  endDate.setHours(23, 59, 59, 0);

  function update() {
    const now = new Date();
    const diff = endDate - now;
    if (diff <= 0) {
      el.innerHTML = "Deal Ended";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    el.innerHTML = `
      <span><strong>${String(days).padStart(2, "0")}</strong><small>Days</small></span>
      <span><strong>${String(hours).padStart(2, "0")}</strong><small>Hrs</small></span>
      <span><strong>${String(mins).padStart(2, "0")}</strong><small>Min</small></span>
      <span><strong>${String(secs).padStart(2, "0")}</strong><small>Sec</small></span>
    `;
  }

  update();
  setInterval(update, 1000);
}

/* ============================================
   ANIMATED STATISTICS
   ============================================ */
function initStatsAnimation() {
  const stats = $$(".stat-number");
  if (!stats.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  stats.forEach((stat) => observer.observe(stat));
}

function animateNumber(el) {
  const target = parseInt(el.dataset.target, 10);
  const suffix = el.dataset.suffix || "";
  const duration = 2000;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

/* ============================================
   NEWSLETTER VALIDATION
   ============================================ */
function initNewsletter() {
  $$(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        showToast("Please enter a valid email address", "error");
        input.focus();
        return;
      }

      showToast("Thank you for subscribing!", "success");
      input.value = "";
    });
  });
}

/* ============================================
   FORM VALIDATION (Login, Register, Contact)
   ============================================ */
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function initLoginForm() {
  const form = $("#login-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!validateEmail(email)) {
      showToast("Please enter a valid email", "error");
      return;
    }
    if (!password) {
      showToast("Please enter your password", "error");
      return;
    }

    showToast("Login successful! Welcome back.", "success");
    setTimeout(() => (window.location.href = "index.html"), 1500);
  });
}

function initRegisterForm() {
  const form = $("#register-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;
    const confirm = form.confirm.value;

    if (name.length < 2) {
      showToast("Name must be at least 2 characters", "error");
      return;
    }
    if (!validateEmail(email)) {
      showToast("Please enter a valid email", "error");
      return;
    }
    if (!validatePassword(password)) {
      showToast("Password must be at least 8 characters", "error");
      return;
    }
    if (password !== confirm) {
      showToast("Passwords do not match", "error");
      return;
    }

    showToast("Registration successful! Welcome to Noor Collections.", "success");
    setTimeout(() => (window.location.href = "login.html"), 1500);
  });
}

function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (name.length < 2) {
      showToast("Please enter your name", "error");
      return;
    }
    if (!validateEmail(email)) {
      showToast("Please enter a valid email", "error");
      return;
    }
    if (!subject) {
      showToast("Please enter a subject", "error");
      return;
    }
    if (message.length < 10) {
      showToast("Message must be at least 10 characters", "error");
      return;
    }

    showToast("Message sent successfully! We'll respond soon.", "success");
    form.reset();
  });
}

function initCheckoutForm() {
  const form = $("#checkout-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const required = form.querySelectorAll("[required]");
    let valid = true;

    required.forEach((field) => {
      if (!field.value.trim()) {
        field.classList.add("form-error");
        valid = false;
      } else {
        field.classList.remove("form-error");
      }
    });

    const email = form.email?.value?.trim();
    if (email && !validateEmail(email)) {
      showToast("Please enter a valid email", "error");
      return;
    }

    if (!valid) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    if (getCart().length === 0) {
      showToast("Your cart is empty", "error");
      return;
    }

    localStorage.removeItem(STORAGE_KEYS.cart);
    updateCartCount();
    showToast("Order placed successfully! Thank you.", "success");
    setTimeout(() => (window.location.href = "index.html"), 2000);
  });
}

/* ============================================
   PAGE: HOME
   ============================================ */
function initHomePage() {
  const featured = $("#featured-products");
  const newArrivals = $("#new-arrivals");
  const bestSellers = $("#best-sellers");

  if (featured) {
    const items = PRODUCTS.filter((p) => p.badge === "Premium" || p.badge === "Bestseller").slice(0, 4);
    featured.innerHTML = items.map((p) => renderProductCard(p)).join("");
    bindProductCardEvents(featured);
  }

  if (newArrivals) {
    const items = PRODUCTS.filter((p) => p.isNew || p.badge === "New").slice(0, 4);
    newArrivals.innerHTML = items.map((p) => renderProductCard(p)).join("");
    bindProductCardEvents(newArrivals);
  }

  if (bestSellers) {
    const items = PRODUCTS.filter((p) => p.badge === "Bestseller" || p.rating >= 4.8).slice(0, 4);
    bestSellers.innerHTML = items.map((p) => renderProductCard(p)).join("");
    bindProductCardEvents(bestSellers);
  }

  initCountdown();
  initStatsAnimation();
}

/* ============================================
   PAGE: SHOP
   ============================================ */
function initShopPage() {
  const grid = $("#shop-grid");
  const searchInput = $("#shop-search");
  const categoryFilter = $("#filter-category");
  const priceFilter = $("#filter-price");
  const sortSelect = $("#sort-products");

  if (!grid) return;

  function getFilteredProducts() {
    let list = [...PRODUCTS];
    const search = searchInput?.value?.toLowerCase().trim() || "";
    const category = categoryFilter?.value || "all";
    const price = priceFilter?.value || "all";
    const sort = sortSelect?.value || "default";

    if (search) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          p.category.includes(search)
      );
    }

    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }

    if (price !== "all") {
      const [min, max] = price.split("-").map(Number);
      list = list.filter((p) => p.price >= min && (max ? p.price <= max : true));
    }

    switch (sort) {
      case "price-low":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
    }

    return list;
  }

  function renderShop() {
    const products = getFilteredProducts();
    const countEl = $("#shop-result-count");

    if (countEl) countEl.textContent = `${products.length} product${products.length !== 1 ? "s" : ""} found`;

    if (products.length === 0) {
      grid.innerHTML = '<p class="empty-state">No products match your filters.</p>';
      return;
    }

    grid.innerHTML = products.map((p) => renderProductCard(p)).join("");
    bindProductCardEvents(grid);
  }

  [searchInput, categoryFilter, priceFilter, sortSelect].forEach((el) => {
    if (el) el.addEventListener("input", renderShop);
    if (el) el.addEventListener("change", renderShop);
  });

  const urlCategory = new URLSearchParams(window.location.search).get("category");
  if (urlCategory && categoryFilter) {
    categoryFilter.value = urlCategory;
  }

  renderShop();
}

/* ============================================
   PAGE: PRODUCT DETAILS
   ============================================ */
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = getProductById(id);

  if (!product) {
    $("#product-detail")?.replaceWith('<p class="empty-state">Product not found. <a href="shop.html">Browse shop</a></p>');
    return;
  }

  document.title = `${product.name} | Noor Collections`;

  const container = $("#product-detail");
  if (!container) return;

  const galleryImages = [product.image, product.image + "&sat=-20", product.image + "&hue=10"];

  container.innerHTML = `
    <div class="product-gallery">
      <div class="product-gallery__main zoom-container">
        <img src="${product.image}" alt="${product.name}" id="main-product-img" class="zoom-image">
      </div>
      <div class="product-gallery__thumbs">
        ${galleryImages.map((img, i) => `<button class="gallery-thumb ${i === 0 ? "active" : ""}" data-src="${img}"><img src="${img}" alt="View ${i + 1}"></button>`).join("")}
      </div>
    </div>
    <div class="product-info">
      ${product.badge ? `<span class="product-card__badge product-info__badge">${product.badge}</span>` : ""}
      <span class="product-card__category">${CATEGORY_LABELS[product.category] || product.category}</span>
      <h1>${product.name}</h1>
      <div class="product-card__rating">${generateStars(product.rating)} (${product.rating} / 5)</div>
      <div class="product-card__price product-info__price">
        <span class="price price--lg">${formatPrice(product.price)}</span>
        ${product.originalPrice ? `<span class="price--original">${formatPrice(product.originalPrice)}</span>` : ""}
      </div>
      <p class="product-info__desc">${product.description}</p>
      <div class="product-options">
        <div class="option-group">
          <label>Size</label>
          <div class="option-buttons" id="size-options">
            ${product.sizes.map((s, i) => `<button type="button" class="option-btn ${i === 0 ? "active" : ""}" data-value="${s}">${s}</button>`).join("")}
          </div>
        </div>
        <div class="option-group">
          <label>Color</label>
          <div class="option-buttons" id="color-options">
            ${product.colors.map((c, i) => `<button type="button" class="option-btn ${i === 0 ? "active" : ""}" data-value="${c}">${c}</button>`).join("")}
          </div>
        </div>
        <div class="option-group">
          <label>Quantity</label>
          <div class="qty-selector">
            <button type="button" class="qty-btn" id="qty-minus">−</button>
            <input type="number" id="qty-input" value="1" min="1" max="99" readonly>
            <button type="button" class="qty-btn" id="qty-plus">+</button>
          </div>
        </div>
      </div>
      <div class="product-actions">
        <button class="btn btn--gold btn--lg" id="add-to-cart-btn">Add to Cart</button>
        <button class="btn btn--outline btn--lg" id="buy-now-btn">Buy Now</button>
        <button class="btn btn--icon wishlist-detail-btn ${isInWishlist(product.id) ? "active" : ""}" id="wishlist-btn" aria-label="Add to wishlist">♥</button>
      </div>
    </div>
  `;

  let selectedSize = product.sizes[0];
  let selectedColor = product.colors[0];
  let quantity = 1;

  $$(".gallery-thumb", container).forEach((thumb) => {
    thumb.addEventListener("click", () => {
      $$(".gallery-thumb", container).forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
      $("#main-product-img").src = thumb.dataset.src;
    });
  });

  bindOptionButtons("#size-options", (val) => (selectedSize = val));
  bindOptionButtons("#color-options", (val) => (selectedColor = val));

  const qtyInput = $("#qty-input");
  $("#qty-minus")?.addEventListener("click", () => {
    quantity = Math.max(1, quantity - 1);
    qtyInput.value = quantity;
  });
  $("#qty-plus")?.addEventListener("click", () => {
    quantity = Math.min(99, quantity + 1);
    qtyInput.value = quantity;
  });

  $("#add-to-cart-btn")?.addEventListener("click", () => {
    addToCart(product.id, quantity, selectedSize, selectedColor);
  });

  $("#buy-now-btn")?.addEventListener("click", () => {
    addToCart(product.id, quantity, selectedSize, selectedColor);
    window.location.href = "checkout.html";
  });

  $("#wishlist-btn")?.addEventListener("click", () => {
    const added = toggleWishlist(product.id);
    $("#wishlist-btn").classList.toggle("active", added);
  });

  initImageZoom();

  const related = $("#related-products");
  if (related) {
    const relatedItems = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    related.innerHTML = relatedItems.map((p) => renderProductCard(p)).join("");
    bindProductCardEvents(related);
  }
}

function bindOptionButtons(selector, callback) {
  const container = $(selector);
  if (!container) return;
  container.querySelectorAll(".option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".option-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      callback(btn.dataset.value);
    });
  });
}

function initImageZoom() {
  const container = $(".zoom-container");
  const img = $(".zoom-image");
  if (!container || !img) return;

  container.addEventListener("mousemove", (e) => {
    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    img.style.transformOrigin = `${x}% ${y}%`;
    img.style.transform = "scale(1.5)";
  });

  container.addEventListener("mouseleave", () => {
    img.style.transform = "scale(1)";
  });
}

/* ============================================
   PAGE: CART
   ============================================ */
function initCartPage() {
  const container = $("#cart-items");
  const totalEl = $("#cart-total");
  if (!container) return;

  function renderCart() {
    const cart = getCart();

    if (cart.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>Your cart is empty.</p><a href="shop.html" class="btn btn--gold">Continue Shopping</a></div>';
      if (totalEl) totalEl.textContent = formatPrice(0);
      return;
    }

    container.innerHTML = cart
      .map(
        (item, index) => `
      <div class="cart-item" data-index="${index}">
        <img src="${item.image}" alt="${item.name}" class="cart-item__img">
        <div class="cart-item__info">
          <h3>${item.name}</h3>
          <p>Size: ${item.size} | Color: ${item.color}</p>
          <span class="price">${formatPrice(item.price)}</span>
        </div>
        <div class="cart-item__qty">
          <button class="qty-btn cart-qty-minus" data-index="${index}">−</button>
          <span>${item.quantity}</span>
          <button class="qty-btn cart-qty-plus" data-index="${index}">+</button>
        </div>
        <div class="cart-item__subtotal">${formatPrice(item.price * item.quantity)}</div>
        <button class="cart-item__remove" data-index="${index}" aria-label="Remove">&times;</button>
      </div>
    `
      )
      .join("");

    if (totalEl) totalEl.textContent = formatPrice(getCartTotal());

    container.querySelectorAll(".cart-qty-minus").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index, 10);
        updateCartQuantity(idx, getCart()[idx].quantity - 1);
        renderCart();
      });
    });

    container.querySelectorAll(".cart-qty-plus").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.dataset.index, 10);
        updateCartQuantity(idx, getCart()[idx].quantity + 1);
        renderCart();
      });
    });

    container.querySelectorAll(".cart-item__remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromCart(parseInt(btn.dataset.index, 10));
        renderCart();
      });
    });
  }

  renderCart();
}

/* ============================================
   PAGE: WISHLIST
   ============================================ */
function initWishlistPage() {
  const container = $("#wishlist-grid");
  if (!container) return;

  function renderWishlist() {
    const list = getWishlist();
    const products = list.map(getProductById).filter(Boolean);

    if (products.length === 0) {
      container.innerHTML = '<div class="empty-state"><p>Your wishlist is empty.</p><a href="shop.html" class="btn btn--gold">Discover Products</a></div>';
      return;
    }

    container.innerHTML = products
      .map(
        (p) => `
      <article class="wishlist-item product-card" data-id="${p.id}">
        <div class="product-card__image-wrap">
          <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}" loading="lazy"></a>
          <button class="wishlist-remove" data-id="${p.id}" aria-label="Remove">✕</button>
        </div>
        <div class="product-card__info">
          <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn--gold btn--sm add-cart-btn" data-id="${p.id}">Add to Cart</button>
        </div>
      </article>
    `
      )
      .join("");

    container.querySelectorAll(".wishlist-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        removeFromWishlist(parseInt(btn.dataset.id, 10));
        renderWishlist();
      });
    });

    bindProductCardEvents(container);
  }

  renderWishlist();
}

/* ============================================
   PAGE: CHECKOUT
   ============================================ */
function initCheckoutPage() {
  const summary = $("#order-summary");
  if (!summary) return;

  const cart = getCart();
  if (cart.length === 0) {
    summary.innerHTML = '<p class="empty-state">No items in cart. <a href="shop.html">Shop now</a></p>';
    return;
  }

  summary.innerHTML = `
    ${cart
      .map(
        (item) => `
      <div class="order-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <strong>${item.name}</strong>
          <p>Qty: ${item.quantity} | ${item.size} | ${item.color}</p>
        </div>
        <span>${formatPrice(item.price * item.quantity)}</span>
      </div>
    `
      )
      .join("")}
    <div class="order-total">
      <span>Total</span>
      <strong>${formatPrice(getCartTotal())}</strong>
    </div>
  `;

  initCheckoutForm();
}

/* ============================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ============================================ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener("DOMContentLoaded", () => {
  showLoader();
  initTheme();
  initHeader();
  initScrollToTop();
  initNewsletter();
  initSmoothScroll();
  initLoginForm();
  initRegisterForm();
  initContactForm();

  const page = document.body.dataset.page;

  switch (page) {
    case "home":
      initHomePage();
      break;
    case "shop":
      initShopPage();
      break;
    case "product":
      initProductPage();
      break;
    case "cart":
      initCartPage();
      break;
    case "wishlist":
      initWishlistPage();
      break;
    case "checkout":
      initCheckoutPage();
      break;
  }

  setTimeout(hideLoader, 800);
});
