import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function DetailButton({ href, label = "Detail" }: { href: string; label?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-field border border-line bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary/50 hover:bg-primary-tint md:min-h-9 md:py-1.5"
    >
      {label}
      <ArrowRight className="size-3.5" aria-hidden="true" />
    </Link>
  );
}
