# Referensi & penerapan Scene 2

Sumber utama: `pin.it/3Z1AmDp1Z` → Pinterest pin `621989398580723128` (redirect). Metadata pin mencantumkan credit `mxnncreates` dan tema tren desain web 2026 (layout modern, antarmuka bersih). Halaman Pinterest memakai JavaScript/modal undangan, sehingga visual pin tidak dapat diverifikasi langsung. Situs mengikuti prompt Scene 2: kamera melayang melewati nebula, judul, dan teks yang muncul per baris saat scroll.

## Prinsip desain yang dipakai

- Satu scene 3D interaktif; tidak ada scene tambahan.
- Kamera melayang pelan, latar nebula/starfield, dan teks per baris saat scroll.
- Ruang kosong terkontrol, tipografi besar, dan scrim agar teks tetap terbaca di atas 3D.
- Kursor dot/ring lembut, bukan bintang kaku.
- `prefers-reduced-motion` menampilkan semua teks tanpa animasi.
- Canvas responsif/DPR, satu `Canvas`, dan dimuat dynamic (`ssr: false`).

## Catatan

- Visual pin tidak dapat diverifikasi langsung; prompt Scene 2 dan arah cinematic scroll/WebGL menjadi acuan.
- Kode hanya memuat Scene 2; komponen scene lain dari versi sebelumnya tidak diimpor dan tidak dirender.