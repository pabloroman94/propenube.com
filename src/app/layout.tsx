import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://propenube.com";

export const metadata: Metadata = {
  title: "Propenube — Software para Real Estate | Inmobiliarias y Desarrolladoras",
  description:
    "Plataformas cloud para inmobiliarias y desarrolladoras argentinas. Gestión de propiedades, publicación en portales, proyectos de pozo y más.",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Propenube — Software para Real Estate",
    description:
      "Plataformas cloud para inmobiliarias y desarrolladoras argentinas. Gestión de propiedades, publicación en portales, proyectos de pozo y más.",
    url: siteUrl,
    siteName: "Propenube",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Propenube — Software para Real Estate",
    description:
      "Plataformas cloud para inmobiliarias y desarrolladoras argentinas.",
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
    <html lang="es-AR" className={inter.variable}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement,t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){d.classList.add('dark')}else{d.classList.remove('dark')}}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Propenube",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "Plataformas cloud para inmobiliarias y desarrolladoras argentinas.",
              offers: {
                "@type": "Offer",
                availability: "https://schema.org/InStock",
                priceCurrency: "ARS",
              },
              author: {
                "@type": "Organization",
                name: "Propenube",
                url: siteUrl,
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
