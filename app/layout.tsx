import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GTMProvider } from "@/components/GTMProvider";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Curso de Psicanálise | Andreia Viana",
  description:
    "Aprenda psicanálise de forma prática e transformadora com Andreia Viana. Método exclusivo para quem quer se conhecer profundamente e ajudar outras pessoas.",
  keywords: [
    "curso de psicanálise",
    "psicanálise online",
    "Andreia Viana",
    "formação em psicanálise",
    "auto-conhecimento",
    "psicologia",
    "freud",
    "lacan",
  ],
  authors: [{ name: "Andreia Viana" }],
  creator: "Andreia Viana",
  publisher: "Andreia Viana",
  openGraph: {
    title: "Curso de Psicanálise | Andreia Viana",
    description:
      "Aprenda psicanálise de forma prática e transformadora com Andreia Viana. Método exclusivo para autoconhecimento.",
    type: "website",
    locale: "pt_BR",
    siteName: "Curso de Psicanálise - Andreia Viana",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://exemplo.com.br",
  },
  twitter: {
    card: "summary_large_image",
    title: "Curso de Psicanálise | Andreia Viana",
    description:
      "Aprenda psicanálise de forma prática e transformadora com Andreia Viana.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || "https://exemplo.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        <GTMProvider>{children}</GTMProvider>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
