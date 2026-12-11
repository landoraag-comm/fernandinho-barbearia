import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { site } from "@/config/site";

export const metadata: Metadata = {
  // endereço público do site — usado para montar os links absolutos do preview (WhatsApp etc.)
  metadataBase: new URL("https://fernandinho-barbearia.web.app"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: `${site.tagline} desde ${site.since}. Atendimento com hora marcada: agende seu corte e sua barba online.`,
  icons: {
    icon: [
      { url: "/brand/favicon-fernandinho.svg", type: "image/svg+xml" },
      { url: "/brand/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: { url: "/brand/icon-180.png", sizes: "180x180" },
  },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: `${site.slogan} Agende seu horário ✂️`,
    url: "/",
    siteName: site.name,
    locale: "pt_BR",
    type: "website",
    // card que aparece ao mandar o link no WhatsApp/Instagram/Facebook (1200×630)
    images: [{ url: "/og-fernandinho.jpg", width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.slogan,
    images: ["/og-fernandinho.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  // ocupa a tela toda e respeita as "áreas seguras" (barra do navegador, notch, barra de gestos)
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Antonio:wght@400..700&family=DM+Sans:opsz,wght@9..40,300..700&family=Playfair+Display:ital,wght@1,400..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
