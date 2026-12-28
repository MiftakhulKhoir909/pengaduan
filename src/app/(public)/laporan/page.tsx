import Link from "next/link";
import TrackForm from "@/components/public/TrackForm";
import DetailButton from "@/components/ui/DetailButton";
import StatusBadge from "@/components/ui/StatusBadge";
import { categoryName, formatDateShort } from "@/lib/format";
import { PAGE_SIZE, getCategories, getPublicStats, listPublicComplaints } from "@/lib/data/public";
import { STATUSES, STATUS_META, type ComplaintStatus } from "@/lib/status";

export const dynamic = "force-dynamic";
export const metadata = { title: "Laporan Publik" };

type SearchParams = { q?: string; kategori?: string; status?: string; hal?: string };

const fieldClass =
  "min-h-11 w-full rounded-field border border-line bg-surface px-3.5 py-2.5 text-sm text-ink transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25";

export default async function LaporanPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.hal) || 1);

  const [categories, stats, result] = await Promise.all([
    getCategories(),
    getPublicStats(),
    listPublicComplaints({ q: sp.q, category: sp.kategori, status: sp.status, page }),
  ]);

  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));
  const pageHref = (p: number) => {
    const u = new URLSearchParams();
    if (sp.q) u.set("q", sp.q);
    if (sp.kategori) u.set("kategori", sp.kategori);
    if (sp.status) u.set("status", sp.status);
    u.set("hal", String(p));
    return `/laporan?${u.toString()}`;
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 md:py-10">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-primary-hover">Transparansi</p>
        <h1 className="mt-1.5 text-2xl font-bold md:text-3xl">Laporan publik</h1>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          <span className="font-semibold text-ink">{stats.total.toLocaleString("id-ID")}</span> laporan masuk,{" "}
          <span className="font-semibold text-ink">{stats.selesai.toLocaleString("id-ID")}</span> sudah selesai. Nama
          dan kontak pelapor tidak ditampilkan.
        </p>
      </header>

      <section aria-labelledby="lacak-judul" className="mt-6 rounded-card border border-line bg-surface p-4 md:p-5">
        <h2 id="lacak-judul" className="text-base font-bold">
          Lacak laporanmu dengan kode tiket
        </h2>
        <div className="mt-3 max-w-xl">
          <TrackForm />
        </div>
      </section>

      <form method="get" action="/laporan" className="mt-5 grid gap-2.5 md:grid-cols-[1fr_12rem_12rem_auto]">
        <label className="sr-only" htmlFor="q">
          Cari judul atau nomor laporan
        </label>
        <input id="q" name="q" defaultValue={sp.q ?? ""} placeholder="Cari judul atau nomor laporan" className={fieldClass} />
        <label className="sr-only" htmlFor="kategori">
          Kategori
        </label>
        <select id="kategori" name="kategori" defaultValue={sp.kategori ?? ""} className={fieldClass}>
          <option value="">Semua kategori</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor="status">
          Status
        </label>
        <select id="status" name="status" defaultValue={sp.status ?? ""} className={fieldClass}>
          <option value="">Semua status</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {STATUS_META[s].label}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="min-h-11 rounded-field bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
        >
          Terapkan
        </button>
      </form>

      {result.rows.length === 0 ? (
        <div className="mt-6 rounded-card border border-dashed border-line bg-surface px-4 py-10 text-center text-sm text-muted">
          Belum ada laporan yang cocok. Ubah pencarian, atau jadilah yang pertama melapor.
        </div>
      ) : (
        <>
          <ul className="mt-6 space-y-2.5 md:hidden">
            {result.rows.map((r) => (
              <li key={r.public_ref} className="rounded-card border border-line bg-surface p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="font-mono">{r.public_ref}</span>
                  <span>{formatDateShort(r.created_at)}</span>
                </div>
                <p className="mt-1.5 line-clamp-2 font-medium">{r.title}</p>
                <p className="mt-0.5 text-sm text-muted">{categoryName(r.category)}</p>
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
                  <StatusBadge status={r.status as ComplaintStatus} />
                  <DetailButton href={`/laporan/${r.public_ref}`} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 hidden overflow-hidden rounded-card border border-line bg-surface md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-canvas text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Nomor</th>
                  <th className="px-4 py-3 font-medium">Judul</th>
                  <th className="px-4 py-3 font-medium">Kategori</th>
                  <th className="px-4 py-3 font-medium">Tanggal</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 text-right font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {result.rows.map((r) => (
                  <tr key={r.public_ref} className="transition-colors hover:bg-canvas/60">
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-xs">{r.public_ref}</td>
                    <td className="max-w-sm px-4 py-3 font-medium">{r.title}</td>
                    <td className="px-4 py-3">{categoryName(r.category)}</td>
                    <td className="whitespace-nowrap px-4 py-3">{formatDateShort(r.created_at)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={r.status as ComplaintStatus} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <DetailButton href={`/laporan/${r.public_ref}`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {totalPages > 1 && (
        <nav aria-label="Halaman" className="mt-6 flex items-center justify-between gap-3 text-sm">
          {page > 1 ? (
            <Link
              href={pageHref(page - 1)}
              className="inline-flex min-h-11 items-center rounded-field border border-line bg-surface px-4 py-2 font-medium transition-colors hover:bg-canvas"
            >
              Sebelumnya
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted">
            Halaman {page} dari {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={pageHref(page + 1)}
              className="inline-flex min-h-11 items-center rounded-field border border-line bg-surface px-4 py-2 font-medium transition-colors hover:bg-canvas"
            >
              Berikutnya
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
