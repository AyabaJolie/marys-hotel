import type { Metadata } from "next";
import { Inter, Afacad } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const afacad = Afacad({
  variable: "--font-afacad",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My Guest's Place - Hôtel à Lomé, Togo",
  description: "Un havre de calme au cœur de Lomé. My Guest's Place vous offre confort, chaleur et authenticité pour un séjour inoubliable en terre togolaise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${afacad.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">{children}</body>
    </html>
  );
}
