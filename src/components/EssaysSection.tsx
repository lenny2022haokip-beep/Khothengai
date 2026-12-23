import { useState } from "react";
import { ESSAYS } from "@/data/essays";

const TOPICS = ["All", ...Array.from(new Set(ESSAYS.map((essay) => essay.topic)))];

/** Editorial asymmetric showcase and index for Khothengai essays. */
export function EssaysSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const filteredEssays = ESSAYS.filter(
    (essay) => selectedTopic === "All" || essay.topic === selectedTopic
  );

  const [leadEssay, ...secondaryEssays] = filteredEssays;

  return (
    <section id="essays" className="py-24 md:py-32">
      <div className="flex flex-col gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
            Selected Writing · Volume I
          </p>
          <h2
            className="mt-3 text-5xl font-normal tracking-tight sm:text-6xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Essays
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter by topic"
        >
          {TOPICS.map((topic) => {
            const isActive = topic === selectedTopic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                aria-pressed={isActive}
                className={
                  isActive
                    ? "liquid-glass rounded-full px-5 py-2 text-sm text-foreground transition-all duration-500"
                    : "rounded-full border border-white/10 px-5 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:border-white/25 hover:text-foreground"
                }
              >
                {topic}
              </button>
            );
          })}
        </div>
      </div>

      {leadEssay && (
        <div key={selectedTopic} className="mt-12 space-y-6">
          <a
            href={`#read-${leadEssay.slug}`}
            className="animate-fade-rise liquid-glass group block rounded-3xl p-8 transition-transform duration-500 hover:scale-[1.008] sm:p-10 md:p-14"
          >
            <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-12">
              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  <span className="text-foreground">{leadEssay.issue}</span>
                  <span aria-hidden="true">/</span>
                  <span>{leadEssay.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadEssay.minutes} min read</span>
                </div>

                <h3
                  className="mt-6 text-balance text-4xl font-normal leading-[1.02] tracking-tight text-foreground transition-colors duration-500 group-hover:text-muted-foreground sm:text-5xl md:text-6xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {leadEssay.title}
                </h3>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {leadEssay.summary}
                </p>

                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                  <span>Read essay</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-500 group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </span>
              </div>

              <div className="border-t border-white/10 pt-8 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Opening Passage
                </p>
                <blockquote
                  className="mt-4 text-2xl font-normal italic leading-snug text-foreground/90 md:text-3xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  &ldquo;{leadEssay.body[0]}&rdquo;
                </blockquote>
                <p className="mt-6 text-xs tracking-wide text-muted-foreground">
                  {leadEssay.body.length} sections · Unhurried pace
                </p>
              </div>
            </div>
          </a>

          {secondaryEssays.length > 0 && (
            <div className="animate-fade-rise-delay grid gap-6 md:grid-cols-2">
              {secondaryEssays.map((essay) => (
                <a
                  key={essay.slug}
                  href={`#read-${essay.slug}`}
                  className="liquid-glass group flex flex-col justify-between rounded-3xl p-8 transition-transform duration-500 hover:scale-[1.01] md:p-10"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      <span>
                        <span className="text-foreground">{essay.issue}</span>{" "}
                        / {essay.topic}
                      </span>
                      <span>{essay.minutes} min read</span>
                    </div>

                    <h3
                      className="mt-6 text-balance text-3xl font-normal leading-tight text-foreground transition-colors duration-500 group-hover:text-muted-foreground md:text-4xl"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      {essay.title}
                    </h3>

                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {essay.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <p
                      className="text-lg italic leading-snug text-foreground/80"
                      style={{ fontFamily: "'Instrument Serif', serif" }}
                    >
                      &ldquo;{essay.body[0]}&rdquo;
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-foreground">
                      <span>Open note</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-500 group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
