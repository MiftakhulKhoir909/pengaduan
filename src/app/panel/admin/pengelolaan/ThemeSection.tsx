import { Check } from "lucide-react";
import ActionForm from "@/components/panel/ActionForm";
import {
  COLOR_TOKEN_DEFS,
  PRESETS,
  PRESET_KEYS,
  presetColors,
  type ColorKey,
  type PresetKey,
} from "@/config/themes";
import { getThemeSettings } from "@/lib/data/settings";
import { updateTheme } from "./actions";
import ThemeColorField from "./ThemeColorField";

const GROUPS = [
  { key: "utama", title: "Warna utama", hint: "Dipakai untuk tombol, tautan, dan penanda penting." },
  { key: "permukaan", title: "Permukaan dan teks", hint: "Latar halaman, kartu, dan warna tulisan." },
] as const;

function PalettePreview({ preset }: { preset: PresetKey }) {
  const c = PRESETS[preset].colors;
  const swatches = [c.primary, c.primaryHover, c.primaryTint, c.accent, c.ink, c.line];

  return (
    <div className="overflow-hidden rounded-field border" style={{ borderColor: c.line, backgroundColor: c.canvas }}>
      <div
        className="flex items-center justify-between gap-3 px-3 py-2.5"
        style={{ backgroundColor: c.surface, borderBottom: `1px solid ${c.line}` }}
      >
        <span className="text-sm font-semibold" style={{ color: c.ink }}>
          {PRESETS[preset].label}
        </span>
        <span
          className="rounded-field px-2.5 py-1 text-xs font-semibold"
          style={{ backgroundColor: c.primary, color: c.onPrimary }}
        >
          Contoh tombol
        </span>
      </div>
      <div className="flex items-center gap-2 px-3 py-3">
        {swatches.map((color) => (
          <span
            key={color}
            title={color}
            className="size-6 rounded-full border"
            style={{ backgroundColor: color, borderColor: c.line }}
          />
        ))}
      </div>
    </div>
  );
}

export default async function ThemeSection() {
  const settings = await getThemeSettings();
  const activePreset = settings.mode === "preset" ? settings.preset : null;
  const isCustom = settings.mode === "custom";
  const customColors = isCustom ? settings.colors : presetColors(settings.preset);

  return (
    <div className="space-y-6">
      <section className="rounded-card border border-line bg-surface p-4 md:p-5">
        <h2 className="text-base font-bold">Tema preset</h2>
        <p className="mt-1 text-sm text-muted">
          Pilih palet bawaan. Perubahan langsung berlaku di seluruh situs tanpa deploy ulang.
        </p>

        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {PRESET_KEYS.map((preset) => {
            const active = activePreset === preset;
            return (
              <li
                key={preset}
                className={`rounded-card border p-3 ${
                  active ? "border-primary ring-2 ring-primary/20" : "border-line"
                }`}
              >
                <PalettePreview preset={preset} />
                <p className="mt-3 min-h-10 text-sm text-muted">{PRESETS[preset].description}</p>
                <div className="mt-3">
                  {active ? (
                    <p className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary">
                      <Check className="size-4" aria-hidden="true" />
                      Tema aktif
                    </p>
                  ) : (
                    <ActionForm action={updateTheme} submitLabel="Pakai tema ini" tone={isCustom ? "primary" : "neutral"}>
                      <input type="hidden" name="mode" value="preset" />
                      <input type="hidden" name="preset" value={preset} />
                    </ActionForm>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-card border border-line bg-surface p-4 md:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="text-base font-bold">Tema kustom</h2>
            <p className="mt-1 max-w-2xl text-sm text-muted">
              Atur warna sendiri. Warna status pengaduan dan teks di atas latar gelap tetap memakai palet Biru Embun.
            </p>
          </div>
          {isCustom && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-tint px-3 py-1 text-xs font-semibold text-primary">
              <Check className="size-3.5" aria-hidden="true" />
              Tema kustom aktif
            </span>
          )}
        </div>

        <div className="mt-4">
          <ActionForm action={updateTheme} submitLabel="Simpan tema kustom">
            <input type="hidden" name="mode" value="custom" />
            {GROUPS.map((group) => (
              <fieldset key={group.key} className="border-t border-line pt-4 first:border-t-0 first:pt-0">
                <legend className="text-sm font-semibold text-ink">{group.title}</legend>
                <p className="mt-0.5 text-xs text-muted">{group.hint}</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {(Object.keys(COLOR_TOKEN_DEFS) as ColorKey[])
                    .filter((key) => COLOR_TOKEN_DEFS[key].group === group.key)
                    .map((key) => (
                      <ThemeColorField
                        key={key}
                        name={key}
                        label={COLOR_TOKEN_DEFS[key].label}
                        defaultValue={customColors[key]}
                      />
                    ))}
                </div>
              </fieldset>
            ))}
          </ActionForm>
        </div>
      </section>
    </div>
  );
}
