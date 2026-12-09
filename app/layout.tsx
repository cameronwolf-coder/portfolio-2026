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
  title: "Cameron Wolf | Growth Lead & AI-Native GTM Systems Architect",
  description: "Growth Lead at Abode Money and AI-native GTM systems architect. Builds unit-economics models, PostHog attribution warehouses, programmatic SEO/AEO engines, and production agent workflows. Previously scaled ZappyRide to its J.D. Power acquisition.",
  keywords: ["growth lead", "GTM engineer", "AI-native GTM", "PostHog attribution", "unit economics", "CAC modeling", "programmatic SEO", "Abode Money", "ZappyRide", "J.D. Power", "fractional growth advisor"],
  authors: [{ name: "Cameron Wolf" }],
  openGraph: {
    title: "Cameron Wolf | Growth Lead & AI-Native GTM Systems Architect",
    description: "Growth Lead at Abode Money. Unit economics, PostHog attribution, programmatic SEO/AEO, and production AI GTM systems.",
    url: "https://cameronwolf.info",
    siteName: "Cameron Wolf Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cameron Wolf | Growth Lead & AI-Native GTM Systems Architect",
    description: "Growth Lead at Abode Money. Unit economics, PostHog attribution, and production AI GTM systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Cameron Wolf",
  "jobTitle": "Growth Lead & AI-Native GTM Systems Architect",
  "description": "Growth Lead at Abode Money specializing in unit economics, PostHog warehouse attribution, programmatic SEO/AEO, and production AI-native GTM systems.",
  "url": "https://cameronwolf.info",
  "email": "cameron@cameronwolf.info",
  "sameAs": [
    "https://www.linkedin.com/in/camwolf/"
  ],
  "knowsAbout": [
    "Growth Engineering",
    "GTM Engineering",
    "Unit Economics & CAC Modeling",
    "PostHog & Data Warehouse Attribution",
    "Programmatic SEO & AEO",
    "Paid Acquisition Architecture",
    "Production AI Agent Workflows",
    "Python & SQL",
    "Lifecycle Automation"
  ],
  "alumniOf": {
    "@type": "EducationalOrganization",
    "name": "University of Michigan"
  },
  "worksFor": {
    "@type": "Organization",
    "name": "Abode Money"
  },
  "award": [
    "+2000% Audience Growth at ZappyRide",
    "Facilitated ZappyRide acquisition by J.D. Power",
    "200% Website Traffic Increase at Keller Williams"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={{ colorScheme: "dark" }}>
      <head>
        <meta name="theme-color" content="#171717" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
