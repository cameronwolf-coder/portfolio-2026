import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  documentationSteps,
  portfolioProjects,
  principles,
  proof,
  technicalProof,
} from "./home-content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cameronwolf.info"),
  title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
  description:
    "Growth Lead at Abode Money. Unit economics, PostHog attribution warehouses, programmatic SEO/AEO engines, and production AI GTM systems built by Cameron Wolf.",
  alternates: { canonical: "https://www.cameronwolf.info" },
  openGraph: {
    title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
    description:
      "Unit economics, attribution architecture, and production AI-native GTM systems built by Cameron Wolf.",
    url: "https://www.cameronwolf.info",
    siteName: "Cameron Wolf",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Lead & AI-Native GTM Systems | Cameron Wolf",
    description:
      "Unit economics, attribution architecture, and production AI-native GTM systems built by Cameron Wolf.",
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
    <div className={styles.page}>
      <script type="application/ld+json">{personJsonLdHtml}</script>
      <a className={styles.skipLink} href="#main-content">
        Skip to content
      </a>

      <header className={styles.siteHeader}>
        <Link className={styles.wordmark} href="/" aria-label="Cameron Wolf, home">
          CW
        </Link>
        <nav className={styles.nav} aria-label="Primary navigation">
          <a href="#systems">Systems</a>
          <a href="#proof">Proof</a>
          <Link href="/cac">CAC Tool</Link>
        </nav>
        <a className={styles.headerContact} href="mailto:cameron@cameronwolf.info">
          Email Cameron
        </a>
      </header>

      <main id="main-content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <h1 id="hero-title" className={styles.nameplate}>
            <span>CAMERON</span><span aria-hidden="true">.</span><span>WOLF</span>
          </h1>

          <div className={styles.heroMedia}>
            <Image
              className={styles.heroImage}
              src="/headshot.jpg"
              alt="Cameron Wolf, GTM engineer and systems builder"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 96vw"
            />
            <div className={styles.heroCaption}>
              <span>Cameron Wolf</span>
              <span>Growth Lead @ Abode Money · 2x acquired (Checkr, J.D. Power)</span>
            </div>
          </div>

          <div className={styles.heroStatement}>
            <p>I build the attribution, CAC, and AI growth systems behind measurable revenue.</p>
            <div>
              <span>Unit economics</span>
              <span>PostHog &amp; SQL</span>
              <span>Programmatic AEO/SEO</span>
              <span>AI GTM systems</span>
            </div>
          </div>
        </section>

        <section className={`${styles.manifesto} ${styles.reveal}`} aria-labelledby="principles-title">
          <div className={styles.manifestoIntro}>
            <p>Full-funnel growth engineering</p>
            <h2 id="principles-title">Revenue truth, paid unit economics, and production code in one seat.</h2>
          </div>
          <div className={styles.principleCloud}>
            {principles.map((principle) => (
              <article key={principle.number} className={styles.principle}>
                <span>{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="systems" className={styles.chapter} aria-labelledby="systems-title">
          <div className={styles.chapterHeading}>
            <h2 id="systems-title">SYSTEMS</h2>
          </div>
          <div className={`${styles.chapterIntro} ${styles.reveal}`}>
            <p>5 builds worth keeping</p>
            <h3>Revenue infrastructure that survives real inputs, real handoffs, and a bad Tuesday.</h3>
          </div>
          <div className={styles.projectRail} tabIndex={0} aria-label="Portfolio systems, scroll horizontally for more">
            {portfolioProjects.map((project) => (
              <article key={project.number} className={styles.projectCard}>
                <div className={styles.projectMeta}>
                  <span>{project.number}</span>
                  <span>GTM system</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.system}</p>
                <p className={styles.projectOutcome}>{project.outcome}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="proof" className={styles.chapter} aria-labelledby="proof-title">
          <div className={styles.chapterHeading}>
            <h2 id="proof-title">PROOF</h2>
          </div>
          <div className={`${styles.chapterIntro} ${styles.reveal}`}>
            <p>Selected work</p>
            <h3>Built under pressure. Measured in customers, pipeline, and an acquisition.</h3>
          </div>
          <div className={styles.proofGrid}>
            {proof.map((item) => (
              <Link key={item.href} href={item.href} className={`${styles.proofCard} ${styles.reveal}`}>
                <span className={styles.proofLogo}>
                  <Image src={item.logo} alt={`${item.company} logo`} width={160} height={64} />
                </span>
                <span className={styles.proofCompany}>{item.company}</span>
                <h3>{item.result}</h3>
                <p>{item.detail}</p>
                <span className={styles.readLink}>Read the case study <span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
        </section>

        <section id="method" className={styles.chapter} aria-labelledby="method-title">
          <div className={styles.chapterHeading}>
            <h2 id="method-title">METHOD</h2>
          </div>
          <div className={`${styles.chapterIntro} ${styles.reveal}`}>
            <p>How I document a build</p>
            <h3>Start with the bottleneck. Show the decisions. End with what changed.</h3>
          </div>
          <div className={styles.methodGrid}>
            <ol className={styles.documentationList}>
              {documentationSteps.map(([title, detail], index) => (
                <li key={title} className={styles.reveal}>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ol>
            <aside className={`${styles.technicalRoom} ${styles.reveal}`} aria-labelledby="technical-title">
              <p>Technical proof, kept in proportion</p>
              <h3 id="technical-title">Enough depth to ship. Enough judgment to keep it simple.</h3>
              <dl className={styles.technicalList}>
                {technicalProof.map(([title, tools]) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section id="contact" className={styles.contact}>
          <div className={styles.contactCopy}>
            <p>Growth Lead at Abode Money · Not actively looking</p>
            <h2>Focused full-time at Abode. Open to the occasional founder advisory sprint.</h2>
          </div>
          <div className={styles.contactDetails}>
            <p>Happy to trade notes with other founders and operators, or take on a short 14-day sprint around CAC modeling, PostHog attribution, paid-search waste, or AI GTM workflows.</p>
            <div className={styles.contactLinks}>
              <a href="mailto:cameron@cameronwolf.info">Email Cameron</a>
              <Link href="/cac">
                Try the CAC Ceiling Tool <span aria-hidden="true">→</span>
              </Link>
              <a href="https://www.linkedin.com/in/camwolf/" target="_blank" rel="noopener noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Cameron Wolf</span>
        <span>Growth Lead @ Abode Money · selective advisory · systems</span>
      </footer>
    </div>
  );
}
