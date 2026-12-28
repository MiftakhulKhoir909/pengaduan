# PRODUCT.md — Website Desa & Pengaduan Masyarakat

## Produk
Situs resmi pemerintah desa yang merangkap layanan pengaduan warga. Warga bisa membaca profil desa, mengirim pengaduan tanpa akun, menerima kode tiket, lalu melacak prosesnya. Admin dan petugas desa bekerja dari panel internal untuk memverifikasi, menugaskan, mengerjakan, dan menutup laporan.

## Pengguna
- **Warga (publik, mobile-first):** membuka dari ponsel, koneksi bisa pas-pasan, tidak selalu paham istilah birokrasi. Butuh formulir yang jelas dan pelacakan yang bisa dipegang.
- **Pelapor:** memegang kode tiket `TKT-XXXX-XXXX-XXXX`; satu-satunya kunci untuk melihat catatan dan foto progres.
- **Admin desa:** memilah laporan masuk, menugaskan, memantau tenggat, mengelola akun petugas/divisi/kategori/hari libur, membuat laporan.
- **Petugas:** mengerjakan tugas lapangan dari ponsel, mencatat progres, mengunggah foto, mengirim hasil.

## Tujuan desain
1. Terasa seperti **buku layanan desa**: rapi, tenang, mudah dipindai, bukan template SaaS.
2. Mobile-first: target sentuh ≥ 44px, kartu menggantikan tabel di layar sempit, menu bawah panel.
3. Jujur dan transparan: status selalu ikon + teks, bukan warna saja; data pribadi pelapor jelas dipisahkan dari tampilan publik.
4. Cepat & hemat: server component dulu, JavaScript klien hanya untuk interaksi yang perlu.
5. Satu bahasa visual untuk publik dan panel: token warna, bentuk, dan font yang sama.

## Prinsip yang tidak boleh dilanggar
- Fakta, fitur, rute, skema database, autentikasi, RLS, dan server action tidak berubah oleh pekerjaan visual.
- Tidak ada gradasi dekoratif, blob, glow berwarna, atau teks gradasi.
- Tidak ada warna hardcode di komponen; semua lewat token tema.
- Ikon dekoratif `aria-hidden`, fokus keyboard terlihat, hormati `prefers-reduced-motion`.

## Isi & konfigurasi
Konten desa (nama, alamat, hero, profil, peta, perangkat) di `src/config/site.ts`. Foto hero default berupa ilustrasi lanskap di `public/images/hero-desa.svg` dan bisa diganti foto asli desa.
