import { siteConfig } from "@/config/site";
import OfficialsCarousel from "./OfficialsCarousel";

export default function OfficialsSection() {
  return (
    <section id="pemerintahan" className="mx-auto max-w-6xl px-4 py-10 md:py-12">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-primary-hover">Pemerintahan desa</p>
        <h2 className="mt-1.5 text-2xl font-bold md:text-3xl">Perangkat yang melayani warga</h2>
        <p className="mt-2 text-base leading-relaxed text-ink/80">
          Kenali perangkat desa {siteConfig.name}. Geser untuk melihat yang lainnya.
        </p>
      </header>
      <div className="mt-6">
        <OfficialsCarousel officials={siteConfig.officials} />
      </div>
    </section>
  );
}
