import type { Metadata } from "next";
import Script from "next/script";
import { Sora, Manrope } from "next/font/google";
import "./globals.css";

const display = Sora({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Concordia Topup",
  description:
    "Top up game, pulsa, token listrik, dan e-wallet. Harga tampil sebelum bayar pakai QRIS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body>
        {children}
        <Script src="/concordiatopup.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
