import { useEffect, useState } from "react";
import { ESSAYS, type Essay } from "@/data/essays";
import { Navbar } from "@/components/Navbar";

interface EssayReaderProps {
  essay: Essay;
}

/** Focused reading view for an individual Khothengai essay with scroll progress bar. */
export function EssayReader({ essay }: EssayReaderProps) {
  const [progress, setProgress] = useState(0);
  const currentIndex = ESSAYS.indexOf(essay);
  const nextEssay = ESSAYS[(currentIndex + 1) % ESSAYS.length];

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? window.scrollY / scrollable : 1);
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, [essay]);

  return (
    <div className="bg-[#0b1620] text-[#ede5d5]">
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-[#d4453a]"
        style={{ transform: `scaleX(${progress})` }}
      />
      <Navbar />
      <article key={essay.slug} className="mx-auto max-w-2xl px-6 py-16 md:py-24">
        <a
          href="#essays"
          className="inline-flex items-center gap-2 rounded-[2px] border border-[#e3dac9]/20 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#9d9689] transition-colors hover:border-[#e3dac9]/45 hover:text-[#ede5d5]"
        >
          <span aria-hidden="true">←</span>
          <span>Back to shelf</span>
        </a>

        <div className="animate-fade-rise mt-10">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#d4453a]">
            Issue {essay.issue} · {essay.topic} · {essay.minutes} min read
          </p>
          <h1
            className="mt-4 text-balance font-display text-5xl font-normal leading-none text-[#ede5d5] md:text-7xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            {essay.title}
          </h1>
        </div>

        <p className="animate-fade-rise-delay mt-6 text-base leading-relaxed text-[#9d9689] sm:text-lg">
          {essay.summary}
        </p>

        <div
          className="animate-fade-rise-delay-2 mt-12 space-y-8 border-t border-[#e3dac9]/15 pt-10 font-display text-2xl font-normal leading-relaxed text-[#ede5d5]/95 md:text-3xl md:leading-relaxed"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          {essay.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <a
          href={`#read-${nextEssay.slug}`}
          className="group mt-20 block rounded-[4px] border border-[#e3dac9]/25 bg-[#e3dac9] p-8 text-[#191613] shadow-[0_24px_60px_rgba(0,0,0,0.55)] transition-transform duration-500 hover:scale-[1.01]"
        >
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#9e231b]">
            Read next · Issue {nextEssay.issue}
          </span>
          <span
            className="mt-3 flex items-center justify-between gap-4 font-display text-3xl text-[#191613]"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            <span>{nextEssay.title}</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-500 group-hover:translate-x-1.5"
            >
              →
            </span>
          </span>
        </a>
      </article>
    </div>
  );
}
