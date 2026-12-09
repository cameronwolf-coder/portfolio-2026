"use client";

import Link from "next/link";
import { useState } from "react";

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
      "Divide paid spend by matured, paid-eligible customers after refunds and disqualifications — never raw leads or top-of-funnel trials.",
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
  const monthlyExcessBurn =
    cpcGap > 0 ? monthlyClicks * cpcGap : 0;
  const isOverCeiling = currentCpc > maxAllowableCpc;

  return (
    <div className="min-h-screen bg-[#121212] text-[#F4F3EF] px-6 py-12 md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-widest text-[#9A9AA0] hover:text-[#F4F3EF] transition-colors"
          >
            ← Back to cameronwolf.info
          </Link>
          <span className="font-mono text-xs uppercase tracking-widest text-[#9A9AA0]">
            Interactive Unit-Economics Model
          </span>
        </div>

        <header className="mb-12 max-w-3xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-[#c9a84c]">
            Paid Acquisition &amp; Free-Trial Stress Test
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Why free-trial math breaks paid CAC before spend scales.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#9A9AA0] sm:text-lg">
            Most teams scale paid acquisition off platform ROAS or top-of-funnel
            trial signups, then discover matured paid-eligible CAC is 2x higher
            once refunds and disqualifications clear. Stress-test your real max
            allowable CPC below before raising budget.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Controls */}
          <section className="lg:col-span-6 rounded-md border border-white/10 bg-[#1B1B1B] p-6 sm:p-8 space-y-6">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[#9A9AA0]">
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

          {/* Outputs */}
          <section className="lg:col-span-6 flex flex-col gap-6">
            <div
              className={`rounded-md border p-6 sm:p-8 ${
                isOverCeiling
                  ? "border-[#8B1E3F] bg-[#241218]"
                  : "border-teal-600/50 bg-[#122222]"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#9A9AA0]">
                  Max Allowable CPC Ceiling
                </span>
                <span
                  className={`rounded-sm px-2.5 py-1 font-mono text-xs uppercase ${
                    isOverCeiling
                      ? "bg-[#8B1E3F] text-white"
                      : "bg-teal-700 text-white"
                  }`}
                >
                  {isOverCeiling ? "Over Ceiling — Hold Spend" : "Inside Target"}
                </span>
              </div>
              <div className="mt-3 font-mono text-5xl font-bold tracking-tight tabular-nums">
                ${maxAllowableCpc.toFixed(2)}
              </div>
              <p className="mt-3 text-sm text-[#d4d4d8]">
                {isOverCeiling
                  ? `At $${currentCpc.toFixed(2)} CPC, you are overpaying by $${cpcGap.toFixed(2)} per click (~$${Math.round(monthlyExcessBurn).toLocaleString()}/mo in excess acquisition burn) relative to your $${targetCac} matured CAC contract.`
                  : `At $${currentCpc.toFixed(2)} CPC, you have $${Math.abs(cpcGap).toFixed(2)}/click of safety margin below your $${targetCac} matured CAC contract.`}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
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

            <div className="rounded-md border border-white/10 bg-[#1B1B1B] p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-[#9A9AA0]">
                Built by Cameron Wolf
              </p>
              <p className="mt-2 text-sm text-[#d4d4d8]">
                Growth Lead at Abode Money (2x acquired: Truv → Checkr, ZappyRide
                → J.D. Power). Focused full-time at Abode; open to the occasional
                14-day founder sprint on CAC modeling, PostHog warehouse
                attribution, and paid-search waste.
              </p>
              <a
                href="mailto:cameron@cameronwolf.info?subject=14-Day%20CAC%20%26%20Attribution%20Sprint"
                className="mt-4 inline-block rounded-sm bg-[#8B1E3F] px-4 py-2 font-mono text-xs uppercase tracking-wider text-white hover:bg-[#a6264c] transition-colors"
              >
                Email cameron@cameronwolf.info
              </a>
            </div>
          </section>
        </div>

        {/* Attribution Grain Checklist */}
        <section className="mt-16 border-t border-white/10 pt-12">
          <p className="font-mono text-xs uppercase tracking-widest text-[#c9a84c]">
            02 · Warehouse Attribution Checklist
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            4 data breaks that lie about CAC before you even touch ad creative.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {grainChecks.map((item) => (
              <div
                key={item.code}
                className="rounded-md border border-white/10 bg-[#1B1B1B] p-6"
              >
                <span className="font-mono text-xs text-[#c9a84c]">
                  {item.code}
                </span>
                <h3 className="mt-1 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9A9AA0]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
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
      <div className="mb-2 flex items-baseline justify-between gap-4">
        <label className="text-sm text-[#d4d4d8]">{label}</label>
        <span className="font-mono text-sm font-semibold tabular-nums text-[#F4F3EF]">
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
        className="w-full accent-[#8B1E3F]"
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
    <div className="rounded-md border border-white/10 bg-[#1B1B1B] p-5">
      <div className="font-mono text-xs uppercase tracking-wider text-[#9A9AA0]">
        {label}
      </div>
      <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F4F3EF]">
        {value}
      </div>
      <div className="mt-1 text-xs text-[#9A9AA0]">{sub}</div>
    </div>
  );
}
