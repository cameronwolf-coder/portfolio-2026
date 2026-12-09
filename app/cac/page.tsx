"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.32, 0.72, 0, 1] as const;

const grainChecks = [
  {
    code: "G1",
    title: "Entity Grain vs. Customer Grain",
    detail:
      "Multi-property, multi-seat, or multi-account users inflate denominators when funnels count users instead of billable entities.",
  },
  {
    code: "G2",
    title: "Charge Grain vs. Subscription Fan-Out",
    detail:
      "Joining Stripe charges to subscription tables without deduplication routinely inflates reported revenue by 2x+ before anyone notices.",
  },
  {
    code: "G3",
    title: "Creative Join (utm_content / ad_id)",
    detail:
      "Campaign-level UTMs hide creative decay. Without ad_id joined into your warehouse, platform ROAS masks which ads actually clear payback.",
  },
  {
    code: "G4",
    title: "Matured Eligible Denominator",
    detail:
      "Divide paid spend by matured, paid-eligible customers after refunds and disqualifications, never raw leads or top-of-funnel trials.",
  },
] as const;

export default function CacCalculatorPage() {
  const [targetCac, setTargetCac] = useState(120);
  const [clickToTrialPct, setClickToTrialPct] = useState(8.0);
  const [trialToPaidPct, setTrialToPaidPct] = useState(25.0);
  const [refundDragPct, setRefundDragPct] = useState(15.0);
  const [currentCpc, setCurrentCpc] = useState(2.4);
  const [monthlySpend, setMonthlySpend] = useState(150000);

  const clickToTrial = clickToTrialPct / 100;
  const trialToPaid = trialToPaidPct / 100;
  const netRetention = Math.max(0.05, 1 - refundDragPct / 100);

  const clickToMaturedPaid = clickToTrial * trialToPaid * netRetention;
  const maxAllowableCpc = targetCac * clickToMaturedPaid;
  const impliedMaturedCac =
    clickToMaturedPaid > 0 ? currentCpc / clickToMaturedPaid : 0;
  const blendedTrialCac =
    clickToTrial * trialToPaid > 0
      ? currentCpc / (clickToTrial * trialToPaid)
      : 0;
  const cpcGap = currentCpc - maxAllowableCpc;
  const monthlyClicks = currentCpc > 0 ? monthlySpend / currentCpc : 0;
  const monthlyMaturedCustomers = monthlyClicks * clickToMaturedPaid;
  const monthlyExcessBurn = cpcGap > 0 ? monthlyClicks * cpcGap : 0;
  const isOverCeiling = currentCpc > maxAllowableCpc;

  return (
    <div className="relative min-h-[100dvh] bg-[#050505] text-[#F5F4F0] selection:bg-[#8B1E3F] selection:text-white">
      {/* Fixed Ethereal Ambient Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-32 left-[18%] h-[480px] w-[480px] rounded-full opacity-[0.16]"
          style={{
            background:
              "radial-gradient(circle, rgba(139,30,63,0.75) 0%, rgba(139,30,63,0) 70%)",
          }}
        />
        <div
          className="absolute bottom-[-140px] right-[10%] h-[500px] w-[500px] rounded-full opacity-[0.11]"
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

      {/* Fluid Island Nav */}
      <header className="fixed top-6 left-1/2 z-40 -translate-x-1/2 w-[calc(100%-2rem)] max-w-max">
        <nav className="flex items-center gap-4 rounded-full bg-[#0A0A0D]/75 px-3 py-2 backdrop-blur-2xl ring-1 ring-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
          <Link
            href="/"
            className="rounded-full px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06] hover:text-[#F5F4F0]"
          >
            ← cameronwolf.info
          </Link>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] pr-3">
            Unit-Economics Stress Test
          </span>
        </nav>
      </header>

      <main className="relative z-20 mx-auto max-w-6xl px-4 sm:px-8 pt-32 pb-28 md:pt-40">
        <motion.header
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, ease: EASE }}
          className="max-w-3xl"
        >
          <span className="inline-block rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
            Paid Acquisition &amp; Free-Trial Stress Test
          </span>
          <h1 className="mt-5 text-3xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.06] tracking-[-0.035em] text-[#F5F4F0]">
            Why free-trial math breaks paid CAC{" "}
            <span
              className="italic font-normal text-[#E5D3A3]"
              style={{ fontFamily: "var(--font-editorial-serif), Georgia, serif" }}
            >
              before
            </span>{" "}
            spend scales.
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            Most teams scale paid acquisition off platform ROAS or top-of-funnel
            trial signups, then discover matured paid-eligible CAC is 2x higher
            once refunds and disqualifications clear. Stress-test your real max
            allowable CPC below before raising budget.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls — Double Bezel */}
          <motion.div
            initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="lg:col-span-6 rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10"
          >
            <section className="h-full rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 sm:p-9 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)] space-y-6">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C9A84C]">
                01 · Funnel &amp; Spend Assumptions
              </h2>

              <SliderField
                label="Target Matured Paid-Eligible CAC"
                valueDisplay={`$${targetCac}`}
                min={40}
                max={600}
                step={10}
                value={targetCac}
                onChange={setTargetCac}
              />
              <SliderField
                label="Click → Signup / Free Trial CVR"
                valueDisplay={`${clickToTrialPct.toFixed(1)}%`}
                min={1}
                max={25}
                step={0.5}
                value={clickToTrialPct}
                onChange={setClickToTrialPct}
              />
              <SliderField
                label="Trial → Paid Conversion Rate"
                valueDisplay={`${trialToPaidPct.toFixed(1)}%`}
                min={2}
                max={60}
                step={1}
                value={trialToPaidPct}
                onChange={setTrialToPaidPct}
              />
              <SliderField
                label="Refund / Ineligibility / Churn Drag"
                valueDisplay={`${refundDragPct.toFixed(0)}%`}
                min={0}
                max={50}
                step={1}
                value={refundDragPct}
                onChange={setRefundDragPct}
              />
              <SliderField
                label="Current Paid CPC"
                valueDisplay={`$${currentCpc.toFixed(2)}`}
                min={0.5}
                max={12}
                step={0.1}
                value={currentCpc}
                onChange={setCurrentCpc}
              />
              <SliderField
                label="Monthly Paid Media Budget"
                valueDisplay={`$${monthlySpend.toLocaleString()}`}
                min={25000}
                max={600000}
                step={25000}
                value={monthlySpend}
                onChange={setMonthlySpend}
              />
            </section>
          </motion.div>

          {/* Outputs */}
          <motion.section
            initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
            className="lg:col-span-6 flex flex-col gap-6"
          >
            <div
              className={`rounded-[2rem] p-1.5 ring-1 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                isOverCeiling
                  ? "bg-[#8B1E3F]/15 ring-[#8B1E3F]/45"
                  : "bg-teal-500/10 ring-teal-500/35"
              }`}
            >
              <div
                className={`rounded-[calc(2rem-0.375rem)] p-7 sm:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)] ${
                  isOverCeiling ? "bg-[#190B10]" : "bg-[#0B1717]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                    Max Allowable CPC Ceiling
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] ${
                      isOverCeiling
                        ? "bg-[#8B1E3F] text-white"
                        : "bg-teal-700 text-white"
                    }`}
                  >
                    {isOverCeiling ? "Over Ceiling: Hold Spend" : "Inside Target"}
                  </span>
                </div>
                <div className="mt-4 font-mono text-5xl sm:text-6xl font-semibold tracking-tight tabular-nums text-[#F5F4F0]">
                  ${maxAllowableCpc.toFixed(2)}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#D4D4D8]">
                  {isOverCeiling
                    ? `At $${currentCpc.toFixed(2)} CPC, you are overpaying by $${cpcGap.toFixed(2)} per click (~$${Math.round(monthlyExcessBurn).toLocaleString()}/mo in excess acquisition burn) relative to your $${targetCac} matured CAC contract.`
                    : `At $${currentCpc.toFixed(2)} CPC, you have $${Math.abs(cpcGap).toFixed(2)}/click of safety margin below your $${targetCac} matured CAC contract.`}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <MetricCard
                label="Implied Matured CAC"
                value={`$${Math.round(impliedMaturedCac).toLocaleString()}`}
                sub={`vs. $${Math.round(blendedTrialCac).toLocaleString()} pre-refund CAC`}
              />
              <MetricCard
                label="Net Click → Matured Paid"
                value={`${(clickToMaturedPaid * 100).toFixed(2)}%`}
                sub={`${Math.round(monthlyMaturedCustomers).toLocaleString()} net customers/mo`}
              />
              <MetricCard
                label="Monthly Excess Spend"
                value={`$${Math.round(monthlyExcessBurn).toLocaleString()}`}
                sub={`$${Math.round(monthlyExcessBurn * 12).toLocaleString()}/yr annualized`}
              />
              <MetricCard
                label="Clicks / Month"
                value={Math.round(monthlyClicks).toLocaleString()}
                sub={`at $${currentCpc.toFixed(2)} avg CPC`}
              />
            </div>

            <div className="rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10">
              <div className="rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">
                  Built by Cameron Wolf
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                  Growth Lead at Abode Money (2x acquired: Truv → Checkr,
                  ZappyRide → J.D. Power). Focused full-time at Abode; open to
                  selective 14-day founder sprints on CAC modeling, PostHog
                  warehouse attribution, and paid-search waste.
                </p>
                <a
                  href="mailto:cameron@cameronwolf.info?subject=14-Day%20CAC%20%26%20Attribution%20Sprint"
                  className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#F5F4F0] pl-5 pr-2 py-2 text-xs font-medium text-[#08080A] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white active:scale-[0.98]"
                >
                  <span>Email cameron@cameronwolf.info</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#08080A]/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </motion.section>
        </div>

        {/* Attribution Grain Checklist */}
        <section className="mt-28 pt-16 border-t border-white/[0.08]">
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="max-w-3xl"
          >
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              02 · Warehouse Attribution Checklist
            </span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-medium tracking-[-0.03em] text-[#F5F4F0]">
              4 data breaks that lie about CAC before you touch ad creative.
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
            {grainChecks.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, delay: idx * 0.06, ease: EASE }}
                className="rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10"
              >
                <div className="h-full rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 text-lg font-medium text-[#F5F4F0]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function SliderField({
  label,
  valueDisplay,
  min,
  max,
  step,
  value,
  onChange,
}: {
  label: string;
  valueDisplay: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div>
      <div className="mb-2.5 flex items-baseline justify-between gap-4">
        <label className="text-sm text-[#D4D4D8]">{label}</label>
        <span className="font-mono text-sm font-semibold tabular-nums text-[#F5F4F0]">
          {valueDisplay}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#8B1E3F] cursor-pointer"
      />
    </div>
  );
}

function MetricCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-[1.75rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10">
      <div className="h-full rounded-[calc(1.75rem-0.375rem)] bg-[#0B0B0E] p-5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
          {label}
        </div>
        <div className="mt-2 font-mono text-2xl font-semibold tabular-nums text-[#F5F4F0]">
          {value}
        </div>
        <div className="mt-1 text-xs text-[#71717A]">{sub}</div>
      </div>
    </div>
  );
}
