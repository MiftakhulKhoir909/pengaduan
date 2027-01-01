import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { siteConfig } from "@/config/site";
import { themeCssVars, themeDataAttribute } from "@/config/themes";
import { getThemeSettings } from "@/lib/data/settings";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const body = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name}: Profil Desa dan Pengaduan Masyarakat`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `Situs resmi ${siteConfig.name}. Sampaikan pengaduan dan pantau penyelesaiannya dengan kode tiket.`,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = await getThemeSettings();
  const themeVars = themeCssVars(theme);

  return (
    <html
      lang="id"
      data-theme={themeDataAttribute(theme)}
      style={Object.keys(themeVars).length > 0 ? (themeVars as CSSProperties) : undefined}
      className={`${body.variable} ${display.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
