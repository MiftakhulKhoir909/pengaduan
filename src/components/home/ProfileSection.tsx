import { Building2, Eye, Flag, MapPinned, Users } from "lucide-react";
import { siteConfig } from "@/config/site";

const POP_ICONS = { dusun: MapPinned, rt: Building2, warga: Users };

export default function ProfileSection() {
  return (
    <section id="profil" className="mx-auto max-w-6xl px-4 py-10 md:py-12">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-primary-hover">Profil desa</p>
        <h2 className="mt-1.5 text-2xl font-bold md:text-3xl">Mengenal {siteConfig.name}</h2>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        {/* Kiri: profil, visi, misi */}
        <div>
          <div className="max-w-prose space-y-3 text-base leading-relaxed text-ink/80">
            {siteConfig.profile.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            <article className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center gap-2 text-primary-hover">
                <Eye className="size-4" aria-hidden="true" />
                <h3 className="text-base font-bold text-ink">Visi</h3>
              </div>
              <p className="mt-3 text-base leading-relaxed text-ink/85">{siteConfig.vision}</p>
            </article>

            <article className="rounded-card border border-line bg-surface p-5">
              <div className="flex items-center gap-2 text-primary-hover">
                <Flag className="size-4" aria-hidden="true" />
                <h3 className="text-base font-bold text-ink">Misi</h3>
              </div>
              <ol className="mt-3 space-y-2.5">
                {siteConfig.missions.map((m, i) => (
                  <li key={m} className="flex gap-3">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-primary-hover" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm leading-relaxed text-ink/80">{m}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>

        {/* Kanan: administrasi penduduk */}
        <aside className="h-fit rounded-card border border-line bg-surface p-5">
          <h3 className="text-base font-bold">Administrasi penduduk</h3>
          <p className="mt-1 text-sm text-muted">Gambaran wilayah dan jumlah warga.</p>
          <dl className="mt-4 divide-y divide-line border-t border-line">
            {siteConfig.population.map((p) => {
              const Icon = POP_ICONS[p.icon];
              return (
                <div key={p.label} className="flex items-center justify-between gap-3 py-4">
                  <dt className="flex items-center gap-2 text-sm text-muted">
                    <Icon className="size-4" aria-hidden="true" />
                    {p.label}
                  </dt>
                  <dd className="font-heading text-2xl font-bold leading-none tabular-nums">
                    {p.value.toLocaleString("id-ID")}
                  </dd>
                </div>
              );
            })}
          </dl>
        </aside>
      </div>
    </section>
  );
}
