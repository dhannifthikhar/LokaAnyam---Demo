import { fetchCatalog } from "./api.js";
import {
  escapeHtml,
  filterProducts,
  formatPrice,
  getActiveFilterLabels,
  renderProductCard,
  renderProductDetails,
} from "./catalog.js";
import {
  createInstitutionMessage,
  createProductMessage,
  openWhatsApp,
} from "./whatsapp.js";

const state = {
  products: [],
  market: "IDR",
  country: "Amerika Serikat",
  whatsappPhone: "",
  source: "api",
  loading: true,
  error: false,
  filters: {
    query: "",
    category: "",
    material: "",
    status: "",
    segment: "",
  },
};

const elements = {
  productGrid: document.querySelector("#product-grid"),
  resultCount: document.querySelector("#result-count"),
  currencyNote: document.querySelector("#catalog-currency-note"),
  errorState: document.querySelector("#error-state"),
  emptyState: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyDescription: document.querySelector("#empty-description"),
  fallbackNotice: document.querySelector("#fallback-notice"),
  activeFilters: document.querySelector("#active-filters"),
  filterChips: document.querySelector("#filter-chips"),
  resetFilters: document.querySelector("#reset-filters"),
  search: document.querySelector("#search-input"),
  searchClear: document.querySelector("#search-clear"),
  category: document.querySelector("#category-filter"),
  material: document.querySelector("#material-filter"),
  status: document.querySelector("#status-filter"),
  segment: document.querySelector("#segment-filter"),
  countryField: document.querySelector("#country-field"),
  country: document.querySelector("#country-select"),
  dialog: document.querySelector("#product-dialog"),
  dialogContent: document.querySelector("#product-dialog-content"),
  toast: document.querySelector("#toast-region"),
};

let searchTimer;
let toastTimer;

function showSkeletons() {
  elements.productGrid.innerHTML = Array.from({ length: 3 }, () => `
    <div class="product-skeleton" aria-hidden="true">
      <div class="skeleton-image"></div>
      <div class="skeleton-copy">
        <span></span><span></span><span></span><span></span>
      </div>
    </div>
  `).join("");
  elements.productGrid.setAttribute("aria-busy", "true");
}

function getCurrentProducts() {
  return filterProducts(state.products, state.filters);
}

function renderFilters() {
  const activeFilters = getActiveFilterLabels(state.filters);
  elements.activeFilters.hidden = activeFilters.length === 0;
  elements.filterChips.innerHTML = activeFilters
    .map(
      ({ key, label }) => `
        <button class="filter-chip" type="button" data-remove-filter="${key}" aria-label="Hapus filter ${escapeHtml(label)}">
          ${escapeHtml(label)} <span aria-hidden="true">×</span>
        </button>
      `,
    )
    .join("");
}

function renderCatalog() {
  const products = getCurrentProducts();
  const hasProducts = state.products.length > 0;

  elements.errorState.hidden = !state.error;
  elements.emptyState.hidden = state.loading || state.error || products.length > 0;
  elements.productGrid.hidden = state.loading || state.error || products.length === 0;
  elements.fallbackNotice.hidden = state.source !== "fallback" || state.error;
  elements.resultCount.textContent = state.loading || state.error
    ? ""
    : hasProducts
      ? `${products.length} ${products.length === 1 ? "pilihan ditemukan" : "pilihan ditemukan"}`
      : "";
  elements.currencyNote.textContent =
    state.market === "IDR"
      ? "Harga ditampilkan dalam Rupiah Indonesia."
      : `Harga ditampilkan dalam USD untuk tujuan ${state.country}.`;

  if (state.loading) {
    showSkeletons();
    return;
  }

  elements.productGrid.setAttribute("aria-busy", "false");

  if (state.error) {
    elements.productGrid.innerHTML = "";
    return;
  }

  if (products.length === 0) {
    elements.productGrid.innerHTML = "";
    if (!hasProducts) {
      elements.emptyTitle.textContent = "Koleksi sedang diperbarui";
      elements.emptyDescription.textContent =
        "Tim Loka Anyam sedang menyiapkan pilihan kriya berikutnya.";
      document.querySelector("#empty-reset").hidden = true;
    } else {
      elements.emptyTitle.textContent = "Belum ada anyaman yang cocok";
      elements.emptyDescription.textContent =
        "Coba kata lain atau hapus sebagian filter untuk melihat pilihan lainnya.";
      document.querySelector("#empty-reset").hidden = false;
    }
    return;
  }

  document.querySelector("#empty-reset").hidden = false;
  elements.productGrid.innerHTML = products
    .map((product) => renderProductCard(product, state.market))
    .join("");
}

function setLoading() {
  state.loading = true;
  state.error = false;
  renderCatalog();
}

async function loadCatalog() {
  setLoading();

  try {
    const catalog = await fetchCatalog();
    state.products = catalog.products;
    state.source = catalog.source;
    state.whatsappPhone = catalog.whatsappPhone;
    state.error = false;
  } catch (error) {
    console.error("Katalog tidak dapat dimuat:", error);
    state.products = [];
    state.error = true;
  } finally {
    state.loading = false;
    renderCatalog();
  }
}

function resetFilters() {
  state.filters = {
    query: "",
    category: "",
    material: "",
    status: "",
    segment: "",
  };
  elements.search.value = "";
  elements.category.value = "";
  elements.material.value = "";
  elements.status.value = "";
  elements.segment.value = "";
  elements.searchClear.hidden = true;
  renderFilters();
  renderCatalog();
}

function removeFilter(key) {
  if (key === "query") {
    state.filters.query = "";
    elements.search.value = "";
    elements.searchClear.hidden = true;
  } else if (key === "category") {
    state.filters.category = "";
    elements.category.value = "";
  } else if (key === "material") {
    state.filters.material = "";
    elements.material.value = "";
  } else if (key === "status") {
    state.filters.status = "";
    elements.status.value = "";
  } else if (key === "segment") {
    state.filters.segment = "";
    elements.segment.value = "";
  }

  renderFilters();
  renderCatalog();
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 3600);
}

function openProductDetails(productId) {
  const product = state.products.find((item) => item.id === productId);

  if (!product) {
    showToast("Detail produk tidak tersedia. Coba muat ulang katalog.");
    return;
  }

  elements.dialogContent.innerHTML = renderProductDetails(product, state.market);
  elements.dialog.showModal();
}

function sendProductMessage(productId) {
  const product = state.products.find((item) => item.id === productId);

  if (!product) {
    showToast("Produk tidak ditemukan. Muat ulang katalog untuk melihat pilihan terbaru.");
    return;
  }

  const message = createProductMessage(product, state.market, state.country);
  openWhatsApp(message, state.whatsappPhone);
}

function updateMarket(market) {
  state.market = market;
  document.querySelectorAll("[data-market]").forEach((button) => {
    const isActive = button.dataset.market === market;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  elements.countryField.hidden = market !== "USD";
  renderCatalog();
  persistMarketPreference();
}

function handleCatalogClick(event) {
  const detailButton = event.target.closest("[data-product-details]");
  const whatsappButton = event.target.closest("[data-whatsapp-product]");
  const categoryButton = event.target.closest("[data-category]");
  const removeFilterButton = event.target.closest("[data-remove-filter]");

  if (detailButton) {
    openProductDetails(detailButton.dataset.productDetails);
  } else if (whatsappButton) {
    sendProductMessage(whatsappButton.dataset.whatsappProduct);
  } else if (categoryButton) {
    state.filters.category = categoryButton.dataset.category;
    elements.category.value = state.filters.category;
    renderFilters();
    renderCatalog();
    document.querySelector("#koleksi").scrollIntoView({ behavior: "smooth" });
  } else if (removeFilterButton) {
    removeFilter(removeFilterButton.dataset.removeFilter);
  }
}

function bindEvents() {
  elements.search.addEventListener("input", () => {
    window.clearTimeout(searchTimer);
    state.filters.query = elements.search.value;
    elements.searchClear.hidden = elements.search.value.length === 0;
    searchTimer = window.setTimeout(() => {
      renderFilters();
      renderCatalog();
    }, 180);
  });

  elements.searchClear.addEventListener("click", () => {
    state.filters.query = "";
    elements.search.value = "";
    elements.searchClear.hidden = true;
    renderFilters();
    renderCatalog();
    elements.search.focus();
  });

  elements.category.addEventListener("change", () => {
    state.filters.category = elements.category.value;
    renderFilters();
    renderCatalog();
  });

  elements.material.addEventListener("change", () => {
    state.filters.material = elements.material.value;
    renderFilters();
    renderCatalog();
  });

  elements.status.addEventListener("change", () => {
    state.filters.status = elements.status.value;
    renderFilters();
    renderCatalog();
  });

  elements.segment.addEventListener("change", () => {
    state.filters.segment = elements.segment.value;
    renderFilters();
    renderCatalog();
  });

  document.querySelectorAll("[data-market]").forEach((button) => {
    button.addEventListener("click", () => updateMarket(button.dataset.market));
  });

  elements.country.addEventListener("change", () => {
    state.country = elements.country.value;
    renderCatalog();
    persistMarketPreference();
  });

  elements.resetFilters.addEventListener("click", resetFilters);
  document.querySelector("#empty-reset").addEventListener("click", resetFilters);
  document.querySelector("#retry-load").addEventListener("click", loadCatalog);
  document.querySelector("#retry-api").addEventListener("click", loadCatalog);
  document.querySelector("#dialog-close").addEventListener("click", () => {
    elements.dialog.close();
  });

  elements.dialog.addEventListener("click", (event) => {
    if (event.target === elements.dialog) {
      elements.dialog.close();
    }
  });

  document.querySelectorAll("[data-institution-contact]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openWhatsApp(
        createInstitutionMessage(state.market, state.country),
        state.whatsappPhone,
      );
    });
  });

  document.addEventListener("click", handleCatalogClick);
}

function restoreMarketPreference() {
  try {
    const savedMarket = window.localStorage.getItem("loka-anyam-market");
    const savedCountry = window.localStorage.getItem("loka-anyam-country");

    if (savedMarket === "USD") {
      updateMarket("USD");
    }
    if (savedCountry) {
      const matchingOption = Array.from(elements.country.options).find(
        (option) => option.value === savedCountry,
      );
      if (matchingOption) {
        elements.country.value = matchingOption.value;
        state.country = matchingOption.value;
      }
    }
  } catch (error) {
    console.warn("Pilihan pasar tidak dapat disimpan di perangkat ini:", error);
  }
}

function persistMarketPreference() {
  try {
    window.localStorage.setItem("loka-anyam-market", state.market);
    window.localStorage.setItem("loka-anyam-country", state.country);
  } catch (error) {
    console.warn("Pilihan pasar tidak dapat disimpan di perangkat ini:", error);
  }
}

bindEvents();
restoreMarketPreference();
renderFilters();
loadCatalog();
