import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { company } from "@/config/company";
import { JsonLd } from "@/components/JsonLd";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-inter",
});

const seoTitle =
  "Protenmix Engenharia | Execução de Protensão em Recife e Nordeste";
const seoDescription =
  "Especialistas em execução de protensão com cordoalhas engraxadas em PE, PB, AL e RN. Liderança técnica do Eng. Elígio Medeiros (mais de 40 anos de experiência). Solicite seu orçamento.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1F2A",
};

export const metadata: Metadata = {
  metadataBase: new URL(company.siteUrl),
  title: seoTitle,
  description: seoDescription,
  keywords: [
    "protensão não aderente",
    "concreto protendido Recife",
    "cordoalhas engraxadas Pernambuco",
    "execução de protensão",
    "laje protendida PE PB AL RN",
    "Protenmix Engenharia",
  ],
  authors: [{ name: company.brandName, url: company.siteUrl }],
  creator: company.brandName,
  publisher: company.legalName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // O canonical é definido em cada página (app/page.tsx e app/privacidade/page.tsx)
  // para que novas páginas não herdem o da home por engano.
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: company.siteUrl,
    siteName: company.brandName,
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/images/hero-protensao.jpg",
        width: 1200,
        height: 630,
        alt: "Execução de Protensão com Cordoalhas Engraxadas — Protenmix Engenharia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: ["/images/hero-protensao.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-cyan focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-white focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
