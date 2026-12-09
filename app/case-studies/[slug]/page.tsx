import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getAllSlugs, getCaseStudy } from "../data";

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return { title: "Case Study Not Found" };
  return {
    title: `${cs.company} | Cameron Wolf`,
    description: cs.summary,
    openGraph: {
      title: `${cs.company} Case Study | Cameron Wolf`,
      description: cs.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const currentIndex = caseStudies.findIndex((c) => c.slug === slug);
  const nextStudy = caseStudies[(currentIndex + 1) % caseStudies.length];

  const sections = [
    { label: "Situation", body: cs.situation },
    { label: "Insight", body: cs.insight },
    { label: "Action", body: cs.action },
    { label: "Result", body: cs.result },
  ];

  return (
    <div className="relative min-h-[100dvh] bg-[#050505] text-[#F5F4F0] selection:bg-[#8B1E3F] selection:text-white">
      {/* Fixed Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-36 left-[14%] h-[480px] w-[480px] rounded-full opacity-[0.16]"
          style={{
            background:
              "radial-gradient(circle, rgba(139,30,63,0.75) 0%, rgba(139,30,63,0) 70%)",
          }}
        />
        <div
          className="absolute bottom-[-160px] right-[12%] h-[500px] w-[500px] rounded-full opacity-[0.11]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.5) 0%, rgba(201,168,76,0) 70%)",
          }}
        />
      </div>

      {/* Fixed 3% Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
        }}
      />

      {/* Fluid Island Floating Nav */}
      <header className="fixed top-6 left-1/2 z-40 -translate-x-1/2 w-[calc(100%-2rem)] max-w-max">
        <nav className="flex items-center gap-3 rounded-full bg-[#0A0A0D]/75 px-3 py-2 backdrop-blur-2xl ring-1 ring-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
          <Link
            href="/#proof"
            className="rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06] hover:text-[#F5F4F0]"
          >
            ← Portfolio
          </Link>
          <Link
            href="/cac"
            className="hidden sm:inline rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#C9A84C] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06]"
          >
            CAC Tool
          </Link>
        </nav>
      </header>

      <main className="relative z-20 mx-auto max-w-4xl px-4 sm:px-8 pt-32 pb-28 md:pt-40">
        {/* Hero */}
        <header>
          <span className="inline-block rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
            Case Study · Ungated
          </span>
          <h1 className="mt-5 text-4xl sm:text-6xl font-medium leading-[1.04] tracking-[-0.035em] text-[#F5F4F0]">
            {cs.company}
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
            {cs.role} · {cs.period}
          </p>
          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#D4D4D8]">
            {cs.summary}
          </p>
        </header>

        {/* Double-Bezel Metrics Strip */}
        <section aria-label="Key outcomes" className="mt-12">
          <div className="rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]">
              {cs.metrics.map((m) => (
                <div key={m.label} className="p-6 sm:p-7 text-center">
                  <div className="font-mono text-3xl sm:text-4xl font-semibold tabular-nums text-[#E5D3A3]">
                    {m.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA]">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Narrative Cards */}
        <section className="mt-16 flex flex-col gap-6">
          {sections.map((section, index) => (
            <div
              key={section.label}
              className="rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10"
            >
              <article className="rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 sm:p-9 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C]">
                  0{index + 1}
                </span>
                <h2 className="mt-2.5 text-2xl sm:text-3xl font-medium tracking-tight text-[#F5F4F0]">
                  {section.label}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
                  {section.body}
                </p>
              </article>
            </div>
          ))}
        </section>

        {/* Footer CTAs */}
        <section className="mt-16 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            href={`/case-studies/${nextStudy.slug}`}
            className="group inline-flex items-center gap-3 text-sm text-[#A1A1AA] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:text-[#F5F4F0]"
          >
            <span className="font-mono text-xs uppercase tracking-[0.16em]">
              Next
            </span>
            <span className="font-medium text-[#E5D3A3]">
              {nextStudy.company}
            </span>
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1">
              →
            </span>
          </Link>

          <Link
            href="/#contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F5F4F0] pl-6 pr-2 py-2 text-sm font-medium text-[#08080A] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white active:scale-[0.98]"
          >
            <span>Start a 14-day sprint</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
              ↗
            </span>
          </Link>
        </section>
      </main>
    </div>
  );
}
