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
            <p>Anyone can vibe-code a growth bandaid. I build the unit economics, attribution, and AI systems that hold up in a board meeting and get companies acquired.</p>
            <div>
              <span>Board-ready CAC</span>
              <span>Revenue attribution</span>
              <span>Organic &amp; AEO</span>
              <span>Production AI ops</span>
            </div>
          </div>
        </section>

        <section className={`${styles.manifesto} ${styles.reveal}`} aria-labelledby="principles-title">
          <div className={styles.manifestoIntro}>
            <p>Experience goes deeper than prompts</p>
            <h2 id="principles-title">Healthy growth foundations, board-ready metrics, and production code in one seat.</h2>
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
            <p>5 systems founders actually need</p>
            <h3>Growth infrastructure built for board meetings, real scale, and buyer diligence.</h3>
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
            <h3>Built under pressure. Measured in revenue, clean data, and two acquisitions.</h3>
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
            <p>Why expertise matters</p>
            <h3>Quick fixes break when spend scales. Foundations compound through an exit.</h3>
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
            <h2>Focused full-time at Abode. Open to selective 14-day founder sprints.</h2>
          </div>
          <div className={styles.contactDetails}>
            <p>If your board numbers do not match Stripe, paid CAC is creeping up, or your growth stack needs a real foundation before your next round, send a note. I take on occasional 14-day sprints on CAC modeling, warehouse attribution, and paid-search waste.</p>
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
