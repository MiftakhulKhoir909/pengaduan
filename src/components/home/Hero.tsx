import Link from "next/link";
import { ArrowRight, Ticket } from "lucide-react";
import TrackForm from "@/components/public/TrackForm";
import { siteConfig } from "@/config/site";

export default function Hero() {
  const { layout, image } = siteConfig.hero;
  const split = layout === "split";

  return (
    <section className="relative isolate overflow-hidden bg-ink text-on-dark">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]"
          />
          {/* Lapisan gelap agar teks terbaca: kuat di HP, memudar ke kanan di layar lebar */}
          <div className="absolute inset-0 -z-10 bg-ink/75 lg:hidden" aria-hidden="true" />
          <div
            className="absolute inset-0 -z-10 hidden bg-linear-to-r from-ink via-ink/90 to-ink/15 lg:block"
            aria-hidden="true"
          />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 bg-primary" aria-hidden="true" />
      )}

      <div
        className={`mx-auto max-w-6xl px-4 pb-9 pt-9 md:pt-12 ${
          split
            ? "grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10 lg:pb-12 lg:pt-14"
            : "pb-16 pt-16 md:pb-20 md:pt-24"
        }`}
      >
        <div className={split ? "max-w-2xl" : "mx-auto max-w-3xl text-center"}>
          <p
            className={`flex items-center gap-2.5 text-sm font-medium text-on-dark/80 ${
              split ? "" : "justify-center"
            }`}
          >
            <span className="h-px w-7 bg-on-dark/50" aria-hidden="true" />
            Situs resmi {siteConfig.name}
          </p>
          <h1 className="mt-3 text-balance font-heading text-[1.75rem] font-bold leading-[1.12] text-on-dark sm:text-[2.15rem] lg:text-[2.65rem]">
            Ada yang perlu diperbaiki di desa? Laporkan, lalu pantau sampai selesai.
          </h1>
          <p
            className={`mt-3 max-w-xl text-sm leading-relaxed text-on-dark/80 md:text-base ${
              split ? "" : "mx-auto"
            }`}
          >
            Tidak perlu akun. Setelah laporan terkirim, kamu mendapat kode tiket untuk melihat perkembangannya
            kapan saja.
          </p>

          <div className={`mt-5 flex flex-col gap-3 sm:flex-row sm:items-center ${split ? "" : "sm:justify-center"}`}>
            <Link
              href="/pengaduan"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-field bg-surface px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-primary-tint"
            >
              Ajukan pengaduan
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/laporan"
              className="inline-flex min-h-12 items-center justify-center rounded-field border border-on-dark/35 px-5 py-3 text-sm font-semibold text-on-dark transition-colors hover:bg-on-dark/10"
            >
              Lihat laporan publik
            </Link>
          </div>
        </div>

        {split ? (
          <aside className="w-full max-w-md rounded-card border border-line bg-surface p-4 text-ink shadow-xl md:p-5 lg:justify-self-end">
            <div className="flex items-start justify-between gap-3 border-b border-dashed border-line pb-3">
              <div>
                <p className="text-xs font-medium text-muted">Lacak laporan</p>
                <h2 className="mt-0.5 text-lg font-bold text-ink">Pantau sampai selesai</h2>
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-field bg-primary-tint text-primary-hover">
                <Ticket className="size-5" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">Masukkan kode tiket yang kamu terima setelah mengirim pengaduan.</p>
            <div className="mt-2.5">
              <TrackForm />
            </div>
            <p className="mt-2.5 text-xs text-muted">Kode berbentuk TKT-XXXX-XXXX-XXXX.</p>
          </aside>
        ) : (
          <div className="mx-auto mt-8 max-w-md text-left">
            <p className="mb-2 text-sm font-medium text-on-dark/85">Sudah punya kode tiket?</p>
            <TrackForm tone="onDark" />
          </div>
        )}
      </div>
    </section>
  );
}
