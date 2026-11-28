"use client";
import Image from "next/image";
import { products, rupiah, type Product } from "@/lib/catalog";

const featuredIds = ["box-ayam", "box-keluarga", "tumpeng-spesial", "tumpeng-acara"];
export default function FeaturedMenu({ onSelect, onAdd }: { onSelect: (product: Product) => void; onAdd: (product: Product) => void }) {
 const featured = featuredIds.flatMap(id => products.find(product => product.id === id) ?? []);
 return <section className="featured-menu package-selection" id="menu-unggulan" aria-labelledby="package-heading"><div className="container">
  <div className="package-heading"><div><span className="package-kicker">UNTUK MOMEN BERSAMA</span><h2 id="package-heading">Paket pilihan</h2></div><a href="#menu" className="package-all">Lihat semua produk</a></div>
  <div className="package-grid">{featured.map(product => <article className="package-card" key={product.id}>
    <button className="package-photo" onClick={() => onSelect(product)} aria-label={`Lihat detail ${product.name}`}><Image src={`/images/food/${product.image}.webp`} alt={product.name} fill sizes="(max-width: 600px) 50vw, (max-width: 900px) 40vw, 300px" /></button>
    <div className="package-body"><span className="package-category">{product.category}</span><h3><button onClick={() => onSelect(product)}>{product.name}</button></h3><p>{product.serving}</p><strong>{rupiah(product.price)}</strong><button className="package-add" onClick={() => onAdd(product)}>Tambah ke keranjang</button></div>
   </article>)}</div><p className="package-note">Harga dan isi paket merupakan contoh; konfirmasi ketersediaan saat memesan.</p>
 </div></section>;
}
