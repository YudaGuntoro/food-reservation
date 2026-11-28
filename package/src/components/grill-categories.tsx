import type { Category } from "@/lib/catalog";

const categories: { title: Category; description: string; image: string }[] = [
  { title: "Paket BBQ", description: "Semua yang dibutuhkan untuk momen panggang bersama.", image: "grill-rumahan" },
  { title: "Paket Suki", description: "Kuah hangat dan aneka isian untuk dinikmati bersama.", image: "bbq-suki" },
  { title: "Daging & Seafood", description: "Pilihan bahan untuk melengkapi acara BBQ favoritmu.", image: "daging-iris" },
  { title: "Perlengkapan", description: "Alat grill dan perlengkapan untuk acara yang praktis.", image: "alat-grill" },
];
export default function GrillCategories({ onCategory }: { onCategory: (category: Category) => void }) {
  return <section className="grill-discover" aria-labelledby="grill-categories-title"><div className="container">
    <div className="grill-discover-heading"><div><h2 id="grill-categories-title">Temukan favoritmu</h2></div><button className="grill-action" onClick={() => onCategory("Semua Menu")}>Lihat semua produk</button></div>
    <div className="grill-category-grid">{categories.map(item => <article key={item.title} className="grill-category-card" style={{backgroundImage:`linear-gradient(90deg, rgba(36,14,12,.9), rgba(42,14,12,.35)), url('/images/food/${item.image}.webp')`}}><div><h3>{item.title}</h3><p>{item.description}</p><button className="grill-action" onClick={() => onCategory(item.title)}>Lihat kategori</button></div></article>)}</div>
    <div className="grill-story"><div className="grill-story-copy"><span className="grill-kicker">BBQ & SUKI HOME SERVICE</span><h2>Lebih hangat<br />saat bersama.</h2><p>Dari kumpul keluarga sampai acara bersama teman, Gogiggrill membantu menyiapkan paket BBQ, suki, dan perlengkapannya. Tinggal pilih, lalu nikmati momen serunya.</p><button className="grill-action" onClick={() => onCategory("Semua Menu")}>Jelajahi pilihan kami</button></div><div className="grill-story-image" role="img" aria-label="Hidangan panggang untuk dinikmati bersama"><span className="story-badge story-badge-top">Paket lengkap<br /><strong>BBQ & SUKI</strong></span><span className="story-badge story-badge-middle">Momen bersama<br /><strong>MAKIN HANGAT</strong></span><span className="story-badge story-badge-bottom">Home service<br /><strong>PURWAKARTA</strong></span></div></div>
  </div></section>;
}
