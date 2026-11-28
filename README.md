# Gogiggrill — BBQ & Suki Home Service

Website katalog dan reservasi BBQ dan suki Gogiggrill untuk area Purwakarta. Dibangun menggunakan Next.js, React, dan TypeScript. Domain yang direncanakan: `https://grill.nusakaryadigital.com`.

## Menjalankan secara lokal

Node.js 20.9 atau lebih baru diperlukan.

```bash
cd package
npm ci
npm run dev
```

Buka alamat Local yang ditampilkan terminal. Untuk produksi, jalankan `npm run build` kemudian server standalone Next.js, atau gunakan Docker Compose di bawah.

## Deployment Docker

Pada server yang sudah memiliki Docker dan reverse proxy:

```bash
git clone https://github.com/YudaGuntoro/food-reservation.git
cd food-reservation
cp .env.example .env
# Periksa dan sesuaikan nilai di .env
docker compose up -d --build
docker compose ps
```

Secara default aplikasi hanya dibuka pada `127.0.0.1:3102`; arahkan reverse proxy domain `grill.nusakaryadigital.com` ke port tersebut, lalu siapkan DNS dan sertifikat HTTPS. Ubah `GRILL_PORT` bila port sudah digunakan. Mengubah konfigurasi di repository tidak otomatis membuat DNS atau melakukan deployment.

Nomor WhatsApp dan akun Instagram dikonfigurasi melalui `NEXT_PUBLIC_STORE_*` saat build. Rebuild setelah mengubahnya. Midtrans tersedia hanya sebagai simulasi sandbox dan memerlukan `MIDTRANS_SERVER_KEY` sandbox pada runtime; kosongkan jika tidak digunakan. Jangan commit rahasia atau file `.env`.

## Catatan konten dan pesanan

Harga, isi paket, dan sebagian foto merupakan contoh atau ilustrasi AI; verifikasi dan ganti dengan data serta foto Gogiggrill sebelum digunakan untuk transaksi. Keranjang disimpan di browser. Ringkasan pesanan beserta tanggal dan jam pengiriman disiapkan untuk dikirim melalui WhatsApp dan belum otomatis tersimpan atau terkonfirmasi di server. Ongkir dan ketersediaan dikonfirmasi oleh admin.

Template asal FoodStore digunakan sebagai fondasi; lisensi template disertakan di `LICENSE.txt`.
