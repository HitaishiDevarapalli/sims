import React, { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  RESEARCH_HIGHLIGHTS,
  SCHOOLS,
  SIMS_ADVANTAGES,
} from "../data/simsData";
import { AffiliationsCarousel } from "./AffiliationsCarousel";
import { MaskedImageReveal, Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface SchoolsAdvantageResearchProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const ADVANTAGE_ICONS = {
  faculty: GraduationCap,
  practical: FlaskConical,
  infrastructure: Building2,
  clinical: Stethoscope,
  placement: HeartHandshake,
} as const;

export function SchoolsAdvantageResearch({
  onOpenModal,
}: SchoolsAdvantageResearchProps) {
  const [activeSchoolIdx, setActiveSchoolIdx] = useState(0);
  const activeSchool = SCHOOLS[activeSchoolIdx];

  return (
    <div className="bg-[#FCF9F2]">
      {/* Section 5 & 9: Schools & Departments (Forest Green) + Research & Innovation (Espresso Brown) */}
      <section id="schools" className="py-16 lg:py-22 bg-[#FAF5E9]">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Left 7 cols: Deep Forest Green Schools & Departments Showcase with Warm Espresso Details */}
            <Reveal direction="left" className="lg:col-span-7 flex flex-col">
              <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-[#DFC076]/50 hero-forest-mesh p-6 text-[#FCF9F2] shadow-[0_22px_52px_rgba(8,36,21,0.22)] sm:p-8">
                {/* Subtle Luminous Champagne Top Accent */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-12 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#F0DC9E]/80 to-transparent"
                />

                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold tracking-[0.22em] text-[#EDD699] uppercase">
                      Academic Divisions
                    </span>
                    <span className="h-[1.5px] w-12 bg-gradient-to-r from-[#E6C87E] to-transparent" />
                  </div>
                  <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#FCF9F2] sm:text-4xl">
                    Our Schools &amp; Departments
                  </h2>

                  <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
                    {/* Interactive School Selector List */}
                    <div className="space-y-2.5 md:col-span-6">
                      {SCHOOLS.map((school, idx) => {
                        const selected = idx === activeSchoolIdx;
                        return (
                          <button
                            key={school.id}
                            type="button"
                            onClick={() => setActiveSchoolIdx(idx)}
                            onMouseEnter={() => setActiveSchoolIdx(idx)}
                            className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200 cursor-pointer ${
                              selected
                                ? "border-[#EDD699] bg-gradient-to-r from-[#58331F] via-[#452616] to-[#321B0F] font-semibold text-[#FCF9F2] shadow-[0_8px_22px_rgba(18,9,4,0.38)]"
                                : "border-[#DFC076]/25 bg-[#082415]/60 font-medium text-[#EFE8D8]/90 hover:border-[#EDD699]/60 hover:bg-[#124529]/80 hover:text-[#FCF9F2]"
                            }`}
                          >
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                selected ? "text-[#F4E1AC]" : "text-[#D2AC58]"
                              }`}
                            />
                            <span className="truncate">{school.title}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic School Photo & Warm Espresso Leather Highlights Card */}
                    <div className="md:col-span-6">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSchool.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden rounded-2xl border border-[#DFC076]/50 bg-gradient-to-b from-[#341E12] to-[#24140C] shadow-[0_14px_34px_rgba(8,20,12,0.35)]"
                        >
                          <div className="h-44 w-full overflow-hidden bg-[#1D110A]">
                            <img
                              src={activeSchool.image}
                              alt={activeSchool.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="p-4.5">
                            <p className="text-xs leading-relaxed text-[#F4ECE0]/92">
                              {activeSchool.content}
                            </p>
                            <ul className="mt-3 space-y-1.5 text-[11.5px] text-[#EDD699]">
                              {activeSchool.highlights.map((h) => (
                                <li key={h} className="flex items-center gap-2">
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E6C87E]" />
                                  <span>{h}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DFC076]/25 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", activeSchool.category)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#F4E1AC] underline decoration-[#D2AC58] underline-offset-4 transition-colors hover:text-[#FCF9F2] cursor-pointer"
                  >
                    <span>Explore {activeSchool.shortTitle} Courses</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal("programs", "All")}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E6C87E]/75 bg-[#082415]/65 px-4.5 py-2 text-xs font-semibold text-[#F4E1AC] transition-all hover:bg-[#E6C87E] hover:text-[#14251C] cursor-pointer"
                  >
                    <span>View All Schools</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </Reveal>

            {/* Right 5 cols: Warm Dark Espresso & Saddle-Brown Research Card with Deep Forest Green Pillars */}
            <Reveal direction="right" delay={0.1} className="lg:col-span-5 flex flex-col">
              <div
                id="research"
                className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-3xl border border-[#DFC076]/55 leather-detail-card text-[#FCF9F2] shadow-[0_22px_52px_rgba(32,18,10,0.28)]"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <MaskedImageReveal
                    src="/src/assets/images/card_clinical_hospital_care_1797070182397.jpg"
                    alt="SIMS Research & Clinical Innovation"
                    className="h-full w-full rounded-none"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F1A10] via-[#123823]/45 to-transparent" />
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#F0DC9E] uppercase">
                      Discovery &amp; Clinical Science
                    </span>
                    <h2 className="mt-0.5 font-editorial text-3xl font-semibold text-[#FCF9F2]">
                      {RESEARCH_HIGHLIGHTS.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-sm leading-relaxed text-[#F2E8D5]/90">
                      {RESEARCH_HIGHLIGHTS.subtitle}
                    </p>
                    <div className="mt-4 space-y-3">
                      {RESEARCH_HIGHLIGHTS.pillars.map((pillar) => (
                        <div
                          key={pillar.title}
                          className="rounded-xl border border-[#DFC076]/35 bg-[#0D3520]/82 px-4 py-3 shadow-[inset_0_1px_0_rgba(240,220,158,0.16)] backdrop-blur-xs transition-colors hover:border-[#EDD699]/65"
                        >
                          <h3 className="font-sans text-xs font-bold text-[#F4E1AC]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-[#EFE8D8]/90">
                            {pillar.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenModal("research")}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F4E1AC] via-[#DFB963] to-[#C2953B] px-5.5 py-2.5 text-xs font-bold text-[#14251C] shadow-[0_8px_22px_rgba(20,10,4,0.3)] transition-all hover:-translate-y-0.5 hover:brightness-105 cursor-pointer"
                    >
                      <span>Explore Research</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 8: The SIMS Advantage (Rich Multi-Toned Institutional Jewel Cards) + Verified Approvals */}
      <section
        id="advantage"
        className="relative overflow-hidden border-y border-[#D8BE82]/55 bg-gradient-to-b from-[#FAF3E2] via-[#F4E9CF] to-[#FAF4E4] py-16 lg:py-22"
      >
        {/* Soft Ambient Emerald & Golden Radial Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#155934]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-20 h-80 w-80 rounded-full bg-[#C99A3E]/18 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-[1.5px] w-12 bg-gradient-to-r from-transparent to-[#C89F48]" />
              <span className="text-[11px] font-bold tracking-[0.24em] text-[#7A4B26] uppercase">
                Why Choose SIMS
              </span>
              <span className="h-[1.5px] w-12 bg-gradient-to-l from-transparent to-[#C89F48]" />
            </div>

            <h2 className="mt-2 font-editorial text-4xl font-bold tracking-tight sm:text-5xl">
              <span className="text-[#0E3B23]">The SIMS </span>
              <span className="text-[#7B451D]">Advantage</span>
            </h2>

            <p className="mx-auto mt-2.5 max-w-2xl text-sm font-medium text-[#3F291A]/90 sm:text-[15px]">
              Built on academic discipline, hospital immersion, and ethical student mentorship.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SIMS_ADVANTAGES.map((adv, idx) => {
              const Icon = ADVANTAGE_ICONS[adv.id];
              const cardThemes = [
                {
                  card: "border-[#DFC076]/60 bg-gradient-to-b from-[#0E3E24] via-[#0B311C] to-[#082415] text-[#FCF9F2]",
                  iconWrap: "border-[#F4E1AC] bg-gradient-to-br from-[#F4E1AC] via-[#D8B056] to-[#B0832C] text-[#14251C]",
                  title: "text-[#F7E9BF]",
                  desc: "text-[#EFE8D8]/90",
                  num: "text-[#E6C87E]/50",
                },
                {
                  card: "border-[#E6C87E]/65 bg-gradient-to-b from-[#5E351D] via-[#492815] to-[#341B0D] text-[#FCF9F2]",
                  iconWrap: "border-[#F4E1AC] bg-[#0F3D24] text-[#F4E1AC]",
                  title: "text-[#F7E9BF]",
                  desc: "text-[#F4E9D8]/90",
                  num: "text-[#E6C87E]/50",
                },
                {
                  card: "border-[#B88B32]/75 bg-gradient-to-b from-[#F5E0A3] via-[#E5C169] to-[#CFA044] text-[#18291E]",
                  iconWrap: "border-[#0F3D24]/40 bg-[#0F3D24] text-[#F5E0A3]",
                  title: "text-[#0E331E]",
                  desc: "text-[#2A1D12]/95",
                  num: "text-[#0E331E]/35",
                },
                {
                  card: "border-[#DFC076]/60 bg-gradient-to-b from-[#145030] via-[#0E3C23] to-[#092917] text-[#FCF9F2]",
                  iconWrap: "border-[#F4E1AC] bg-gradient-to-br from-[#F4E1AC] via-[#D8B056] to-[#B0832C] text-[#14251C]",
                  title: "text-[#F7E9BF]",
                  desc: "text-[#EFE8D8]/90",
                  num: "text-[#E6C87E]/50",
                },
                {
                  card: "border-[#E6C87E]/65 bg-gradient-to-b from-[#4B2A17] via-[#3A1F11] to-[#29150B] text-[#FCF9F2]",
                  iconWrap: "border-[#F4E1AC] bg-[#12462A] text-[#F4E1AC]",
                  title: "text-[#F7E9BF]",
                  desc: "text-[#F4E9D8]/90",
                  num: "text-[#E6C87E]/50",
                },
              ] as const;

              const theme = cardThemes[idx % cardThemes.length];

              return (
                <motion.div
                  key={adv.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                  className={`group relative flex flex-col items-center overflow-hidden rounded-3xl border-2 p-6 text-center shadow-[0_18px_40px_rgba(18,32,22,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(18,32,22,0.24)] ${theme.card}`}
                >
                  <span
                    className={`absolute right-4 top-3 font-editorial text-2xl font-bold tabular-nums ${theme.num}`}
                  >
                    0{idx + 1}
                  </span>

                  <span
                    className={`mt-2 flex h-14 w-14 items-center justify-center rounded-2xl border-2 shadow-md transition-transform duration-300 group-hover:scale-110 ${theme.iconWrap}`}
                  >
                    <Icon className="h-6.5 w-6.5" />
                  </span>

                  <h3 className={`mt-4 font-editorial text-xl font-bold ${theme.title}`}>
                    {adv.title}
                  </h3>

                  <p className={`mt-2 text-xs leading-relaxed ${theme.desc}`}>
                    {adv.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Verified Regulatory Approvals & University Affiliations Showcase */}
          <AffiliationsCarousel />
        </div>
      </section>
    </div>
  );
}
