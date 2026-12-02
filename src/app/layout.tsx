import type { Metadata, Viewport } from "next";
import type { CSSProperties, ReactNode } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { storeConfig } from "@/data/storeConfig";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${storeConfig.name} · Cardápio Digital`,
  description: storeConfig.description,
  openGraph: {
    title: `${storeConfig.name} · Peça pelo WhatsApp`,
    description: storeConfig.description,
    images: [storeConfig.images.banner],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0c",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const themeVars = {
    "--color-brand": storeConfig.theme.primary,
    "--color-brand-fg": storeConfig.theme.primaryForeground,
  } as CSSProperties;

  return (
    <html lang="pt-BR" style={themeVars} className={`${inter.variable} ${bricolage.variable}`}>
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
