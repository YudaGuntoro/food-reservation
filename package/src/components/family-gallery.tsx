import Image from "next/image";
import Icon from "./icon";
const photos = [
 { src: "/images/food/grill-keluarga.webp", alt: "Ilustrasi keluarga berkumpul" },
 { src: "/images/food/grill-teman.webp", alt: "Ilustrasi teman menikmati waktu bersama" },
 { src: "/images/food/grill-rumahan.webp", alt: "Ilustrasi hidangan panggang" },
 { src: "/images/food/grill-pan.webp", alt: "Ilustrasi momen perayaan" },
 { src: "/images/food/daging-iris.webp", alt: "Ilustrasi irisan daging BBQ" },
 { src: "/images/food/grill-teman.webp", alt: "Ilustrasi waktu santai bersama" },
 { src: "/images/food/bbq-suki.webp", alt: "Ilustrasi hidangan BBQ" },
 { src: "/images/food/grill-keluarga.webp", alt: "Ilustrasi berbagi hidangan" },
 { src: "/images/food/grill-pan.webp", alt: "Ilustrasi momen kebersamaan" },
 { src: "/images/food/grill-rumahan.webp", alt: "Ilustrasi sajian untuk berbagi" },
];
export default function FamilyGallery() {
 return <section id="tentang" className="social-gallery" aria-label="Cerita hangat di sekitar grill"><div className="social-gallery-grid">{photos.map((photo, index) => <div className="social-gallery-photo" key={index}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 600px) 50vw, 20vw" /></div>)}</div><div className="social-gallery-badge"><Icon name="instagram" size={48} /><span>Ikuti kami di Instagram<strong>@gogiggrill.demo</strong><small>Akun contoh</small></span></div></section>;
}
