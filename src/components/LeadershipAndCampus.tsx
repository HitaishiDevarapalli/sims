import React from "react";
import { ArrowRight, Images, Quote } from "lucide-react";
import { motion } from "motion/react";
import { LEADERSHIP_MESSAGE } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface LeadershipAndCampusProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const CAMPUS_MOSAIC = [
  {
    src: "/src/assets/images/card_university_library_life_1797070184501.jpg",
    caption: "Central Academic Library",
  },
  {
    src: "/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg",
    caption: "Academic Courtyard & Lawns",
  },
  {
    src: "/src/assets/images/card_physiotherapy_rehab_1797070182135.jpg",
    caption: "Rehabilitation & Practical Suites",
  },
  {
    src: "/src/assets/images/card_clinical_hospital_care_1797070182397.jpg",
    caption: "Clinical Hospital Rounds",
  },
] as const;

export function LeadershipAndCampus({ onOpenModal }: LeadershipAndCampusProps) {
  return (
    <section className="bg-[#FCF9F2] py-16 lg:py-22">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Leadership Message in Signature Dark Espresso Brown Accent Panel */}
          <Reveal direction="left" className="lg:col-span-6 flex">
            <div
              id="leadership"
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#D2AC58]/45 espresso-panel-mesh p-7 text-[#FCF9F2] shadow-[0_20px_48px_rgba(36,20,12,0.22)] sm:p-9"
            >
              {/* Subtle corner gold filigree line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-[#D2AC58]/20"
              />

              <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-start">
                {/* Authentic SIMS Founder Portrait */}
                <div className="shrink-0">
                  <div className="h-36 w-32 overflow-hidden rounded-xl border-2 border-[#D2AC58]/60 bg-[#24140C] shadow-lg sm:h-44 sm:w-36">
                    <img
                      src={LEADERSHIP_MESSAGE.image}
                      alt={LEADERSHIP_MESSAGE.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Editorial Message */}
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] font-semibold tracking-[0.2em] text-[#E8D29B] uppercase">
                      Institutional Leadership
                    </span>
                    <span className="h-[1px] w-10 bg-[#D2AC58]/70" />
                  </div>

                  <h2 className="mt-2 font-editorial text-2xl font-bold leading-snug text-[#FCF9F2] sm:text-[1.75rem]">
                    {LEADERSHIP_MESSAGE.title}
                  </h2>

                  <div className="mt-4 flex items-start gap-2.5">
                    <Quote className="mt-1 h-5 w-5 shrink-0 text-[#D2AC58]/70" />
                    <p className="font-editorial text-[15.5px] italic leading-relaxed text-[#F6F1E5]/92">
                      {LEADERSHIP_MESSAGE.excerpt}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#D2AC58]/25 pt-5">
                <div>
                  <p className="text-sm font-semibold text-[#E8D29B]">
                    Founder &amp; Chancellor
                  </p>
                  <p className="text-xs text-[#EFE8D8]/75">
                    SIMS University of Allied Health Sciences, Guntur
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenModal("founder")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D2AC58]/70 bg-[#24140C]/60 px-5 py-2.5 text-xs font-semibold text-[#E8D29B] transition-all hover:bg-[#D2AC58] hover:text-[#24140C] whitespace-nowrap cursor-pointer"
                >
                  <span>Read Full Message</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right: Campus Life, Student Facilities & Photo Gallery Mosaic */}
          <Reveal direction="right" delay={0.1} className="lg:col-span-6 flex">
            <div
              id="campus-life"
              className="flex w-full flex-col justify-between rounded-2xl border border-[#D2AC58]/35 bg-[#F6F1E5] p-7 shadow-[0_12px_32px_rgba(15,61,36,0.06)] sm:p-9"
            >
              <div className="grid gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-5">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] font-bold tracking-[0.18em] text-[#967227] uppercase">
                      Student Facilities
                    </span>
                    <span className="h-[1px] w-8 bg-[#D2AC58]" />
                  </div>
                  <h2 className="mt-2 font-editorial text-2xl font-bold text-[#0F3D24] sm:text-3xl">
                    Campus Life
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#2A3D31]">
                    Experience a disciplined, vibrant campus featuring digital libraries,
                    separate boys &amp; girls hostels, campus bus transport across Guntur,
                    academic seminars, and community health initiatives.
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={() => onOpenModal("gallery")}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E6CE8F] via-[#D2AC58] to-[#C29940] px-5 py-2.5 text-xs font-semibold text-[#18291E] shadow-sm transition-transform hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
                    >
                      <Images className="h-3.5 w-3.5" />
                      <span>Explore Campus Gallery</span>
                    </button>
                  </div>
                </div>

                {/* 4-Photo Authentic SIMS Campus Mosaic */}
                <div className="grid grid-cols-2 gap-3 md:col-span-7">
                  {CAMPUS_MOSAIC.map((photo, idx) => (
                    <motion.button
                      key={photo.caption}
                      type="button"
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      onClick={() => onOpenModal("gallery")}
                      className="group relative h-32 overflow-hidden rounded-xl border border-[#D2AC58]/35 bg-[#ECE4D2] text-left cursor-pointer sm:h-36"
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#082415]/85 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-medium text-[#FCF9F2] leading-tight">
                        {photo.caption}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
