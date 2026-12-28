"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const TRIGGER = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover",
  neutral: "border border-line bg-surface hover:bg-canvas",
} as const;

/**
 * Tombol yang membuka pop-up (elemen dialog bawaan browser: Esc menutup, fokus terkunci di dalam).
 * Form di dalamnya (ActionForm dengan closeOnDone) menutup pop-up saat berhasil.
 * Isi pop-up dibuat ulang tiap ditutup, jadi pesan dan isian lama tidak terbawa.
 */
export default function Modal({
  trigger,
  title,
  description,
  tone = "neutral",
  className = "",
  children,
}: {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  tone?: keyof typeof TRIGGER;
  /** Tambahan kelas tombol pemicu, mis. "w-full md:w-auto". */
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [round, setRound] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const close = () => el.close();
    el.addEventListener("action-done", close);
    return () => el.removeEventListener("action-done", close);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className={`inline-flex min-h-11 items-center justify-center gap-1.5 rounded-field px-3.5 py-2 text-sm font-semibold transition-colors md:min-h-10 md:py-1.5 ${TRIGGER[tone]} ${className}`}
      >
        {trigger}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClose={() => setRound((r) => r + 1)}
        onClick={(e) => {
          // Klik di area gelap (di luar kotak) menutup pop-up.
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-0 mt-auto w-full max-w-none rounded-t-card border border-line bg-surface p-0 text-ink shadow-xl backdrop:bg-ink/45 sm:m-auto sm:w-[min(34rem,calc(100vw-2rem))] sm:rounded-card"
      >
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-bold">{title}</h2>
            {description && <p className="mt-0.5 text-sm leading-relaxed text-muted">{description}</p>}
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Tutup"
            className="-mr-2 -mt-1 grid size-11 shrink-0 place-items-center rounded-field text-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[calc(85dvh-4.75rem)] space-y-5 overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:max-h-[calc(100dvh-9rem)]">
          <Fragment key={round}>{children}</Fragment>
        </div>
      </dialog>
    </>
  );
}
