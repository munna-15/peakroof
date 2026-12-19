import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const display = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const body = Open_Sans({ subsets: ["latin"], variable: "--font-opensans", display: "swap" });

export const metadata: Metadata = {
  title: `${site.brand.name} | ${site.brand.descriptor}`,
  description: site.brand.tagline,
};
export const viewport: Viewport = { themeColor: "#00498C" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
