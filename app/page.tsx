import type { Metadata } from "next";
import VanguardHome from "./components/VanguardHome";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cameronwolf.info"),
  title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
  description:
    "Growth Lead at Abode Money (2x acquired: Truv to Checkr, ZappyRide to J.D. Power). Board-ready CAC modeling, PostHog warehouse attribution, programmatic SEO/AEO, and production AI growth systems.",
  alternates: { canonical: "https://www.cameronwolf.info" },
  openGraph: {
    title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
    description:
      "Anyone can vibe-code a growth bandaid. I build the unit economics, attribution, and AI systems that hold up in a board meeting and get companies acquired.",
    url: "https://www.cameronwolf.info",
    siteName: "Cameron Wolf",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
    description:
      "Board-ready CAC, PostHog warehouse attribution, and production AI growth systems. 2x acquired (Checkr, J.D. Power).",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.cameronwolf.info/#person",
  name: "Cameron Wolf",
  url: "https://www.cameronwolf.info",
  jobTitle: "Growth Lead",
  worksFor: {
    "@type": "Organization",
    name: "Abode Money",
  },
  email: "cameron@cameronwolf.info",
  sameAs: ["https://www.linkedin.com/in/camwolf/", "https://lupine.agency"],
  knowsAbout: [
    "Growth Leadership",
    "GTM Engineering",
    "Unit Economics",
    "PostHog Attribution",
    "Programmatic SEO & AEO",
    "AI Agent Workflows",
    "Paid Acquisition",
  ],
} as const;

const personJsonLdHtml = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function Home() {
  return (
    <>
      <script type="application/ld+json">{personJsonLdHtml}</script>
      <VanguardHome />
    </>
  );
}
