import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { siteConfig } from "@/config/site";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
