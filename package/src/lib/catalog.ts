export const categories = [
  "Semua Menu",
  "Paket BBQ",
  "Paket Suki",
  "Daging & Seafood",
  "Perlengkapan",
] as const;
export type Category = (typeof categories)[number];
export type Product = {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  serving: string;
};
export const products: Product[] = [
 { id: "box-ayam", name: "Paket BBQ Santai", category: "Paket BBQ", description: "Paket BBQ praktis berisi beef slice, ayam, sosis, sayuran, dan saus untuk momen kumpul.", price: 100000, image: "grill-rumahan", badge: "Favorit", serving: "2-3 orang" },
 { id: "tumpeng-spesial", name: "Paket Suki Keluarga", category: "Paket Suki", description: "Aneka bahan suki, sayuran, dan kuah hangat untuk dinikmati bersama keluarga.", price: 175000, image: "bbq-suki", badge: "Untuk berbagi", serving: "3-4 orang" },
 { id: "kebuli-ayam", name: "Beef Slice Premium", category: "Daging & Seafood", description: "Irisan daging sapi untuk melengkapi pesta panggang di rumah.", price: 50000, image: "daging-iris", serving: "1 paket" },
 { id: "snack-klasik", name: "Set Alat Grill", category: "Perlengkapan", description: "Perlengkapan grill untuk pengalaman BBQ praktis di rumah. Tanyakan ketersediaan saat reservasi.", price: 50000, image: "alat-grill", badge: "Praktis", serving: "1 set" },
 { id: "box-keluarga", name: "Paket BBQ Keluarga", category: "Paket BBQ", description: "Pilihan daging, sosis, sayur, dan saus untuk acara kumpul lebih ramai.", price: 175000, image: "grill-rumahan", serving: "4-5 orang" },
 { id: "tumpeng-acara", name: "Paket BBQ & Suki", category: "Paket Suki", description: "Nikmati panggangan dan suki dalam satu momen bersama.", price: 225000, image: "bbq-suki", serving: "4-5 orang" },
 { id: "kebuli-berbagi", name: "Paket Daging & Seafood", category: "Daging & Seafood", description: "Aneka daging dan seafood sebagai tambahan untuk acara BBQ.", price: 100000, image: "daging-iris", serving: "1 paket" },
 { id: "snack-rapat", name: "Peralatan BBQ Lengkap", category: "Perlengkapan", description: "Pilihan alat masak dan perlengkapan untuk melengkapi acara. Konfirmasi isi dan ketersediaan kepada kami.", price: 75000, image: "alat-grill", serving: "1 set" },
];
export const rupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
export const storeWhatsapp = (
  process.env.NEXT_PUBLIC_STORE_WHATSAPP ?? "6289680801087"
).replace(/\D/g, "");
export const whatsappLink = (message: string) =>
  /^\d{9,15}$/.test(storeWhatsapp)
    ? `https://wa.me/${storeWhatsapp}?text=${encodeURIComponent(message)}`
    : null;
