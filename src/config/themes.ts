/**
 * Daftar palet bawaan dan token warna yang boleh diubah admin lewat panel.
 * Nilai warna di sini harus sama dengan file di src/styles/palettes/.
 */

export const PRESET_KEYS = ["biru-embun", "hijau-lembaga", "marun-kearsipan"] as const;
export type PresetKey = (typeof PRESET_KEYS)[number];

export const COLOR_TOKEN_DEFS = {
  primary: { cssVar: "--color-primary", label: "Warna utama", group: "utama" },
  primaryHover: { cssVar: "--color-primary-hover", label: "Warna utama (hover)", group: "utama" },
  primaryTint: { cssVar: "--color-primary-tint", label: "Warna utama (latar tipis)", group: "utama" },
  accent: { cssVar: "--color-accent", label: "Warna aksen", group: "utama" },
  onPrimary: { cssVar: "--color-on-primary", label: "Teks di atas warna utama", group: "utama" },
  canvas: { cssVar: "--color-canvas", label: "Latar halaman", group: "permukaan" },
  surface: { cssVar: "--color-surface", label: "Permukaan kartu", group: "permukaan" },
  ink: { cssVar: "--color-ink", label: "Teks utama", group: "permukaan" },
  muted: { cssVar: "--color-muted", label: "Teks redup", group: "permukaan" },
  line: { cssVar: "--color-line", label: "Garis pemisah", group: "permukaan" },
} as const;

export type ColorKey = keyof typeof COLOR_TOKEN_DEFS;
export type ThemeColors = Record<ColorKey, string>;

export type ThemeSettings =
  | { mode: "preset"; preset: PresetKey }
  | { mode: "custom"; base: PresetKey; colors: ThemeColors };

export const DEFAULT_PRESET: PresetKey = "biru-embun";
export const DEFAULT_THEME_SETTINGS: ThemeSettings = { mode: "preset", preset: DEFAULT_PRESET };

type PresetInfo = {
  label: string;
  description: string;
  colors: ThemeColors;
};

export const PRESETS: Record<PresetKey, PresetInfo> = {
  "biru-embun": {
    label: "Biru Embun",
    description: "Kanvas dingin, biru tenang, aksen persik.",
    colors: {
      primary: "#2d5f9e",
      primaryHover: "#234b7f",
      primaryTint: "#e7eff8",
      accent: "#e8a379",
      onPrimary: "#ffffff",
      canvas: "#f4f6f9",
      surface: "#ffffff",
      ink: "#172230",
      muted: "#58677a",
      line: "#d7e0ea",
    },
  },
  "hijau-lembaga": {
    label: "Hijau Lembaga",
    description: "Kertas hangat, hijau pinang, aksen kunyit.",
    colors: {
      primary: "#1f5a43",
      primaryHover: "#174534",
      primaryTint: "#e8f0ea",
      accent: "#c8963e",
      onPrimary: "#fdfcf8",
      canvas: "#f5f2e8",
      surface: "#fffdf8",
      ink: "#1c2a23",
      muted: "#5c6a61",
      line: "#dcd5c3",
    },
  },
  "marun-kearsipan": {
    label: "Marun Kearsipan",
    description: "Kertas gading, marun arsip, aksen emas tua.",
    colors: {
      primary: "#7e2f3c",
      primaryHover: "#61222d",
      primaryTint: "#f7e9ea",
      accent: "#c58b3d",
      onPrimary: "#fffdfa",
      canvas: "#f6f2ee",
      surface: "#fffdfa",
      ink: "#2b2120",
      muted: "#6b5b58",
      line: "#e5d8d0",
    },
  },
};

export const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

export function isPresetKey(value: unknown): value is PresetKey {
  return typeof value === "string" && (PRESET_KEYS as readonly string[]).includes(value);
}

export function isHexColor(value: unknown): value is string {
  return typeof value === "string" && HEX_COLOR_RE.test(value);
}

export function presetColors(preset: PresetKey): ThemeColors {
  return { ...PRESETS[preset].colors };
}

/** Membersihkan data dari DB; nilai rusak/tidak dikenal jatuh ke palet default. */
export function normalizeThemeSettings(raw: unknown): ThemeSettings {
  if (!raw || typeof raw !== "object") return { ...DEFAULT_THEME_SETTINGS };
  const obj = raw as Record<string, unknown>;

  if (obj.mode === "preset" && isPresetKey(obj.preset)) {
    return { mode: "preset", preset: obj.preset };
  }

  if (obj.mode === "custom" && obj.colors && typeof obj.colors === "object") {
    const base = isPresetKey(obj.base) ? obj.base : DEFAULT_PRESET;
    const rawColors = obj.colors as Record<string, unknown>;
    const colors = presetColors(base);
    for (const key of Object.keys(COLOR_TOKEN_DEFS) as ColorKey[]) {
      const value = rawColors[key];
      if (!isHexColor(value)) return { ...DEFAULT_THEME_SETTINGS };
      colors[key] = value.toLowerCase();
    }
    return { mode: "custom", base, colors };
  }

  return { ...DEFAULT_THEME_SETTINGS };
}

/** Palet bawaan dipakai lewat data-theme; mode kustom tetap memakai palet dasar untuk token lain. */
export function themeDataAttribute(theme: ThemeSettings): PresetKey {
  return theme.mode === "custom" ? theme.base : theme.preset;
}

/** Variabel CSS inline untuk warna kustom; preset bawaan cukup lewat CSS [data-theme]. */
export function themeCssVars(theme: ThemeSettings): Record<string, string> {
  if (theme.mode !== "custom") return {};
  const vars: Record<string, string> = {};
  for (const key of Object.keys(COLOR_TOKEN_DEFS) as ColorKey[]) {
    vars[COLOR_TOKEN_DEFS[key].cssVar] = theme.colors[key];
  }
  return vars;
}
