import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fetchCatalog } from "../public/js/api.js";
import {
  filterProducts,
  formatPrice,
} from "../public/js/catalog.js";
import { createProductMessage } from "../public/js/whatsapp.js";

const catalogData = JSON.parse(
  await readFile(new URL("../data/products.json", import.meta.url), "utf8"),
);
const emptyFilters = {
  query: "",
  category: "",
  material: "",
  status: "",
  segment: "",
};

test("pencarian dan filter menggabungkan kriteria produk", () => {
  const products = filterProducts(catalogData.products, {
    ...emptyFilters,
    query: "pandan",
    status: "preorder",
  });

  assert.deepEqual(
    products.map((product) => product.id),
    ["pouch-pandan-sela", "hampers-anyam-saji"],
  );
});

test("filter acara menemukan hampers yang sesuai bahan dan segmen", () => {
  const products = filterProducts(catalogData.products, {
    ...emptyFilters,
    category: "hampers",
    material: "Pandan",
    segment: "Acara / instansi",
  });

  assert.deepEqual(
    products.map((product) => product.id),
    ["hampers-anyam-saji"],
  );
});

test("harga menggunakan mata uang aktif dan menangani harga USD yang belum tersedia", () => {
  const bag = catalogData.products.find(
    (product) => product.id === "tas-anyam-lontar-nusa",
  );
  const wallet = catalogData.products.find(
    (product) => product.id === "dompet-ketak-pesisir",
  );

  assert.equal(formatPrice(bag, "IDR").display, "Rp 450.000");
  assert.equal(formatPrice(bag, "USD").display, "USD 38");
  assert.equal(formatPrice(wallet, "USD").display, "Hubungi kami untuk harga");
});

test("draf WhatsApp menyertakan produk, pasar, mata uang, dan status", () => {
  const pouch = catalogData.products.find(
    (product) => product.id === "pouch-pandan-sela",
  );
  const message = createProductMessage(pouch, "USD", "Australia");

  assert.match(message, /Pouch Pandan Sela/);
  assert.match(message, /USD 16/);
  assert.match(message, /Pre-Order/);
  assert.match(message, /Australia/);
  assert.match(message, /jadwal produksi/);
});

test("API yang gagal memakai data katalog lokal sebagai fallback", async (t) => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    if (url === "/api/products") {
      return { ok: false, status: 503 };
    }

    return {
      ok: true,
      json: async () => catalogData,
    };
  };
  t.after(() => {
    globalThis.fetch = originalFetch;
  });

  const result = await fetchCatalog();

  assert.equal(result.source, "fallback");
  assert.equal(result.products.length, catalogData.products.length);
});
