/** Bilah aksi yang menempel di atas menu bawah. Hanya tampil di HP. */
export default function MobileActionBar({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-30 border-t border-line bg-surface px-4 py-2.5 print:hidden md:hidden">
      {children}
    </div>
  );
}
