// Gestor del Carrito e Integración WhatsApp para PLATANITOS SPORT

class CartManager {
  constructor() {
    this.cart = JSON.parse(localStorage.getItem("ps_cart")) || [];
    this.selectedSizes = {};
    this.initEvents();
  }

  saveCart() {
    localStorage.setItem("ps_cart", JSON.stringify(this.cart));
    this.updateUI();
  }

  setSelectedSize(productId, size) {
    this.selectedSizes[productId] = size;
  }

  getSelectedSize(productId) {
    if (this.selectedSizes[productId]) return this.selectedSizes[productId];
    const product = PRODUCTS.find(p => p.id === productId);
    return product && product.sizes.length > 0 ? product.sizes[0] : 38;
  }

  addToCart(productId, customSize = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const size = customSize || this.getSelectedSize(productId);
    const existingIndex = this.cart.findIndex(item => item.id === productId && item.size === size);

    if (existingIndex > -1) {
      this.cart[existingIndex].quantity += 1;
    } else {
      this.cart.push({
        id: product.id,
        name: product.name,
        category: product.category,
        audience: product.audience,
        price: product.price,
        image: product.image,
        size: size,
        quantity: 1
      });
    }

    this.saveCart();
    this.showToast(`¡${product.name} (Talla ${size}) añadido al carrito!`);
  }

  updateQuantity(productId, size, change) {
    const item = this.cart.find(i => i.id === productId && i.size === size);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
      this.removeFromCart(productId, size);
    } else {
      this.saveCart();
    }
  }

  removeFromCart(productId, size) {
    this.cart = this.cart.filter(i => !(i.id === productId && i.size === size));
    this.saveCart();
    this.showToast("Producto eliminado del carrito");
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
  }

  getTotalCount() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  getTotalPrice() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  generateWhatsAppLink(customerName = "", deliveryAddress = "", deliveryOption = "envio") {
    if (this.cart.length === 0) return null;

    let message = `¡Hola *PLATANITOS SPORT*! 👟\n`;
    message += `Deseo hacer el siguiente pedido con entrega rapidez, puntualidad y disponibilidad inmediata:\n\n`;
    message += `🛒 *PRODUCTOS SELECCIONADOS:*\n`;

    this.cart.forEach((item, index) => {
      message += `${index + 1}. *${item.name}*\n`;
      message += `   - Talla: *${item.size}*\n`;
      message += `   - Cantidad: ${item.quantity}\n`;
      message += `   - Subtotal: S/ ${(item.price * item.quantity).toFixed(2)}\n\n`;
    });

    const total = this.getTotalPrice().toFixed(2);
    message += `💰 *TOTAL A PAGAR:* *S/ ${total}*\n\n`;

    message += `📍 *DATOS DE ENTREGA:*\n`;
    if (customerName.trim()) {
      message += `• *Cliente:* ${customerName.trim()}\n`;
    }
    if (deliveryOption === "tienda") {
      message += `• *Modalidad:* Recojo en Tienda (${STORE_CONFIG.address})\n`;
    } else {
      message += `• *Modalidad:* Envío Inmediato a Domicilio (Bagua Grande / Amazonas)\n`;
      if (deliveryAddress.trim()) {
        message += `• *Dirección:* ${deliveryAddress.trim()}\n`;
      }
    }

    message += `\nPor favor confirmen la disponibilidad y método de pago (Yape / Plin / Efectivo). ¡Muchas gracias!`;

    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${STORE_CONFIG.whatsappFull}?text=${encodedMessage}`;
  }

  quickBuyWhatsApp(productId, size = null) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    const finalSize = size || this.getSelectedSize(productId);

    let message = `¡Hola *PLATANITOS SPORT*! 👟\n`;
    message += `Deseo comprar directamente este modelo:\n\n`;
    message += `👟 *${product.name}*\n`;
    message += `• Talla: *${finalSize}*\n`;
    message += `• Precio: *S/ ${product.price.toFixed(2)}*\n\n`;
    message += `📍 Tienda: ${STORE_CONFIG.address}\n\n`;
    message += `¿Tienen disponible la talla *${finalSize}* para entrega rápida e inmediata?`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${STORE_CONFIG.whatsappFull}?text=${encoded}`, '_blank');
  }

  initEvents() {
    document.addEventListener("DOMContentLoaded", () => {
      this.updateUI();
    });
  }

  updateUI() {
    const cartCountEl = document.getElementById("cartCount");
    const cartCountDrawer = document.getElementById("cartCountDrawer");
    const cartItemsContainer = document.getElementById("cartItemsContainer");
    const cartTotalEl = document.getElementById("cartTotal");
    const cartCheckoutBtn = document.getElementById("cartCheckoutBtn");
    const cartEmptyMsg = document.getElementById("cartEmptyMsg");

    const totalCount = this.getTotalCount();
    const totalPrice = this.getTotalPrice();

    if (cartCountEl) cartCountEl.textContent = totalCount;
    if (cartCountDrawer) cartCountDrawer.textContent = totalCount;
    if (cartTotalEl) cartTotalEl.textContent = `S/ ${totalPrice.toFixed(2)}`;

    if (!cartItemsContainer) return;

    if (this.cart.length === 0) {
      if (cartEmptyMsg) cartEmptyMsg.style.display = "block";
      cartItemsContainer.innerHTML = "";
      if (cartCheckoutBtn) cartCheckoutBtn.disabled = true;
    } else {
      if (cartEmptyMsg) cartEmptyMsg.style.display = "none";
      if (cartCheckoutBtn) cartCheckoutBtn.disabled = false;

      cartItemsContainer.innerHTML = this.cart.map(item => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200'">
          <div class="cart-item-info">
            <h4 class="cart-item-title">${item.name}</h4>
            <div class="cart-item-meta">
              <span class="badge-size">Talla: <strong>${item.size}</strong></span>
              <span class="cart-item-price">S/ ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
            <div class="cart-item-controls">
              <button class="btn-qty" onclick="cart.updateQuantity('${item.id}', ${item.size}, -1)">-</button>
              <span class="qty-number">${item.quantity}</span>
              <button class="btn-qty" onclick="cart.updateQuantity('${item.id}', ${item.size}, 1)">+</button>
              <button class="btn-remove" onclick="cart.removeFromCart('${item.id}', ${item.size})" title="Eliminar">
                <i class="ri-delete-bin-line"></i>
              </button>
            </div>
          </div>
        </div>
      `).join("");
    }
  }

  showToast(message) {
    let toast = document.getElementById("toastNotification");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toastNotification";
      toast.className = "toast-notification";
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="ri-checkbox-circle-fill"></i> ${message}`;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }
}

const cart = new CartManager();
