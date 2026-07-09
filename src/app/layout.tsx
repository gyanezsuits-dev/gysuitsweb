import type { Metadata } from "next";
import { Jost, Fraunces, Questrial } from "next/font/google";
import "./globals.css";

const jost = Jost({
  weight: ["300", "400"],
  subsets: ["latin"],
  variable: "--jost",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz"],
  variable: "--fraunces",
});

const questrial = Questrial({
  weight: "400",
  subsets: ["latin"],
  variable: "--questrial",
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
      className={`${jost.variable} ${fraunces.variable} ${questrial.variable}`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
