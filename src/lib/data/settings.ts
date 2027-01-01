import "server-only";
import { unstable_cache } from "next/cache";
import { DEFAULT_THEME_SETTINGS, normalizeThemeSettings, type ThemeSettings } from "@/config/themes";
import { describeError } from "@/lib/log";
import { createAdminClient } from "@/lib/supabase/admin";

export const THEME_CACHE_TAG = "site-theme";

async function fetchThemeSettings(): Promise<ThemeSettings> {
  try {
    const { data, error } = await createAdminClient()
      .from("site_settings")
      .select("value")
      .eq("key", "theme")
      .maybeSingle();
    if (error) throw error;
    return normalizeThemeSettings(data?.value);
  } catch (e) {
    console.error("getThemeSettings gagal:", describeError(e));
    return { ...DEFAULT_THEME_SETTINGS };
  }
}

/** Tema aktif dibaca di root layout. Di-cache dengan tag agar tidak query tiap request. */
export const getThemeSettings = unstable_cache(fetchThemeSettings, ["site-theme"], {
  tags: [THEME_CACHE_TAG],
});
