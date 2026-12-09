"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  advisorySprints,
  documentationSteps,
  portfolioProjects,
  principles,
  proof,
  technicalProof,
} from "../home-content";

const EASE = [0.32, 0.72, 0, 1] as const;

const navItems = [
  { href: "#systems", label: "Systems" },
  { href: "#proof", label: "Proof" },
  { href: "#sprints", label: "Sprints" },
  { href: "/cac", label: "CAC Tool" },
] as const;

function ArrowUpRightThin({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function ArrowRightThin({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3.5 8H12.5" />
      <path d="M8.5 4L12.5 8L8.5 12" />
    </svg>
  );
}

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function IslandButton({
  href,
  label,
  variant = "primary",
  external = false,
  arrow = "up-right",
}: {
  href: string;
  label: string;
  variant?: "primary" | "ghost";
  external?: boolean;
  arrow?: "up-right" | "right";
}) {
  const isPrimary = variant === "primary";
  const baseClass = isPrimary
    ? "group inline-flex items-center gap-3.5 rounded-full bg-[#F5F4F0] pl-6 pr-2 py-2 text-sm font-medium text-[#08080A] ring-1 ring-white/20 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white active:scale-[0.98]"
    : "group inline-flex items-center gap-3.5 rounded-full bg-white/[0.04] pl-6 pr-2 py-2 text-sm font-medium text-[#F5F4F0] ring-1 ring-white/12 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.09] hover:ring-white/25 active:scale-[0.98]";

  const iconWrap = isPrimary
    ? "flex h-8 w-8 items-center justify-center rounded-full bg-[#08080A]/10 text-[#08080A] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105"
    : "flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-[#F5F4F0] transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105";

  const content = (
    <>
      <span>{label}</span>
      <span className={iconWrap}>
        {arrow === "right" ? <ArrowRightThin /> : <ArrowUpRightThin />}
      </span>
    </>
  );

  if (href.startsWith("/")) {
    return (
      <Link href={href} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={baseClass}
    >
      {content}
    </a>
  );
}

export default function VanguardHome() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-[100dvh] bg-[#050505] text-[#F5F4F0] selection:bg-[#8B1E3F] selection:text-white">
      {/* Fixed Ethereal Ambient Orbs (GPU-only, pointer-events-none) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute -top-40 left-[12%] h-[520px] w-[520px] rounded-full opacity-[0.18]"
          style={{
            background:
              "radial-gradient(circle, rgba(139,30,63,0.75) 0%, rgba(139,30,63,0) 70%)",
          }}
        />
        <div
          className="absolute top-[28%] -right-32 h-[560px] w-[560px] rounded-full opacity-[0.11]"
          style={{
            background:
              "radial-gradient(circle, rgba(201,168,76,0.55) 0%, rgba(201,168,76,0) 70%)",
          }}
        />
        <div
          className="absolute bottom-[-180px] left-[35%] h-[520px] w-[620px] rounded-full opacity-[0.12]"
          style={{
            background:
              "radial-gradient(circle, rgba(16,120,120,0.45) 0%, rgba(16,120,120,0) 72%)",
          }}
        />
      </div>

      {/* Fixed 3% Film Grain Overlay */}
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
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-3 md:gap-6 rounded-full bg-[#0A0A0D]/75 px-3 py-2 backdrop-blur-2xl ring-1 ring-white/12 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]"
        >
          <Link
            href="/"
            className="flex items-center gap-2.5 pl-2.5 pr-1 font-mono text-xs font-medium tracking-[0.22em] text-[#F5F4F0] uppercase"
          >
            <span className="h-2 w-2 rounded-full bg-[#8B1E3F] ring-4 ring-[#8B1E3F]/25" />
            <span>CW</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) =>
              item.href.startsWith("/") ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-[#A1A1AA] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06] hover:text-[#F5F4F0]"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-[#A1A1AA] transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white/[0.06] hover:text-[#F5F4F0]"
                >
                  {item.label}
                </a>
              ),
            )}
          </div>

          <div className="hidden md:block">
            <a
              href="mailto:cameron@cameronwolf.info"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5F4F0] pl-4 pr-1.5 py-1.5 text-xs font-medium text-[#08080A] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-white active:scale-[0.98]"
            >
              <span>Email</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#08080A]/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRightThin className="w-3 h-3" />
              </span>
            </a>
          </div>

          {/* Morphing 2-Line Hamburger (Mobile) */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10 md:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-4 bg-[#F5F4F0] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-4 bg-[#F5F4F0] transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Staggered Fullscreen Glass Modal Nav (Mobile) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-center bg-[#050505]/90 px-8 backdrop-blur-3xl md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 + idx * 0.07,
                    ease: EASE,
                  }}
                >
                  {item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-4xl font-medium tracking-tight text-[#F5F4F0]"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block text-4xl font-medium tracking-tight text-[#F5F4F0]"
                    >
                      {item.label}
                    </a>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 16 }}
                transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
                className="pt-4"
              >
                <IslandButton
                  href="mailto:cameron@cameronwolf.info"
                  label="Email Cameron"
                  variant="primary"
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content" className="relative z-20 mx-auto max-w-6xl px-4 sm:px-8">
        {/* HERO — Asymmetric Editorial Split + Double-Bezel Portrait */}
        <section
          aria-labelledby="hero-title"
          className="min-h-[100dvh] flex flex-col justify-center pt-32 pb-24 md:pt-40 md:pb-32"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="lg:col-span-7 flex flex-col items-start gap-7"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                Growth Lead @ Abode Money · 2x Acquired
              </span>

              <h1
                id="hero-title"
                className="text-4xl sm:text-6xl lg:text-[4.25rem] font-medium leading-[1.03] tracking-[-0.035em] text-[#F5F4F0]"
              >
                Anyone can vibe-code a growth{" "}
                <span
                  className="italic font-normal text-[#E5D3A3]"
                  style={{ fontFamily: "var(--font-editorial-serif), Georgia, serif" }}
                >
                  bandaid.
                </span>
              </h1>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
                I build the unit economics, warehouse attribution, and AI growth
                systems that hold up in a board meeting and get companies
                acquired. Two exits (Truv to Checkr, ZappyRide to J.D. Power).
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <IslandButton
                  href="/cac"
                  label="Try the CAC Ceiling Tool"
                  variant="primary"
                  arrow="right"
                />
                <IslandButton
                  href="#proof"
                  label="View 2x Exit Proof"
                  variant="ghost"
                  arrow="up-right"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-3">
                {[
                  "Board-ready CAC",
                  "Revenue attribution",
                  "Organic & AEO",
                  "Production AI ops",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#A1A1AA] ring-1 ring-white/[0.08]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Double-Bezel Portrait Enclosure */}
            <motion.div
              initial={{ opacity: 0, y: 36, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.0, delay: 0.14, ease: EASE }}
              className="lg:col-span-5"
            >
              <div className="rounded-[2rem] bg-white/[0.04] p-2 ring-1 ring-white/10">
                <div className="relative overflow-hidden rounded-[calc(2rem-0.5rem)] bg-[#0B0B0E] shadow-[inset_0_1px_1px_rgba(255,255,255,0.16)]">
                  <div className="relative aspect-[4/5] w-full">
                    <Image
                      src="/headshot.jpg"
                      alt="Cameron Wolf, Growth Lead and GTM Systems Architect"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80"
                    />
                  </div>
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#09090B]/85 px-4 py-3 ring-1 ring-white/12">
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F4F0]">
                      Cameron Wolf · Austin, TX
                    </p>
                    <p className="mt-1 text-xs text-[#A1A1AA]">
                      Truv → Checkr · ZappyRide → J.D. Power
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PRINCIPLES — 3-Column Double-Bezel Thesis */}
        <section aria-labelledby="principles-title" className="py-24 md:py-36">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              Experience goes deeper than prompts
            </span>
            <h2
              id="principles-title"
              className="mt-5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]"
            >
              Healthy growth foundations, board-ready metrics, and production
              code in one seat.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {principles.map((p, idx) => (
              <Reveal key={p.number} delay={idx * 0.08}>
                <div className="h-full rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                  <article className="flex h-full flex-col justify-between rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                    <div>
                      <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C]">
                        {p.number}
                      </span>
                      <h3 className="mt-4 text-xl font-medium tracking-tight text-[#F5F4F0]">
                        {p.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {p.body}
                      </p>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SYSTEMS — Asymmetrical Bento Grid */}
        <section id="systems" aria-labelledby="systems-title" className="py-24 md:py-36">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              5 systems founders actually need
            </span>
            <h2
              id="systems-title"
              className="mt-5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]"
            >
              Growth infrastructure built for board meetings, real scale, and
              buyer diligence.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            {portfolioProjects.map((project, idx) => {
              const spanClass =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                    ? "md:col-span-5"
                    : idx === 2
                      ? "md:col-span-5"
                      : idx === 3
                        ? "md:col-span-7"
                        : "md:col-span-12";

              return (
                <Reveal key={project.number} delay={idx * 0.06} className={spanClass}>
                  <div className="h-full rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                    <article className="flex h-full flex-col justify-between gap-6 rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 sm:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C]">
                            {project.number}
                          </span>
                          <span className="rounded-full bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA] ring-1 ring-white/[0.08]">
                            Production System
                          </span>
                        </div>
                        <h3 className="mt-5 text-xl sm:text-2xl font-medium tracking-tight text-[#F5F4F0]">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                          {project.system}
                        </p>
                      </div>

                      <div className="border-t border-white/[0.08] pt-4">
                        <p className="font-mono text-xs leading-relaxed text-[#E5D3A3]">
                          {project.outcome}
                        </p>
                      </div>
                    </article>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* PROOF — 2x Acquired + Abode Asymmetrical Cards */}
        <section id="proof" aria-labelledby="proof-title" className="py-24 md:py-36">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              Selected work · Ungated
            </span>
            <h2
              id="proof-title"
              className="mt-5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]"
            >
              Built under pressure. Measured in revenue, clean data, and two
              acquisitions.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            {proof.map((item, idx) => {
              const spanClass =
                idx === 0 ? "md:col-span-12" : "md:col-span-6";
              return (
                <Reveal key={item.href} delay={idx * 0.08} className={spanClass}>
                  <Link href={item.href} className="group block h-full">
                    <div className="h-full rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-hover:ring-white/25">
                      <article className="flex h-full flex-col justify-between gap-8 rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 sm:p-9 shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <span className="flex h-12 items-center rounded-xl bg-white/[0.05] px-3.5 ring-1 ring-white/10">
                              <Image
                                src={item.logo}
                                alt={`${item.company} logo`}
                                width={120}
                                height={40}
                                className="h-6 w-auto object-contain brightness-110"
                              />
                            </span>
                            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
                              {item.company}
                            </span>
                          </div>
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.06] text-[#F5F4F0] ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-[#F5F4F0] group-hover:text-[#08080A]">
                            <ArrowUpRightThin />
                          </span>
                        </div>

                        <div className={idx === 0 ? "max-w-3xl" : ""}>
                          <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#F5F4F0]">
                            {item.result}
                          </h3>
                          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                            {item.detail}
                          </p>
                        </div>

                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                          Read case study
                        </span>
                      </article>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* METHOD — Bandaid vs. Foundation + Technical Proof */}
        <section id="method" aria-labelledby="method-title" className="py-24 md:py-36">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              Why expertise matters
            </span>
            <h2
              id="method-title"
              className="mt-5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]"
            >
              Quick fixes break when spend scales. Foundations compound through
              an exit.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 flex flex-col gap-4">
              {documentationSteps.map(([title, detail], index) => (
                <Reveal key={title} delay={index * 0.06}>
                  <div className="rounded-[1.75rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10">
                    <div className="flex gap-5 rounded-[calc(1.75rem-0.375rem)] bg-[#0B0B0E] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#8B1E3F] pt-1">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-base sm:text-lg font-medium text-[#F5F4F0]">
                          {title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                          {detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.14} className="lg:col-span-5">
              <div className="h-full rounded-[2rem] bg-white/[0.04] p-1.5 ring-1 ring-white/10">
                <aside
                  aria-labelledby="technical-title"
                  className="flex h-full flex-col justify-between gap-8 rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 sm:p-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C]">
                      Technical depth under the hood
                    </span>
                    <h3
                      id="technical-title"
                      className="mt-3 text-2xl font-medium tracking-tight text-[#F5F4F0]"
                    >
                      Enough depth to ship. Enough judgment to keep it simple.
                    </h3>
                  </div>

                  <dl className="flex flex-col gap-5 border-t border-white/[0.08] pt-6">
                    {technicalProof.map(([title, tools]) => (
                      <div key={title}>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E5D3A3]">
                          {title}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                          {tools}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </aside>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SPRINTS — 3 Scannable Referenceable 14-Day Scopes */}
        <section id="sprints" aria-labelledby="sprints-title" className="py-24 md:py-36">
          <Reveal className="max-w-3xl">
            <span className="inline-block rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
              Selective 14-day founder sprints
            </span>
            <h2
              id="sprints-title"
              className="mt-5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]"
            >
              Three scoped engagements that ship a real foundation in two weeks.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {advisorySprints.map((sprint, idx) => (
              <Reveal key={sprint.number} delay={idx * 0.08}>
                <div className="h-full rounded-[2rem] bg-white/[0.035] p-1.5 ring-1 ring-white/10 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1">
                  <article className="flex h-full flex-col justify-between gap-6 rounded-[calc(2rem-0.375rem)] bg-[#0B0B0E] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.12)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs tracking-[0.2em] text-[#C9A84C]">
                          SPRINT {sprint.number}
                        </span>
                        <span className="rounded-full bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A1A1AA] ring-1 ring-white/[0.08]">
                          {sprint.duration}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-medium tracking-tight text-[#F5F4F0]">
                        {sprint.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                        {sprint.forWho}
                      </p>
                    </div>
                    <div className="border-t border-white/[0.08] pt-4">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#71717A]">
                        What ships
                      </span>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#E5D3A3]">
                        {sprint.deliverable}
                      </p>
                    </div>
                  </article>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* CONTACT — Double-Bezel Passive Advisory Island */}
        <section id="contact" className="py-24 md:py-36">
          <Reveal>
            <div className="rounded-[2.25rem] bg-white/[0.04] p-2 ring-1 ring-white/12">
              <div className="rounded-[calc(2.25rem-0.5rem)] bg-[#0B0B0E] p-8 sm:p-12 lg:p-16 shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)]">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
                  <div className="lg:col-span-7">
                    <span className="inline-block rounded-full bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C9A84C] ring-1 ring-white/10">
                      Growth Lead at Abode Money · Not actively looking
                    </span>
                    <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.03em] text-[#F5F4F0] leading-[1.08]">
                      Focused full-time at Abode. Open to selective 14-day
                      founder sprints.
                    </h2>
                  </div>
                  <div className="lg:col-span-5 flex flex-col gap-6">
                    <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                      If your board numbers do not match Stripe, paid CAC is
                      creeping up, or your growth stack needs a real foundation
                      before your next round, send a note.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <IslandButton
                        href="mailto:cameron@cameronwolf.info"
                        label="Email Cameron"
                        variant="primary"
                      />
                      <IslandButton
                        href="/cac"
                        label="CAC Ceiling Tool"
                        variant="ghost"
                        arrow="right"
                      />
                      <IslandButton
                        href="https://www.linkedin.com/in/camwolf/"
                        label="LinkedIn"
                        variant="ghost"
                        external
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-20 mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08] px-4 sm:px-8 py-10 font-mono text-xs text-[#71717A]">
        <span>© {new Date().getFullYear()} Cameron Wolf</span>
        <span>Growth Lead @ Abode Money · 2x acquired · Austin, TX</span>
      </footer>
    </div>
  );
}
