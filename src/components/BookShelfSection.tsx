import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type TouchEvent,
  type WheelEvent,
} from "react";
import { ESSAYS, type BookTheme, type Essay } from "@/data/essays";
import { BookArtwork } from "@/components/BookArtwork";

const TOPICS = ["All", ...Array.from(new Set(ESSAYS.map((essay) => essay.topic)))];

type ShelfStage = "shelf" | "closing" | "detail";

const THEME_STYLES: Record<
  BookTheme,
  {
    surface: string;
    text: string;
    muted: string;
    badge: string;
    border: string;
  }
> = {
  crimson: {
    surface: "bg-[#9e231b]",
    text: "text-[#f4ece0]",
    muted: "text-[#f4ece0]/75",
    badge: "border-[#f4ece0]/35 text-[#f4ece0]",
    border: "border-[#c74239]/55",
  },
  cream: {
    surface: "bg-[#e3dac9]",
    text: "text-[#191613]",
    muted: "text-[#191613]/70",
    badge: "border-[#191613]/30 text-[#191613]",
    border: "border-[#fff7eb]/65",
  },
  obsidian: {
    surface: "bg-[#151a20]",
    text: "text-[#ebe4d7]",
    muted: "text-[#ebe4d7]/65",
    badge: "border-[#ebe4d7]/30 text-[#ebe4d7]",
    border: "border-white/15",
  },
};

/**
 * Interactive bookshop-inspired spine-to-cover shelf carousel using pure GPU
 * translate3d positioning (zero layout reflow), stationary hitboxes, and
 * crossfading spine/cover layers for flicker-free hover, click, and touch.
 */
export function BookShelfSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [stage, setStage] = useState<ShelfStage>("shelf");
  const [expandedFullText, setExpandedFullText] = useState<boolean>(false);

  const timerRef = useRef<number | null>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const wheelLockUntilRef = useRef<number>(0);
  const glideLockUntilRef = useRef<number>(0);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef<boolean>(false);

  const lastPointerPosRef = useRef<{ x: number; y: number } | null>(null);
  const switchAnchorPosRef = useRef<{ x: number; y: number } | null>(null);
  const pointerMovedSinceSwitchRef = useRef<boolean>(true);

  const filteredEssays = ESSAYS.filter(
    (essay) => selectedTopic === "All" || essay.topic === selectedTopic
  );
  const len = filteredEssays.length;
  const safeIndex = Math.min(activeIndex, Math.max(0, len - 1));
  const activeEssay: Essay = filteredEssays[safeIndex] ?? ESSAYS[0];

  // 3 contiguous copies so the active book always has flanking spines on both sides.
  const trackItems = [0, 1, 2].flatMap((copy) =>
    filteredEssays.map((essay, idx) => ({
      copy,
      essayIndex: idx,
      essay,
      slotIdx: copy * len + idx,
      key: `${selectedTopic}-${copy}-${essay.slug}`,
    }))
  );
  const activeSlot = len + safeIndex;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

  const selectEssayIndex = (nextIndex: number) => {
    pointerMovedSinceSwitchRef.current = false;
    switchAnchorPosRef.current = lastPointerPosRef.current;
    glideLockUntilRef.current = Date.now() + 720;
    setActiveIndex(nextIndex);
  };

  const handleSelectTopic = (topic: string) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    clearHoverTimer();
    setSelectedTopic(topic);
    setActiveIndex(0);
    setStage("shelf");
    setExpandedFullText(false);
    pointerMovedSinceSwitchRef.current = true;
    glideLockUntilRef.current = 0;
  };

  const handleStep = (delta: number) => {
    if (len === 0 || stage !== "shelf") return;
    selectEssayIndex((safeIndex + delta + len) % len);
  };

  const handleSpineHover = (
    essayIndex: number,
    pointerType: string,
    clientX: number,
    clientY: number
  ) => {
    if (stage !== "shelf" || pointerType === "touch") return;
    lastPointerPosRef.current = { x: clientX, y: clientY };

    // Wait for deliberate pause on a spine while preventing runaway switches during glide.
    if (Date.now() < glideLockUntilRef.current) return;
    const anchor = switchAnchorPosRef.current;
    const movedEnough =
      !anchor || Math.hypot(clientX - anchor.x, clientY - anchor.y) > 10;
    if (!pointerMovedSinceSwitchRef.current && !movedEnough) return;

    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      lastPointerPosRef.current = { x: clientX, y: clientY };
      selectEssayIndex(essayIndex);
    }, 150);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (stage !== "shelf" || event.touches.length === 0) return;
    dragStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
    didSwipeRef.current = false;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (stage !== "shelf" || !dragStartRef.current || event.touches.length === 0) {
      return;
    }
    const dx = event.touches[0].clientX - dragStartRef.current.x;
    const dy = event.touches[0].clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 34) {
      handleStep(dx < 0 ? 1 : -1);
      dragStartRef.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
      didSwipeRef.current = true;
    }
  };

  const handleTouchEnd = () => {
    dragStartRef.current = null;
    window.setTimeout(() => {
      didSwipeRef.current = false;
    }, 60);
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (stage !== "shelf" || event.pointerType === "touch") return;
    dragStartRef.current = { x: event.clientX, y: event.clientY };
    didSwipeRef.current = false;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (stage !== "shelf" || event.pointerType === "touch") return;
    lastPointerPosRef.current = { x: event.clientX, y: event.clientY };

    const anchor = switchAnchorPosRef.current;
    if (
      !pointerMovedSinceSwitchRef.current &&
      (!anchor || Math.hypot(event.clientX - anchor.x, event.clientY - anchor.y) > 10)
    ) {
      pointerMovedSinceSwitchRef.current = true;
    }

    if (!dragStartRef.current || event.buttons !== 1) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 42) {
      handleStep(dx < 0 ? 1 : -1);
      dragStartRef.current = { x: event.clientX, y: event.clientY };
      didSwipeRef.current = true;
    }
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    window.setTimeout(() => {
      didSwipeRef.current = false;
    }, 60);
  };

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (stage !== "shelf") return;
    if (
      Math.abs(event.deltaX) > Math.abs(event.deltaY) &&
      Math.abs(event.deltaX) > 20 &&
      Date.now() >= wheelLockUntilRef.current
    ) {
      wheelLockUntilRef.current = Date.now() + 420;
      handleStep(event.deltaX > 0 ? 1 : -1);
    }
  };

  const handleOpenDetail = () => {
    if (stage !== "shelf" || didSwipeRef.current) return;
    clearHoverTimer();
    setExpandedFullText(false);
    setStage("closing");
    timerRef.current = window.setTimeout(() => {
      setStage("detail");
    }, 520);
  };

  const handleBackToShelf = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setExpandedFullText(false);
    setStage("shelf");
    pointerMovedSinceSwitchRef.current = true;
    glideLockUntilRef.current = 0;
  };

  return (
    <section
      id="essays"
      className="relative overflow-hidden border-t border-white/10 bg-[#0b1620] py-16 md:py-24"
      aria-label="Khothengai Essay Shelf"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Persistent Top Shelf Bar */}
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={
              stage === "detail"
                ? handleBackToShelf
                : () => selectEssayIndex(0)
            }
            className={
              stage === "detail"
                ? "shrink-0 rounded-sm border border-white/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-foreground transition-colors duration-500 hover:bg-white/10 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.2em]"
                : "shrink-0 rounded-sm border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-500 hover:border-white/35 hover:text-foreground sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.2em]"
            }
          >
            {stage === "detail" ? "← Shelf" : "Index"}
          </button>

          <div className="text-center">
            <p
              className="text-base tracking-wider text-[#d4453a] sm:text-xl"
              style={{ fontFamily: "'Instrument Serif', serif" }}
            >
              KHOTHENGAI
            </p>
            <p className="text-[9px] uppercase tracking-[0.22em] text-muted-foreground sm:text-[10px] sm:tracking-[0.28em]">
              Essays &amp; Notebooks
            </p>
          </div>

          <div className="shrink-0 text-right text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:text-[11px] sm:tracking-[0.2em]">
            {stage === "detail"
              ? `Issue ${activeEssay.issue}`
              : `${activeEssay.issue} / 0${len}`}
          </div>
        </div>

        {/* 4-Pill Topic Filter Bar */}
        {stage !== "detail" && (
          <div
            className="mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:mt-8 sm:gap-2"
            role="group"
            aria-label="Filter essays by topic"
          >
            {TOPICS.map((topic) => {
              const isActive = topic === selectedTopic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => handleSelectTopic(topic)}
                  aria-pressed={isActive}
                  className={
                    isActive
                      ? "rounded-sm border border-[#b82d23] bg-[#a6241b] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-[#f5efe6] shadow-[0_0_24px_rgba(166,36,27,0.35)] transition-all duration-500 sm:px-4 sm:text-[11px] sm:tracking-[0.18em]"
                      : "rounded-sm border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] text-muted-foreground transition-all duration-300 hover:border-white/35 hover:text-foreground sm:px-4 sm:text-[11px] sm:tracking-[0.18em]"
                  }
                >
                  {topic}
                </button>
              );
            })}
          </div>
        )}

        {/* STAGE 1 & 2: Pure GPU translate3d Shelf Stage & Collapse-to-Dot Transition */}
        {stage !== "detail" && (
          <div className="mt-10">
            <div
              className="shelf-stage relative h-[360px] touch-pan-y select-none overflow-hidden cursor-grab active:cursor-grabbing sm:h-[400px]"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseLeave={clearHoverTimer}
              onWheel={handleWheel}
            >
              {trackItems.map(({ essayIndex, essay, slotIdx, key }) => {
                const palette = THEME_STYLES[essay.theme];
                const offset = slotIdx - activeSlot;
                const isCenter = offset === 0;
                const isClosing = stage === "closing";

                // Compute pure GPU horizontal coordinate without changing any element's layout box.
                let xExpr = "0px";
                if (offset > 0) {
                  xExpr = `calc(var(--cover-gap) + ${offset - 1} * var(--spine-step) ${
                    isClosing ? "+ 110px" : ""
                  })`;
                } else if (offset < 0) {
                  xExpr = `calc(-1 * var(--cover-gap) - ${Math.abs(offset) - 1} * var(--spine-step) ${
                    isClosing ? "- 110px" : ""
                  })`;
                }

                const isBeyondViewport = Math.abs(offset) > 8;
                const opacityClass = isBeyondViewport
                  ? "opacity-0 pointer-events-none"
                  : isClosing && !isCenter
                    ? "opacity-15"
                    : "opacity-100";

                const slotStyle: CSSProperties = {
                  transform: `translate3d(calc(${xExpr} - 50%), -50%, 0)`,
                  zIndex: isCenter ? 30 : 20 - Math.min(18, Math.abs(offset)),
                };

                return (
                  <button
                    key={key}
                    type="button"
                    style={slotStyle}
                    onPointerEnter={(event) => {
                      if (!isCenter && !isBeyondViewport) {
                        handleSpineHover(
                          essayIndex,
                          event.pointerType,
                          event.clientX,
                          event.clientY
                        );
                      }
                    }}
                    onPointerLeave={clearHoverTimer}
                    onClick={() => {
                      if (stage !== "shelf" || didSwipeRef.current) return;
                      if (isCenter) {
                        handleOpenDetail();
                      } else {
                        clearHoverTimer();
                        selectEssayIndex(essayIndex);
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Open essay: ${essay.title}`
                        : `Select ${essay.title}`
                    }
                    className={`group absolute left-1/2 top-1/2 h-[275px] w-[44px] cursor-pointer text-left transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:h-[310px] sm:w-[54px] ${opacityClass}`}
                  >
                    {/* Stationary invisible top-buffer hitbox so lifting a spine never causes pointerleave flicker */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-auto absolute -top-5 inset-x-0 bottom-0"
                    />

                    {isCenter && isClosing ? (
                      <span className="flex h-full w-full items-center justify-center">
                        <span className="animate-shelf-dot-pop flex h-12 w-12 items-center justify-center rounded-full bg-[#b82d23] shadow-[0_0_32px_rgba(184,45,35,0.5)]">
                          <span className="h-2 w-2 rounded-full bg-[#f4ece0]" />
                        </span>
                      </span>
                    ) : (
                      <>
                        {/* Spine Layer (pure GPU transform + opacity crossfade, zero layout shift) */}
                        <span
                          className={`absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-[4px] border py-3.5 shadow-[0_10px_24px_rgba(0,0,0,0.35)] transition-[transform,opacity,box-shadow,filter] duration-300 ease-out will-change-transform ${
                            isCenter
                              ? "pointer-events-none scale-90 opacity-0"
                              : "pointer-events-auto scale-100 opacity-100 group-hover:-translate-y-3.5 group-hover:brightness-110 group-hover:shadow-[0_18px_36px_rgba(0,0,0,0.6)]"
                          } ${palette.surface} ${palette.text} ${palette.border}`}
                        >
                          <span className="book-spine-sheen pointer-events-none absolute inset-0" />

                          <span className="relative z-10 h-5 w-5 opacity-85">
                            <BookArtwork emblem={essay.emblem} />
                          </span>

                          <span
                            className="relative z-10 max-h-[175px] overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em]"
                            style={{
                              writingMode: "vertical-rl",
                              transform: "rotate(180deg)",
                            }}
                          >
                            {essay.title}
                          </span>

                          <span
                            className={`relative z-10 rounded-[2px] border px-1 py-0.5 text-[8px] uppercase tracking-widest ${palette.badge}`}
                          >
                            {essay.issue}
                          </span>
                        </span>

                        {/* Front Cover Layer (blooms smoothly out of center slot via GPU transform + opacity) */}
                        <span
                          style={{
                            rotate: isCenter ? `${essay.tilt}deg` : "0deg",
                          }}
                          className={`absolute left-1/2 top-1/2 flex h-[295px] w-[195px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between overflow-hidden rounded-[6px] border p-5 shadow-[0_24px_60px_rgba(0,0,0,0.65)] transition-[transform,opacity,rotate,box-shadow] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform sm:h-[335px] sm:w-[225px] sm:p-6 ${
                            isCenter
                              ? "pointer-events-auto scale-100 opacity-100 group-hover:scale-[1.03] group-hover:shadow-[0_32px_80px_rgba(0,0,0,0.82)]"
                              : "pointer-events-none scale-[0.3] opacity-0"
                          } ${palette.surface} ${palette.text} ${palette.border}`}
                        >
                          <span className="book-cover-sheen pointer-events-none absolute inset-0" />

                          <span className="relative z-10 block text-center">
                            <span
                              className={`block text-[9px] uppercase tracking-[0.22em] ${palette.muted}`}
                            >
                              Khothengai · {essay.topic}
                            </span>
                            <span
                              className="mt-2 block text-2xl font-normal leading-[1.05] tracking-tight sm:text-[26px]"
                              style={{
                                fontFamily: "'Instrument Serif', serif",
                              }}
                            >
                              {essay.title}
                            </span>
                          </span>

                          <span className="relative z-10 mx-auto my-2 block h-24 w-24 opacity-90 transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28">
                            <BookArtwork emblem={essay.emblem} />
                          </span>

                          <span className="relative z-10 flex items-center justify-between">
                            <span
                              className={`rounded-[2px] border px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] ${palette.badge}`}
                            >
                              Essay {essay.issue}
                            </span>
                            <span
                              className={`text-[10px] uppercase tracking-[0.16em] ${palette.muted}`}
                            >
                              {essay.minutes} min
                            </span>
                          </span>
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Book Caption (steady rendering with no key-remount flash) */}
            <div className="mt-4 flex items-center justify-center border-t border-white/10 pt-6">
              <div className="text-center">
                <h3
                  className="text-2xl font-normal tracking-tight text-[#ede6d8] transition-opacity duration-300 sm:text-3xl"
                  style={{ fontFamily: "'Instrument Serif', serif" }}
                >
                  {activeEssay.title}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#d4453a]">
                  {activeEssay.topic} · {activeEssay.minutes} min read
                </p>
                <button
                  type="button"
                  onClick={handleOpenDetail}
                  className="mt-2 text-xs text-muted-foreground underline decoration-white/25 underline-offset-4 transition-colors hover:text-foreground"
                >
                  Hover or swipe books · Click cover to open
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: Split Editorial Detail Reveal (#7 -> #8 -> #9) */}
        {stage === "detail" && (
          <div className="mt-10 grid min-h-[440px] items-center gap-10 py-6 md:grid-cols-[1fr_auto_1fr] md:gap-8">
            <div className="max-w-lg">
              <p className="animate-shelf-body-reveal text-[11px] uppercase tracking-[0.24em] text-[#d4453a]">
                Issue {activeEssay.issue} · {activeEssay.topic} ·{" "}
                {activeEssay.minutes} min read
              </p>

              <h3
                className="animate-shelf-title-reveal mt-3 text-balance text-5xl font-normal leading-[0.98] tracking-tight text-foreground sm:text-6xl"
                style={{ fontFamily: "'Instrument Serif', serif" }}
              >
                {activeEssay.title}
              </h3>

              <div className="animate-shelf-body-reveal">
                <div className="my-6 h-px w-24 bg-white/15" />

                <p className="text-base leading-relaxed text-[#dfd8cb]/85 sm:text-lg">
                  {activeEssay.summary}
                </p>

                {expandedFullText && (
                  <div
                    className="mt-6 space-y-4 border-l border-white/15 pl-5 text-xl leading-relaxed text-foreground/90"
                    style={{ fontFamily: "'Instrument Serif', serif" }}
                  >
                    {activeEssay.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                )}

                <p className="mt-5 text-xs tracking-wide text-muted-foreground">
                  {activeEssay.subtitle} · Khothengai Press
                </p>

                <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedFullText((open) => !open)}
                    className="inline-flex items-center justify-center rounded-sm border border-[#b82d23] bg-[#a6241b]/15 px-4 py-3 text-center text-[10px] uppercase tracking-[0.16em] text-foreground transition-colors duration-300 hover:bg-[#a6241b] sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.2em]"
                  >
                    {expandedFullText ? "Collapse essay" : "Read essay here"}
                  </button>
                  <a
                    href={`#read-${activeEssay.slug}`}
                    className="inline-flex items-center justify-center rounded-sm border border-white/20 px-4 py-3 text-center text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors duration-300 hover:border-white/50 hover:text-foreground sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.2em]"
                  >
                    Full reader mode
                  </a>
                </div>
              </div>
            </div>

            <div className="hidden md:flex md:items-center md:justify-center">
              <button
                type="button"
                onClick={handleBackToShelf}
                title="Return to shelf"
                aria-label="Return to essay shelf"
                className="animate-shelf-dot-pop flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition-all duration-500 hover:scale-110 hover:border-white/65"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
              </button>
            </div>

            <div className="flex justify-center md:justify-end">
              {(() => {
                const palette = THEME_STYLES[activeEssay.theme];
                return (
                  <div
                    className={`animate-shelf-cover-reveal relative flex h-[360px] w-[245px] flex-col justify-between overflow-hidden rounded-[6px] border p-7 shadow-[0_32px_80px_rgba(0,0,0,0.7)] sm:h-[420px] sm:w-[285px] ${palette.surface} ${palette.text} ${palette.border}`}
                  >
                    <div className="book-cover-sheen pointer-events-none absolute inset-0" />

                    <div className="relative z-10 text-center">
                      <p
                        className={`text-[10px] uppercase tracking-[0.24em] ${palette.muted}`}
                      >
                        Khothengai · {activeEssay.topic}
                      </p>
                      <h4
                        className="mt-3 text-3xl font-normal leading-[1.03] tracking-tight sm:text-4xl"
                        style={{ fontFamily: "'Instrument Serif', serif" }}
                      >
                        {activeEssay.title}
                      </h4>
                    </div>

                    <div className="relative z-10 mx-auto my-3 h-32 w-32 opacity-90 sm:h-36 sm:w-36">
                      <BookArtwork emblem={activeEssay.emblem} />
                    </div>

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className={`rounded-[2px] border px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] ${palette.badge}`}
                      >
                        Edition {activeEssay.issue}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.18em] ${palette.muted}`}
                      >
                        {activeEssay.minutes} min
                      </span>
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
