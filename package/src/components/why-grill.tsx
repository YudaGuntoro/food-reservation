import Icon, { type IconName } from "./icon";
const benefits: { icon: IconName; title: string; text: string }[] = [
 { icon: "grill", title: "Paket BBQ", text: "Pilihan paket untuk acara bersama." },
 { icon: "bowl", title: "Suki Hangat", text: "Nikmati suki bersama orang tersayang." },
 { icon: "meat", title: "Aneka Bahan", text: "Daging dan pelengkap untuk BBQ-mu." },
 { icon: "tools", title: "Alat Grill", text: "Tanyakan perlengkapan yang tersedia." },
 { icon: "truck", title: "Home Service", text: "Diskusikan jadwal dan pengiriman." },
];
export default function WhyGrill() { return <section className="why-grill" aria-labelledby="why-grill-title"><div className="container"><div className="why-heading"><h2 id="why-grill-title"><span>Kenapa pilih</span> Gogiggrill?</h2><p>Teman praktis untuk momen BBQ dan suki bersama.</p></div><div className="why-grid">{benefits.map(item => <div className="why-item" key={item.title}><span className="why-icon"><Icon name={item.icon} size={32} /></span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div><p className="why-note">Isi paket, ketersediaan alat, dan pengiriman dikonfirmasi bersama tim kami.</p></div></section>; }
