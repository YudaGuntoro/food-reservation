"use client";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import Icon, { type IconName } from "./icon";
import { products, type Category, type Product } from "@/lib/catalog";

const menu: { label: string; category: Category; icon: IconName; ids?: string[] }[] = [
  { label: "Paket BBQ", category: "Paket BBQ", icon: "grill" },
  { label: "Paket Suki", category: "Paket Suki", icon: "bowl" },
  { label: "Daging & Seafood", category: "Daging & Seafood", icon: "meat" },
  { label: "Perlengkapan", category: "Perlengkapan", icon: "tools" },
  { label: "Paket Keluarga", category: "Paket BBQ", icon: "people", ids: ["box-keluarga", "tumpeng-spesial"] },
  { label: "BBQ & Suki", category: "Paket Suki", icon: "spark", ids: ["tumpeng-acara"] },
  { label: "Daging Pilihan", category: "Daging & Seafood", icon: "meat", ids: ["kebuli-ayam", "kebuli-berbagi"] },
  { label: "Alat Grill", category: "Perlengkapan", icon: "grill", ids: ["snack-klasik", "snack-rapat"] },
];
export default function HeroSlider({ onCategory, onReservation, onSelect }: { onCategory: (category: Category) => void; onReservation: () => void; onSelect: (product: Product) => void }) {
 const [open, setOpen] = useState<string | null>(null);
 const images = ["/images/food/grill-rumahan.webp", "/images/food/grill-pan.webp", "/images/food/bbq-suki.webp"];
 const slides = [images[2], ...images, images[0]];
 const [slide, setSlide] = useState(1);
 const [drag, setDrag] = useState(0);
 const [dragging, setDragging] = useState(false);
 const [animate, setAnimate] = useState(true);
 const [paused, setPaused] = useState(false);
 const gesture = useRef<{ x: number; y: number; id: number; locked: boolean } | null>(null);
 const activeSlide = (slide + images.length - 1) % images.length;
 useEffect(() => {
  if (paused || dragging || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const timer = window.setInterval(() => { if (!document.hidden) { setAnimate(true); setSlide(current => Math.min(current + 1, 4)); } }, 6000);
  return () => window.clearInterval(timer);
 }, [paused, dragging]);
 function move(direction: number) { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setAnimate(false); setSlide(current => ((current - 1 + direction + images.length) % images.length) + 1); return; } setAnimate(true); setSlide(current => Math.max(0, Math.min(4, current + direction))); }
 function start(event: PointerEvent<HTMLDivElement>) {
  if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("button, a, input, select, textarea")) return;
  gesture.current = { x: event.clientX, y: event.clientY, id: event.pointerId, locked: false };
 }
 function update(event: PointerEvent<HTMLDivElement>) {
  const g = gesture.current; if (!g || g.id !== event.pointerId) return;
  const dx = event.clientX - g.x, dy = event.clientY - g.y;
  if (!g.locked) { if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return; } if (Math.abs(dx) < 6) return; g.locked = true; event.currentTarget.setPointerCapture(event.pointerId); setDragging(true); }
  setDrag(dx);
 }
 function finish(event: PointerEvent<HTMLDivElement>, cancel = false) {
  const g = gesture.current; if (!g || g.id !== event.pointerId) return;
  gesture.current = null; const dx = event.clientX - g.x;
  setDragging(false); setDrag(0); if (!cancel && g.locked && Math.abs(dx) > Math.min(100, event.currentTarget.clientWidth * .15)) move(dx < 0 ? 1 : -1);
 }
 function finishTransition() {
  if (slide !== 0 && slide !== 4) return;
  setAnimate(false); setSlide(slide === 0 ? 3 : 1);
  requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
 }
 return <section className="bbq-hero" aria-labelledby="bbq-hero-title">
  <div className={`bbq-hero-image ${dragging ? "is-dragging" : ""}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }} onPointerDown={start} onPointerMove={update} onPointerUp={event => finish(event)} onPointerCancel={event => finish(event, true)} onLostPointerCapture={event => finish(event, true)}>
   <div className="bbq-slide-viewport" aria-hidden="true"><div className="bbq-slide-track" style={{ transform: `translate3d(calc(-${slide * 100}% + ${drag}px), 0, 0)`, transition: dragging || !animate ? "none" : undefined }} onTransitionEnd={finishTransition}>{slides.map((image, index) => <div className="bbq-slide-image" key={index} style={{ backgroundImage: `url('${image}')` }} />)}</div></div><div className="bbq-slide-overlay" aria-hidden="true" />
   <div className="container bbq-hero-content">
   <aside className="bbq-side" aria-label="Kategori dan layanan">
    <div className="bbq-side-categories" onMouseLeave={() => setOpen(null)} onKeyDown={event => { if (event.key === "Escape") setOpen(null); }}>
     <button className="bbq-side-heading" onClick={() => onCategory("Semua Menu")}><span className="bbq-side-heading-label"><Icon name="grid" size={18} /> Semua kategori</span><Icon name="chevron" size={17} /></button>
     {menu.map(({ label, category, icon, ids }) => <div className="bbq-side-item" key={label} onMouseEnter={() => setOpen(label)}>
      <button className={`bbq-side-trigger ${open === label ? "active" : ""}`} aria-expanded={open === label} onClick={() => setOpen(open === label ? null : label)}><span><Icon name={icon} size={19} />{label}</span><Icon name="chevron" size={17} /></button>
      {open === label && <div className="bbq-side-submenu">{products.filter(product => ids ? ids.includes(product.id) : product.category === category).map(product => <button key={product.id} onClick={() => { setOpen(null); onSelect(product); }}>{product.name}</button>)}<button className="bbq-side-all" onClick={() => { setOpen(null); onCategory(category); }}>Lihat semua {label}</button></div>}
     </div>)}
    </div>
    <div className="bbq-side-service"><span>HOME SERVICE</span><h2>BBQ seru<br />di tempatmu</h2><p>Siapkan momen kumpul, kami bantu siapkan kebutuhan BBQ-nya.</p><button onClick={onReservation}>Mulai reservasi</button></div>

   </aside>
   <div className="bbq-hero-copy"><span className="bbq-hero-eyebrow">BBQ & Suki Home Service</span><h1 id="bbq-hero-title">Momen Kumpul<br />Makin Istimewa</h1><p>Nikmati BBQ dan suki bersama orang tersayang. Kami siapkan bahan dan perlengkapannya untuk momen serumu.</p><div className="bbq-quick-actions"><button onClick={onReservation}>Mulai reservasi</button><a href="https://wa.me/6289680801087" target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} /> Hubungi kami</a></div></div>
  </div>
   <button className="bbq-slide-arrow bbq-slide-prev" aria-label="Gambar sebelumnya" onClick={() => move(-1)}><Icon name="chevron" size={18} /></button><button className="bbq-slide-arrow bbq-slide-next" aria-label="Gambar berikutnya" onClick={() => move(1)}><Icon name="chevron" size={18} /></button><div className="bbq-slide-dots" aria-label="Pilih gambar hero">{images.map((_, index) => <button key={index} aria-label={`Tampilkan gambar ${index + 1}`} aria-pressed={activeSlide === index} onClick={() => { setAnimate(true); setSlide(index + 1); }} />)}</div>
  </div>
  <div className="bbq-hero-bottom"><div className="container bbq-hero-bottom-inner"><div className="bbq-hero-benefits"><div><strong>BBQ &<br />Suki</strong><span>Pilihan untuk<br />dinikmati bersama</span></div><div><strong>Alat<br />lengkap</strong><span>Praktis untuk<br />acara di rumah</span></div><div><strong>Home<br />service</strong><span>Siap melayani<br />Purwakarta</span></div></div></div></div>
 </section>;
}
