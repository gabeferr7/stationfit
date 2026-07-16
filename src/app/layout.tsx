import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { EnrollmentProvider } from "@/components/enrollment-provider";
import { WhatsAppFloat } from "@/components/whatsapp-float";

const bebasNeue = Bebas_Neue({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl = "https://stationfit.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "StationFit | Academia em Belo Horizonte - Centro",
    template: "%s | StationFit",
  },
  description:
    "Academia StationFit no Centro de Belo Horizonte. Musculação, Muay Thai, Fit Dance e Ciclismo Indoor em um ambiente moderno e climatizado. Agende sua aula experimental grátis.",
  keywords: [
    "academia em Belo Horizonte",
    "academia Centro BH",
    "musculação Belo Horizonte",
    "Muay Thai Belo Horizonte",
    "Fit Dance Belo Horizonte",
    "ciclismo indoor Belo Horizonte",
    "StationFit",
  ],
  authors: [{ name: "StationFit" }],
  openGraph: {
    title: "StationFit | Academia em Belo Horizonte - Centro",
    description:
      "Musculação, Muay Thai, Fit Dance e Ciclismo Indoor em um ambiente moderno preparado para transformar resultados.",
    url: siteUrl,
    siteName: "StationFit",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "StationFit | Academia em Belo Horizonte - Centro",
    description:
      "Musculação, Muay Thai, Fit Dance e Ciclismo Indoor em um ambiente moderno preparado para transformar resultados.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-brand-black text-white">
        <EnrollmentProvider>
          {children}
          <WhatsAppFloat />
        </EnrollmentProvider>
      </body>
    </html>
  );
}
