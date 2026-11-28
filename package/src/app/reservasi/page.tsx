"use client";
import { useEffect, useState, type FormEvent } from "react";
import Storefront from "@/components/storefront";
import { products, rupiah, whatsappLink } from "@/lib/catalog";
import "./reservasi.css";

export default function ReservationPage() {
 const [minDate, setMinDate] = useState("");
 const [summary, setSummary] = useState("");
 const [copied, setCopied] = useState(false);
 useEffect(() => { setMinDate(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date())); }, []);
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const selected = products.find(item => item.id === data.get("package"));
  if (!selected) return;
  setCopied(false);
  setSummary(`Halo Gogiggrill, saya ingin reservasi BBQ & suki.\n\nNama: ${String(data.get("name")).trim()}\nNomor WhatsApp: ${String(data.get("phone")).trim()}\nPaket: ${selected.name}\nJumlah paket: ${data.get("quantity")}\nPerkiraan tamu: ${data.get("guests")} orang\nTanggal pengiriman: ${data.get("date")}\nJam pengiriman: ${data.get("time")} WIB\nAlamat: ${String(data.get("address")).trim()}\nCatatan: ${String(data.get("notes") || "-").trim()}\n\nMohon konfirmasi ketersediaan, isi paket, ongkir, dan total akhir.`);
 }
 const link = whatsappLink(summary);
 return <Storefront activePage="/reservasi" showReservation={false}><div className="booking-page">
  <section className="booking-page-hero"><div className="booking-page-container booking-page-hero-inner"><div><span>GOGIGGRILL · BBQ & SUKI HOME SERVICE</span><h1>Formulir <em>reservasi.</em></h1></div><p>Lengkapi rencana BBQ-mu, lalu kirim ringkasannya ke admin untuk konfirmasi.</p></div></section>
  <div className="booking-page-container booking-page-body"><section className="booking-intro"><div><span>RESERVASI BBQ & SUKI</span><h2>Siapkan momen kumpulmu</h2><p>Atur paket, tanggal, dan waktu pengiriman dalam satu formulir.</p></div><div className="booking-intro-steps"><span><b>1</b> Isi data</span><span><b>2</b> Periksa ringkasan</span><span><b>3</b> Konfirmasi admin</span></div><p className="booking-intro-note">Ketersediaan, biaya pengiriman, dan total akhir dikonfirmasi oleh admin melalui WhatsApp.</p></section>
  {summary && <section className="booking-form-card booking-summary" aria-live="polite"><div className="booking-card-header"><div><h2>Ringkasan reservasi</h2><p>Periksa kembali sebelum mengirim ke admin.</p></div><span>Belum dikirim</span></div><div className="booking-form-content"><pre>{summary}</pre><div className="booking-actions">{link && <a className="booking-primary" href={link} target="_blank" rel="noopener noreferrer">Kirim ke WhatsApp</a>}<button type="button" className="booking-secondary" onClick={() => setSummary("")}>Ubah data</button><button type="button" className="booking-secondary" onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied(true); } catch { setCopied(false); } }}>{copied ? "Tersalin" : "Salin ringkasan"}</button></div><p className="booking-fineprint">Reservasi belum otomatis tersimpan atau terkonfirmasi. Kirim ringkasan dan tunggu balasan admin.</p></div></section>}
  <form className="booking-form-card" hidden={Boolean(summary)} onSubmit={submit}><div className="booking-card-header"><div><h2>Data reservasi</h2><p>Kolom bertanda <strong>*</strong> wajib diisi.</p></div><span>Waktu mengikuti WIB</span></div><div className="booking-form-content">
   <fieldset><legend>Data pemesan</legend><div className="booking-fields"><label>Nama lengkap <b>*</b><input name="name" required maxLength={100} pattern=".*\S.*" placeholder="Nama pemesan" autoComplete="name" /></label><label>Nomor WhatsApp <b>*</b><input name="phone" type="tel" required maxLength={25} pattern="[0-9+() .-]{8,25}" placeholder="Contoh: 0812 3456 7890" autoComplete="tel" /></label></div></fieldset>
   <fieldset><legend>Pilihan paket</legend><div className="booking-fields"><label>Paket BBQ / suki <b>*</b><select name="package" required defaultValue=""><option value="" disabled>Pilih paket</option>{products.filter(p => p.category === "Paket BBQ" || p.category === "Paket Suki").map(p => <option key={p.id} value={p.id}>{p.name} · {rupiah(p.price)}</option>)}</select></label><label>Jumlah paket <b>*</b><input type="number" name="quantity" min="1" max="999" defaultValue="1" required /></label><label>Perkiraan jumlah tamu <b>*</b><input type="number" name="guests" min="1" max="10000" required placeholder="Contoh: 6" /></label></div><p className="booking-fineprint">Harga dan isi paket merupakan contoh dan perlu dikonfirmasi kepada admin.</p></fieldset>
   <fieldset><legend>Pengiriman</legend><div className="booking-fields"><label>Tanggal pengiriman <b>*</b><input type="date" name="date" min={minDate || undefined} required /></label><label>Jam pengiriman (WIB) <b>*</b><input type="time" name="time" required /></label><label className="booking-wide">Alamat lengkap <b>*</b><textarea name="address" required minLength={5} maxLength={500} rows={3} placeholder="Alamat, kecamatan, dan patokan lokasi" autoComplete="street-address" /></label><label className="booking-wide">Catatan tambahan <span>(opsional)</span><textarea name="notes" maxLength={1000} rows={3} placeholder="Tambahan daging, alat, atau kebutuhan lain" /></label></div></fieldset>
   <div className="booking-actions"><button className="booking-primary" type="submit">Periksa ringkasan reservasi</button></div><p className="booking-fineprint">Formulir ini menyiapkan pesan WhatsApp; pesanan belum terkirim sampai kamu mengirimkannya.</p>
  </div></form>
  </div></div></Storefront>;
}
