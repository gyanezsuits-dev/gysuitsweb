import type { Metadata } from "next";
import { Italiana, Cormorant_Garamond, Archivo } from "next/font/google";
import "./globals.css";

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--italiana",
});

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--cormorant",
});

const archivo = Archivo({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--archivo",
});

export const metadata: Metadata = {
  title: "GY Suits — Laredo, TX",
  description: "Trajes y esmóquines para novios, cortejos y cortes de XV.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${italiana.variable} ${cormorant.variable} ${archivo.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
