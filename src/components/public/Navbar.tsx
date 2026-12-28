"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Landmark, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/laporan", label: "Laporan publik" },
  { href: "/lacak", label: "Lacak laporan" },
];

export default function Navbar() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="h-1 bg-primary" aria-hidden="true" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-9 shrink-0 place-items-center rounded-field bg-primary text-on-primary">
            <Landmark className="size-5" aria-hidden="true" />
          </span>
          <span className="truncate font-heading text-base font-bold leading-tight tracking-tight">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Menu utama" className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative flex h-16 items-center px-3 text-sm transition-colors hover:text-ink ${
                isActive(l.href) ? "font-semibold text-ink" : "font-medium text-muted"
              }`}
            >
              {l.label}
              {isActive(l.href) && <span className="absolute inset-x-3 bottom-0 h-0.5 bg-primary" aria-hidden="true" />}
            </Link>
          ))}
          <Link
            href="/pengaduan"
            className="ml-3 inline-flex min-h-11 items-center rounded-field bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover"
          >
            Ajukan pengaduan
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 md:hidden">
          <Link
            href="/pengaduan"
            className="inline-flex min-h-11 items-center rounded-field bg-primary px-3 py-2 text-sm font-semibold text-on-primary"
          >
            Lapor
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-utama-hp"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            className="grid size-11 place-items-center rounded-field border border-line text-ink hover:bg-canvas"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-utama-hp" aria-label="Menu utama" className="border-t border-line bg-surface px-4 pb-4 pt-2 md:hidden">
          <ul className="divide-y divide-line">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`flex min-h-12 items-center justify-between text-base ${
                    isActive(l.href) ? "font-semibold text-primary-hover" : "font-medium text-ink"
                  }`}
                >
                  {l.label}
                  {isActive(l.href) && <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/pengaduan"
            className="mt-4 flex min-h-12 items-center justify-center rounded-field bg-primary px-4 text-sm font-semibold text-on-primary"
          >
            Ajukan pengaduan
          </Link>
        </nav>
      )}
    </header>
  );
}
