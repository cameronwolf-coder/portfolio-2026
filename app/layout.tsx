import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-editorial-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cameron Wolf | Growth Lead & GTM Systems Builder",
  description: "Growth Lead at Abode Money with two startup acquisitions (Truv acquired by Checkr; ZappyRide acquired by J.D. Power). Builds CAC models, PostHog attribution warehouses, programmatic SEO/AEO engines, and AI GTM workflows.",
  keywords: ["growth lead", "GTM engineer", "AI-native GTM", "PostHog attribution", "unit economics", "CAC modeling", "programmatic SEO", "Abode Money", "Truv", "Checkr", "ZappyRide", "J.D. Power"],
  authors: [{ name: "Cameron Wolf" }],
  openGraph: {
    title: "Cameron Wolf | Growth Lead & GTM Systems Builder",
    description: "Growth Lead at Abode Money. 2x acquired (Truv to Checkr, ZappyRide to J.D. Power). Unit economics, PostHog attribution, and AI GTM systems.",
    url: "https://cameronwolf.info",
    siteName: "Cameron Wolf Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cameron Wolf | Growth Lead & GTM Systems Builder",
    description: "Growth Lead at Abode Money. 2x acquired (Truv to Checkr, ZappyRide to J.D. Power). Unit economics, PostHog attribution, and AI GTM systems.",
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
    "Helped lead Truv through acquisition by Checkr",
    "Facilitated ZappyRide acquisition by J.D. Power (100% YoY revenue growth)",
    "+2000% Audience Growth and 400K portal users at Sweet Express"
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
        <meta name="theme-color" content="#050505" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased bg-[#050505] text-[#F5F4F0]`}
      >
        {children}
      </body>
    </html>
  );
}
