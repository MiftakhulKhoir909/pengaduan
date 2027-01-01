import "server-only";
import { unstable_cache } from "next/cache";
import { DEFAULT_THEME_SETTINGS, normalizeThemeSettings, type ThemeSettings } from "@/config/themes";
import { describeError } from "@/lib/log";
import { createAdminClient } from "@/lib/supabase/admin";

export const THEME_CACHE_TAG = "site-theme";

const getCachedThemeSettings = unstable_cache(
  async () => {
    const { data, error } = await createAdminClient()
      .from("site_settings")
      .select("value")
      .eq("key", "theme")
      .maybeSingle();
    if (error) throw error;
    return normalizeThemeSettings(data?.value);
  },
  ["site-theme"],
  { tags: [THEME_CACHE_TAG] },
);

/** Tema aktif dibaca di root layout. Kegagalan tidak di-cache agar pulih otomatis. */
export async function getThemeSettings(): Promise<ThemeSettings> {
  try {
    return await getCachedThemeSettings();
  } catch (e) {
    console.error("getThemeSettings gagal:", describeError(e));
    return { ...DEFAULT_THEME_SETTINGS };
  }
}
