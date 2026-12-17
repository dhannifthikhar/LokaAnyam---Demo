async function readProductResponse(url) {
  const response = await fetch(url, { cache: "no-store" });

  if (!response.ok) {
    throw new Error(`Permintaan katalog gagal dengan status ${response.status}.`);
  }

  const payload = await response.json();

  if (!Array.isArray(payload.products)) {
    throw new Error("Respons katalog tidak berisi daftar produk yang valid.");
  }

  return payload;
}

export async function fetchCatalog() {
  try {
    const payload = await readProductResponse("/api/products");
    return {
      products: payload.products,
      source: "api",
      whatsappPhone: payload.whatsappPhone ?? "",
    };
  } catch (apiError) {
    try {
      const payload = await readProductResponse("/data/products.json");
      return {
        products: payload.products,
        source: "fallback",
        whatsappPhone: "",
      };
    } catch (fallbackError) {
      throw new AggregateError(
        [apiError, fallbackError],
        "API katalog dan data cadangan sama-sama tidak dapat dimuat.",
      );
    }
  }
}
