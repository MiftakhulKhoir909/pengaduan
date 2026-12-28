import { siteConfig } from "@/config/site";
import ZoomableImage from "./ZoomableImage";

export default function MapSection() {
  const { mode, imageSrc, embedUrl } = siteConfig.map;

  return (
    <section id="peta" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <header className="max-w-2xl">
          <p className="text-sm font-semibold text-primary-hover">Wilayah</p>
          <h2 className="mt-1.5 text-2xl font-bold md:text-3xl">Peta wilayah desa</h2>
          <p className="mt-2 text-base leading-relaxed text-ink/80">
            Letak dusun dan batas wilayah {siteConfig.name}. Gunakan peta ini untuk menunjukkan lokasi masalah
            saat melapor.
          </p>
        </header>

        <div className="mt-6 overflow-hidden rounded-card border border-line bg-surface">
          {mode === "embed" ? (
            embedUrl ? (
              <iframe
                title={`Peta wilayah ${siteConfig.name}`}
                src={embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full md:h-[26rem]"
              />
            ) : (
              <div className="grid h-72 place-items-center bg-primary-tint px-6 text-center text-sm text-muted md:h-[26rem]">
                Peta Google belum diatur. Isi NEXT_PUBLIC_MAP_EMBED_URL di .env.local, atau ubah map.mode
                menjadi "image" di src/config/site.ts.
              </div>
            )
          ) : (
            <ZoomableImage src={imageSrc} alt={`Peta wilayah ${siteConfig.name}`} />
          )}
        </div>
      </div>
    </section>
  );
}
