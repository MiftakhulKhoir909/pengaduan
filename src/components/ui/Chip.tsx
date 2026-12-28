/** Penanda status singkat: on = aktif/tampil, off = nonaktif/disembunyikan. */
export default function Chip({ on, children }: { on: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex rounded-field border px-2 py-0.5 text-xs font-medium leading-relaxed ${
        on ? "border-status-done/25 bg-status-done/10 text-ink" : "border-line bg-canvas text-muted"
      }`}
    >
      {children}
    </span>
  );
}
