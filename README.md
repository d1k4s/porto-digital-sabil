# Satrya Sabil Wicaksono — Digital Portfolio

Website portofolio digital untuk **Satrya Sabil Wicaksono**, seorang **DIT (Digital Imaging Technician) & Video Editor** dengan pengalaman 2+ tahun di bidang *Post-Production* — mencakup Film Fiksi, Video Klip Musik, Iklan Layanan Masyarakat (ILM), dan Konten Sosial Media.

---

## Ringkasan untuk HRD & Recruiter

Website ini dirancang sebagai etalase karya profesional yang interaktif dan mudah ditelusuri:

- **Profil & Latar Belakang (`index.html`)**: Memuat ringkasan pengalaman, keahlian pascaproduksi, serta daftar klien dan kolaborator (antara lain **KPU Provinsi Jawa Tengah**, **NdarBoy Genk**, **Universitas Jember**, **Universitas Negeri Malang**, **Hompimpa Sinema Nusantara**, dan lainnya).
- **Penghargaan**: Menampilkan pencapaian di **Lawang Sewu Short Film Festival (LSSFF) 2025** (*Film Pilihan Juri Kategori Mahasiswa* & *Skenario Terbaik Kategori Mahasiswa*).
- **11 Studi Kasus Proyek (`project-01.html` – `project-11.html`)**: Setiap proyek dilengkapi deskripsi peran produksi (*Assistant Editor*, *DIT*, *Editor On Loc*, *Offline/Online Editor*), tahun, klien, galeri visual, serta pemutar video/teaser terintegrasi.
- **Mode Tampilan Ganda**: Pengunjung dapat beralih antara mode **Editorial** (bercerita) dan **Grid** (ringkas).
- **Kontak & Konsultasi Cepat**: Tombol *Get In Touch* dan formulir konsultasi proyek yang otomatis memformat detail kebutuhan klien ke WhatsApp.

---

## Arsitektur & Tech Stack (Untuk Developer)

Proyek ini dibangun dengan pendekatan **zero-dependency static web** agar ringan, cepat dimuat, dan mudah di-deploy:

- **Frontend**: Static HTML5, CSS3 modular (`assets/main.css`, `assets/site.css`, `assets/fonts/fonts.css`), dan Vanilla JavaScript (`assets/nav.js`).
- **Environment-Based Link Injection**:
  - Seluruh kontak pribadi dan tautan eksternal tidak di-hardcode di dalam file HTML/JS publik, melainkan dikelola melalui `.env` (lokal) atau Environment Variables (Vercel).
  - `build-env.mjs` (Node.js native `fs`/`path`) membaca `.env` / `process.env` dan menghasilkan `assets/links.js` (di-ignore oleh Git) yang kemudian di-hydrate ke DOM oleh `assets/nav.js`.
- **Local Development Server**: `serve-local.mjs` — HTTP server berbasis `node:http` dengan dukungan *clean URLs* (otomatis me-resolve `/project-01` → `project-01.html`) dan auto-generate `assets/links.js` saat startup.
- **Deployment**: Dikonfigurasi untuk **Vercel** melalui `vercel.json` (`cleanUrls: true`, `trailingSlash: false`, `buildCommand: "node build-env.mjs"`).

---

## Struktur Direktori

```text
porto-digital/
├── index.html              # Halaman utama (Hero, About, Works, Klien, Inquiry Form)
├── courses.html            # Halaman katalog/informasi kelas
├── project-01.html .. 11   # 11 halaman detail studi kasus proyek
├── assets/
│   ├── main.css            # Stylesheet utama
│   ├── site.css            # Stylesheet layout, grid, editorial, & modal
│   ├── nav.js              # Navigasi scroll, inquiry form WA, & hidrasi link .env
│   ├── links.js            # (Auto-generated, tidak di-commit) Konfigurasi link runtime
│   ├── fonts/              # Webfonts lokal
│   ├── images/             # Aset gambar proyek & thumbnail
│   ├── logo/               # Logo brand
│   └── portrait/           # Aset portrait untuk kartu proyek
├── build-env.mjs           # Generator assets/links.js dari .env / process.env
├── serve-local.mjs         # Server lokal untuk development & preview
├── vercel.json             # Konfigurasi routing & build Vercel
├── .env.example            # Template environment variables
└── .gitignore              # Mengecualikan .env, assets/links.js, dll.
```

---

## Cara Menjalankan Secara Lokal

**Prasyarat**: Node.js (v18+ direkomendasikan). Tidak perlu `npm install`.

1. **Salin template environment**:
   ```bash
   cp .env.example .env
   ```
2. **Isi variabel kontak dan link proyek** di dalam `.env`.
3. **Jalankan server lokal** (otomatis menjalankan `build-env.mjs` lalu menyalakan server):
   ```bash
   node serve-local.mjs
   ```
4. Buka browser dan akses:
   ```text
   http://127.0.0.1:8099/
   ```

---

## Deployment (Vercel)

1. Hubungkan repository ini ke Vercel.
2. Tambahkan seluruh key dari `.env.example` ke **Project Settings → Environment Variables** di dashboard Vercel.
3. Vercel akan otomatis menjalankan `node build-env.mjs` sesuai `vercel.json` dan menyajikan seluruh halaman dengan *clean URLs*.

---

## Keamanan & Privasi Repository

- File `.env` dan `assets/links.js` dikecualikan melalui `.gitignore` sehingga kontak pribadi dan tautan eksternal sensitif tidak pernah tersimpan di repository publik.
- Riwayat commit Git telah diaudit dan dibersihkan sebelum repository dipublikasikan.
