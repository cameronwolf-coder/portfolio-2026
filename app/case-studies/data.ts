import { Rocket, TrendingUp, Building2, RefreshCw, LucideIcon } from "lucide-react";

export interface CaseStudyMetric {
  value: string;
  label: string;
}

export interface CaseStudy {
  slug: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  icon: LucideIcon;
  accent: "maroon" | "teal";
  metrics: CaseStudyMetric[];
  situation: string;
  insight: string;
  action: string;
  result: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "zappyride",
    company: "ZappyRide → J.D. Power",
    role: "Director of Marketing",
    period: "April 2021 – May 2023",
    summary:
      "Built the brand, content engine, and growth strategy that helped an early-stage EV marketplace get acquired by J.D. Power.",
    icon: Rocket,
    accent: "maroon",
    metrics: [
      { value: "100%", label: "YoY Revenue" },
      { value: "EXIT", label: "Acquired by J.D. Power" },
      { value: "#1", label: "EV Content Authority" },
    ],
    situation:
      "ZappyRide was an early-stage EV marketplace with no brand awareness, entering a market dominated by legacy auto publishers like Edmunds, KBB, and Cars.com. The company had strong product (tools that helped consumers compare EVs and calculate total cost of ownership) but zero content presence, no editorial strategy, and no way to build trust with the buyers who needed it most.",
    insight:
      "Purchase anxiety, not price, was the real barrier to EV adoption. Consumers weren't comparison shopping; they were stuck at 'should I even consider an EV?' The incumbents were publishing specs and reviews, but nobody was creating the educational, trust-building content that moved buyers from curiosity to confidence. That gap was our opening: own the narrative, and you own the category.",
    action:
      "Built the brand from scratch: website, visual identity, and messaging architecture that positioned ZappyRide as the trusted EV authority, not just another listings site. Launched ZappyCast, an industry podcast that gave us a direct line to OEMs, dealers, and thought leaders. Created a content engine that published educational articles, buying guides, and cost-of-ownership tools at a pace the legacy publishers couldn't match. Drove 100% YoY revenue growth through organic and content-led channels while keeping acquisition costs near zero.",
    result:
      "ZappyRide was acquired by J.D. Power in May 2023. The brand positioning, content authority, and audience trust we built were direct contributors to acquisition value. J.D. Power wasn't just buying the product, they were buying the audience and the authority we'd created in the EV space.",
  },
  {
    slug: "sweet-express",
    company: "Sweet Express",
    role: "Marketing Manager",
    period: "February 2019 – April 2021",
    summary:
      "Built a regional trucking company's entire digital presence from scratch, driving 2,000% audience growth and 400K portal users in the first year.",
    icon: TrendingUp,
    accent: "teal",
    metrics: [
      { value: "2,000%", label: "Audience Growth" },
      { value: "400K", label: "First-Year Users" },
      { value: "15%+", label: "Engagement Rate" },
    ],
    situation:
      "Sweet Express was a regional trucking company in Michigan with no digital marketing presence. The brand had a strong local reputation but no social media footprint, no recruitment portal, and no scalable way to attract new drivers or build brand awareness beyond word-of-mouth.",
    insight:
      "Trucking companies in the region weren't investing in brand or digital presence. The competitive landscape was wide open online. A strong social and content strategy paired with a recruitment-focused portal could differentiate Sweet Express from every other carrier in Michigan and turn digital presence into a real driver of revenue and recruitment.",
    action:
      "Built the entire social media presence and brand from scratch. Launched an onboarding portal focused on driver recruitment that streamlined the hiring pipeline. Built an e-commerce store and managed social media to 15%+ engagement rates across 25K+ followers. Created a content system that positioned Sweet Express as a brand, not just a carrier.",
    result:
      "2,000% audience growth. 400,000 portal users in the first 12 months. Increased revenue year over year and established a brand presence that few competitors in Michigan could rival. Proved that even in a traditional industry, digital-first brand building drives real business outcomes.",
  },
  {
    slug: "abode-money",
    company: "Abode Money · Austin Consumer Fintech",
    role: "Growth Lead",
    period: "August 2026 – Present",
    summary:
      "Leading unit-economics governance, PostHog warehouse attribution, programmatic county SEO/AEO, and automated growth intelligence for a Sequoia and Drive Capital-backed homeowner fintech.",
    icon: Building2,
    accent: "maroon",
    metrics: [
      { value: "100%", label: "Reconciled Metric Contract" },
      { value: "3,973", label: "County SEO/AEO Pages" },
      { value: "Daily", label: "Automated Exec Intel" },
    ],
    situation:
      "Abode Money (backed by Sequoia and Drive Capital) was scaling automated homeowner property-tax savings into a broader recurring personal finance platform. Rapid paid growth had outpaced attribution instrumentation, creative-level CPA visibility, and organic search measurement.",
    insight:
      "Scaling paid spend blindly without creative-to-revenue attribution or strict unit-economics ceilings burns margin fast. Locking down the PostHog property-grain metric contract, mathematically stress-testing new offers before scaling, and activating an unmeasured multi-thousand-URL local footprint creates compounding growth without linear ad spend.",
    action:
      "Defined the canonical PostHog property-grain funnel and charge-grain revenue contract, specified the missing utm_content and ad_id Data Warehouse join for creative-level CPA reporting, built interactive CAC and trial unit-economics models with leadership, inventoried 3,973 live county-level pages for $0-CAC organic/AEO capture, and deployed automated daily PostHog, competitive, and creative intelligence pipelines.",
    result:
      "Aligned executive leadership, external media buyers, engineering, and lifecycle operations around a single verified metric contract, preventing premature spend on unvalidated trial assumptions while building an automated technical growth foundation.",
  },
  {
    slug: "truv",
    company: "Truv → Checkr",
    role: "Senior Marketing Manager",
    period: "September 2025 – August 2026",
    summary:
      "Built the GTM data layer, CRM architecture, enrichment pipelines, and revenue attribution ahead of Truv's acquisition by Checkr.",
    icon: Building2,
    accent: "teal",
    metrics: [
      { value: "EXIT", label: "Acquired by Checkr" },
      { value: "100%", label: "Auditable Pipeline Attribution" },
      { value: "0", label: "Manual Lead Routing" },
    ],
    situation:
      "Truv (Series B income and employment verification SaaS) had a complex B2B product for financial services but lacked a unified CRM schema, automated lead routing, and auditable attribution connecting campaign activity to pipeline.",
    insight:
      "Without a clean CRM data model, routing logic, and warehouse attribution, every campaign required manual lifts and every pipeline report was guesswork. Fixing the infrastructure turned pipeline generation into a repeatable system.",
    action:
      "Architected the HubSpot Ops Hub data model with custom objects and calculated properties. Built automated lead routing, enrichment, and lifecycle pipelines via Clay and Pipedream. Wired BigQuery and ClickHouse for pipeline attribution and revenue forecasting, and connected SmartLead, Knock, and SendGrid with AI-assisted outbound workflows.",
    result:
      "Eliminated manual lead routing, established an auditable attribution layer for revenue forecasting, and helped lead the GTM engine through Truv's acquisition by Checkr.",
  },
  {
    slug: "inspiration-mobility",
    company: "Inspiration Mobility",
    role: "Marketing Manager",
    period: "2023 – 2024",
    summary:
      "Overhauled marketing infrastructure and introduced AI-powered workflows for an EV infrastructure company.",
    icon: RefreshCw,
    accent: "teal",
    metrics: [
      { value: "25%", label: "Marketing ROI Increase" },
      { value: "30%", label: "Engagement Increase" },
      { value: "0", label: "Manual Campaigns" },
    ],
    situation:
      "Inspiration Mobility is an electric vehicle infrastructure company that was running marketing on legacy tools with manual processes. Campaigns took days to build, analytics were fragmented across disconnected platforms, and the team was spending more time on execution mechanics than strategy. The marketing operation was a bottleneck, not an accelerator.",
    insight:
      "The bottleneck wasn't strategy. It was infrastructure. The team had good ideas but no system to execute them at speed. Every campaign required manual assembly, every report required manual data pulls, and every optimization required starting from scratch. Fix the infrastructure, and strategy execution becomes instant instead of incremental.",
    action:
      "Led a complete Salesforce Marketing Cloud migration, consolidating fragmented tools into a single platform with unified data, automated workflows, and real-time analytics. Deployed advanced attribution modeling to finally connect marketing spend to revenue outcomes. Introduced AI-powered content workflows that cut production time from days to hours. Led a full rebranding initiative that modernized the company's market presence.",
    result:
      "25% increase in marketing ROI. 30% increase in engagement across all channels. Eliminated manual campaign workflows entirely. What used to take days now runs autonomously. The infrastructure transformation turned marketing from a cost center into a measurable growth driver.",
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function getAllSlugs(): string[] {
  return caseStudies.map((cs) => cs.slug);
}
