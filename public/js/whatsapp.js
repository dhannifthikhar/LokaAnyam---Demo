import { formatPrice, getStatusLabel } from "./catalog.js";

function getActionRequest(status) {
  if (status === "soldout") {
    return "Apakah ada perkiraan restock atau produk serupa yang tersedia?";
  }

  if (status === "preorder") {
    return "Mohon informasi jadwal produksi dan ketersediaan untuk jumlah yang saya perlukan.";
  }

  return "Apakah stok dan pengiriman dapat dikonfirmasi?";
}

export function createProductMessage(product, market, country) {
  const price = formatPrice(product, market);
  const destination =
    market === "IDR"
      ? "Indonesia"
      : `${country || "tujuan luar Indonesia"} (luar Indonesia)`;
  const priceLine = price.available
    ? `Harga katalog yang saya lihat: ${price.display} (${market}).`
    : `Harga dalam ${market} belum tercantum; mohon bantu konfirmasi.`;
  const specialOrder =
    product.segments.includes("Acara / instansi")
      ? "Saya juga ingin mengetahui pilihan jumlah, personalisasi, dan jadwal untuk kebutuhan acara."
      : "";

  return [
    "Halo Loka Anyam, saya tertarik dengan produk berikut.",
    `Nama produk: ${product.name}.`,
    `Status di katalog: ${getStatusLabel(product.status)}.`,
    priceLine,
    `Tujuan pengiriman: ${destination}.`,
    getActionRequest(product.status),
    specialOrder,
  ]
    .filter(Boolean)
    .join(" ");
}

export function createInstitutionMessage(market, country) {
  const destination =
    market === "IDR"
      ? "Indonesia"
      : `${country || "tujuan luar Indonesia"} (luar Indonesia)`;

  return [
    "Halo Loka Anyam, kami sedang mencari suvenir anyaman untuk acara instansi.",
    `Pilihan harga yang saya lihat menggunakan ${market} untuk tujuan ${destination}.`,
    "Mohon bantu rekomendasikan produk serta informasi ketersediaan untuk jumlah, personalisasi, dan tanggal acara yang akan kami sampaikan.",
  ].join(" ");
}

export function openWhatsApp(message, phoneNumber) {
  const encodedMessage = encodeURIComponent(message);
  const destination = phoneNumber
    ? `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    : `https://wa.me/?text=${encodedMessage}`;

  window.open(destination, "_blank", "noopener,noreferrer");
}
