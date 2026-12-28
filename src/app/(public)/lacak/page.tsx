import TrackForm from "@/components/public/TrackForm";
import StatusBadge from "@/components/ui/StatusBadge";
import ProgressTimeline from "@/components/ui/ProgressTimeline";
import { categoryName, formatDate, formatDateTime } from "@/lib/format";
import { trackByTicket } from "@/lib/data/public";
import { isLate, type ComplaintStatus } from "@/lib/status";

export const dynamic = "force-dynamic";
export const metadata = { title: "Lacak Laporan" };

export default async function LacakPage({
  searchParams,
}: {
  searchParams: Promise<{ kode?: string }>;
}) {
  const { kode } = await searchParams;
  const result = kode ? await trackByTicket(kode) : null;
  const status = result?.status as ComplaintStatus | undefined;

  return (
    <div className="mx-auto max-w-3xl px-4 py-7 md:py-10">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-primary-hover">Pelacakan</p>
        <h1 className="mt-1.5 text-2xl font-bold md:text-3xl">Lacak laporan</h1>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          Masukkan kode tiket yang kamu terima setelah mengirim pengaduan.
        </p>
      </header>

      <div className="mt-5 max-w-xl">
        <TrackForm defaultValue={kode ?? ""} />
      </div>

      {kode && !result && (
        <p role="alert" className="mt-6 rounded-card border border-status-rejected/30 bg-status-rejected/10 px-4 py-3.5 text-sm leading-relaxed">
          Kode tiket tidak ditemukan. Periksa penulisannya. Kode berbentuk TKT-XXXX-XXXX-XXXX, dan huruf
          besar atau kecil sama saja.
        </p>
      )}

      {result && status && (
        <article className="mt-8">
          <header className="border-b border-line pb-5">
            <p className="font-mono text-sm text-muted">{result.public_ref}</p>
            <h2 className="mt-1.5 text-2xl font-bold">{result.title}</h2>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
              <StatusBadge
                status={status}
                late={isLate({
                  status,
                  due_date: result.due_date,
                  sla_verification_due: result.sla_verification_due,
                })}
              />
              <span>{categoryName(result.category)}</span>
              <span>Dilaporkan {formatDate(result.created_at)}</span>
            </div>
          </header>

          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {result.sla_verification_due && (status === "menunggu_verifikasi" || status === "sedang_diverifikasi") && (
              <div className="rounded-card border border-line bg-surface p-4">
                <dt className="text-sm text-muted">Target selesai verifikasi</dt>
                <dd className="mt-1 font-medium">{formatDateTime(result.sla_verification_due)}</dd>
              </div>
            )}
            {result.due_date && status !== "selesai" && status !== "ditolak" && (
              <div className="rounded-card border border-line bg-surface p-4">
                <dt className="text-sm text-muted">Target penyelesaian</dt>
                <dd className="mt-1 font-medium">{formatDate(result.due_date)}</dd>
              </div>
            )}
          </dl>

          {result.public_note && (
            <section className="mt-6 rounded-card border border-line border-l-2 border-l-primary bg-surface p-5">
              <h3 className="text-sm font-semibold text-muted">
                {status === "ditolak" ? "Alasan penolakan" : "Keterangan dari pemerintah desa"}
              </h3>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-ink/85">{result.public_note}</p>
            </section>
          )}

          <section className="mt-8">
            <h3 className="text-lg font-bold">Proses pengerjaan</h3>
            <p className="mb-4 mt-1 text-sm leading-relaxed text-muted">
              Catatan dan foto dari petugas hanya terlihat dengan kode tiketmu. Jangan bagikan kode ini ke orang lain.
              Ketuk satu aktivitas untuk melihat isinya.
            </p>
            <div className="rounded-card border border-line bg-surface p-5">
              <ProgressTimeline events={result.events} />
            </div>
          </section>
        </article>
      )}
    </div>
  );
}
