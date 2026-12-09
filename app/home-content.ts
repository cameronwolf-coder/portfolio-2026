export const principles = [
  {
    number: "01",
    title: "Board-ready numbers before ad spend",
    body: "Platform dashboards inflate ROAS and hide refund drag. I reconcile database revenue, fix broken attribution joins, and prove real payback before you scale budget.",
  },
  {
    number: "02",
    title: "Foundations that hold up in diligence",
    body: "Anyone can bolt on a quick AI workflow or outbound script. Experience builds the CRM schema, unit economics, and repeatable channels that survive board scrutiny and M&A diligence.",
  },
  {
    number: "03",
    title: "One operator who ships the work",
    body: "No slide decks handed off to junior engineers. I write the SQL, wire PostHog and ad platforms, and run automated growth systems with hard QA gates.",
  },
] as const;

export const portfolioProjects = [
  {
    number: "01",
    title: "Board-ready CAC & payback models",
    system: "Separate matured paid-eligible CAC from blended noise, model 12-month ARR bridges, and stress-test free-trial CPC ceilings before increasing spend.",
    outcome: "Capital allocation tied to real cash payback instead of inflated ad-platform ROAS.",
  },
  {
    number: "02",
    title: "Ad-to-revenue warehouse attribution",
    system: "Connect ad-level Meta and Google spend directly to Stripe charges and account-level funnels in PostHog, BigQuery, or ClickHouse so revenue stops double-counting.",
    outcome: "Leadership sees which exact ads produce paying customers, down to the dollar.",
  },
  {
    number: "03",
    title: "Compounding organic & AI search engines",
    system: "Turn unmeasured local or category footprints into programmatic SEO and AEO engines backed by GA4, Search Console, weekly SERP tracking, and human-approved publishing.",
    outcome: "+46.5% organic click lift in 28 days without adding agency headcount.",
  },
  {
    number: "04",
    title: "Paid-search waste audits & private company AI brains",
    system: "Catch overpriced keywords bleeding budget every week and turn scattered internal docs into an authenticated company AI brain and executive dashboard.",
    outcome: "Zero-mismatch weekly search audits and instant answers for leadership.",
  },
  {
    number: "05",
    title: "Automated daily growth operations",
    system: "Run production multi-agent workflows across analytics, competitive tracking, and executive reporting with isolated credentials and deterministic QA checks.",
    outcome: "One technical operator delivers the output of a 4-5 person growth ops team.",
  },
] as const;

export const proof = [
  {
    href: "/case-studies/abode-money",
    company: "Abode Money",
    logo: "/logos/abode.svg",
    result: "Board-ready CAC & attribution foundation",
    detail: "Unit-economics governance, PostHog warehouse attribution, programmatic county SEO/AEO, and automated daily growth reporting for a Sequoia and Drive Capital-backed Austin fintech.",
  },
  {
    href: "/case-studies/truv",
    company: "Truv to Checkr",
    logo: "/logos/truv.svg",
    result: "Diligence-ready GTM engine to exit",
    detail: "Built the HubSpot CRM data model, automated routing and enrichment, BigQuery/ClickHouse revenue attribution, and AI-assisted outbound ahead of Checkr's acquisition.",
  },
  {
    href: "/case-studies/zappyride",
    company: "ZappyRide to J.D. Power",
    logo: "/logos/jdpower.svg",
    result: "Zero awareness to acquisition",
    detail: "Built the brand, category authority, and organic content engine that drove 100% YoY revenue growth at near-zero CAC through acquisition by J.D. Power.",
  },
] as const;

export const technicalProof = [
  ["Attribution & Analytics", "PostHog (HogQL, Warehouse), SQL, BigQuery, ClickHouse, GA4, GSC, DataForSEO"],
  ["Engineering & APIs", "Python, TypeScript, Next.js, REST/GraphQL, webhooks, Linux"],
  ["Lifecycle & Paid Scale", "Meta & Google Ads, Knock, SendGrid, HubSpot, Intercom"],
  ["Applied AI & Agents", "Hermes Agent, Claude Code, Codex, MCP, RAG pipelines, llama.cpp / MLX"],
] as const;

export const documentationSteps = [
  ["Bandaid: Ad-platform ROAS", "Foundation: Database revenue truth. Every dollar of spend reconciled against matured, post-refund charges in your warehouse."],
  ["Bandaid: Vibe-coded scripts", "Foundation: Auditable systems. Clean CRM schemas, documented metric contracts, and automated checks that survive turnover and buyer diligence."],
  ["Bandaid: Blind budget scaling", "Foundation: Math before spend. Stress-tested CPC ceilings and payback models that catch margin leaks before ad spend scales."],
  ["Bandaid: Fragile AI demos", "Foundation: Guardrailed production loops. Isolated credentials, deterministic QA gates, and daily reporting ready for a board deck."],
] as const;

export const advisorySprints = [
  {
    number: "01",
    duration: "14 Days",
    title: "CAC & Attribution Truth",
    forWho: "Teams spending $30K+/mo where ad dashboards and Stripe do not agree.",
    deliverable: "Reconciled database-to-Stripe revenue contract, ad-level Meta/Google attribution fix, and a board-ready CAC & payback model.",
  },
  {
    number: "02",
    duration: "14 Days",
    title: "Paid-Search Waste & AEO Audit",
    forWho: "High-CPC or multi-geo teams losing margin on bad keywords while sitting on unmeasured organic demand.",
    deliverable: "Keyword-level CPC ceiling audit, immediate spend cuts, and a prioritized SEO/AEO footprint map with automated weekly tracking.",
  },
  {
    number: "03",
    duration: "14-21 Days",
    title: "Guardrailed AI Growth Ops",
    forWho: "Lean teams that want 3x growth output without hiring 3 coordinators or shipping brittle scripts.",
    deliverable: "One live production workflow (private company AI brain over internal docs, competitive intel, or daily exec reporting) with hard QA gates.",
  },
] as const;
