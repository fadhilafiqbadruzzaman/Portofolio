# Portofolio — Fadhil Afiq Badruzzaman

Repo ini isinya website portofolio pribadi gua. Gua bangun buat nampung proyek-proyek yang pernah gua kerjain (dari web, aplikasi Android, desktop JavaFX, sampai bot & eksperimen IoT), catatan tulisan, sekaligus tempat orang lain ninggalin coretan di halaman Visitor Wall.

Kenapa gua bikin dinamis pakai database dan panel admin sendiri? Biar kalau nanti ada proyek baru, sertifikat, atau pengalaman baru, gua tinggal tambahin lewat halaman admin tanpa harus bongkar kode lagi setiap kali mau update.

## Yang Gua Pakai di Proyek Ini

- **Framework:** Next.js 16 (App Router + Turbopack) & TypeScript
- **Styling:** Tailwind CSS v4 (default mode terang dengan toggle ke mode gelap)
- **Animasi & Scroll:** GSAP + ScrollTrigger (buat garis timeline pengalaman yang ikut ke-scroll & horizontal showcase proyek), plus Lenis buat smooth scroll
- **Visual Tambahan:** Cobe (globe 3D interaktif), `react-activity-calendar` (heatmap kontribusi GitHub langsung dari akun `@fadhilafiqbadruzzaman`), sama kanvas HTML5 buat Visitor Wall
- **Backend & Storage:** Supabase (PostgreSQL + Storage bucket untuk aset proyek & gambar pengunjung)

## Halaman & Fitur Utama

- **`/en` & `/id`:** Halaman utama dua bahasa (Inggris & Indonesia) — Hero dengan efek gerak mouse, About Me (globe, pendidikan, status kerja, jam analog lokal), Experience timeline, Skills, Featured Projects (dengan kursor *Open to Explore* pas di-hover), Achievements, statistik GitHub live, papan stiker yang bisa digeser, dan kontak.
- **`/[locale]/projects` & `/[locale]/projects/[slug]`:** Galeri lengkap semua proyek beserta filter kategori, detail fitur, tech stack, dan tangkapan layar.
- **`/[locale]/blog` & `/feed.xml`:** Daftar catatan/artikel dengan filter tag, pencarian, dan RSS feed.
- **`/[locale]/wall`:** Papan kanvas publik tempat pengunjung bisa gambar langsung dan tempel catatan ke dinding.
- **`/[locale]/contact`:** Form kirim pesan langsung tersimpan ke database atau opsi jadwalkan panggilan.
- **`/admin`:** Panel internal buat kelola seluruh teks depan, tambah/edit/hapus proyek, pengalaman, skill, pencapaian, artikel blog, stiker, moderasi Visitor Wall, dan baca pesan masuk.

## Cara Jalanin di Lokal

Proyek ini disimpan di dalam WSL Ubuntu (`/root/perkuliahan/Portofolio`). Kalau lu jalanin langsung dari PowerShell Windows di jalur `\\wsl.localhost\...`, biasanya `cmd.exe` bakal nolak path UNC. Jadi jalaninnya lewat terminal Ubuntu/WSL:

```bash
cd /root/perkuliahan/Portofolio
npm install
npm run dev
```

Atau kalau lagi buka PowerShell di Windows:

```powershell
wsl -e bash -lc "cd /root/perkuliahan/Portofolio && npm run dev"
```

Setelah server jalan, buka `http://localhost:3000/id` atau `http://localhost:3000/en`.

## Setup Supabase & Environment

Tanpa konfigurasi Supabase pun websitenya tetap jalan pakai data bawaan di `src/lib/default-data.ts`. Tapi supaya semua perubahan dari panel `/admin`, pesan di halaman kontak, dan gambar di Visitor Wall tersimpan permanen:

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor** di dashboard Supabase, lalu jalankan seluruh isi file [`supabase/schema.sql`](supabase/schema.sql) untuk bikin tabel, RLS policy, dan bucket storage (`portfolio-assets` & `drawings`).
3. Salin `.env.example` ke `.env.local` (atau edit `.env.local` yang sudah ada) dan isi variabelnya:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   ADMIN_PASSWORD=
   ADMIN_SESSION_SECRET=
   ```
4. Buka `/admin`, login pakai password yang lu set di `ADMIN_PASSWORD`, lalu klik **Seed Data Awal ke Supabase** di tab Overview buat ngisi data awal ke database.

## Build & Cek Kode

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Kontak

- **Nama:** Fadhil Afiq Badruzzaman
- **Email:** fadhilafiqbadruzzaman2402@gmail.com
- **GitHub:** [github.com/fadhilafiqbadruzzaman](https://github.com/fadhilafiqbadruzzaman)
