import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

const ipiranga = localFont({
  src: [
    { path: "./fonts/Ipiranga-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Ipiranga-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Ipiranga-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/Ipiranga-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-ipiranga",
  display: "swap",
});

const heaters = localFont({
  src: "./fonts/Heaters.otf",
  variable: "--font-heater",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://redepedrabranca.com.br"),
  title: {
    default: "Rede Pedra Branca — Postos de combustíveis no Espírito Santo",
    template: "%s · Rede Pedra Branca",
  },
  description:
    "Há mais de três décadas movendo o Espírito Santo. 9 unidades em Ibiraçu, Fundão, Aracruz, Serra e Vitória.",
  keywords: [
    "posto de gasolina",
    "combustível",
    "Espírito Santo",
    "Ibiraçu",
    "Fundão",
    "Aracruz",
    "Serra",
    "Vitória",
    "Rede Pedra Branca",
  ],
  openGraph: {
    title: "Rede Pedra Branca",
    description:
      "Há mais de três décadas movendo o Espírito Santo. 9 unidades em 5 cidades.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${ipiranga.variable} ${heaters.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
