const statusDetails = {
  available: {
    label: "Siap Kirim",
    action: "Pesan via WhatsApp",
    className: "available",
  },
  preorder: {
    label: "Pre-Order",
    action: "Tanya pre-order",
    className: "preorder",
  },
  soldout: {
    label: "Stok Habis",
    action: "Tanya restock",
    className: "soldout",
  },
};

const filterLabels = {
  category: {
    "tas-anyaman": "Tas anyaman",
    "dompet-pouch": "Dompet & pouch",
    hampers: "Suvenir & hampers",
    aksesori: "Aksesori anyaman",
    kolektor: "Edisi khusus",
  },
  status: {
    available: "Siap kirim",
    preorder: "Pre-order",
    soldout: "Stok habis",
  },
};

export function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export function formatPrice(product, market) {
  const value = product.prices?.[market];

  if (value === null || value === undefined) {
    return {
      display: "Hubungi kami untuk harga",
      available: false,
    };
  }

  if (market === "USD") {
    return {
      display: `USD ${new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2,
      }).format(value)}`,
      available: true,
    };
  }

  return {
    display: `Rp ${new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 0,
    }).format(value)}`,
    available: true,
  };
}

export function filterProducts(products, filters) {
  const query = filters.query.trim().toLocaleLowerCase("id-ID");

  return products.filter((product) => {
    const searchableText = [
      product.name,
      product.category,
      product.description,
      product.origin,
      product.motif,
      ...product.materials,
      ...product.segments,
    ]
      .join(" ")
      .toLocaleLowerCase("id-ID");

    const matchesQuery = !query || searchableText.includes(query);
    const matchesCategory =
      !filters.category || product.categoryId === filters.category;
    const matchesMaterial =
      !filters.material ||
      product.materials.some((material) =>
        material.toLocaleLowerCase("id-ID").includes(filters.material.toLocaleLowerCase("id-ID")),
      );
    const matchesStatus = !filters.status || product.status === filters.status;
    const matchesSegment =
      !filters.segment ||
      product.segments.some((segment) => segment === filters.segment);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesMaterial &&
      matchesStatus &&
      matchesSegment
    );
  });
}

function getCardPrice(product, market) {
  const price = formatPrice(product, market);
  const className = price.available
    ? "product-price"
    : "product-price product-price-unavailable";
  return `<p class="${className}">${escapeHtml(price.display)}</p>`;
}

export function renderProductCard(product, market) {
  const status = statusDetails[product.status] ?? statusDetails.soldout;
  const materials = product.materials.map(escapeHtml).join(" <span>·</span> ");

  return `
    <article class="product-card">
      <button class="product-image-button" type="button" data-product-details="${escapeHtml(product.id)}" aria-label="Lihat detail ${escapeHtml(product.name)}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.imageAlt)}" loading="lazy">
        <span class="stock-badge stock-badge-${status.className}">${status.label}</span>
        <span class="image-open" aria-hidden="true">Lihat detail <svg class="arrow-icon arrow-icon-diagonal" viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9" /></svg></span>
      </button>
      <div class="product-card-body">
        <div class="product-card-topline">
          <span class="product-category">${escapeHtml(product.category)}</span>
          <span class="product-origin">${escapeHtml(product.origin)}</span>
        </div>
        <h3><button class="product-name-button" type="button" data-product-details="${escapeHtml(product.id)}">${escapeHtml(product.name)}</button></h3>
        <p class="product-materials">${materials}</p>
        <div class="product-purchase-row">
          ${getCardPrice(product, market)}
          <button class="product-order-button" type="button" data-whatsapp-product="${escapeHtml(product.id)}" aria-label="${status.action} untuk ${escapeHtml(product.name)}">
            <span>${status.action}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 6l6 6-6 6"></path></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderProductDetails(product, market) {
  const status = statusDetails[product.status] ?? statusDetails.soldout;
  const price = formatPrice(product, market);
  const production = product.estimatedProduction
    ? `<div><dt>Estimasi produksi</dt><dd>${escapeHtml(product.estimatedProduction)}</dd></div>`
    : "";
  const actionText =
    product.status === "available"
      ? "Pesan via WhatsApp"
      : product.status === "preorder"
        ? "Tanya pre-order"
        : "Tanya restock";

  return `
    <div class="dialog-product">
      <div class="dialog-image">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.imageAlt)}">
      </div>
      <div class="dialog-product-copy">
        <p class="eyebrow">${escapeHtml(product.category)}</p>
        <span class="stock-badge stock-badge-${status.className}">${status.label}</span>
        <h2 id="dialog-title">${escapeHtml(product.name)}</h2>
        <p class="dialog-description">${escapeHtml(product.description)}</p>
        <p class="dialog-price">${escapeHtml(price.display)}</p>
        <p class="dialog-market-note">${price.available ? `Harga katalog dalam ${market}. Ongkos kirim dikonfirmasi terpisah.` : "Harga untuk tujuan ini dikonfirmasi oleh tim Loka Anyam."}</p>
        <dl class="product-specifications">
          <div><dt>Bahan</dt><dd>${product.materials.map(escapeHtml).join(", ")}</dd></div>
          <div><dt>Asal koleksi</dt><dd>${escapeHtml(product.origin)}</dd></div>
          <div><dt>Motif / detail</dt><dd>${escapeHtml(product.motif)}</dd></div>
          <div><dt>Dimensi</dt><dd>${escapeHtml(product.dimensions)}</dd></div>
          <div><dt>Berat</dt><dd>${escapeHtml(product.weight)}</dd></div>
          ${production}
        </dl>
        <p class="natural-variation">Karena dirangkai dengan tangan, detail serat dan pola dapat memiliki variasi kecil.</p>
        <button class="button button-primary dialog-order-button" type="button" data-whatsapp-product="${escapeHtml(product.id)}">${actionText}</button>
      </div>
    </div>
  `;
}

export function getActiveFilterLabels(filters) {
  const labels = [];

  if (filters.query.trim()) {
    labels.push({ key: "query", label: `Kata: ${filters.query.trim()}` });
  }
  if (filters.category) {
    labels.push({ key: "category", label: filterLabels.category[filters.category] });
  }
  if (filters.material) {
    labels.push({ key: "material", label: filters.material });
  }
  if (filters.status) {
    labels.push({ key: "status", label: filterLabels.status[filters.status] });
  }
  if (filters.segment) {
    labels.push({ key: "segment", label: filters.segment });
  }

  return labels;
}

export function getStatusLabel(status) {
  return statusDetails[status]?.label ?? statusDetails.soldout.label;
}
