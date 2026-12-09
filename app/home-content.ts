export const principles = [
  {
    number: "01",
    title: "Revenue truth before spend",
    body: "Catch SQL revenue fan-outs, broken ad_id joins, and bad free-trial CPC math before scaling paid budgets.",
  },
  {
    number: "02",
    title: "Full-funnel, not outbound spam",
    body: "Top-of-funnel enrichment is a commodity. Real leverage lives in warehouse attribution, paid unit economics, programmatic AEO/SEO, and lifecycle conversion.",
  },
  {
    number: "03",
    title: "Production AI with hard guardrails",
    body: "Deterministic QA gates, isolated client credentials, and token-disciplined agent loops that ship daily work instead of fragile demos.",
  },
] as const;

export const portfolioProjects = [
  {
    number: "01",
    title: "Unit economics & CAC governance",
    system: "Model ARR bridges, separate matured paid-eligible CAC from blended noise, and mathematically stress-test trial CPC ceilings before scaling ad spend.",
    outcome: "Capital allocation tied to real payback instead of vanity platform ROAS.",
  },
  {
    number: "02",
    title: "PostHog warehouse & creative attribution",
    system: "Define canonical account/property-grain funnels, charge-grain revenue contracts, and utm_content/ad_id warehouse joins across paid channels.",
    outcome: "Creative-level CPA tied directly to database revenue.",
  },
  {
    number: "03",
    title: "Autonomous local growth & AEO engines",
    system: "Wire GA4, Google Search Console, weekly DataForSEO SERP scans, and templated creative pipelines with human approval gates and live verification.",
    outcome: "+46.5% organic click lift in 28 days without adding agency headcount.",
  },
  {
    number: "04",
    title: "Internal AI brains & paid-search waste audits",
    system: "Build automated Box-to-RAG knowledge pipelines, authenticated executive dashboards, and keyword-level paid-search CPC ceiling monitors.",
    outcome: "Zero-mismatch weekly search audits and real-time leadership visibility.",
  },
  {
    number: "05",
    title: "Multi-agent GTM control plane",
    system: "Operate an 11-profile Linux agent fleet with 50+ automated analytics, competitive intel, and client reporting routines plus a local Apple Silicon LLM harness.",
    outcome: "One operator ships the output of a 4–5 person growth ops pod.",
  },
] as const;

export const proof = [
  {
    href: "/case-studies/abode-money",
    company: "Abode Money",
    logo: "/logos/abode.svg",
    result: "Growth & attribution architecture",
    detail: "Unit-economics modeling, PostHog warehouse attribution, programmatic county SEO/AEO, and automated daily growth intelligence for a Sequoia and Drive Capital-backed Austin fintech.",
  },
  {
    href: "/case-studies/truv",
    company: "Truv to Checkr",
    logo: "/logos/truv.svg",
    result: "GTM data layer to acquisition",
    detail: "Built the HubSpot Ops Hub CRM model, Clay and Pipedream routing and enrichment, BigQuery/ClickHouse attribution, and AI-assisted outbound ahead of Checkr's acquisition.",
  },
  {
    href: "/case-studies/zappyride",
    company: "ZappyRide to J.D. Power",
    logo: "/logos/jdpower.svg",
    result: "Startup to acquisition",
    detail: "Built the brand, content engine, and category authority that supported 100% YoY revenue growth at near-zero CAC through acquisition by J.D. Power.",
  },
] as const;

export const technicalProof = [
  ["Attribution & Analytics", "PostHog (HogQL, Warehouse), SQL, BigQuery, ClickHouse, GA4, GSC, DataForSEO"],
  ["Engineering & APIs", "Python, TypeScript, Next.js, REST/GraphQL, webhooks, Linux"],
  ["Lifecycle & Paid Scale", "Meta & Google Ads, Knock, SendGrid, HubSpot, Intercom"],
  ["Applied AI & Agents", "Hermes Agent, Claude Code, Codex, MCP, RAG pipelines, llama.cpp / MLX"],
] as const;

export const documentationSteps = [
  ["Problem", "Name the revenue bottleneck in plain language."],
  ["Decision", "Show the options, tradeoffs, and why you chose the path."],
  ["System", "Map the workflow from input through handoff and measurement."],
  ["Result", "Use the number that changed, plus what you learned when it broke."],
] as const;
