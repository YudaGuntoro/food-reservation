const steps = [
  { title: "Buka WhatsApp / Instagram", text: "Hubungi Gogiggrill melalui WhatsApp atau Instagram." },
  { title: "Chat admin", text: "Ceritakan tanggal, lokasi, dan kebutuhan acaramu." },
  { title: "Pilih paket BBQ & suki", text: "Pilih paket dan konfirmasi harga, alat, serta pengiriman bersama admin." },
  { title: "Tunggu pesanan", text: "Setelah dikonfirmasi, tunggu pesanan sesuai jadwal yang disepakati." },
];
export default function OrderingSteps({ pageHeading = false }: { pageHeading?: boolean }) {
 const Heading = pageHeading ? "h1" : "h2";
 return <section id="cara-pesan" className="ordering-section" aria-labelledby="ordering-title"><div className="container"><div className="ordering-heading"><div><span className="ordering-eyebrow">CARA PESAN DI GOGIGGRILL</span><Heading id="ordering-title">Pesan mudah,<br /><span>tinggal nikmati.</span></Heading></div></div><div className="ordering-timeline"><svg className="ordering-line" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true"><path d="M125 24 L375 64 L625 24 L875 64" /></svg><ol className="ordering-list" aria-label="Empat langkah pemesanan">{steps.map((step,index)=><li key={step.title}><span className="ordering-number">0{index+1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol></div><div className="ordering-contact"><a href="https://wa.me/6289680801087" target="_blank" rel="noopener noreferrer">Chat melalui WhatsApp</a><a href="https://instagram.com/gogiggrill" target="_blank" rel="noopener noreferrer">Buka Instagram</a></div></div></section>;
}
