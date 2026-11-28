import type { Category } from "@/lib/catalog";
import CateringIcon, {
  type CateringIconKind as Illustration,
} from "./catering-icon";

const favorites: {
  title: string;
  description: string;
  compactDescription: string;
  illustration: Illustration;
  category?: Category;
}[] = [
  {
    title: "Paket Suki",
    compactDescription: "Suki hangat untuk momen bersama.",
    description:
      "Pilihan suki dan pelengkap untuk kumpul keluarga serta momen istimewa.",
    illustration: "rice",
    category: "Paket Suki",
  },
  {
    title: "Daging & Seafood",
    compactDescription: "Pilihan bahan untuk acara BBQ.",
    description:
      "Pilihan daging dan seafood untuk panggangan bersama.",
    illustration: "kebuli",
    category: "Daging & Seafood",
  },
  {
    title: "Perlengkapan Grill",
    compactDescription: "Alat grill untuk acara BBQ praktis.",
    description:
      "Peralatan untuk melengkapi acara BBQ di rumah.",
    illustration: "snack",
    category: "Perlengkapan",
  },
  {
    title: "Ulang Tahun",
    compactDescription: "Hidangan spesial untuk hari bahagiamu.",
    description:
      "Rencanakan hidangan untuk hari spesial. Diskusikan pilihan menu dan jumlah tamu bersama kami.",
    illustration: "birthday",
  },
  {
    title: "Paket BBQ",
    compactDescription: "Nasi box lengkap mulai Rp25.000.",
    description:
      "Nasi box dengan lauk dan pelengkap, mulai Rp25.000 per box. Praktis untuk berbagai acara.",
    illustration: "budget",
    category: "Paket BBQ",
  },
  {
    title: "Paket Keluarga",
    compactDescription: "Paket berbagi untuk makan bersama.",
    description:
      "Paket BBQ untuk menikmati waktu bersama keluarga.",
    illustration: "family",
    category: "Paket BBQ",
  },
];

export default function CateringFavorites({
  onCategory,
  onInquiry,
}: {
  onCategory: (category: Category) => void;
  onInquiry: () => void;
}) {
  return (
    <section className="catering-favorites" aria-labelledby="favorites-heading">
      <div className="container">
        <h2 id="favorites-heading">
          <span className="favorites-keyword">Sajian</span> untuk Setiap Cerita
        </h2>
        <div className="favorites-grid">
          {favorites.map((item) => (
            <button
              className="favorite-item"
              key={item.title}
              onClick={() =>
                item.category ? onCategory(item.category) : onInquiry()
              }
            >
              <span className="favorite-illustration">
                <CateringIcon kind={item.illustration} />
              </span>
              <span className="favorite-copy">
                <span className="favorite-title">{item.title}</span>
                <span className="favorite-description favorite-description-full">{item.description}</span>
                <span className="favorite-description favorite-description-compact">{item.compactDescription}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
