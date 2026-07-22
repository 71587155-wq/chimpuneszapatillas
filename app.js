// Lógica de Renderizado, Filtros y Modales para PLATANITOS SPORT

let currentCategory = "todos";
let currentAudience = "todos";
let searchQuery = "";
let currentModalProductId = null;

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  initFilterButtons();
  initSearch();
  initModals();
  initDrawer();
  initMobileMenu();
  initSmoothScroll();
});

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  const noResults = document.getElementById("noResults");
  if (!grid) return;

  const filtered = PRODUCTS.filter(product => {
    // Filtro por Categoria
    const matchCat = (currentCategory === "todos" || product.category === currentCategory);
    // Filtro por Audiencia (Hombres / Mujeres / Niños)
    const matchAud = (currentAudience === "todos" || product.audience === currentAudience);
    // Filtro por Búsqueda
    const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        product.audience.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchAud && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "";
    if (noResults) noResults.style.display = "block";
    return;
  }

  if (noResults) noResults.style.display = "none";

  grid.innerHTML = filtered.map(product => {
    const activeSize = cart.getSelectedSize(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;

    return `
      <div class="product-card" data-id="${product.id}">
        <div class="product-badge-wrap">
          ${product.badge ? `<span class="badge ${getBadgeClass(product.badge)}">${product.badge}</span>` : ""}
          <span class="audience-pill ${product.audience}">${getAudienceLabel(product.audience)}</span>
        </div>

        <div class="product-img-wrap" onclick="openProductModal('${product.id}')">
          <img src="${product.image}" alt="${product.name}" loading="lazy" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'">
          <div class="product-overlay">
            <span class="btn-quickview"><i class="ri-eye-line"></i> Vista Rápida</span>
          </div>
        </div>

        <div class="product-content">
          <div class="product-category">${product.category.toUpperCase()} | ${getAudienceLabel(product.audience).toUpperCase()}</div>
          <h3 class="product-title" onclick="openProductModal('${product.id}')">${product.name}</h3>

          <div class="product-rating">
            <div class="stars">
              <i class="ri-star-fill"></i>
              <span>${product.rating}</span>
            </div>
            <span class="reviews-count">(${product.reviews} clientes)</span>
          </div>

          <div class="size-selector-label">Tallas disponibles:</div>
          <div class="size-buttons">
            ${product.sizes.map(size => `
              <button class="btn-size ${size === activeSize ? 'active' : ''}" 
                      onclick="selectSize('${product.id}', ${size}, this)">
                ${size}
              </button>
            `).join("")}
          </div>

          <div class="product-price-row">
            <div class="price-box">
              <span class="current-price">S/ ${product.price.toFixed(2)}</span>
              ${hasDiscount ? `<span class="original-price">S/ ${product.originalPrice.toFixed(2)}</span>` : ""}
            </div>
          </div>

          <div class="product-actions">
            <button class="btn-add-cart" onclick="cart.addToCart('${product.id}')">
              <i class="ri-shopping-cart-2-line"></i> Al Carrito
            </button>
            <button class="btn-whatsapp-buy" onclick="cart.quickBuyWhatsApp('${product.id}')" title="Comprar por WhatsApp">
              <i class="ri-whatsapp-line"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function getBadgeClass(badge) {
  if (badge.includes("OFERTA")) return "badge-danger";
  if (badge.includes("NUEVO")) return "badge-success";
  if (badge.includes("MÁS VENDIDO")) return "badge-warning";
  if (badge.includes("KIDS")) return "badge-kids";
  return "badge-primary";
}

function getAudienceLabel(aud) {
  if (aud === "hombres") return "♂️ Homres";
  if (aud === "mujeres") return "♀️ Mujeres";
  if (aud === "ninos") return "🧒 Niños";
  return "Unisex";
}

function selectSize(productId, size, btnEl) {
  cart.setSelectedSize(productId, size);
  const card = btnEl.closest(".product-card");
  if (card) {
    card.querySelectorAll(".btn-size").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
}

function initFilterButtons() {
  const catButtons = document.querySelectorAll("[data-filter-cat]");
  catButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      catButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentCategory = btn.getAttribute("data-filter-cat");
      renderProducts();
    });
  });

  const audButtons = document.querySelectorAll("[data-filter-aud]");
  audButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      audButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentAudience = btn.getAttribute("data-filter-aud");
      renderProducts();
    });
  });
}

function initSearch() {
  const searchInput = document.getElementById("searchInput");
  const searchClear = document.getElementById("searchClear");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (searchClear) searchClear.style.display = searchQuery ? "block" : "none";
      renderProducts();
    });
  }

  if (searchClear) {
    searchClear.addEventListener("click", () => {
      searchInput.value = "";
      searchQuery = "";
      searchClear.style.display = "none";
      renderProducts();
    });
  }
}

function openProductModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  currentModalProductId = productId;

  const modal = document.getElementById("productModal");
  const modalImg = document.getElementById("modalProductImg");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalOriginalPrice = document.getElementById("modalOriginalPrice");
  const modalDescription = document.getElementById("modalDescription");
  const modalSpecsList = document.getElementById("modalSpecsList");
  const modalSizes = document.getElementById("modalSizes");

  if (modalImg) modalImg.src = product.image;
  if (modalCategory) modalCategory.textContent = `${product.category.toUpperCase()} | ${getAudienceLabel(product.audience).toUpperCase()}`;
  if (modalTitle) modalTitle.textContent = product.name;
  if (modalPrice) modalPrice.textContent = `S/ ${product.price.toFixed(2)}`;

  if (modalOriginalPrice) {
    if (product.originalPrice && product.originalPrice > product.price) {
      modalOriginalPrice.style.display = "inline";
      modalOriginalPrice.textContent = `S/ ${product.originalPrice.toFixed(2)}`;
    } else {
      modalOriginalPrice.style.display = "none";
    }
  }

  if (modalDescription) modalDescription.textContent = product.description;

  if (modalSpecsList && product.specs) {
    modalSpecsList.innerHTML = Object.entries(product.specs).map(([key, val]) => `
      <li><strong>${key.toUpperCase()}:</strong> ${val}</li>
    `).join("");
  }

  if (modalSizes) {
    const activeSize = cart.getSelectedSize(product.id);
    modalSizes.innerHTML = product.sizes.map(size => `
      <button class="btn-size ${size === activeSize ? 'active' : ''}" 
              onclick="selectModalSize(${size}, this)">
        ${size}
      </button>
    `).join("");
  }

  if (modal) modal.classList.add("open");
}

function selectModalSize(size, btnEl) {
  if (!currentModalProductId) return;
  cart.setSelectedSize(currentModalProductId, size);
  const container = document.getElementById("modalSizes");
  if (container) {
    container.querySelectorAll(".btn-size").forEach(b => b.classList.remove("active"));
    btnEl.classList.add("active");
  }
}

function closeProductModal() {
  const modal = document.getElementById("productModal");
  if (modal) modal.classList.remove("open");
}

function initModals() {
  const modalClose = document.getElementById("modalClose");
  const modalOverlay = document.getElementById("modalOverlay");
  if (modalClose) modalClose.addEventListener("click", closeProductModal);
  if (modalOverlay) modalOverlay.addEventListener("click", closeProductModal);

  const modalAddCartBtn = document.getElementById("modalAddCartBtn");
  if (modalAddCartBtn) {
    modalAddCartBtn.addEventListener("click", () => {
      if (currentModalProductId) {
        cart.addToCart(currentModalProductId);
        closeProductModal();
      }
    });
  }

  const modalWhatsAppBtn = document.getElementById("modalWhatsAppBtn");
  if (modalWhatsAppBtn) {
    modalWhatsAppBtn.addEventListener("click", () => {
      if (currentModalProductId) {
        cart.quickBuyWhatsApp(currentModalProductId);
      }
    });
  }
}

function initDrawer() {
  const cartTrigger = document.getElementById("cartTrigger");
  const cartClose = document.getElementById("cartClose");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartOverlay = document.getElementById("cartOverlay");

  const openDrawer = () => cartDrawer && cartDrawer.classList.add("open");
  const closeDrawer = () => cartDrawer && cartDrawer.classList.remove("open");

  if (cartTrigger) cartTrigger.addEventListener("click", openDrawer);
  if (cartClose) cartClose.addEventListener("click", closeDrawer);
  if (cartOverlay) cartOverlay.addEventListener("click", closeDrawer);

  const checkoutBtn = document.getElementById("cartCheckoutBtn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const name = document.getElementById("custName") ? document.getElementById("custName").value : "";
      const address = document.getElementById("custAddress") ? document.getElementById("custAddress").value : "";
      const option = document.querySelector("input[name='deliveryOption']:checked") ? 
                     document.querySelector("input[name='deliveryOption']:checked").value : "envio";

      const link = cart.generateWhatsAppLink(name, address, option);
      if (link) {
        window.open(link, "_blank");
      }
    });
  }
}

function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        const navMenu = document.getElementById("navMenu");
        if (navMenu) navMenu.classList.remove("active");
      }
    });
  });
}
