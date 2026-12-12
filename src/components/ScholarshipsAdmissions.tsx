import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Check,
  ClipboardCheck,
  FileText,
  GraduationCap,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { ADMISSIONS_STEPS } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface ScholarshipsAdmissionsProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const STEP_DURATION_MS = 4000;

const STEP_ICONS = [
  MessageSquareHeart,
  GraduationCap,
  ClipboardCheck,
  FileText,
  Sparkles,
] as const;

export function ScholarshipsAdmissions({
  onOpenModal,
}: ScholarshipsAdmissionsProps) {
  const [activeStep, setActiveStep] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);

  const effectivelyPaused = hoverPaused;
  const current = ADMISSIONS_STEPS[activeStep];
  const CurrentIcon = STEP_ICONS[activeStep];

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ADMISSIONS_STEPS.length);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [effectivelyPaused, activeStep]);

  const progressPercent = (activeStep / (ADMISSIONS_STEPS.length - 1)) * 100;

  return (
    <section
      id="admissions"
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      className="relative overflow-hidden bg-[#FCF9F2]"
    >
      {/* Organic curved entry transition matching forest-to-espresso gradient */}
      <div className="relative h-7 w-full bg-[#FCF9F2]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          <defs>
            <linearGradient id="admTopGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B2E1B" />
              <stop offset="38%" stopColor="#103A23" />
              <stop offset="74%" stopColor="#2C1A10" />
              <stop offset="100%" stopColor="#3D2315" />
            </linearGradient>
          </defs>
          <path d="M0,42 L0,18 Q720,-8 1440,18 L1440,42 Z" fill="url(#admTopGrad)" />
        </svg>
      </div>

      <div className="relative admissions-forest-espresso py-14 text-[#FCF9F2] lg:py-18">
        {/* Subtle vertical architectural gold sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hero-vertical-sheen opacity-65"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          {/* Top Row: Heading + Interactive Auto-Advancing 1 -> 2 -> 3 -> 4 -> 5 Stepper + Apply CTA */}
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Left Heading */}
            <Reveal direction="left" className="lg:col-span-3">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-bold tracking-[0.22em] text-[#E8D29B] uppercase">
                  2026–27 Academic Intake
                </span>
                <span className="h-[1px] w-8 bg-[#D2AC58]" />
              </div>
              <h2 className="mt-2 font-editorial text-2xl font-bold leading-tight text-[#FCF9F2] sm:text-3xl">
                Scholarships &amp; Admissions
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#EFE8D8]/85">
                Follow the guided 5-step admissions pathway from initial enquiry to seat
                confirmation.
              </p>
            </Reveal>

            {/* Center Interactive 5-Step Animated Rail */}
            <div className="lg:col-span-7">
              <div className="relative px-1 sm:px-4">
                {/* Base Espresso-Leather Track */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-10 right-10 top-6 hidden h-[3px] rounded-full bg-[#4A2B18]/90 sm:block"
                />

                {/* Animated Glowing Gold Passing Line Connecting 1 -> 2 -> 3 -> 4 -> 5 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-10 right-10 top-6 hidden h-[3px] overflow-hidden rounded-full sm:block"
                >
                  <motion.div
                    className="relative h-full rounded-full bg-gradient-to-r from-[#8D5B34] via-[#D2AC58] to-[#F3E1AA] shadow-[0_0_12px_rgba(232,210,155,0.7)]"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Leading light pulse travelling along the rail */}
                    <span className="absolute right-0 top-1/2 h-2.5 w-6 -translate-y-1/2 rounded-full bg-[#FCF9F2]/80 blur-[3px]" />
                  </motion.div>
                </div>

                {/* Step Circles */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-5 sm:gap-2">
                  {ADMISSIONS_STEPS.map((item, idx) => {
                    const isActive = idx === activeStep;
                    const isCompleted = idx < activeStep;

                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className="group relative flex flex-col items-center text-center cursor-pointer focus-visible:outline-none"
                      >
                        <div className="relative flex h-12 w-12 items-center justify-center">
                          {/* Expanding golden-amber ring pulse on active step */}
                          {isActive && (
                            <motion.span
                              key={`ring-${activeStep}`}
                              initial={{ scale: 0.85, opacity: 0.75 }}
                              animate={{ scale: 1.45, opacity: 0 }}
                              transition={{
                                duration: 1.6,
                                repeat: Infinity,
                                ease: "easeOut",
                              }}
                              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#E8D29B]"
                            />
                          )}

                          <motion.span
                            animate={{
                              scale: isActive ? 1.12 : 1,
                            }}
                            transition={{ duration: 0.25 }}
                            className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-bold tabular-nums transition-all duration-300 ${
                              isActive
                                ? "border-[#F3E1AA] bg-gradient-to-br from-[#F0DC9E] via-[#D2AC58] to-[#9E742A] text-[#24140C] shadow-[0_0_26px_rgba(232,210,155,0.55)]"
                                : isCompleted
                                  ? "border-[#D2AC58] bg-[#5C3620] text-[#F3E1AA] shadow-[0_4px_14px_rgba(36,20,12,0.45)]"
                                  : "border-[#9B7549]/65 bg-[#2A170E]/90 text-[#E8D29B]/85 group-hover:border-[#E8D29B] group-hover:bg-[#4A2A19]"
                            }`}
                          >
                            {isCompleted ? (
                              <Check className="h-4.5 w-4.5 stroke-[2.6]" />
                            ) : (
                              item.step
                            )}
                          </motion.span>
                        </div>

                        <span
                          className={`mt-2.5 text-xs font-semibold transition-colors ${
                            isActive
                              ? "text-[#F3E1AA]"
                              : isCompleted
                                ? "text-[#E8D29B]/90"
                                : "text-[#EFE8D8]/75 group-hover:text-[#FCF9F2]"
                          }`}
                        >
                          {item.title}
                        </span>

                        {/* Active pointer tick connecting step down to detail panel */}
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                            isActive ? "bg-[#E8D29B] scale-100" : "bg-transparent scale-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Primary CTA */}
            <Reveal direction="right" className="flex lg:col-span-2 lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenModal("admissions")}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F0DC9E] via-[#D2AC58] to-[#BA8E36] px-6 py-3 text-sm font-bold text-[#24140C] shadow-[0_10px_28px_rgba(20,10,4,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(210,172,88,0.4)] whitespace-nowrap cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </Reveal>
          </div>

          {/* Animated Passing Line & Rich Dark Espresso / Burnished Brown Leather Showcase Cards */}
          <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-12">
            {/* Left 7 cols: Tactile Dark Espresso & Brown Leather Active Step Card with Live Passing Line */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D2AC58]/45 leather-detail-card p-5 shadow-[0_18px_42px_rgba(20,10,4,0.38)] sm:p-6 lg:col-span-7">
              {/* Top Passing Progress Bar (glides cleanly left-to-right during each step) */}
              <div className="absolute inset-x-0 top-0 h-[3px] bg-[#24140C]/80">
                <motion.div
                  key={`pass-${activeStep}-${effectivelyPaused ? "paused" : "run"}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: effectivelyPaused ? 0.35 : 1 }}
                  transition={{
                    duration: effectivelyPaused ? 0.3 : STEP_DURATION_MS / 1000,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "left center" }}
                  className="h-full w-full bg-gradient-to-r from-[#8E5B34] via-[#D2AC58] to-[#F3E1AA]"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-4"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D2AC58]/55 bg-[#24140C]/75 text-[#E8D29B] shadow-inner">
                      <CurrentIcon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] text-[#E8D29B] uppercase">
                        <span className="tabular-nums">
                          Step 0{current.step} of 0{ADMISSIONS_STEPS.length}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D2AC58]">{current.title}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#FCF9F2]/92">
                        {current.description}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Passing Step-by-Step Mini Track Beneath Detail Text */}
              <div className="mt-4 grid grid-cols-5 gap-2 border-t border-[#D2AC58]/20 pt-3.5">
                {ADMISSIONS_STEPS.map((s, idx) => {
                  const isCurrent = idx === activeStep;
                  const isPast = idx < activeStep;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`Jump to step ${s.step}: ${s.title}`}
                      className="group relative h-1.5 overflow-hidden rounded-full bg-[#24140C]/75 cursor-pointer"
                    >
                      {isPast && (
                        <span className="absolute inset-0 rounded-full bg-[#B9913B]" />
                      )}
                      {isCurrent && (
                        <motion.span
                          key={`seg-${activeStep}-${effectivelyPaused ? "p" : "r"}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: effectivelyPaused ? 0.5 : 1 }}
                          transition={{
                            duration: effectivelyPaused ? 0.25 : STEP_DURATION_MS / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left center" }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C89B48] to-[#F3E1AA]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right 5 cols: Warm Saddle-Brown Leather Merit Scholarships Plaque */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D2AC58]/50 leather-scholarship-plaque p-5 shadow-[0_18px_42px_rgba(20,10,4,0.38)] sm:p-6 lg:col-span-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8D29B]/65 bg-[#2B170D]/80 text-[#F0DC9E] shadow-md">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[11px] font-bold tracking-[0.18em] text-[#E8D29B] uppercase">
                    Merit Scholarships
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[#FCF9F2]/92">
                    Merit Scholarships are available for top rankers in{" "}
                    <strong className="text-[#F0DC9E]">
                      AP EAPCET, ECET &amp; PGECET
                    </strong>
                    , verified during admissions counselling.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#D2AC58]/25 pt-3.5">
                <span className="text-xs text-[#E8D29B]/85">
                  All 5 Schools Eligible · 2026–27
                </span>
                <button
                  type="button"
                  onClick={() => onOpenModal("admissions")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F0DC9E] transition-colors hover:text-[#FCF9F2] cursor-pointer"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic curved exit transition matching forest-to-espresso gradient */}
      <div className="relative h-7 w-full bg-[#F6F1E5]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 h-full w-full"
        >
          <defs>
            <linearGradient id="admBotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0B2E1B" />
              <stop offset="38%" stopColor="#103A23" />
              <stop offset="74%" stopColor="#2C1A10" />
              <stop offset="100%" stopColor="#3D2315" />
            </linearGradient>
          </defs>
          <path d="M0,0 L1440,0 L1440,20 Q720,44 0,20 Z" fill="url(#admBotGrad)" />
        </svg>
      </div>
    </section>
  );
}
