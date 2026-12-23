export const SELECT_SERVICE_EVENT = "lumora:select-service";

export const site = {
  name: "Lumora",
  handle: "@lumorafolio",
  instagram: "https://instagram.com/lumorafolio",
  tagline: "Ideas made digital. Built with creativity. ✦",
  email: "lumorafolio@gmail.com",
  whatsapp: "6281200000000",
  location: "Jakarta, Indonesia",
  status: "Slot Q1 2027 Terbuka",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Layanan", href: "#layanan" },
  { label: "Portofolio", href: "#portofolio" },
  { label: "Tentang", href: "#tentang" },
  { label: "Kontak", href: "#kontak" },
];

export const painPoints = [
  "Calon klien kabur karena tidak menemukan harga atau layanan jelas",
  "Admin kewalahan membalas pertanyaan dasar yang sama setiap hari",
  "Brand terlihat kurang meyakinkan dibanding kompetitor yang sudah punya web rapi",
];

export type BentoService = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  deliverables: string[];
  selectValue: string;
};

export const bentoServices: BentoService[] = [
  {
    id: "landing-page",
    number: "01",
    title: "Landing Page Konversi Tinggi",
    subtitle: "Dirancang khusus untuk mengubah klik iklan & organik jadi leads.",
    description:
      "Struktur copywriting persuasif, hierarki visual tajam, kecepatan muat instan, dan CTA terukur agar setiap pengunjung langsung paham nilai produkmu.",
    metrics: "7–10 hari kerja",
    deliverables: ["Copywriting & Funnel", "UI/UX Responsif", "Integrasi WhatsApp & Pixel"],
    selectValue: "Landing Page",
  },
  {
    id: "company-profile",
    number: "02",
    title: "Company Profile Profesional",
    subtitle: "Wajah digital berkelas yang langsung membangun kepercayaan klien B2B & B2C.",
    description:
      "Hadirkan profil perusahaan, layanan, portofolio, dan kredibilitas tim secara terstruktur, rapi, serta mudah dikelola sendiri tanpa ribet.",
    metrics: "10–14 hari kerja",
    deliverables: ["Desain Eksklusif", "Multi-halaman & CMS", "Optimasi SEO Dasar"],
    selectValue: "Company Profile",
  },
  {
    id: "custom-web-app",
    number: "03",
    title: "Custom Web App & Sistem",
    subtitle: "Aplikasi web kustom untuk dashboard operasional, booking, hingga SaaS.",
    description:
      "Kami ubah alur kerja kompleks menjadi antarmuka web modern yang cepat, aman, dan skalabel menggunakan arsitektur frontend & backend modern.",
    metrics: "Estimasi sesuai scope",
    deliverables: ["User Flow & Prototype", "Full-Stack Development", "Deploy & Dokumentasi"],
    selectValue: "Web App / Sistem",
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  client: string;
  year: string;
  image: string;
  problem: string;
  solution: string;
  result: string;
  techStack: string[];
  liveUrl: string;
  accent: string;
};

export type PortfolioFolder = {
  id: string;
  category: string;
  tagline: string;
  countLabel: string;
  projects: CaseStudy[];
};

export const portfolioFolders: PortfolioFolder[] = [
  {
    id: "landing-page",
    category: "Landing Page",
    tagline: "Fokus konversi, storytelling tajam, dan CTA cepat.",
    countLabel: "04 Proyek",
    projects: [
      {
        id: "undangan-digital-pawiwahan",
        title: "Undangan Digital Pawiwahan Bali",
        client: "Katalog Produk Digital Lumora",
        year: "2026",
        image: "/images/undangan-digital.jpg",
        problem:
          "Calon pengantin sering kesulitan membandingkan desain, fitur, dan harga paket undangan digital adat Bali secara cepat sebelum memesan.",
        solution:
          "Membangun katalog landing page ringan dengan 4 tipe tema berjenjang (Rp 69rb–Rp 269rb), pratinjau undangan interaktif langsung di browser, dan pemesanan cepat ke WhatsApp.",
        result: "Calon klien bisa langsung pratinjau 4 tema & pesan paket dalam satu alur tanpa antre chat",
        techStack: ["HTML5", "CSS3", "JavaScript ES6", "Vercel"],
        liveUrl: "https://undangan-digital-teal-gamma.vercel.app",
        accent: "#2563EB",
      },
      {
        id: "foodrescue-landing",
        title: "FoodRescue — Save Food",
        client: "Platform Surplus Makanan UMKM",
        year: "2026",
        image: "/images/foodrescue-web.jpg",
        problem:
          "Restoran, bakery, dan UMKM kuliner sering membuang makanan layak konsumsi di akhir hari karena belum ada kanal promosi cepat untuk harga diskon pickup.",
        solution:
          "Membangun platform pickup-first lintas web & mobile dengan pratinjau peta lokasi, pembayaran Midtrans Snap, barcode pickup, dan alur reservasi instan.",
        result: "Mempercepat perputaran stok harian mitra kuliner & menekan food waste",
        techStack: ["Flutter", "Dart", "Laravel 13", "Midtrans Snap", "Tailwind CSS"],
        liveUrl: "https://github.com/mizhuhara/FoodRescue",
        accent: "#2563EB",
      },
      {
        id: "abon-pindang",
        title: "Abon Pindang Original",
        client: "UMKM Kuliner Nusantara",
        year: "2025",
        image: "/images/abon-original.png",
        problem:
          "Penjualan sebelumnya hanya mengandalkan chat manual tanpa halaman katalog jelas, sehingga tingkat repeat order dan reseller stagnan.",
        solution:
          "Membangun landing page produk berfokus visual kemasan autentik, detail varian rasa, dan tombol pemesanan langsung ke WhatsApp.",
        result: "Alur order pelanggan & reseller jauh lebih cepat tanpa tanya berulang",
        techStack: ["HTML5", "CSS3", "Responsive UI"],
        liveUrl: "https://github.com/mizhuhara/Abon-pindang",
        accent: "#1E40AF",
      },
      {
        id: "karya-lokal",
        title: "Karya Lokal Ceramics",
        client: "Studio Kerajinan Lokal",
        year: "2026",
        image: "/images/karyalokal-clay.jpg",
        problem:
          "Produk kerajinan lokal terlihat biasa saja di marketplace umum dan membutuhkan etalase eksklusif untuk menjangkau segmen interior & B2B.",
        solution:
          "Merancang editorial landing page & katalog kerajinan bernuansa galeri dengan fotografi bersih, cerita perajin, dan alur inquiry kustom.",
        result: "Meningkatkan citra premium brand & permintaan katalog B2B",
        techStack: ["Laravel", "Livewire", "Tailwind CSS"],
        liveUrl: "https://github.com/mizhuhara/KaryaLokal",
        accent: "#3B82F6",
      },
    ],
  },
  {
    id: "company-profile",
    category: "Company Profile",
    tagline: "Kredibilitas korporat & identitas brand berkelas.",
    countLabel: "03 Proyek",
    projects: [
      {
        id: "bamtour-portal",
        title: "BAMTOUR Travel & Ops",
        client: "Biro Perjalanan & Tur (Private)",
        year: "2026",
        image: "/images/bamtour-portal.jpg",
        problem:
          "Pengelolaan paket tur, database harga vendor (hotel, bundling, fast boat, transport), quotation, service voucher, dan deposit invoice masih tersebar di dokumen terpisah.",
        solution:
          "Membangun portal profil & sistem operasional responsif hingga 320px mencakup booking, kalender tur, Price Database bundling multi-foto (tipe kamar & kendaraan), service voucher, kompresi gambar quotation, multi-currency, dan deposit invoice Excel.",
        result: "Satu portal terpadu dari katalog harga vendor hingga service voucher & operasional keuangan tur",
        techStack: ["Laravel 13", "Tailwind CSS", "esbuild", "PHP 8.3"],
        liveUrl: "https://github.com/mizhuhara",
        accent: "#2563EB",
      },
      {
        id: "indotech-profile",
        title: "ITHUB — IndoTech Ecosystem",
        client: "Ekosistem IT Indonesia",
        year: "2026",
        image: "/images/ithub-home.png",
        problem:
          "Institusi pendidikan, perusahaan teknologi, dan talenta IT kesulitan menemukan informasi kampus, lowongan, magang, dan beasiswa dalam satu tempat.",
        solution:
          "Mendesain portal company profile & direktori ekosistem IT dengan pencarian terpusat, kartu peluang terkurasi, dan navigasi sangat bersih.",
        result: "Memudahkan eksplorasi peluang karier & pendidikan IT dalam satu gerbang",
        techStack: ["Laravel Blade", "Tailwind CSS", "PHP 8.3"],
        liveUrl: "https://github.com/mizhuhara/ITHUB",
        accent: "#1D4ED8",
      },
      {
        id: "ekelas-profile",
        title: "EKELAS Learning Portal",
        client: "Platform Edukasi Pemrograman",
        year: "2025",
        image: "/images/ekelas-platform.png",
        problem:
          "Calon peserta belajar coding membutuhkan gambaran jelas mengenai silabus, metode belajar, dan alur kelas sebelum mendaftar.",
        solution:
          "Menyusun portal profil & halaman pengenalan platform kelas online dengan visual interaktif, struktur materi rapi, dan alur pendaftaran ringkas.",
        result: "Meningkatkan kejelasan informasi kelas bagi calon peserta baru",
        techStack: ["PHP", "HTML5", "CSS3"],
        liveUrl: "https://github.com/mizhuhara/EKELAS",
        accent: "#2563EB",
      },
    ],
  },
  {
    id: "web-app",
    category: "Web App",
    tagline: "Dashboard, peta GIS, AI vision, dan sistem operasional skalabel.",
    countLabel: "05 Proyek",
    projects: [
      {
        id: "bali-green-map",
        title: "Bali Green Map",
        client: "Platform GIS Lingkungan Bali",
        year: "2026",
        image: "/images/bali-green-map.jpg",
        problem:
          "Informasi lokasi fasilitas ramah lingkungan, bank sampah, dan titik daur ulang di seluruh kabupaten/kota Bali belum terpusat dan sulit dijelajahi publik secara interaktif.",
        solution:
          "Membangun platform geografis split-screen berbasis MapLibre GL & PostGIS (9 kabupaten/kota, 8 kategori eco-facility), API GeoJSON, kontribusi lokasi publik dengan moderasi admin, serta panel analitik RBAC.",
        result: "Eksplorasi fasilitas hijau Bali tanpa login & alur verifikasi kontribusi warga berjalan terpusat",
        techStack: ["Rust", "React 19", "Inertia.js", "MapLibre GL", "PostGIS", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://github.com/mizhuhara/BaliGreenMap",
        accent: "#2563EB",
      },
      {
        id: "caturmc-vision",
        title: "caturMC — AI Chess Vision",
        client: "Sistem Computer Vision Real-Time",
        year: "2026",
        image: "/images/caturmc-vision.jpg",
        problem:
          "Digitalisasi posisi papan catur fisik secara real-time dari kamera sering terkendala distorsi perspektif, pencahayaan, dan klasifikasi 12 jenis bidak.",
        solution:
          "Membangun pipeline Computer Vision berbasis YOLO26s (CUDA GPU) dengan kalibrasi homografi 4-sudut, pemetaan otomatis ke grid 8×8, serta evaluasi dataset 12 kelas bidak.",
        result: "Deteksi bidak dan pemetaan koordinat papan 8×8 berjalan real-time via webcam GPU",
        techStack: ["Python", "YOLO26s", "CUDA", "OpenCV", "Homography"],
        liveUrl: "https://github.com/mizhuhara/caturMC",
        accent: "#2563EB",
      },
      {
        id: "kageyomi-platform",
        title: "KAGEYOMI Reading Platform",
        client: "Platform Manga & Manhwa",
        year: "2026",
        image: "/images/kageyomi-app.jpg",
        problem:
          "Pembaca komik digital sering terganggu antarmuka padat iklan, navigasi lambat, dan ketiadaan pelacakan riwayat baca yang nyaman.",
        solution:
          "Mengembangkan web app baca Manga, Manhwa, dan Manhua premium berdesain gelap modern dengan animasi halus, profil pengguna, dan katalog terkurasi.",
        result: "Pengalaman baca imersif 60fps setara platform hiburan modern",
        techStack: ["Laravel 13", "Alpine.js", "GSAP", "Lenis", "Swiper", "Chart.js"],
        liveUrl: "https://github.com/mizhuhara/kageyomi",
        accent: "#2563EB",
      },
      {
        id: "kazuinvent-app",
        title: "KazuInvent Management",
        client: "Sistem Inventaris & Gudang",
        year: "2026",
        image: "/images/kazuinvent-app.jpg",
        problem:
          "Pencatatan barang masuk/keluar, peminjaman aset, pengembalian, dan laporan barang rusak masih manual sehingga rawan selisih stok.",
        solution:
          "Membangun dashboard manajemen inventaris lengkap dengan modul barang, kategori, supplier, lokasi gudang, transaksi keluar-masuk, serta pelacakan peminjaman.",
        result: "Kontrol stok gudang & audit peminjaman tercatat real-time dalam satu sistem",
        techStack: ["Laravel 13", "Tailwind CSS", "Vite", "MySQL"],
        liveUrl: "https://github.com/mizhuhara/kazuinvent",
        accent: "#1E40AF",
      },
      {
        id: "foodrescue-webapp",
        title: "FoodRescue Mobile & Partner",
        client: "Web App, Mobile Flutter & API",
        year: "2026",
        image: "/images/foodrescue-web.jpg",
        problem:
          "Mitra restoran dan admin membutuhkan dashboard lintas perangkat untuk mengunggah surplus harian, memantau performa penjualan, dan memverifikasi pickup pelanggan secara cepat.",
        solution:
          "Mengembangkan aplikasi mobile Flutter untuk Super Admin & Partner lengkap dengan grafik animasi, upload foto, Midtrans Snap, pratinjau peta, dan pemindai barcode pickup berbasis REST API Laravel Sanctum.",
        result: "Verifikasi pickup barcode, pembayaran digital, dan analitik mitra berjalan real-time",
        techStack: ["Flutter", "Dart", "Laravel 13", "Laravel Sanctum", "Midtrans Snap", "MySQL"],
        liveUrl: "https://github.com/mizhuhara/FoodRescue",
        accent: "#3B82F6",
      },
    ],
  },
];

export const studioStats = [
  { label: "Fast Delivery", value: "7–14 Hari", detail: "Alur sprint terukur tanpa molor" },
  { label: "Mobile-First", value: "100%", detail: "Presisi di layar HP hingga 4K" },
  { label: "SEO Ready", value: "95+", detail: "Struktur semantik & performa cepat" },
  { label: "Direct Support", value: "< 1 Hari", detail: "Komunikasi langsung dengan tim inti" },
];

export const testimonials = [
  {
    quote:
      "Sebelum pakai web dari Lumora, admin kami kewalahan balas chat tanya detail produk. Sekarang 70% calon klien sudah paham paket dan langsung siap deal.",
    name: "Raka Pratama",
    role: "Founder, Nusantara Craft Co.",
    tag: "Landing Page",
  },
  {
    quote:
      "Desainnya bukan cuma estetik, tapi alur halamannya memang dipikirkan buat bisnis. Presentasi company profile ke klien korporat jadi jauh lebih pede.",
    name: "Nadia Kusuma",
    role: "Managing Director, Arkana Studio",
    tag: "Company Profile",
  },
  {
    quote:
      "Tim Lumora cepat tanggap dan rapi banget dari wireframe sampai deploy. Web app internal kami langsung dipakai tim tanpa butuh training panjang.",
    name: "Dimas Wibowo",
    role: "Product Lead, EduStack ID",
    tag: "Web App",
  },
  {
    quote:
      "Animasinya halus, loading super ringan di HP, dan struktur SEO-nya langsung bantu brand kami muncul di halaman pertama pencarian lokal.",
    name: "Clara Wijaya",
    role: "Brand Owner, Senja Roastery",
    tag: "Landing Page",
  },
];

export const websiteTypes = [
  "Landing Page",
  "Company Profile",
  "Web App / Sistem",
  "Redesign Website",
];

export const budgetRanges = [
  "< Rp 5 Juta",
  "Rp 5–15 Juta",
  "Rp 15–30 Juta",
  "> Rp 30 Juta",
];
