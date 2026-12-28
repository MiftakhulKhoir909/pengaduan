import { CheckCircle2, Clock, Inbox, Wrench } from "lucide-react";

type Stats = { total: number; selesai: number; diproses: number; menunggu: number };

export default function StatsStrip({ stats }: { stats: Stats }) {
  const items = [
    { label: "Laporan masuk", value: stats.total, Icon: Inbox },
    { label: "Sudah selesai", value: stats.selesai, Icon: CheckCircle2 },
    { label: "Sedang diproses", value: stats.diproses, Icon: Wrench },
    { label: "Menunggu verifikasi", value: stats.menunggu, Icon: Clock },
  ];

  return (
    <section aria-label="Statistik laporan" className="border-b border-line bg-surface">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-px border-x border-line bg-line md:grid-cols-4">
        {items.map(({ label, value, Icon }) => (
          <div key={label} className="flex flex-col-reverse gap-1.5 bg-surface px-4 py-4 md:px-5 md:py-4">
            <dt className="flex items-center gap-1.5 text-xs text-muted md:text-sm">
              <Icon className="size-3.5 shrink-0" aria-hidden="true" />
              {label}
            </dt>
            <dd className="font-heading text-3xl font-bold leading-none tabular-nums md:text-4xl">
              {value.toLocaleString("id-ID")}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
