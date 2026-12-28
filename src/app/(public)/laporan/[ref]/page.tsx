import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PhotoGrid from "@/components/ui/PhotoGrid";
import StatusBadge from "@/components/ui/StatusBadge";
import Timeline from "@/components/ui/Timeline";
import { categoryName, formatDate } from "@/lib/format";
import { getPublicComplaint } from "@/lib/data/public";
import { isLate, type ComplaintStatus } from "@/lib/status";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ ref: string }> };

export async function generateMetadata({ params }: Props) {
  const { ref } = await params;
  return { title: `Laporan ${ref}` };
}

export default async function LaporanDetail({ params }: Props) {
  const { ref } = await params;
  const c = await getPublicComplaint(ref);
  if (!c) notFound();

  const status = c.status as ComplaintStatus;

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 md:py-10">
      <Link
        href="/laporan"
        className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary-hover hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Kembali ke daftar laporan
      </Link>

      <header className="mt-6 border-b border-line pb-6">
        <p className="font-mono text-sm text-muted">{c.public_ref}</p>
        <h1 className="mt-1.5 text-2xl font-bold md:text-3xl">{c.title}</h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
          <StatusBadge status={status} late={isLate({ status, due_date: c.due_date })} />
          <span>{categoryName(c.category)}</span>
          <span>Dilaporkan {formatDate(c.created_at)}</span>
        </div>
      </header>

      {c.public_note && (
        <section className="mt-8 rounded-card border border-line border-l-2 border-l-primary bg-surface p-5">
          <h2 className="text-sm font-semibold text-muted">
            {status === "ditolak" ? "Alasan penolakan" : "Keterangan dari pemerintah desa"}
          </h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed text-ink/85">{c.public_note}</p>
        </section>
      )}

      {status === "selesai" && c.photos.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold">Foto hasil pekerjaan</h2>
          <PhotoGrid photos={c.photos} label="Foto hasil pekerjaan" />
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-4 text-lg font-bold">Riwayat</h2>
        <div className="rounded-card border border-line bg-surface p-5">
          <Timeline events={c.events} />
        </div>
      </section>

      {status !== "ditolak" && (
        <p className="mt-8 rounded-card border border-line bg-primary-tint/60 p-4 text-sm leading-relaxed text-ink/80">
          Kamu pelapornya?{" "}
          <Link href="/lacak" className="font-semibold text-primary-hover hover:underline">
            Lacak dengan kode tiket
          </Link>{" "}
          untuk melihat proses pengerjaan lengkap, termasuk catatan dan foto dari petugas.
        </p>
      )}
    </div>
  );
}
