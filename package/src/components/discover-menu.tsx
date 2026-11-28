"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Icon, { type IconName } from "./icon";
import { categories, products, rupiah, type Category, type Product } from "@/lib/catalog";
const icons: Record<Category, IconName> = { "Semua Menu": "grid", "Paket BBQ": "grill", "Paket Suki": "bowl", "Daging & Seafood": "meat", "Perlengkapan": "tools" };
export default function DiscoverMenu({ onSelect }: { onSelect: (product: Product) => void }) {
 const [active, setActive] = useState<Category>("Semua Menu");
 const [page, setPage] = useState(1);
 const [pageSize, setPageSize] = useState(9);
 useEffect(() => {
  const update = () => { setPageSize(window.innerWidth <= 600 ? 3 : window.innerWidth <= 900 ? 6 : 9); setPage(1); };
  update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update);
 }, []);
 const shown = active === "Semua Menu" ? products : products.filter(p => p.category === active);
 const pages = Math.max(1, Math.ceil(shown.length / pageSize));
 const displayed = shown.slice((page - 1) * pageSize, page * pageSize);
 return <section className="discover-menu" aria-labelledby="discover-menu-heading"><div className="discover-menu-wrap">
  <div className="discover-menu-heading"><span>Temukan</span><h2 id="discover-menu-heading">MENU KAMI</h2><i /></div>
  <div className="discover-menu-tabs" role="tablist" aria-label="Kategori menu">{categories.map(category => <button key={category} role="tab" aria-selected={active === category} onClick={() => { setActive(category); setPage(1); }}><Icon name={icons[category]} size={29}/><span>{category}</span></button>)}</div>
  <div key={`${active}-${page}`} className="discover-menu-grid" role="tabpanel">{displayed.map((product, index) => <button className="discover-menu-item" key={product.id} style={{ animationDelay: `${index * 55}ms` }} onClick={() => onSelect(product)}><span className="discover-menu-photo"><Image src={`/images/food/${product.image}.webp`} alt="" fill sizes="100px" /></span><span className="discover-menu-info"><strong>{product.name}</strong><small>{product.serving} / {product.category}</small><b>{rupiah(product.price)}</b></span></button>)}</div>
  <div className="discover-pagination">{pages > 1 && <nav aria-label="Halaman menu"><button disabled={page === 1} onClick={() => setPage(page - 1)}>Sebelumnya</button>{Array.from({ length: pages }, (_, i) => <button key={i} aria-current={page === i + 1 ? "page" : undefined} onClick={() => setPage(i + 1)}>{i + 1}</button>)}<button disabled={page === pages} onClick={() => setPage(page + 1)}>Berikutnya</button></nav>}</div>
 </div></section>;
}
