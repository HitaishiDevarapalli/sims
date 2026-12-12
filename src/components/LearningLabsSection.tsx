import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PRACTICAL_FACILITIES } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface LearningLabsSectionProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

export function LearningLabsSection({ onOpenModal }: LearningLabsSectionProps) {
  const [selectedFacility, setSelectedFacility] = useState<
    (typeof PRACTICAL_FACILITIES)[number] | null
  >(null);

  return (
    <section
      id="facilities"
      className="relative border-y border-[#D8C7A0]/50 bg-[#F1ECE1] py-18 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Sunlit Editorial Split Header */}
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <Reveal direction="left" className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.22em] text-[#967227] uppercase">
                Industry-Oriented Practical Education
              </span>
              <span className="h-[1px] w-14 bg-[#C9A452]" />
            </div>
            <h2 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] text-[#0F3524] sm:text-5xl">
              Learning Beyond <span className="italic text-[#4E3323]">Classrooms</span>
            </h2>
          </Reveal>

          <Reveal
            direction="right"
            className="flex flex-col items-start justify-between gap-4 lg:col-span-5 lg:items-end"
          >
            <p className="text-[15px] leading-relaxed text-[#3A4B40] lg:text-right">
              Bedside clinical rotations across 10+ multi-specialty partner hospitals,
              analytical instrumentation laboratories, rehabilitation suites, and a modern
              health sciences library.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal("gallery")}
              className="inline-flex items-center gap-2 rounded-full bg-[#0F3524] px-6 py-3 text-xs font-semibold text-[#FCF9F2] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#174A33] whitespace-nowrap cursor-pointer"
            >
              <span>Explore All Facilities</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#EDD699]" />
            </button>
          </Reveal>
        </div>

        {/* High-Resolution Editorial Photography Grid (4 Crisp Cards on Sunlit Limestone) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRACTICAL_FACILITIES.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setSelectedFacility(item)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#D8C7A0]/65 bg-[#FAF8F3] text-left shadow-[0_12px_32px_rgba(15,53,36,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A452] hover:shadow-[0_20px_44px_rgba(15,53,36,0.12)] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E6DEC9]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F3]/90 text-[#0F3524] shadow-sm transition-transform duration-300 group-hover:bg-[#0F3524] group-hover:text-[#EDD699]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[11px] font-semibold tracking-wider text-[#967227] uppercase">
                    0{idx + 1} · {item.subtitle}
                  </span>
                  <h3 className="mt-2 font-editorial text-xl font-semibold leading-snug text-[#0F3524]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#45281A]/85">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 border-t border-[#D8C7A0]/45 pt-3 text-xs font-semibold text-[#0F3524] group-hover:text-[#967227]">
                  Inspect Facility →
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Facility Lightbox Preview */}
      <AnimatePresence>
        {selectedFacility && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFacility(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#081F15]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#C9A452]/55 bg-[#FAF8F3] shadow-2xl"
            >
              <div className="relative h-72 w-full bg-[#E6DEC9]">
                <img
                  src={selectedFacility.image}
                  alt={selectedFacility.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Close facility preview"
                  onClick={() => setSelectedFacility(null)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#081F15]/80 text-[#FCF9F2] hover:bg-[#081F15] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <p className="text-xs font-bold tracking-wider text-[#967227] uppercase">
                  {selectedFacility.subtitle}
                </p>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#0F3524]">
                  {selectedFacility.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#2A3D31]">
                  {selectedFacility.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedFacility(null)}
                    className="rounded-full border border-[#C9A452]/55 px-4 py-2 text-xs font-semibold text-[#45281A] hover:bg-[#ECE4D2] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFacility(null);
                      onOpenModal("admissions");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#0F3524] px-5 py-2 text-xs font-semibold text-[#FCF9F2] hover:bg-[#174A33] cursor-pointer"
                  >
                    <span>Book Campus Visit</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#EDD699]" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
