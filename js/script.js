// ========== PRODUCT DATA ==========
const products = [
  { id: 1, name: "Sample Product 1", category: "diapers", price: 350, image: "IMAGES/1-removebg-preview.png", badge: null, rating: 5, reviews: 128 },
  { id: 2, name: "Sample Product 2", category: "diapers", price: 180, image: "IMAGES/2-removebg-preview.png", badge: null, rating: 4, reviews: 89 },
  { id: 3, name: "Sample Product 3", category: "diapers", price: 480, image: "IMAGES/3-removebg-preview.png", badge: null, rating: 5, reviews: 56 },
  { id: 4, name: "Sample Product 4", category: "diapers", price: 395, image: "IMAGES/4-removebg-preview.png", badge: null, rating: 4, reviews: 72 },
  { id: 5, name: "Sample Product 5", category: "diapers", price: 210, image: "IMAGES/5-removebg-preview.png", badge: null, rating: 5, reviews: 94 },
  { id: 6, name: "Sample Product 6", category: "clothing", price: 285, image: "IMAGES/6-removebg-preview.png", badge: null, rating: 5, reviews: 145 },
  { id: 7, name: "Sample Product 7", category: "clothing", price: 330, image: "IMAGES/7-removebg-preview.png", badge: null, rating: 4, reviews: 67 },
  { id: 8, name: "Sample Product 8", category: "clothing", price: 145, image: "IMAGES/8-removebg-preview.png", badge: null, rating: 4, reviews: 112 },
  { id: 9, name: "Sample Product 9", category: "clothing", price: 500, image: "IMAGES/9-removebg-preview.png", badge: null, rating: 5, reviews: 83 },
  { id: 10, name: "Sample Product 10", category: "clothing", price: 270, image: "IMAGES/10-removebg-preview.png", badge: null, rating: 4, reviews: 45 },
  { id: 11, name: "Sample Product 11", category: "clothing", price: 125, image: "IMAGES/11-removebg-preview.png", badge: null, rating: 5, reviews: 98 },
  { id: 12, name: "Sample Product 12", category: "clothing", price: 420, image: "IMAGES/12-removebg-preview.png", badge: null, rating: 5, reviews: 156 },
  { id: 13, name: "Sample Product 13", category: "feeding", price: 240, image: "IMAGES/13-removebg-preview.png", badge: null, rating: 5, reviews: 203 },
  { id: 14, name: "Sample Product 14", category: "feeding", price: 570, image: "IMAGES/14-removebg-preview.png", badge: null, rating: 5, reviews: 167 },
  { id: 15, name: "Sample Product 15", category: "feeding", price: 170, image: "IMAGES/15-removebg-preview.png", badge: null, rating: 4, reviews: 78 },
  { id: 16, name: "Sample Product 16", category: "feeding", price: 210, image: "IMAGES/16-removebg-preview.png", badge: null, rating: 4, reviews: 54 },
  { id: 17, name: "Sample Product 17", category: "feeding", price: 640, image: "IMAGES/17-removebg-preview.png", badge: null, rating: 5, reviews: 189 },
  { id: 18, name: "Sample Product 18", category: "bath", price: 140, image: "IMAGES/18-removebg-preview.png", badge: null, rating: 5, reviews: 134 },
  { id: 19, name: "Sample Product 19", category: "bath", price: 170, image: "IMAGES/19-removebg-preview.png", badge: null, rating: 4, reviews: 87 },
  { id: 20, name: "Sample Product 20", category: "bath", price: 310, image: "IMAGES/20-removebg-preview.png", badge: null, rating: 5, reviews: 112 },
  { id: 21, name: "Sample Product 21", category: "bath", price: 125, image: "IMAGES/21-removebg-preview.png", badge: null, rating: 4, reviews: 65 },
  { id: 22, name: "Sample Product 22", category: "bath", price: 110, image: "IMAGES/22-removebg-preview.png", badge: null, rating: 5, reviews: 176 },
  { id: 23, name: "Sample Product 23", category: "gear", price: 2700, image: "IMAGES/23-removebg-preview.png", badge: null, rating: 5, reviews: 245 },
  { id: 24, name: "Sample Product 24", category: "gear", price: 2150, image: "IMAGES/24-removebg-preview.png", badge: null, rating: 5, reviews: 198 },
  { id: 25, name: "Sample Product 25", category: "gear", price: 850, image: "IMAGES/25-removebg-preview.png", badge: null, rating: 5, reviews: 156 },
  { id: 26, name: "Sample Product 26", category: "gear", price: 1850, image: "IMAGES/26-removebg-preview.png", badge: null, rating: 4, reviews: 134 },
  { id: 27, name: "Sample Product 27", category: "toys", price: 225, image: "IMAGES/27-removebg-preview.png", badge: null, rating: 5, reviews: 89 },
  { id: 28, name: "Sample Product 28", category: "toys", price: 285, image: "IMAGES/28-removebg-preview.png", badge: null, rating: 5, reviews: 112 },
  { id: 29, name: "Sample Product 29", category: "toys", price: 180, image: "IMAGES/29-removebg-preview.png", badge: null, rating: 4, reviews: 67 },
  { id: 30, name: "Sample Product 30", category: "toys", price: 640, image: "IMAGES/30-removebg-preview.png", badge: null, rating: 5, reviews: 178 }
];

// ========== STATE ==========
let cartCount = 0;
let activeFilter = "all";

// ========== DOM READY ==========
document.addEventListener("DOMContentLoaded", () => {
  renderProducts(products);
  initFilterButtons();
  initNavbar();
  initMobileMenu();
  initScrollReveal();
  initBackToTop();
  initNewsletterForm();
});

// ========== RENDER PRODUCTS ==========
function renderProducts(productList) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = "";

  productList.forEach((product, index) => {
    const card = document.createElement("div");
    card.className = "product-card filtering-in";
    card.dataset.category = product.category;
    card.style.transitionDelay = `${index * 0.05}s`;

    const starsHtml = Array.from({ length: 5 }, (_, i) =>
      i < product.rating
        ? `<svg viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="#ddd"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    ).join("");

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ""}
        <div class="product-quick-actions">
          <button class="quick-action-btn" title="Wishlist">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
          <button class="quick-action-btn" title="Quick View">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </button>
        </div>
      </div>
      <div class="product-info">
        <span class="product-category">${getCategoryLabel(product.category)}</span>
        <h3>${product.name}</h3>
        <div class="product-rating">
          <div class="stars">${starsHtml}</div>
          <span class="rating-count">(${product.reviews})</span>
        </div>
        <div class="product-price">
          <span class="price">GH₵${product.price.toFixed(0)}</span>
          <button class="add-to-cart-btn" data-id="${product.id}" title="Add to Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });

  // Add to cart listeners
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCart(btn);
    });
  });

  // Remove filtering-in class after animation
  setTimeout(() => {
    document.querySelectorAll(".filtering-in").forEach((el) => {
      el.classList.remove("filtering-in");
    });
  }, 600);
}

function getCategoryLabel(cat) {
  const labels = {
    diapers: "Diapers & Wipes",
    clothing: "Baby Clothing",
    feeding: "Feeding",
    bath: "Bath & Skincare",
    gear: "Strollers & Gear",
    toys: "Toys"
  };
  return labels[cat] || cat;
}

// ========== FILTER ==========
function initFilterButtons() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      if (filter === activeFilter) return;

      activeFilter = filter;

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const grid = document.getElementById("product-grid");
      const cards = grid.querySelectorAll(".product-card");

      // Morph-out current cards
      cards.forEach((card) => {
        card.classList.add("filtering-out");
      });

      setTimeout(() => {
        const filtered = filter === "all" ? products : products.filter((p) => p.category === filter);
        renderProducts(filtered);
      }, 350);
    });
  });
}

// ========== ADD TO CART ==========
function addToCart(btn) {
  cartCount++;
  const countEl = document.querySelector(".cart-count");
  countEl.textContent = cartCount;

  // Bounce animation
  countEl.classList.remove("bounce");
  void countEl.offsetWidth; // trigger reflow
  countEl.classList.add("bounce");

  // Ripple on button
  btn.style.animation = "cartBounce 0.5s ease";
  setTimeout(() => (btn.style.animation = ""), 500);

  // Show toast
  showToast("Item added to cart!");
}

// ========== TOAST ==========
function showToast(message) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "toast";
    toast.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
      <span>${message}</span>
    `;
    document.body.appendChild(toast);
  } else {
    toast.querySelector("span").textContent = message;
  }

  requestAnimationFrame(() => {
    toast.classList.add("show");
  });

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ========== NAVBAR SCROLL ==========
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

// ========== MOBILE MENU ==========
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      navLinks.classList.remove("open");
    });
  });
}

// ========== SCROLL REVEAL ==========
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

// ========== BACK TO TOP ==========
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ========== NEWSLETTER ==========
function initNewsletterForm() {
  const form = document.querySelector(".newsletter-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (input.value.trim()) {
      showToast("Thanks for subscribing!");
      input.value = "";
    }
  });
}
