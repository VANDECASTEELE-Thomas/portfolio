import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thomas Vandecasteele – Développeur web full-stack",
  description:
    "Développeur full-stack React, Next.js et .NET à Grenoble. Sites et applications SaaS, du cahier des charges au déploiement. Disponible en CDI, CDD ou freelance.",
  openGraph: {
    title: "Thomas Vandecasteele – Développeur web full-stack",
    description:
      "Sites et applications SaaS, du cahier des charges au déploiement. Disponible en CDI, CDD ou freelance.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
