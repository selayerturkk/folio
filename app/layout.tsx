import type { Metadata } from "next";
import { Lora, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Folio — Your Quote Collection",
  description: "Collect. Preserve. Revisit.",
  applicationName: "Folio",
  appleWebApp: {
    title: "Folio",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${lora.variable} ${sourceSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
