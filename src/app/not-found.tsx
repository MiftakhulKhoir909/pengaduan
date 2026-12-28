import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid min-h-[60vh] max-w-xl place-items-center px-4 py-14 text-center">
      <div>
        <p className="font-mono text-sm font-semibold text-primary-hover">404</p>
        <h1 className="mt-2 text-3xl font-bold">Halaman tidak ditemukan</h1>
        <p className="mt-3 leading-relaxed text-muted">
          Alamat yang kamu buka tidak ada, atau laporan tersebut tidak ditampilkan untuk publik.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center rounded-field bg-primary px-5 py-2.5 font-semibold text-on-primary transition-colors hover:bg-primary-hover"
        >
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
