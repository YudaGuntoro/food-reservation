import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ContentPage from "@/components/content-page";
import FamilyGallery from "@/components/family-gallery";
import Icon from "@/components/icon";
import styles from "@/components/content-page.module.css";

export const metadata: Metadata = { title: "Dapur Gogiggrill | Cerita Hangat di Sekitar Grill", description: "Kenali Gogiggrill dan temukan cerita kebersamaan di sekitar grill." };
const stories = [
  { image: "/images/food/bbq-suki.webp", title: "Untuk momen istimewa", text: "Paket BBQ dan suki untuk menemani perayaan kecil dan waktu bersama keluarga." },
  { image: "/images/food/daging-iris.webp", title: "Rasa yang mengajak berkumpul", text: "Daging iris dan pelengkap untuk dipanggang bersama di tempat favoritmu." },
  { image: "/images/food/grill-rumahan.webp", title: "Kebaikan dalam setiap sajian", text: "Siapkan momen kumpul yang hangat dengan pilihan bahan dan perlengkapan grill." },
];

export default function KitchenPage() {
  return <ContentPage active="kitchen">
    <section className={`${styles.hero} ${styles.kitchenHero}`}><div><span className={styles.eyebrow}>Dapur Gogiggrill</span><h1>Dari dapur kami,<br /><em>untuk cerita kalian.</em></h1><p>Ada rasa yang mengingatkan pada rumah. Ada hidangan yang membuat kita duduk lebih lama. Gogiggrill ingin menjadi bagian dari momen sederhana itu.</p><a href="#cerita-dapur" className={styles.button}>Kenali sajian kami <Icon name="arrow" size={18} /></a></div><div className={styles.heroImage}><Image src="/images/food/grill-rumahan.webp" alt="Ilustrasi keluarga menikmati grill rumahan" fill priority sizes="(max-width: 540px) 100vw, 50vw" /></div></section>
    <section id="cerita-dapur" className={`${styles.section} ${styles.kitchenSection}`}><div className={styles.intro}><h2>Sajian yang menemani kebersamaan.</h2><p>Dari perayaan keluarga sampai momen berbagi, setiap acara punya hidangan pilihannya.</p></div><div className={styles.grid}>{stories.map(story => <article key={story.title} className={styles.card}><div className={styles.cardImage}><Image src={story.image} alt={story.title} fill sizes="(max-width: 800px) 50vw, 33vw" /></div><div className={styles.cardBody}><h3>{story.title}</h3><p>{story.text}</p></div></article>)}</div></section>
    <FamilyGallery />
    <section className={`${styles.callout} ${styles.kitchenCallout}`}><div><h2>Cerita berikutnya, bersama siapa?</h2><p>Temukan hidangan untuk orang-orang tersayang dan momen yang sedang kamu rencanakan.</p></div><Link href="/paket-hemat" className={styles.button}>Lihat pilihan paket <Icon name="arrow" size={18} /></Link></section>
  </ContentPage>;
}
