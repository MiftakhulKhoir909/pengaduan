# DESIGN.md — Sistem Visual "Buku Layanan Desa"

## Arah
Ruang baca yang tenang seperti buku administrasi desa: kanvas kertas hangat, tinta gelap, satu warna utama yang tegas, dan satu aksen hangat hanya untuk penanda kecil. Kedalaman datang dari permukaan, garis tipis, dan tipografi — bukan bayangan tebal atau gradasi.

- **Product:** situs desa + pengaduan warga.
- **Character:** tertib, hangat, apa adanya, mudah dipindai.
- **World:** kertas, tinta, sampul buku, meja layanan desa.
- **Signature:** header tegas tanpa gradasi, nomor langkah monospace (`01`, `02`), strip statistik bergaris tipis, kartu laporan bergaya formulir.
- **Moment:** kode tiket setelah kirim pengaduan, linimasa pelacakan, dashboard tenggat.

## Token
Semua token ada di `src/styles/theme.css` (bentuk, bayangan, font, gerak) dan `src/styles/palettes/` (warna).

### Bentuk & bayangan
| Token | Nilai | Pakai |
|---|---|---|
| `--radius-card` | `0.625rem` | kartu, panel, modal |
| `--radius-field` | `0.375rem` | tombol, input, badge, tab |
| `--shadow-sm..2xl` | netral tipis | hanya untuk elevasi nyata (modal, kartu hero) |
| `--ease-out-soft` | `cubic-bezier(.22,.61,.36,1)` | transisi halus |

### Tipografi
- **Display / heading:** Bricolage Grotesque (`font-heading`), via `next/font` variabel `--font-bricolage`. Heading `font-semibold tracking-tight`, `text-wrap: balance`.
- **UI / body:** Figtree (`font-sans`), via `--font-figtree`.
- Skala: judul halaman `text-2xl md:text-3xl`; judul seksi beranda `text-2xl md:text-3xl`; judul kartu `text-base`; body `text-sm`–`text-base`; metadata `text-xs`.
- Angka statistik memakai `font-heading tabular-nums`.

### Warna
Palet dipilih lewat satu baris `@import` di `src/app/globals.css`:

| Palet | File | Suasana |
|---|---|---|
| **Biru Embun** (default) | `src/styles/palettes/biru-embun.css` | kertas sejuk, biru tenang, aksen persik |
| **Hijau Lembaga** | `src/styles/palettes/hijau-lembaga.css` | kertas krem, hijau daun, aksen kunyit |
| **Marun Kearsipan** | `src/styles/palettes/marun-kearsipan.css` | kertas gading, marun arsip, aksen emas tua |

Cara ganti: tukar komentar dua baris `@import` palet di `src/app/globals.css`, atau ganti isi baris aktif. Tidak ada tombol ganti tema di UI.

Token wajib di tiap palet: `primary`, `primary-hover`, `primary-tint`, `on-primary`, `accent`, `accent-tint`, `canvas`, `surface`, `ink`, `muted`, `line`, `on-dark`, plus sembilan token status (`status-queue`, `status-review`, `status-paused`, `status-progress`, `status-validate`, `status-fix`, `status-done`, `status-rejected`, `status-late`).

### Gerak
Transisi hanya `transition-colors` dan perubahan opacity; tanpa animasi masuk-masuk median. `prefers-reduced-motion` mematikan durasi animasi dan transisi.

## Aturan komponen
- **Tombol:** tinggi minimal 40–44px (`min-h-11` untuk aksi utama/form), `rounded-field`, `font-semibold`, `transition-colors`.
- **Input:** `min-h-11`, `rounded-field`, border `line`, fokus `ring-2 ring-primary/25` + border `primary`. Lihat `src/components/ui/fields.ts`.
- **Kartu:** `rounded-card border border-line bg-surface`. Hindari `bg-primary-tint` untuk blok besar; pakai untuk penanda kecil atau fokus.
- **Kepadatan vertikal:** jangan terlalu tinggi. Section beranda `py-10 md:py-12`, halaman publik `py-7 md:py-10`, hero `pt-9 pb-9 md:pt-12`, footer `py-8 lg:py-9`, konten panel `pt-5 md:py-6`. Jarak antarblok `mt-5`–`mt-6`, bukan `mt-8`–`mt-10`.
- **Badge status:** selalu ikon + teks (`StatusBadge`), warna dari token status.
- **Tabel:** di layar sempit berubah menjadi daftar kartu (`ul md:hidden` + tabel `hidden md:block`), header `bg-canvas text-muted`, baris `hover:bg-canvas/60`.
- **Navigasi publik:** bilah atas `sticky` dengan garis aksen atas tipis, menu seluler dengan target 44px dan tombol `aria-expanded`.
- **Panel:** sidebar datar `bg-surface` dengan garis kanan; di HP bilah atas + menu bawah 64px; bilah aksi HP menempel di atas menu bawah.
- **Fokus:** `:focus-visible` global `outline-2 outline-offset-2 outline-primary`.
- **Ikon dekoratif:** selalu `aria-hidden="true"`.

## Anti-pola (dilarang)
- Gradasi dekoratif, blob blur, glow berwarna, teks gradasi.
- `font-extrabold`; heading memakai `font-semibold`/`font-bold` saja.
- Sudut `rounded-full` untuk kartu/pill besar; pakai `rounded-card`/`rounded-field`.
- Warna hardcode di komponen (hex/rgb) — hanya token.
- Status yang dibedakan hanya dengan warna.

## Verifikasi
1. `npm run typecheck` dan `npm run build` lolos.
2. Cek 360px, 390px, 768px, 1440px: tidak ada scroll horizontal, target sentuh ≥44px, menu HP berfungsi.
3. Kontras teks utama ≥ 4.5:1; fokus keyboard terlihat di semua kontrol.
4. Tidak ada teks `Â`, emoji label, atau badge "Baru".
