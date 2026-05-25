import type { Metadata } from "next";
import { Oswald, Inter } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "KFZ Sachverständiger Bayreuth | Sachverständigenbüro Kimel",
  description:
    "Ihr unabhängiger KFZ-Sachverständiger & Gutachter in Bayreuth. Schadensgutachten, Wertgutachten, Reparaturbestätigungen. KFZ-Meister Eduard Kimel — bei Haftpflichtschäden kostenlos. ☎ +49 162 6883779",
  keywords: [
    "KFZ Gutachter Bayreuth",
    "Sachverständiger Bayreuth",
    "Schadensgutachten Bayreuth",
    "Wertgutachten Bayreuth",
    "KFZ Meister Bayreuth",
    "Unfallgutachten Bayreuth",
    "Fahrzeugbewertung Bayreuth",
    "Kfz Sachverständiger Oberfranken",
    "Eduard Kimel",
    "SVB Kimel",
  ],
  authors: [{ name: "Eduard Kimel" }],
  creator: "Sachverständigenbüro Kimel",
  openGraph: {
    title: "KFZ Sachverständiger Bayreuth | Sachverständigenbüro Kimel",
    description:
      "Unabhängiger KFZ-Gutachter in Bayreuth. Schadensgutachten, Wertgutachten, Fahrzeugbewertungen. Bei Haftpflichtschäden übernimmt die Versicherung alle Kosten.",
    type: "website",
    locale: "de_DE",
    siteName: "Sachverständigenbüro Kimel",
  },
  twitter: {
    card: "summary_large_image",
    title: "KFZ Sachverständiger Bayreuth | Eduard Kimel",
    description: "Ihr unabhängiger KFZ-Gutachter in Bayreuth. Kostenlos bei Haftpflichtschäden.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: "https://kfz-gutachter-bayreuth.com",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://kfz-gutachter-bayreuth.com",
  name: "Sachverständigenbüro Kimel",
  alternateName: "SVB Kimel",
  description:
    "Unabhängiges Sachverständigenbüro für KFZ-Gutachten in Bayreuth. KFZ-Meister Eduard Kimel bietet Schadensgutachten, Wertgutachten, Fahrzeugbewertungen und Reparaturbestätigungen.",
  url: "https://kfz-gutachter-bayreuth.com",
  telephone: "+491626883779",
  email: "info@kfz-gutachter-bayreuth.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bayernring 2a",
    addressLocality: "Bayreuth",
    postalCode: "95448",
    addressCountry: "DE",
    addressRegion: "Bayern",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 49.9459,
    longitude: 11.5765,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "20:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "08:00",
      closes: "20:00",
      description: "Nach Vereinbarung",
    },
  ],
  priceRange: "€€",
  currenciesAccepted: "EUR",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  areaServed: {
    "@type": "GeoCircle",
    geoMidpoint: {
      "@type": "GeoCoordinates",
      latitude: 49.9459,
      longitude: 11.5765,
    },
    geoRadius: "50000",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "KFZ-Gutachten & Sachverständigenleistungen",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Schadensgutachten" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wertgutachten" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fahrzeugbewertung" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Reparaturbestätigung" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Kostenvoranschlag" } },
    ],
  },
  founder: {
    "@type": "Person",
    name: "Eduard Kimel",
    jobTitle: "KFZ-Technikmeister & Sachverständiger",
  },
  sameAs: [
    "https://www.instagram.com/kfz_sachverstaendiger_kimel/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="de"
      className={`${oswald.variable} ${inter.variable}`}
      style={{ scrollBehavior: "smooth" }}
    >
      <head>
        <meta name="geo.region" content="DE-BY" />
        <meta name="geo.placename" content="Bayreuth" />
        <meta name="geo.position" content="49.9459;11.5765" />
        <meta name="ICBM" content="49.9459, 11.5765" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "var(--font-inter), Inter, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
