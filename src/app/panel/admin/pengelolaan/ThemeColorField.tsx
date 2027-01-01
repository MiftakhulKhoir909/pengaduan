"use client";

import { useState } from "react";
import Labeled from "@/components/ui/Labeled";

/** Isian warna hex: color picker dan teks hex selalu sinkron. */
export default function ThemeColorField({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue: string;
}) {
  const [value, setValue] = useState(defaultValue);

  return (
    <Labeled id={`theme-color-${name}`} label={label}>
      <div className="flex items-center gap-2">
        <input
          id={`theme-color-${name}`}
          name={name}
          type="color"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-11 w-14 shrink-0 cursor-pointer rounded-field border border-line bg-surface p-1"
        />
        <input
          aria-label={`${label} (kode hex)`}
          value={value}
          onChange={(e) => {
            const next = e.target.value.trim();
            if (/^#[0-9a-fA-F]{0,6}$/.test(next)) setValue(next.startsWith("#") ? next : `#${next}`);
          }}
          onBlur={() => {
            if (!/^#[0-9a-fA-F]{6}$/.test(value)) setValue(defaultValue);
          }}
          maxLength={7}
          spellCheck={false}
          className="min-h-11 w-full min-w-0 rounded-field border border-line bg-surface px-3 font-mono text-xs text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
        />
      </div>
    </Labeled>
  );
}
