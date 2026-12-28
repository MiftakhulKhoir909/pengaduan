import { Camera, Clock, UserX } from "lucide-react";
import { getCategories } from "@/lib/data/public";
import ComplaintForm from "./ComplaintForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ajukan Pengaduan" };

const chips = [
  { Icon: UserX, text: "Tanpa membuat akun" },
  { Icon: Clock, text: "Diverifikasi maksimal 2 hari kerja" },
  { Icon: Camera, text: "Foto membantu petugas menemukan lokasi" },
];

export default async function PengaduanPage() {
  const categories = await getCategories();

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 md:py-10">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-primary-hover">Layanan warga</p>
        <h1 className="mt-1.5 text-2xl font-bold md:text-3xl">Ajukan pengaduan</h1>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          Ceritakan masalahnya sejelas mungkin. Setelah terkirim, kamu mendapat kode tiket untuk memantau prosesnya.
        </p>
      </header>

      <ul className="mt-5 grid max-w-3xl gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
        {chips.map(({ Icon, text }) => (
          <li key={text} className="flex items-center gap-2.5 bg-surface px-4 py-3 text-sm text-ink/85">
            <Icon className="size-4 shrink-0 text-primary-hover" aria-hidden="true" />
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        {categories.length === 0 ? (
          <p className="rounded-card border border-dashed border-line bg-surface p-6 text-sm text-muted">
            Formulir belum bisa dipakai karena daftar kategori kosong. Pastikan database Supabase sudah
            disiapkan (lihat README).
          </p>
        ) : (
          <ComplaintForm categories={categories} />
        )}
      </div>
    </div>
  );
}
