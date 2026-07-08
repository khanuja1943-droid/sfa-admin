// =========================================================================
// app/layout.tsx
// -------------------------------------------------------------------------
// Root layout for the whole app. Fonts are loaded here via next/font
// (rather than a Google Fonts <link> tag) because next/font self-hosts
// the font files at build time — no external request at runtime, no
// layout shift while the font loads, and it works offline in production.
// =========================================================================
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SFA Portal — Admin Dashboard",
  description: "Enterprise Sales Force Automation admin dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
