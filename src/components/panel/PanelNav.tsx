"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, CircleUser, ClipboardList, History, Inbox, LayoutDashboard, Settings } from "lucide-react";

const ICONS = {
  dashboard: LayoutDashboard,
  pengaduan: Inbox,
  tugas: ClipboardList,
  riwayat: History,
  pengelolaan: Settings,
  laporan: BarChart3,
  akun: CircleUser,
};

/** short = label pendek untuk menu bawah di HP. */
export type NavItem = { href: string; label: string; short?: string; icon: keyof typeof ICONS; exact?: boolean };

function useActive(items: NavItem[]) {
  const pathname = usePathname() ?? "";
  return (item: NavItem) => (item.exact ? pathname === item.href : pathname.startsWith(item.href));
}

/** Menu samping (layar lebar). */
export default function PanelNav({ items }: { items: NavItem[] }) {
  const isActive = useActive(items);
  return (
    <nav aria-label="Menu panel" className="flex flex-col gap-0.5 px-3">
      {items.map((item) => {
        const Icon = ICONS[item.icon];
        const active = isActive(item);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-10 items-center gap-2.5 rounded-field px-3 text-sm transition-colors ${
              active
                ? "bg-primary-tint font-semibold text-ink"
                : "font-medium text-muted hover:bg-canvas hover:text-ink"
            }`}
          >
            <Icon className={`size-4 shrink-0 ${active ? "text-primary" : "text-muted"}`} aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Menu bawah (HP). */
export function PanelBottomNav({ items }: { items: NavItem[] }) {
  const isActive = useActive(items);
  return (
    <nav
      aria-label="Menu panel"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] print:hidden md:hidden"
    >
      <ul className="grid h-16" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          const active = isActive(item);
          return (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] ${
                  active ? "font-semibold text-primary-hover" : "font-medium text-muted"
                }`}
              >
                {active && (
                  <span className="absolute inset-x-5 top-0 h-0.5 rounded-b bg-primary" aria-hidden="true" />
                )}
                <Icon className={`size-5 ${active ? "text-primary" : "text-muted"}`} aria-hidden="true" />
                <span>{item.short ?? item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
