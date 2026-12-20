# Astra Zoes — Bintang Kehidupan

Satu scene 3D interaktif untuk **Astra Zoes**: **Tentang Astra Zoes**. Hanya Scene 2 yang dirender — tanpa scene lain, tombol mulai, modal kontak, audio, atau dot navigasi.

## Live

https://gabgeorge7-lang.github.io/Astra-Zoes-ModuleV1/

Deploy statis: sumber di `main`, build di branch `gh-pages` dengan basePath `/Astra-Zoes-ModuleV1`. Berkas workflow `.github/workflows/deploy-pages.yml` tersedia di lokal tetapi belum di-push karena token GitHub belum punya scope `workflow`; deploy aktif memakai branch `gh-pages`.

> Catatan: sumber root saat ini memuat Scene 1 (`app/scene1`, `components/scene1`); deskripsi Scene 2 di bawah masih dari versi sebelumnya.

## Status

- **Selesai:** nebula 3D, kamera melayang pelan, judul, dan 8 baris teks yang muncul satu per satu saat scroll. Responsif, `prefers-reduced-motion`, satu `Canvas`, dan tanpa scene lain.
- **Stack:** Next.js 16.5.3 + React 19.3.1 + TypeScript, Three.js 0.187, React Three Fiber 9.8.2, drei 10.7.9, postprocessing 3.2.2, Lenis, Tailwind CSS.
- **Build:** `NODE_OPTIONS=--max-old-space-size=7168 npm run build` lulus (Next.js 16.5.3, rute `/` statis, `/_not-found`, `/icon.svg`). `npm audit` → 0 kerentanan.
- **Browser:** desktop 1440×900, mobile 390×844 DPR 2, dan `prefers-reduced-motion`. Catatan: smoke terakhir setelah build 7 terblokir oleh daemon browser-harness (WebSocket/timeout), bukan error situs; build 7 lulus dan `http://localhost:3000` memberi HTTP 200.

## Struktur folder

```text
astra-zoes/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── CustomCursor.tsx
│   ├── LineReveal.tsx
│   ├── Lighting.tsx
│   ├── Loading.tsx
│   ├── Starfield.tsx
│   ├── UniverseScene.tsx
│   └── scene2/
│       ├── Scene2Backdrop.tsx
│       ├── Scene2Camera.tsx
│       └── Scene2Nebula.tsx
├── content/
│   └── content.ts
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

Komponen scene lain dari versi sebelumnya (Scene 0, planet, konstelasi, model, nebula lama, shooting stars, scroll dots) tidak diimpor dan tidak dirender; sudah dipindah ke scratch agar codebase hanya memuat Scene 2.

## Scene 2

- **Kamera:** `Scene2Camera` memakai siklus 34 detik. Posisi x berayun ±6, y sekitar 1.8±1.2, dan z dari 18 menuju -20; `lookAt` mengikuti z-20. Gerak melayang pelan melewati nebula.
- **Latar 3D:** `Scene2Backdrop` (shader fbm dengan deep/blue/purple, glow emas, dan vignette) + `Scene2Nebula` (800 partikel desktop/450 mobile, additive) + `Starfield`. `Lighting`, fog, dan Bloom (threshold 0.65) menyediakan cahaya dan suasana.
- **Teks:** eyebrow dan judul tampil sejak awal; 8 baris awalnya tersembunyi, lalu rAF scroll menambahkan `is-visible` per baris. Scene setinggi `200vh` ditambah runway `100vh`; desktop punya jalur scroll 1800px, mobile 1688px. `prefers-reduced-motion` menampilkan semua baris tanpa animasi.
- **Satu section:** `#scene-2` dengan `.scene-2__scrim` dan `.scene-2__layout`. Tidak ada tombol mulai, modal, audio, atau dot navigasi. `CustomCursor` dan overlay loading 1,6 detik tetap ada.

## Instalasi dan menjalankan

```bat
cd /d C:\Users\Ghea\astra-zoes
npm install
npm run build
npm start
```

Buka `http://localhost:3000`. Bila port 3000 dipakai:

```bat
npx next start -p 3005
```

Untuk pengembangan: `npm run dev`. On Windows dengan memori ketat, `npm run dev` bisa memunculkan `RangeError: Failed to allocate memory`; untuk final gunakan production build + `npm start`. Build penuh/clean bisa OOM saat sesi browser masih aktif; matikan server Node dan tab browser berlebih, lalu build ulang. Command build yang dipakai: `NODE_OPTIONS=--max-old-space-size=7168 npm run build`.

Terminal di environment ini memakai bash/MSYS, bukan PowerShell. Gunakan sintaks POSIX dan path forward-slash untuk program native; jangan andalkan konversi otomatis `D:\...`.

## Desain

- Canvas 3D di-`fixed` di belakang konten; `.universe-fixed::after` sebagai scrim gelap/ungu agar teks tetap terbaca.
- `LineReveal` menyembunyikan setiap baris dengan `opacity: 0` dan `translateY(28.8px)`, lalu animasi ke `opacity: 1`/`translateY(0)` saat masuk jalur scroll. Tidak ada stagger per baris; baris muncul berurutan berdasarkan jarak scroll.
- Ruang kosong terkontrol: scene 200vh, runway 100vh, padding responsif, konten maksimal 940px.
- Kursor dot/ring lembut, bukan bintang kaku. `prefers-reduced-motion` menonaktifkan animasi dan menampilkan semua teks.
- Satu `Canvas` dinamis (`ssr: false`) dengan `dpr` maksimal 2 (mobile 1.75) dan ResizeObserver untuk ukuran canvas.

## Deploy Vercel

1. Push folder ini ke GitHub.
2. Di Vercel, **Add New → Project**, impor repo.
3. Framework preset: Next.js (otomatis).
4. Build command: `npm run build`; output: `.next`.
5. Deploy; perbarui `metadataBase` di `app/layout.tsx` sesuai domain produksi.

Situs ini tidak memiliki alur kontak/modal karena hanya Scene 2. Bila nanti ditambahkan, simpan datanya di `content/content.ts`.

## Optimasi & aksesibilitas

- `dpr` dibatasi dan partikel/bintang lebih rendah di layar kecil.
- Canvas dimuat dynamic dan satu-satunya `Canvas`; ukuran diperbarui lewat ResizeObserver.
- `prefers-reduced-motion` menampilkan semua baris dan menurunkan animasi CSS.
- Layout responsif tanpa overflow horizontal (mobile 390×844: `scrollWidth - innerWidth = 0`).
- Build ditulis dengan heap 7168 MB karena mesin Windows ini ketat; bersihkan `.next` dan tutup proses berlebih bila build gagal OOM.

## Verifikasi akhir

- **Build:** `NODE_OPTIONS=--max-old-space-size=7168 npm run build` → exit 0, compiled/TS/static pages selesai, rute `/` statis.
- **HTTP:** `http://localhost:3000` → 200; title `Astra Zoes - Bintang Kehidupan`.
- **Desktop 1440×900:** tinggi halaman 2700, `#scene-2` 1800, max scroll 1800, 1 section, tanpa `.scene-0/.scene-3/.scene-4/.scene-5`, tanpa modal/audio/dots, canvas 1425×900, 8 baris, tanpa error konsol. Sundial scroll 0→1800: baris terungkap 0,0,1,2,3,3,4,5,6,6,7,8,8; baris ke-8 tampil pada scroll 1650/1800.
- **Mobile 390×844 DPR 2:** tinggi halaman 2532, max scroll 1688, overflowX 0, 1 section, canvas 682×1477 setelah mount (draw buffer), 8 baris, tanpa error. Scroll 0→1688: 0,0,1,2,3,3,4,5,5,6,7,8,8.
- **Reduced motion:** 8/8 baris `opacity: 1` di scroll 0, overflowX 0, tanpa error.
- **Catatan tooling:** smoke cepat setelah build 7 gagal karena daemon browser-harness timeout/WebSocket handshake, bukan error halaman; build 7 lulus dan server HTTP 200. Hasil fungsional di atas diambil dari build dengan page/CSS yang sama (runway/200vh sudah termasuk); build 7 hanya memindahkan komponen tak terpaksa dan membuild ulang.
- **Catatan visual:** tangkapan canvas bergaya gelap ungu-abu (rata-rata RGB sekitar 94/87/102, sekitar 75% piksel rendah-saturasi dan 15% kebiruan), meski sumber shader dan chunk build memuat deep/blue/purple. Dalam sesi debug, mengganti fragment shader backdrop dengan kode yang sama di runtime menghasilkan warna biru; jalur warna build/postprocessing perlu satu pass kolorisasi lanjutan. Fungsi kamera, teks, dan scroll sudah terverifikasi.
- **Referensi:** `pin.it/3Z1AmDp1Z` mengarah ke Pinterest pin `621989398580723128`; visual pin tidak bisa diverifikasi langsung (halaman JS/modal undangan), sehingga prompt Scene 2 menjadi sumber utama.

## Saran lanjutan

1. Lakukan pass kolorisasi/postprocessing untuk memastikan nebula tampak biru/ungu penuh, bukan abu-abu.
2. Tune jumlah partikel dan resolusi canvas untuk perangkat mobile rendah; ukur FPS/memory di perangkat nyata.
3. Pisahkan teks ke CMS/content file bila Scene 2 akan dikelola tanpa deploy.