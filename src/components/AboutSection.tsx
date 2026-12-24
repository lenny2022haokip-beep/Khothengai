import { useState } from "react";
import { BookArtwork } from "@/components/BookArtwork";
import type { BookEmblem } from "@/data/essays";

interface PracticePrinciple {
  number: string;
  roman: string;
  title: string;
  marginalia: string;
  description: string;
  quote: string;
  essayTitle: string;
  href: string;
  emblem: BookEmblem;
}

const PRINCIPLES: PracticePrinciple[] = [
  {
    number: "01",
    roman: "I",
    title: "Slowness as room",
    marginalia: "Built to be returned to",
    description:
      "Every essay is typeset for unhurried reading—free from feeds, popups, or algorithmic urgency. Give one page more time than it asks for so memory and disagreement have space to appear.",
    quote:
      "The first pass tells you what a page says. The second tells you whether you believe it.",
    essayTitle: "The Case for Slow Reading",
    href: "#read-slow-reading",
    emblem: "lamp",
  },
  {
    number: "02",
    roman: "II",
    title: "Rough pages first",
    marginalia: "Notebooks before print",
    description:
      "Keep the messy drafts and crossed-out lines—clarity almost always begins on an unfinished page. Pieces arrive only after surviving notebooks and quiet second passes.",
    quote:
      "A notebook that only holds finished sentences is a display case, not a workshop.",
    essayTitle: "Notebooks Are for Thinking Badly",
    href: "#read-thinking-badly",
    emblem: "notebook",
  },
  {
    number: "03",
    roman: "III",
    title: "Open questions",
    marginalia: "No publishing calendar",
    description:
      "Resist rushing toward tidy conclusions; carry live questions across walks, conversations, and unrelated books until they have been tested against more of your life.",
    quote:
      "An early answer closes a door that a thoughtful question was holding open.",
    essayTitle: "Leaving a Question Open",
    href: "#read-open-question",
    emblem: "key",
  },
];

/** Literary press manifesto with interactive principle rows and tactile parchment folio. */
export function AboutSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = PRINCIPLES[activeIdx];

  return (
    <section
      id="about"
      className="border-t border-[#e3dac9]/15 bg-[#0b1620] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Broadsheet Chapter Rule */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e3dac9]/15 pb-5 text-[10px] uppercase tracking-[0.24em] text-[#9d9689] sm:tracking-[0.26em]">
          <span>Chapter II · The Practice</span>
          <span className="hidden text-[#d4453a] sm:inline">Khothengai Press</span>
          <span>Unhurried Cadence</span>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Manifesto + Interactive Marginalia Index */}
          <div className="lg:col-span-6">
            <h2
              className="text-balance text-4xl font-light leading-[1.06] tracking-tight text-[#ede5d5] sm:text-5xl md:text-6xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              Khothengai is a quiet place for long writing.{" "}
              <em className="italic text-[#9d9689]">
                New pieces arrive when they are ready.
              </em>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-[#9d9689] sm:text-base">
              An independent shelf of essays on attention, craft, and lingering
              ideas—composed without a publishing calendar or feed. Select a
              principle below to inspect its folio note.
            </p>

            {/* Interactive Editorial Index Rows (No generic rounded boxes) */}
            <div className="mt-10 border-t border-[#e3dac9]/15">
              {PRINCIPLES.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex w-full items-baseline justify-between gap-4 border-b border-[#e3dac9]/15 py-5 text-left transition-colors duration-300 ${
                      isSelected ? "text-[#ede5d5]" : "text-[#9d9689] hover:text-[#ede5d5]"
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`text-xs tracking-[0.22em] transition-colors duration-300 ${
                          isSelected ? "text-[#d4453a]" : "text-[#9d9689]/70"
                        }`}
                      >
                        {item.number}
                      </span>
                      <div>
                        <span
                          className="block text-2xl font-normal tracking-tight sm:text-3xl"
                          style={{ fontFamily: "'Instrument Serif', serif" }}
                        >
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] uppercase tracking-[0.2em] text-[#9d9689]">
                          {item.marginalia}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`text-sm transition-transform duration-300 ${
                        isSelected
                          ? "translate-x-0 text-[#d4453a]"
                          : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Tactile Stacked Parchment Folio Card */}
          <div className="relative lg:col-span-6 lg:pl-4">
            {/* Layered paper sheets underneath for physical broadsheet depth */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[4px] border border-[#e3dac9]/20 bg-[#cfc4b0]/20"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[4px] border border-[#e3dac9]/30 bg-[#dad0be]/35"
            />

            <div className="relative overflow-hidden rounded-[4px] border border-[#fff7eb]/70 bg-[#e3dac9] p-8 text-[#191613] shadow-[0_28px_70px_rgba(0,0,0,0.65)] sm:p-10 md:p-12">
              {/* Subtle notebook margin rule */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-7 w-px bg-[#a6241b]/20 sm:left-9"
              />

              {/* Subtle engraved emblem watermark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-4 h-40 w-40 text-[#191613]/[0.07]"
              >
                <BookArtwork emblem={active.emblem} />
              </div>

              <div className="relative z-10 pl-4 sm:pl-5">
                <div className="flex items-center justify-between border-b border-[#191613]/15 pb-4 text-[10px] uppercase tracking-[0.24em]">
                  <span className="font-medium text-[#9e231b]">
                    Folio {active.roman} · {active.marginalia}
                  </span>
                  <span className="text-[#191613]/60">
                    Note {active.number} / 03
                  </span>
                </div>

                <h3
                  className="mt-7 text-4xl font-normal leading-[1.02] tracking-tight text-[#191613] sm:text-5xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {active.title}
                </h3>

                <blockquote
                  className="mt-6 border-l-2 border-[#9e231b] pl-4 text-xl italic leading-snug text-[#191613]/90 sm:text-2xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  &ldquo;{active.quote}&rdquo;
                </blockquote>

                <p className="mt-6 text-sm leading-relaxed text-[#191613]/75 sm:text-base">
                  {active.description}
                </p>

                <div className="mt-9 flex flex-col items-stretch gap-4 border-t border-[#191613]/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#191613]/60">
                    Companion: {active.essayTitle}
                  </span>
                  <a
                    href={active.href}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[3px] border border-[#9e231b] bg-[#9e231b] px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#f4ece0] transition-colors duration-300 hover:bg-[#7d1a14] sm:w-auto sm:py-2"
                  >
                    <span>Open essay</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
