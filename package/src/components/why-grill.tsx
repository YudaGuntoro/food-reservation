import Image from "next/image";
const benefits = [
 { icon: "/images/ui/manfaat-bbq.png", title: "BBQ & Suki", text: "Pilihan paket untuk acara bersama." },
 { icon: "/images/ui/manfaat-bahan.png", title: "Aneka Bahan", text: "Daging dan pelengkap untuk BBQ-mu." },
 { icon: "/images/ui/manfaat-alat.png", title: "Alat Grill", text: "Tanyakan perlengkapan yang tersedia." },
 { icon: "/images/ui/manfaat-antar.png", title: "Home Service", text: "Diskusikan jadwal dan pengiriman." },
];
export default function WhyGrill() { return <section className="why-grill" aria-labelledby="why-grill-title"><div className="container"><div className="why-heading"><h2 id="why-grill-title"><span>Kenapa pilih</span> Gogiggrill?</h2><p>Teman praktis untuk momen BBQ dan suki bersama.</p></div><div className="why-grid">{benefits.map(item => <div className="why-item" key={item.title}><span className="why-icon"><Image src={item.icon} alt="" width={96} height={96} sizes="96px" /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div><p className="why-note">Isi paket, ketersediaan alat, dan pengiriman dikonfirmasi bersama tim kami.</p></div></section>; }
