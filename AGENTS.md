---
description: Aturan sinkronisasi otomatis portofolio Lumora dari repositori GitHub (public & private), pengambilan screenshot web, dan kurasi gambar 1 tema.
---

# Aturan Sinkronisasi Portofolio Lumora

Aturan ini berlaku permanen di workspace `lumora` setiap kali ada proyek baru, pembaruan proyek di GitHub (`mizhuhara`), atau saat user meminta update portofolio.

## 1. Sumber Proyek (GitHub Public & Private)
- Periksa daftar repositori GitHub user (`mizhuhara`), baik **public** maupun **private** (gunakan `gh repo list` / GitHub CLI yang sudah login atau akses terautentikasi yang tersedia di mesin).
- Bandingkan dengan daftar proyek yang sudah ada di `lib/content.ts` (`portfolioFolders`).
- Jika ada proyek baru atau pembaruan signifikan (fitur baru, redesign, rilis baru), tambahkan atau perbarui entri portofolionya secara langsung.

## 2. Kategori Portofolio
Kelompokkan setiap proyek ke folder yang paling sesuai di `portfolioFolders` (`lib/content.ts`):
- **Landing Page**: halaman promosi, peluncuran produk, katalog fokus konversi.
- **Company Profile**: situs profil perusahaan, brand house, portal institusi.
- **Web App**: aplikasi web, dashboard, LMS, sistem operasional, atau SaaS.

## 3. Pengambilan Screenshot & Aset Visual
- **Prioritas 1 — Screenshot Web Asli**: Jika proyek memiliki URL live/deploy (atau dapat dijalankan lokal), ambil screenshot tampilan web aslinya menggunakan browser tool, lalu simpan ke `public/images/<slug-proyek>.png`.
- **Prioritas 2 — Aset Visual 1 Tema**: Jika proyek belum memiliki URL live, bersifat private tanpa preview, atau membutuhkan gambar pendukung, agen diperbolehkan mengambil/mencari atau membuat gambar pendukung yang **1 tema** dengan proyek dan tetap selaras dengan identitas visual Lumora (`#F8F7F4`, `#0D0E12`, `#2563EB`), lalu menyimpannya di `public/images/`.
- Pastikan tidak ada gambar buram, terpotong tidak rapi, atau melanggar rasio kartu.

## 4. Format Data Studi Kasus (`lib/content.ts`)
Setiap proyek yang ditambahkan wajib ditulis dalam bahasa Indonesia yang ringkas, realistis, dan profesional dengan field lengkap:
- `id`, `title`, `client`, `year`, `image`
- `problem` (masalah klien yang diselesaikan)
- `solution` (solusi desain & teknis yang dibangun)
- `result` (dampak/hasil terukur)
- `techStack` (stack nyata yang dipakai di repo)
- `liveUrl` (URL live atau link repo GitHub; untuk repo private, cantumkan URL live jika ada atau link profil/demo tanpa membocorkan rahasia/credential)

## 5. Verifikasi Wajib
Setelah memperbarui portofolio dan aset gambar:
1. Jalankan `npm run typecheck`
2. Jalankan `npm run lint`
3. Jalankan `npm run build`
Pastikan semuanya lulus tanpa error sebelum melaporkan selesai.
