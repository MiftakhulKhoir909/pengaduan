import Link from "next/link";
import { ArrowRight, BadgeCheck, FilePenLine, ScanSearch, Ticket, Wrench } from "lucide-react";

const steps = [
  { Icon: FilePenLine, title: "Kirim laporan", text: "Isi formulir dan lampirkan foto bila ada. Tanpa akun." },
  { Icon: Ticket, title: "Simpan kode tiket", text: "Kode muncul setelah laporan terkirim, dipakai untuk melacak." },
  { Icon: ScanSearch, title: "Verifikasi", text: "Admin desa memeriksa laporanmu paling lama 2 hari kerja." },
  { Icon: Wrench, title: "Penanganan", text: "Petugas mengerjakan. Masalah ringan ditargetkan selesai 14 hari kerja sejak penugasan." },
  { Icon: BadgeCheck, title: "Selesai", text: "Admin memeriksa hasilnya. Ringkasan tampil di halaman pelacakan." },
];

export default function FlowSection() {
  return (
    <section id="alur" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold text-primary-hover">Alur pengaduan</p>
          <h2 className="mt-1.5 text-2xl font-bold md:text-3xl">Bagaimana laporanmu diproses</h2>
          <p className="mt-2 text-base leading-relaxed text-ink/80">
            Lima langkah dari laporan masuk sampai masalah selesai.
          </p>
        </header>

        <ol className="mt-8 grid gap-6 md:grid-cols-5">
          {steps.map(({ Icon, title, text }, i) => (
            <li
              key={title}
              className="border-t border-line pt-4 first:border-t md:border-t md:pt-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold tracking-wide text-primary-hover">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon className="size-4 text-muted" aria-hidden="true" />
              </div>
              <h3 className="mt-2.5 text-base font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-ink/75">{text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-card border border-line bg-canvas p-5 md:flex-row md:items-center md:px-6">
          <div>
            <h3 className="text-lg font-bold">Ada masalah di sekitarmu?</h3>
            <p className="mt-0.5 text-sm text-ink/75">Laporkan sekarang, kami bantu kawal sampai selesai.</p>
          </div>
          <Link
            href="/pengaduan"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-field bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
          >
            Ajukan pengaduan
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
