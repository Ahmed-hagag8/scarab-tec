import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE } from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#06090f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Scarab Tec | Engineering Digital Solutions. Empowering Businesses.",
    template: "%s — SCARAB TEC",
  },
  description: SITE.tagline,
  applicationName: SITE.shortName,
  keywords: [
    "Scarab Tec",
    "software development company Egypt",
    "custom software Cairo",
    "ERP systems Egypt",
    "CRM development",
    "SaaS platform engineering",
    "Next.js development",
    "Laravel enterprise systems",
    "AI business automation",
    "شركة برمجيات في مصر",
    "تطوير أنظمة ERP و CRM",
    "برمجة مواقع ومنصات شركات",
  ],
  authors: [{ name: SITE.shortName, url: SITE.url }],
  creator: SITE.shortName,
  publisher: SITE.shortName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    url: SITE.url,
    siteName: SITE.shortName,
    title: "Scarab Tec | Engineering Digital Solutions. Empowering Businesses.",
    description: SITE.tagline,
    images: [
      {
        url: "/images/scarab-3d-blue.jpg",
        width: 1200,
        height: 675,
        alt: "Scarab Tec — Custom Software, SaaS, ERP & CRM Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scarab Tec | Engineering Digital Solutions. Empowering Businesses.",
    description: SITE.tagline,
    images: ["/images/scarab-3d-blue.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/images/scarab-icon.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.shortName,
      alternateName: SITE.name,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/images/scarab-icon.png`,
      },
      image: `${SITE.url}/images/scarab-3d-blue.jpg`,
      description: SITE.tagline,
      email: SITE.email,
      telephone: "+201021509316",
      foundingDate: "2026",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
      areaServed: ["EG", "MENA", "Worldwide"],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+201021509316",
        email: SITE.email,
        contactType: "sales",
        availableLanguage: ["English", "Arabic"],
      },
      sameAs: [SITE.socials.instagram, SITE.socials.facebook],
      knowsAbout: [
        "Custom Software Development",
        "ERP Systems",
        "CRM Systems",
        "SaaS Platforms",
        "Web & Mobile Applications",
        "AI & Business Automation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.shortName,
      description: SITE.tagline,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: ["en", "ar"],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" dir="ltr" className="h-full antialiased">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-full bg-[#06090f] text-white flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-full focus:bg-[#00c2ff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#03131f]"
        >
          Skip to main content
        </a>
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
