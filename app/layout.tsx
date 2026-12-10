import type { Metadata } from "next";
import { Manrope, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["400", "500", "600", "700", "800"] });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", weight: ["400", "600", "700"] });

export const metadata: Metadata = {
  title: "HY Farmers — Grow Your Own Food",
  description: "Learn practical gardening, grow fresh vegetables and build your own green space with HY Farmers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${deva.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
