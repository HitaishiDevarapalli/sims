import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HelpCircle,
  Users,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  FAQS,
  NEWS_EVENTS,
  TESTIMONIALS,
  type NewsItem,
} from "../data/simsData";
import { Reveal } from "./Reveal";

export function TestimonialsNewsFaq() {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIds, setOpenFaqIds] = useState<number[]>([]);
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [showAllNews, setShowAllNews] = useState(false);

  // Subtle auto-rotation for testimonials while allowing manual controls
  useEffect(() => {
    const timer = window.setInterval(() => {
      setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const currentTestimonial = TESTIMONIALS[testimonialIdx];
  const visibleNews = showAllNews ? NEWS_EVENTS : NEWS_EVENTS.slice(0, 3);
  const allFaqsOpen = openFaqIds.length === FAQS.length;

  const toggleFaq = (id: number) => {
    setOpenFaqIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAllFaqs = () => {
    if (allFaqsOpen) {
      setOpenFaqIds([]);
    } else {
      setOpenFaqIds(FAQS.map((f) => f.id));
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF5E9] pt-16 pb-22 lg:pt-22 lg:pb-28">
      {/* Subtle Sunlit Campus Architectural Backdrop Peeking Softly on Upper Right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 hidden h-[420px] w-1/2 opacity-22 lg:block"
      >
        <img
          src="/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF5E9] via-[#FAF5E9]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF5E9] via-transparent to-[#FAF5E9]/40" />
      </div>

      {/* Subtle Sweeping Lower Emerald & Gold Atmospheric Ribbon Behind Bottom of Cards */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 left-0 h-36 w-full sm:h-44"
      >
        <defs>
          <linearGradient id="studentCornerGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D2AC58" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#F3DF9F" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#B9913B" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C260,55 560,180 940,125 C1180,90 1330,115 1440,85 L1440,220 L0,220 Z"
          fill="#0B2E1B"
        />
        <path
          d="M0,120 C260,55 560,180 940,125 C1180,90 1330,115 1440,85"
          fill="none"
          stroke="url(#studentCornerGoldWave)"
          strokeWidth="3.5"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Student Corner Header */}
        <Reveal direction="up" className="text-center">
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C8A14B]" />
            <span className="text-[11px] font-bold tracking-[0.24em] text-[#5B3520] uppercase">
              Explore More
            </span>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C8A14B]" />
          </div>

          <h2 className="mt-2 font-editorial text-4xl font-bold tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <span className="text-[#0E3B23]">Student </span>
            <span className="text-[#6E3E1D]">Corner</span>
          </h2>

          <p className="mx-auto mt-2.5 max-w-xl text-sm text-[#35261A]/90 sm:text-[15px]">
            Hear from our students, stay updated with the latest, and find answers to your
            queries.
          </p>

          {/* Ornamental Graduation Cap Divider */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-20 bg-gradient-to-r from-transparent via-[#C8A14B] to-[#6E3E1D]/70" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#6E3E1D]" />
            <GraduationCap className="h-6 w-6 text-[#5B3520]" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#6E3E1D]" />
            <span className="h-[1px] w-20 bg-gradient-to-l from-transparent via-[#C8A14B] to-[#6E3E1D]/70" />
          </div>
        </Reveal>

        {/* Three Sculpted Student Corner Cards */}
        <div className="mt-10 grid items-stretch gap-7 lg:grid-cols-12">
          {/* Card 1: Deep Forest Green Gold-Framed Student Testimonials */}
          <Reveal direction="left" className="flex lg:col-span-4">
            <div
              id="testimonials"
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-[26px] border-2 border-[#E6C87E]/85 bg-gradient-to-b from-[#0E3C23] via-[#0B2F1B] to-[#082213] p-6 text-[#FCF9F2] shadow-[0_24px_54px_rgba(7,28,16,0.34)]"
            >
              {/* Subtle Luminous Top Edge Sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFF2C9] to-transparent"
              />

              <div>
                {/* Header Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#EDD699]/80 bg-[#0A2717]/80 text-[#F4E1AC] shadow-[0_0_16px_rgba(237,214,153,0.22)]">
                      <Users className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#FCF9F2]">
                        Student Testimonials
                      </h3>
                      <p className="text-[11.5px] text-[#E8D29B]/85">
                        Real stories. Lasting impact.
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setTestimonialIdx(
                          (prev) =>
                            (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                        )
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6C87E]/55 bg-[#072013]/65 text-[#F4E1AC] transition-colors hover:bg-[#E6C87E] hover:text-[#14251C] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6C87E]/55 bg-[#072013]/65 text-[#F4E1AC] transition-colors hover:bg-[#E6C87E] hover:text-[#14251C] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Inner Gold-Outlined Quote & Portrait Stage */}
                <div className="mt-5 rounded-2xl border border-[#E6C87E]/35 bg-gradient-to-b from-[#13462A]/55 via-[#0E3620]/45 to-[#092415]/60 p-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentTestimonial.id}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.28 }}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="font-editorial text-5xl leading-[0.8] text-[#F0DC9E]"
                        >
                          “
                        </span>
                        <p className="font-editorial text-lg italic leading-snug text-[#FCF9F2] sm:text-[1.22rem]">
                          {currentTestimonial.quote}”
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-4">
                        <div className="relative h-24 w-24 shrink-0 rounded-full border-[3px] border-[#F0DC9E] p-0.5 shadow-[0_0_24px_rgba(240,220,158,0.32)] sm:h-28 sm:w-28">
                          <img
                            src={currentTestimonial.image}
                            alt={currentTestimonial.name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full rounded-full object-cover"
                          />
                        </div>
                        <div>
                          <h4 className="font-editorial text-2xl font-semibold leading-tight text-[#FCF9F2]">
                            {currentTestimonial.name}
                          </h4>
                          <p className="mt-1 text-xs font-medium text-[#EDD699]">
                            {currentTestimonial.credential}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Pagination Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-label={`View testimonial by ${t.name}`}
                    onClick={() => setTestimonialIdx(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === testimonialIdx
                        ? "w-6 bg-[#E6C87E]"
                        : "w-2 bg-[#FCF9F2]/40 hover:bg-[#E6C87E]/75"
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 2: Warm Cream Ivory Card with Sculpted Espresso-Brown Ribbon Header for Latest News */}
          <Reveal direction="up" delay={0.08} className="flex lg:col-span-4">
            <div
              id="news"
              className="relative flex w-full flex-col overflow-hidden rounded-[26px] border-2 border-[#E6C87E]/85 bg-gradient-to-b from-[#FDF8EC] via-[#FBF4E3] to-[#F3E8D0] shadow-[0_24px_54px_rgba(69,40,26,0.2)]"
            >
              {/* Top Header Row: Sculpted Dark Espresso Ribbon Tab + View All Link */}
              <div className="flex items-center justify-between gap-2 pr-5">
                <div className="flex items-center gap-3 rounded-br-[28px] bg-gradient-to-r from-[#3B2010] via-[#542E16] to-[#6E3D1E] px-5 py-4 text-[#FCF9F2] shadow-[0_8px_22px_rgba(45,24,12,0.28)]">
                  <Calendar className="h-5 w-5 shrink-0 text-[#F4E1AC]" />
                  <h3 className="font-editorial text-xl font-semibold whitespace-nowrap sm:text-2xl">
                    Latest News &amp; Events
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllNews(!showAllNews)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#0F3D24] transition-colors hover:text-[#6E3E1D] whitespace-nowrap cursor-pointer"
                >
                  <span>{showAllNews ? "Show Less" : "View All"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* News Items List */}
              <div className="flex-1 divide-y divide-[#D6BE88]/45 px-5 py-4">
                {visibleNews.map((item) => (
                  <article
                    key={item.id}
                    className="group flex items-center gap-4 py-3.5 first:pt-1 last:pb-1"
                  >
                    <div className="h-20 w-26 shrink-0 overflow-hidden rounded-xl border border-[#D8C18B]/70 bg-[#ECE4D2] shadow-xs sm:h-22 sm:w-28">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#7A4B26]">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-[#B98B38]" />
                        <time dateTime={item.date} className="tabular-nums">
                          {item.displayDate}
                        </time>
                      </div>
                      <h4 className="mt-1 line-clamp-2 font-editorial text-[15.5px] font-bold leading-snug text-[#0F3524]">
                        {item.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setSelectedNews(item)}
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D24] transition-colors hover:text-[#6E3E1D] cursor-pointer"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Card 3: Deep Forest Green Gold-Framed FAQs with Warm Ivory Pill Accordions */}
          <Reveal direction="right" delay={0.14} className="flex lg:col-span-4">
            <div
              id="faqs"
              className="relative flex w-full flex-col justify-between overflow-hidden rounded-[26px] border-2 border-[#E6C87E]/85 bg-gradient-to-b from-[#0E3C23] via-[#0B2F1B] to-[#082213] p-6 text-[#FCF9F2] shadow-[0_24px_54px_rgba(7,28,16,0.34)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#FFF2C9] to-transparent"
              />

              <div>
                {/* Header Row with Luminous Gold Question Medallion */}
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F7E6B3] via-[#D8B056] to-[#9E7328] text-[#1A1008] shadow-[0_6px_18px_rgba(216,176,86,0.4)]">
                    <HelpCircle className="h-6 w-6 stroke-[2.2]" />
                  </span>
                  <div>
                    <h3 className="font-editorial text-2xl font-semibold leading-tight text-[#FCF9F2]">
                      FAQs
                    </h3>
                    <p className="text-[11.5px] text-[#E8D29B]/85">
                      Quick answers to common queries.
                    </p>
                  </div>
                </div>

                {/* Warm Ivory Pill Accordion Rows */}
                <div className="mt-5 space-y-2.5">
                  {FAQS.map((faq) => {
                    const isOpen = openFaqIds.includes(faq.id);
                    return (
                      <div
                        key={faq.id}
                        className="overflow-hidden rounded-2xl bg-[#FAF2E0] text-[#18291E] shadow-xs transition-all"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleFaq(faq.id)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-[13px] font-semibold leading-snug text-[#14251C] transition-colors hover:bg-[#F3E7CD] cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#0F3D24] transition-transform duration-200 ${
                              isOpen ? "rotate-180" : "-rotate-90"
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.22 }}
                              className="overflow-hidden"
                            >
                              <p className="border-t border-[#DFC99B]/55 px-4 pb-3.5 pt-2.5 text-xs leading-relaxed text-[#3E2719]">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Centered Gold-Outlined Pill CTA */}
              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={handleToggleAllFaqs}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E6C87E]/85 bg-[#082415]/75 px-6 py-2.5 text-xs font-semibold text-[#F4E1AC] transition-all hover:bg-[#E6C87E] hover:text-[#14251C] cursor-pointer"
                >
                  <span>{allFaqsOpen ? "Collapse FAQs" : "View All FAQs"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Verified News Article Reader Modal */}
      <AnimatePresence>
        {selectedNews && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedNews(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#082415]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#D2AC58]/50 bg-[#FCF9F2] shadow-2xl"
            >
              <div className="relative h-60 w-full bg-[#ECE4D2]">
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Close news article"
                  onClick={() => setSelectedNews(null)}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#082415]/80 text-[#FCF9F2] hover:bg-[#082415] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#967227]">
                  <span>{selectedNews.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={selectedNews.date}>{selectedNews.displayDate}</time>
                </div>
                <h3 className="mt-2 font-editorial text-2xl font-bold text-[#0F3D24]">
                  {selectedNews.title}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#2A3D31]">
                  {selectedNews.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedNews(null)}
                    className="rounded-full bg-[#0F3D24] px-5 py-2 text-xs font-semibold text-[#FCF9F2] hover:bg-[#165231] cursor-pointer"
                  >
                    Close Article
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
