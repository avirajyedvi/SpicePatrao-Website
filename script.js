// SpicePatrao - simple front-end ecommerce demo

// Image mapping function - matches local images to spices
function getImageForSpice(spice) {
  const imageMap = {
    // Direct matches based on filename patterns
    "turmeric": "images/Turmeric_हल्दी_Halad.png",
    "turmeric-whole": "images/Turmeric_हल्दी_Halad.png", // same image for whole turmeric
    "red-chilli-powder": "images/RedChili_लाल मिर्च_Suke Mirsang.png",
    "cumin-seeds": "images/Cumin_जीरा_Jeere.png",
    "mustard-seeds": "images/Mustard_राई_Sasam.png",
    "fenugreek-seeds": "images/Fenugreek_मेथी_Methi.png",
    "black-pepper": "images/Pepper_काली मिर्च_Meere.png",
    "cloves": "images/Cloves_लौंग_Lavanga.png",
    "cardamom-green": "images/Cardamom_इलायची_Yelu.png",
    "cinnamon": "images/Cinnamon_दालचीनी_Chekka.png",
    "bay-leaf": "images/BayLeaf_तेज पत्ता_Tikle Pallo.png",
    "tej-patta": "images/BayLeaf_तेज पत्ता_Tikle Pallo.png", // same image for Indian bay leaf
    "coriander-powder": "images/Coriander_धनिया_Konpir.png",
    "coriander-seeds": "images/Coriander_धनिया_Konpir.png", // same image for seeds
    "hing": "images/Asafoetida_हींग_Hingu.png",
  };

  return imageMap[spice.id] || null;
}

const spices = [
  {
    id: "turmeric",
    nameEn: "Turmeric Powder",
    nameHi: "हल्दी पाउडर",
    pricePerKg: 420,
    category: "powder",
    heat: "mild",
    bestseller: true,
    images: getImageForSpice({ id: "turmeric" }) ? [getImageForSpice({ id: "turmeric" })] : [],
  },
  {
    id: "red-chilli-powder",
    nameEn: "Red Chilli Powder",
    nameHi: "लाल मिर्च पाउडर",
    pricePerKg: 520,
    category: "powder",
    heat: "hot",
    bestseller: true,
    images: getImageForSpice({ id: "red-chilli-powder" }) ? [getImageForSpice({ id: "red-chilli-powder" })] : [],
  },
  {
    id: "kashmiri-chilli",
    nameEn: "Kashmiri Chilli Powder",
    nameHi: "कश्मीरी मिर्च पाउडर",
    pricePerKg: 580,
    category: "powder",
    heat: "mild",
    bestseller: true,
    images: [],
  },
  {
    id: "coriander-powder",
    nameEn: "Coriander Powder",
    nameHi: "धनिया पाउडर",
    pricePerKg: 360,
    category: "powder",
    heat: "none",
    images: getImageForSpice({ id: "coriander-powder" }) ? [getImageForSpice({ id: "coriander-powder" })] : [],
  },
  {
    id: "cumin-seeds",
    nameEn: "Cumin Seeds",
    nameHi: "जीरा",
    pricePerKg: 480,
    category: "whole",
    heat: "none",
    bestseller: true,
    images: getImageForSpice({ id: "cumin-seeds" }) ? [getImageForSpice({ id: "cumin-seeds" })] : [],
  },
  {
    id: "mustard-seeds",
    nameEn: "Mustard Seeds (Black)",
    nameHi: "सरसों के दाने",
    pricePerKg: 260,
    category: "whole",
    heat: "medium",
    images: getImageForSpice({ id: "mustard-seeds" }) ? [getImageForSpice({ id: "mustard-seeds" })] : [],
  },
  {
    id: "fenugreek-seeds",
    nameEn: "Fenugreek Seeds",
    nameHi: "मेथी दाना",
    pricePerKg: 220,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "fenugreek-seeds" }) ? [getImageForSpice({ id: "fenugreek-seeds" })] : [],
  },
  {
    id: "black-pepper",
    nameEn: "Black Pepper (Whole)",
    nameHi: "काली मिर्च",
    pricePerKg: 860,
    category: "whole",
    heat: "hot",
    bestseller: true,
    images: getImageForSpice({ id: "black-pepper" }) ? [getImageForSpice({ id: "black-pepper" })] : [],
  },
  {
    id: "cloves",
    nameEn: "Cloves",
    nameHi: "लौंग",
    pricePerKg: 1120,
    category: "whole",
    heat: "medium",
    images: getImageForSpice({ id: "cloves" }) ? [getImageForSpice({ id: "cloves" })] : [],
  },
  {
    id: "cardamom-green",
    nameEn: "Green Cardamom",
    nameHi: "हरी इलाइची",
    pricePerKg: 2200,
    category: "whole",
    heat: "none",
    bestseller: true,
    images: getImageForSpice({ id: "cardamom-green" }) ? [getImageForSpice({ id: "cardamom-green" })] : [],
  },
  {
    id: "cardamom-black",
    nameEn: "Black Cardamom",
    nameHi: "काली इलाइची",
    pricePerKg: 1600,
    category: "whole",
    heat: "none",
    images: [],
  },
  {
    id: "cinnamon",
    nameEn: "Cinnamon Sticks",
    nameHi: "दालचीनी",
    pricePerKg: 780,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "cinnamon" }) ? [getImageForSpice({ id: "cinnamon" })] : [],
  },
  {
    id: "bay-leaf",
    nameEn: "Bay Leaf",
    nameHi: "तेज पत्ता",
    pricePerKg: 320,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "bay-leaf" }) ? [getImageForSpice({ id: "bay-leaf" })] : [],
  },
  {
    id: "tej-patta",
    nameEn: "Indian Bay Leaf",
    nameHi: "तेज पत्ता (भारतीय)",
    pricePerKg: 340,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "tej-patta" }) ? [getImageForSpice({ id: "tej-patta" })] : [],
  },
  {
    id: "ajwain",
    nameEn: "Carom Seeds (Ajwain)",
    nameHi: "अजवाइन",
    pricePerKg: 420,
    category: "whole",
    heat: "medium",
    images: [],
  },
  {
    id: "hing",
    nameEn: "Asafoetida (Compounded)",
    nameHi: "हींग",
    pricePerKg: 2600,
    category: "powder",
    heat: "none",
    images: getImageForSpice({ id: "hing" }) ? [getImageForSpice({ id: "hing" })] : [],
  },
  {
    id: "garam-masala",
    nameEn: "Garam Masala",
    nameHi: "गरम मसाला",
    pricePerKg: 760,
    category: "blend",
    heat: "medium",
    bestseller: true,
    images: [],
  },
  {
    id: "chole-masala",
    nameEn: "Chole Masala",
    nameHi: "छोले मसाला",
    pricePerKg: 640,
    category: "blend",
    heat: "medium",
    images: [],
  },
  {
    id: "sambar-masala",
    nameEn: "Sambar Masala",
    nameHi: "सांभर मसाला",
    pricePerKg: 620,
    category: "blend",
    heat: "medium",
    images: [],
  },
  {
    id: "pav-bhaji-masala",
    nameEn: "Pav Bhaji Masala",
    nameHi: "पाव भाजी मसाला",
    pricePerKg: 600,
    category: "blend",
    heat: "medium",
    images: [],
  },
  {
    id: "chaat-masala",
    nameEn: "Chaat Masala",
    nameHi: "चाट मसाला",
    pricePerKg: 580,
    category: "blend",
    heat: "mild",
    images: [],
  },
  {
    id: "turmeric-whole",
    nameEn: "Turmeric (Whole Fingers)",
    nameHi: "हल्दी साबुत",
    pricePerKg: 380,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "turmeric-whole" }) ? [getImageForSpice({ id: "turmeric-whole" })] : [],
  },
  {
    id: "coriander-seeds",
    nameEn: "Coriander Seeds",
    nameHi: "धनिया दाना",
    pricePerKg: 320,
    category: "whole",
    heat: "none",
    images: getImageForSpice({ id: "coriander-seeds" }) ? [getImageForSpice({ id: "coriander-seeds" })] : [],
  },
  {
    id: "kasuri-methi",
    nameEn: "Kasuri Methi",
    nameHi: "कसूरी मेथी",
    pricePerKg: 780,
    category: "whole",
    heat: "none",
    images: [],
  },
  {
    id: "dry-ginger",
    nameEn: "Dry Ginger Powder",
    nameHi: "सूंठ पाउडर",
    pricePerKg: 820,
    category: "powder",
    heat: "medium",
    images: [],
  },
];

const state = {
  filter: "all",
  searchQuery: "",
  cart: {}, // id -> { product, qty100g }
  wishlist: new Set(),
  carouselIndex: {}, // id -> current image index
};

function formatCurrencyINR(value) {
  return `₹${value.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
}

function computePricePer100g(pricePerKg) {
  return Math.round(pricePerKg / 10);
}

function createProductCard(spice) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.id = spice.id;

  const pricePer100 = computePricePer100g(spice.pricePerKg);
  const hasImages = spice.images && spice.images.length > 0;
  const mainImage = hasImages ? spice.images[0] : "";

  card.innerHTML = `
    <div class="product-image-wrap">
      ${hasImages ? `<img
        src="${mainImage}"
        alt="${spice.nameEn}"
        class="product-image"
        loading="lazy"
      />` : `<div class="product-image-placeholder">No Image Available</div>`}
      ${
        spice.bestseller
          ? '<span class="badge-pill">Bestseller</span>'
          : spice.category === "blend"
          ? '<span class="badge-pill badge-soft">House Blend</span>'
          : ""
      }
      ${hasImages && spice.images.length > 1 ? `<button class="carousel-next-btn" data-id="${spice.id}" aria-label="Next photo">
        Next photo ›
      </button>
      <span class="carousel-indicator" data-id="${spice.id}">
        1 / ${spice.images.length}
      </span>` : ""}
      <button class="wishlist-btn" data-id="${spice.id}" aria-label="Add to wishlist">♡</button>
    </div>
    <div class="px-3 pt-2 pb-3 flex-1 flex flex-col gap-1.5">
      <div>
        <h3 class="text-sm font-semibold text-slate-900 leading-tight">
          ${spice.nameEn}
        </h3>
        <p class="text-[11px] text-slate-500 mt-0.5">
          ${spice.nameHi}
        </p>
      </div>
      <div class="flex items-center justify-between mt-0.5">
        <div class="flex flex-col">
          <span class="text-xs font-semibold text-slate-900">
            ${formatCurrencyINR(spice.pricePerKg)} / kg
          </span>
          <span class="text-[11px] text-slate-500">
            Approx. ${formatCurrencyINR(pricePer100)} / 100g
          </span>
        </div>
        <div class="flex flex-col items-end gap-0.5">
          <span class="pill-weight">
            100g pack
          </span>
          <span class="pill-price-100">
            <span>${formatCurrencyINR(pricePer100)}</span>
            <span>/100g</span>
          </span>
        </div>
      </div>
      <div class="flex items-center justify-between mt-1.5">
        <button
          class="inline-flex items-center justify-center rounded-full bg-amber-600 px-3 py-1.5 text-xs font-medium text-white shadow-sm hover:bg-amber-700 transition add-to-cart-btn"
          data-id="${spice.id}"
        >
          Add to Cart
        </button>
        <span class="text-[10px] text-slate-500">
          Ships in 1–2 days
        </span>
      </div>
    </div>
  `;

  return card;
}

function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = spices.filter((spice) => {
    if (state.filter !== "all" && spice.category !== state.filter) {
      return false;
    }
    if (!state.searchQuery) return true;
    const q = state.searchQuery.toLowerCase();
    return (
      spice.nameEn.toLowerCase().includes(q) ||
      spice.nameHi.toLowerCase().includes(q)
    );
  });

  filtered.forEach((spice) => {
    // ensure carousel index is initialised
    if (typeof state.carouselIndex[spice.id] !== "number") {
      state.carouselIndex[spice.id] = 0;
    }
    grid.appendChild(createProductCard(spice));
  });

  // Sync wishlist active state
  filtered.forEach((spice) => {
    const btn = grid.querySelector(`.wishlist-btn[data-id="${spice.id}"]`);
    if (btn && state.wishlist.has(spice.id)) {
      btn.classList.add("active");
      btn.textContent = "❤";
    }

    // Sync carousel indicator
    const indicator = grid.querySelector(
      `.carousel-indicator[data-id="${spice.id}"]`
    );
    if (indicator) {
      const idx = state.carouselIndex[spice.id] || 0;
      indicator.textContent = `${idx + 1} / ${spice.images.length}`;
    }
  });
}

function updateCartBadge() {
  const cartCountEl = document.getElementById("cartCount");
  const totalItems = Object.values(state.cart).reduce(
    (sum, entry) => sum + entry.qty100g,
    0
  );
  cartCountEl.textContent = totalItems;
}

function updateWishlistBadge() {
  const wishlistCountEl = document.getElementById("wishlistCount");
  wishlistCountEl.textContent = state.wishlist.size;
}

function addToCart(spiceId) {
  const spice = spices.find((s) => s.id === spiceId);
  if (!spice) return;

  const pricePer100 = computePricePer100g(spice.pricePerKg);

  if (!state.cart[spiceId]) {
    state.cart[spiceId] = {
      product: spice,
      qty100g: 1,
      pricePer100,
    };
  } else {
    state.cart[spiceId].qty100g += 1;
  }
  renderCart();
}

function toggleWishlist(spiceId) {
  if (state.wishlist.has(spiceId)) {
    state.wishlist.delete(spiceId);
  } else {
    state.wishlist.add(spiceId);
  }
  renderWishlist();
  renderProducts(); // re-render to sync heart state
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const subtotalEl = document.getElementById("cartSubtotal");
  container.innerHTML = "";

  const entries = Object.values(state.cart);

  if (entries.length === 0) {
    container.innerHTML =
      '<p class="text-xs text-slate-500">Your cart is empty. Add some spices to begin your order.</p>';
    subtotalEl.textContent = "₹0";
    updateCartBadge();
    document.getElementById("checkoutButton").disabled = true;
    return;
  }

  let subtotal = 0;

  entries.forEach((entry) => {
    const { product, qty100g, pricePer100 } = entry;
    const lineAmount = qty100g * pricePer100;
    subtotal += lineAmount;

    const row = document.createElement("div");
    row.className =
      "flex items-start gap-3 border border-slate-100 rounded-lg p-2.5 bg-white";

    const hasProductImage = product.images && product.images.length > 0;
    row.innerHTML = `
      ${hasProductImage ? `<img
        src="${product.images[0]}"
        alt="${product.nameEn}"
        class="w-12 h-12 rounded-md object-cover flex-shrink-0"
      />` : `<div class="w-12 h-12 rounded-md bg-slate-100 flex items-center justify-center text-[8px] text-slate-400 flex-shrink-0">No Image</div>`}
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <div>
            <p class="text-xs font-semibold text-slate-900 truncate">
              ${product.nameEn}
            </p>
            <p class="text-[10px] text-slate-500 truncate">
              ${product.nameHi}
            </p>
          </div>
          <button
            class="text-[10px] text-slate-400 hover:text-rose-500 remove-from-cart-btn"
            data-id="${product.id}"
          >
            Remove
          </button>
        </div>
        <div class="flex items-center justify-between mt-1.5">
          <div class="flex items-center gap-1.5">
            <button
              class="cart-qty-btn qty-decrease"
              data-id="${product.id}"
              aria-label="Decrease quantity"
            >-</button>
            <span class="text-[11px] text-slate-700 min-w-[42px] text-center">
              ${qty100g * 100}g
            </span>
            <button
              class="cart-qty-btn qty-increase"
              data-id="${product.id}"
              aria-label="Increase quantity"
            >+</button>
          </div>
          <div class="text-right">
            <p class="text-xs font-semibold text-slate-900">
              ${formatCurrencyINR(lineAmount)}
            </p>
            <p class="text-[10px] text-slate-400">
              ${formatCurrencyINR(pricePer100)} / 100g
            </p>
          </div>
        </div>
      </div>
    `;

    container.appendChild(row);
  });

  subtotalEl.textContent = formatCurrencyINR(subtotal);
  updateCartBadge();
  document.getElementById("checkoutButton").disabled = false;
}

function renderWishlist() {
  const container = document.getElementById("wishlistItems");
  container.innerHTML = "";

  if (state.wishlist.size === 0) {
    container.innerHTML =
      '<p class="text-xs text-slate-500">Your wishlist is empty. Tap the heart icon on any spice to save it here.</p>';
    updateWishlistBadge();
    return;
  }

  state.wishlist.forEach((id) => {
    const product = spices.find((s) => s.id === id);
    if (!product) return;

    const row = document.createElement("div");
    row.className =
      "flex items-start gap-3 border border-slate-100 rounded-lg p-2.5 bg-white";

    const pricePer100 = computePricePer100g(product.pricePerKg);
    const hasProductImage = product.images && product.images.length > 0;

    row.innerHTML = `
      ${hasProductImage ? `<img
        src="${product.images[0]}"
        alt="${product.nameEn}"
        class="w-12 h-12 rounded-md object-cover flex-shrink-0"
      />` : `<div class="w-12 h-12 rounded-md bg-slate-100 flex items-center justify-center text-[8px] text-slate-400 flex-shrink-0">No Image</div>`}
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <div>
            <p class="text-xs font-semibold text-slate-900 truncate">
              ${product.nameEn}
            </p>
            <p class="text-[10px] text-slate-500 truncate">
              ${product.nameHi}
            </p>
          </div>
          <button
            class="text-[10px] text-rose-500 hover:text-rose-600 remove-from-wishlist-btn"
            data-id="${product.id}"
          >
            Remove
          </button>
        </div>
        <div class="flex items-center justify-between mt-1.5">
          <p class="text-[11px] text-slate-700">
            ${formatCurrencyINR(product.pricePerKg)} / kg
            <span class="text-slate-400">•</span>
            ${formatCurrencyINR(pricePer100)} / 100g
          </p>
          <button
            class="inline-flex items-center justify-center rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-medium text-amber-700 border border-amber-200 hover:bg-amber-100 move-to-cart-btn"
            data-id="${product.id}"
          >
            Move to Cart
          </button>
        </div>
      </div>
    `;

    container.appendChild(row);
  });

  updateWishlistBadge();
}

function openDrawer(id) {
  const drawer = document.getElementById(id);
  if (!drawer) return;
  drawer.classList.add("drawer-open");
}

function closeDrawer(id) {
  const drawer = document.getElementById(id);
  if (!drawer) return;
  drawer.classList.remove("drawer-open");
}

function openOrderModal() {
  const modal = document.getElementById("orderModal");
  const summary = document.getElementById("orderSummary");
  summary.innerHTML = "";

  const entries = Object.values(state.cart);
  if (entries.length === 0) return;

  let subtotal = 0;

  entries.forEach((entry) => {
    const { product, qty100g, pricePer100 } = entry;
    const lineAmount = qty100g * pricePer100;
    subtotal += lineAmount;

    const row = document.createElement("div");
    row.className =
      "flex items-center justify-between gap-2 text-xs text-slate-700";
    row.innerHTML = `
      <span class="truncate">${product.nameEn}</span>
      <span class="text-slate-400">${qty100g * 100}g</span>
      <span class="font-semibold">${formatCurrencyINR(lineAmount)}</span>
    `;
    summary.appendChild(row);
  });

  const totalRow = document.createElement("div");
  totalRow.className =
    "flex items-center justify-between gap-2 text-xs font-semibold text-slate-900 border-t border-slate-100 pt-2 mt-1";
  totalRow.innerHTML = `
    <span>Total (items)</span>
    <span>${formatCurrencyINR(subtotal)}</span>
  `;
  summary.appendChild(totalRow);

  modal.classList.add("modal-open");
}

function closeOrderModal() {
  const modal = document.getElementById("orderModal");
  modal.classList.remove("modal-open");
}

function handleConfirmOrder() {
  const name = document.getElementById("orderName").value.trim();
  const phone = document.getElementById("orderPhone").value.trim();
  const address = document.getElementById("orderAddress").value.trim();

  if (!name || !phone || !address) {
    alert("Please fill in your name, mobile number and delivery address.");
    return;
  }

  alert(
    `Thank you, ${name}! This is a demo order from SpicePatrao.\n\nIn a real app, we would now:\n- Save your order\n- Initiate payment\n- Send SMS/WhatsApp confirmation.`
  );

  // Reset demo cart & close
  state.cart = {};
  renderCart();
  closeOrderModal();
  closeDrawer("cartDrawer");
}

function attachEventListeners() {
  const productsGrid = document.getElementById("productsGrid");
  const searchInput = document.getElementById("searchInput");
  const filterChips = document.querySelectorAll(".filter-chip");
  const cartToggle = document.getElementById("cartToggle");
  const wishlistToggle = document.getElementById("wishlistToggle");
  const closeCart = document.getElementById("closeCart");
  const closeWishlist = document.getElementById("closeWishlist");
  const checkoutButton = document.getElementById("checkoutButton");
  const orderModal = document.getElementById("orderModal");
  const closeOrderModalBtn = document.getElementById("closeOrderModal");
  const confirmOrder = document.getElementById("confirmOrder");
  const exploreBestsellers = document.getElementById("exploreBestsellers");

  if (productsGrid) {
    productsGrid.addEventListener("click", (e) => {
      const target = e.target;
      if (target.classList.contains("add-to-cart-btn")) {
        const id = target.dataset.id;
        addToCart(id);
        openDrawer("cartDrawer");
      }
      if (target.classList.contains("wishlist-btn")) {
        const id = target.dataset.id;
        toggleWishlist(id);
      }
      if (target.classList.contains("carousel-next-btn")) {
        const id = target.dataset.id;
        const spice = spices.find((s) => s.id === id);
        if (!spice || !spice.images || spice.images.length === 0) return;
        const current = state.carouselIndex[id] || 0;
        const next = (current + 1) % spice.images.length;
        state.carouselIndex[id] = next;

        const card = target.closest(".product-card");
        if (!card) return;
        const imgEl = card.querySelector(".product-image");
        const indicator = card.querySelector(".carousel-indicator");
        if (imgEl && spice.images[next]) {
          imgEl.src = spice.images[next];
        }
        if (indicator) {
          indicator.textContent = `${next + 1} / ${spice.images.length}`;
        }
      }
    });
  }

  // Cart interactions
  const cartItems = document.getElementById("cartItems");
  if (cartItems) {
    cartItems.addEventListener("click", (e) => {
      const target = e.target;
      const id = target.dataset.id;
      if (!id) return;

      if (target.classList.contains("qty-increase")) {
        state.cart[id].qty100g += 1;
        renderCart();
      } else if (target.classList.contains("qty-decrease")) {
        state.cart[id].qty100g -= 1;
        if (state.cart[id].qty100g <= 0) {
          delete state.cart[id];
        }
        renderCart();
      } else if (target.classList.contains("remove-from-cart-btn")) {
        delete state.cart[id];
        renderCart();
      }
    });
  }

  // Wishlist interactions
  const wishlistItems = document.getElementById("wishlistItems");
  if (wishlistItems) {
    wishlistItems.addEventListener("click", (e) => {
      const target = e.target;
      const id = target.dataset.id;
      if (!id) return;

      if (target.classList.contains("remove-from-wishlist-btn")) {
        state.wishlist.delete(id);
        renderWishlist();
        renderProducts();
      } else if (target.classList.contains("move-to-cart-btn")) {
        addToCart(id);
        state.wishlist.delete(id);
        renderWishlist();
        renderProducts();
        openDrawer("cartDrawer");
      }
    });
  }

  // Search
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderProducts();
    });
  }

  // Filters
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      state.filter = chip.dataset.filter;
      renderProducts();
    });
  });

  // Drawers
  if (cartToggle) {
    cartToggle.addEventListener("click", () => openDrawer("cartDrawer"));
  }
  if (wishlistToggle) {
    wishlistToggle.addEventListener("click", () =>
      openDrawer("wishlistDrawer")
    );
  }
  if (closeCart) {
    closeCart.addEventListener("click", () => closeDrawer("cartDrawer"));
  }
  if (closeWishlist) {
    closeWishlist.addEventListener("click", () =>
      closeDrawer("wishlistDrawer")
    );
  }

  // Order flow
  if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
      const entries = Object.values(state.cart);
      if (entries.length === 0) return;
      openOrderModal();
    });
  }
  if (orderModal) {
    orderModal.addEventListener("click", (e) => {
      if (e.target === orderModal) {
        closeOrderModal();
      }
    });
  }
  if (closeOrderModalBtn) {
    closeOrderModalBtn.addEventListener("click", closeOrderModal);
  }
  if (confirmOrder) {
    confirmOrder.addEventListener("click", handleConfirmOrder);
  }

  if (exploreBestsellers) {
    exploreBestsellers.addEventListener("click", () => {
      state.filter = "all";
      state.searchQuery = "";
      const searchInputEl = document.getElementById("searchInput");
      if (searchInputEl) searchInputEl.value = "";
      document
        .querySelectorAll(".filter-chip")
        .forEach((c) => c.classList.remove("active"));
      const allChip = document.querySelector(
        '.filter-chip[data-filter="all"]'
      );
      if (allChip) allChip.classList.add("active");
      renderProducts();
      document
        .getElementById("products")
        .scrollIntoView({ behavior: "smooth" });
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  renderWishlist();
  attachEventListeners();
});


