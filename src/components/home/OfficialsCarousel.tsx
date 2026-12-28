"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Official = { role: string; name: string; photo: string };

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

export default function OfficialsCarousel({ officials }: { officials: Official[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft <= 4,
        end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, []);

  function scrollBy(dir: 1 | -1) {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  }

  const scrollable = !(edge.start && edge.end);
  const arrow =
    "grid size-11 place-items-center rounded-field border border-line bg-surface text-ink transition-colors hover:border-primary/50 hover:bg-primary-tint disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-surface";

  return (
    <div>
      {scrollable && (
        <div className="mb-3 flex justify-end gap-2">
          <button type="button" className={arrow} onClick={() => scrollBy(-1)} disabled={edge.start} aria-label="Geser ke kiri">
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button type="button" className={arrow} onClick={() => scrollBy(1)} disabled={edge.end} aria-label="Geser ke kanan">
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <ul
        ref={track}
        tabIndex={0}
        aria-label="Daftar perangkat desa"
        className="-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth px-4 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {officials.map((o) => (
          <li
            key={`${o.role}-${o.name}`}
            className="w-40 shrink-0 snap-start overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-primary/40"
          >
            <div className="aspect-[4/5] w-full bg-primary-tint">
              {o.photo ? (
                <img src={o.photo} alt={`Foto ${o.name}`} loading="lazy" className="size-full object-cover" />
              ) : (
                <div className="grid size-full place-items-center font-heading text-3xl font-semibold text-primary/45" aria-hidden="true">
                  {initials(o.name)}
                </div>
              )}
            </div>
            <div className="p-3.5">
              <p className="font-heading text-sm font-bold leading-snug">{o.name}</p>
              <p className="mt-0.5 text-xs text-muted">{o.role}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
