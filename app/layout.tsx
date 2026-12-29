import type { Metadata } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { portfolio } from "@/src/content/portfolio";

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(portfolio.siteUrl),
  title: portfolio.meta.title,
  description: portfolio.meta.description,
  keywords: [...portfolio.meta.keywords],
  authors: [{ name: portfolio.hero.name }],
  creator: portfolio.hero.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: portfolio.siteUrl,
    title: portfolio.meta.title,
    description: portfolio.meta.description,
    siteName: portfolio.hero.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolio.meta.title,
    description: portfolio.meta.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolio.hero.name,
  jobTitle: portfolio.hero.title,
  description: portfolio.about.copy,
  email: `mailto:${portfolio.contact.email}`,
  telephone: portfolio.contact.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    addressCountry: "IN",
  },
  url: portfolio.siteUrl,
  sameAs: [
    "https://www.behance.net/sruthivinod2",
    "https://www.linkedin.com/in/sruthi-suresh6590",
  ],
  knowsAbout: [
    "UI/UX Design",
    "Website Design",
    "Responsive Design",
    "Figma",
    "Wireframing",
    "Prototyping",
    "WordPress",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${instrumentSans.variable}`}
    >
      <body className="antialiased selection:bg-[var(--tape)] selection:text-[var(--ink)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[var(--tape)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[var(--ink)]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
