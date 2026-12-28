import { Landmark, LogOut } from "lucide-react";
import { siteConfig } from "@/config/site";
import { signOut } from "@/app/panel/actions";
import PanelNav, { PanelBottomNav, type NavItem } from "./PanelNav";

export default function PanelShell({
  roleLabel,
  name,
  nav,
  children,
}: {
  roleLabel: string;
  name: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-canvas md:grid md:grid-cols-[16rem_1fr]">
      {/* Menu samping: layar lebar */}
      <aside className="hidden border-r border-line bg-surface print:hidden md:sticky md:top-0 md:flex md:h-screen md:flex-col">
        <div className="flex items-center gap-2.5 border-b border-line px-5 py-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-field bg-primary text-on-primary">
            <Landmark className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-bold leading-tight">{siteConfig.name}</p>
            <p className="mt-0.5 text-xs text-muted">Panel {roleLabel}</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-4">
          <PanelNav items={nav} />
        </div>
        <div className="border-t border-line px-5 py-4">
          <p className="text-xs text-muted">Masuk sebagai</p>
          <p className="mt-0.5 truncate text-sm font-semibold">{name}</p>
          <form action={signOut} className="mt-2">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-2 rounded-field text-sm font-medium text-muted transition-colors hover:text-ink"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Keluar
            </button>
          </form>
        </div>
      </aside>

      <div className="min-w-0">
        {/* Bilah atas: HP */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-2.5 print:hidden md:hidden">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-field bg-primary text-on-primary">
              <Landmark className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="font-heading text-sm font-bold">Panel {roleLabel}</p>
              <p className="truncate text-xs text-muted">{name}</p>
            </div>
          </div>
          <form action={signOut}>
            <button
              type="submit"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-field px-3 text-sm font-medium text-muted transition-colors hover:bg-canvas hover:text-ink"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Keluar
            </button>
          </form>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-5 print:p-0 md:px-8 md:py-6">{children}</main>
        <PanelBottomNav items={nav} />
      </div>
    </div>
  );
}
