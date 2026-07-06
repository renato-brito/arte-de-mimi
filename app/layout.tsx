import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const siteName = "Artes da Mimi";
const description =
  "Amigurumis artesanais feitos sob encomenda, com carinho, acabamento delicado e personalidade em cada pontinho.";
const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});
const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: `${siteName} | Amigurumis feitos à mão`,
  description,
  openGraph: {
    title: `${siteName} | Amigurumis feitos à mão`,
    description,
    type: "website",
    locale: "pt_BR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
