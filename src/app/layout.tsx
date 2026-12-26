import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://i9websites.com.br"),
  title: {
    default:
      "inove Websites | Criação de Websites e Landing Pages Profissionais",
    template: "%s | i9 Websites",
  },
  description:
    "Desenvolvimento de websites institucionais, landing pages de alta conversão, design digital e manutenção web. Transforme sua ideia em uma presença online profissional com a i9 Websites.",
  keywords: [
    "criação de websites",
    "desenvolvimento de sites",
    "landing page",
    "landing pages profissionais",
    "design de sites",
    "web design",
    "manutenção de sites",
    "sites responsivos",
    "site institucional",
    "i9 Websites",
  ],
  authors: [{ name: "inove Websites", url: "https://i9websites.com.br" }],
  creator: "inove Websites",
  publisher: "inove Websites",
  alternates: {
    canonical: "/",
  },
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
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://i9websites.com.br",
    siteName: "i9 Websites",
    title: "inove Websites | Criação de Websites e Landing Pages Profissionais",
    description:
      "Transforme sua ideia em um website ou landing page de alta conversão. Design moderno, performance e manutenção sob medida para o seu negócio.",
    images: [
      {
        url: "/og-image.jpg", // coloque uma imagem 1200x630px dentro da pasta /public
        width: 1200,
        height: 630,
        alt: "inove Websites — Criação de Websites e Landing Pages",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "inove Websites | Criação de Websites e Landing Pages Profissionais",
    description:
      "Desenvolvimento de websites, landing pages de alta conversão e manutenção web sob medida.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
