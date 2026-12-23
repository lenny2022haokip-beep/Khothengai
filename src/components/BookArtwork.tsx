import type { BookEmblem } from "@/data/essays";

interface BookArtworkProps {
  emblem: BookEmblem;
  className?: string;
}

/** Crisp editorial woodcut-inspired SVG artwork for essay covers and book spines. */
export function BookArtwork({ emblem, className = "w-full h-full" }: BookArtworkProps) {
  switch (emblem) {
    case "lamp":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="40" r="26" fill="currentColor" fillOpacity="0.12" />
          <path
            d="M48 34h24l-4 18H52l-4-18Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M44 34h32M60 22v12M60 52v46M46 98h28"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="60" cy="43" r="4" fill="currentColor" />
        </svg>
      );
    case "ferry":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M22 72h76l-10 14H32L22 72Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M38 72V52h36v20M48 52V40h18v12M54 40V28"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 94c10-4 20 4 30 0s20 4 30 0 20 4 28 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "notebook":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M26 52l34-14 34 14-34 16-34-16Z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M26 52v22l34 16 34-16V52M60 38v52"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M36 60l16 7M68 67l16-7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case "key":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="42" cy="60" r="14" stroke="currentColor" strokeWidth="2" />
          <circle cx="42" cy="60" r="5" fill="currentColor" fillOpacity="0.3" />
          <path
            d="M56 60h42M84 60v12M94 60v8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M60 24c-14 0-22 10-22 26v18l-8 10h60l-8-10V50c0-16-8-26-22-26Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M52 78a8 8 0 0 0 16 0M60 18v6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "staircase":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 92h18V76h18V60h18V44h18V28"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 92h72V28"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.35"
          />
        </svg>
      );
    case "compass":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="32" stroke="currentColor" strokeWidth="2" />
          <path
            d="M72 48l-8 20-20 8 8-20 20-8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="3" fill="currentColor" />
        </svg>
      );
    case "letter":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <rect
            x="24"
            y="36"
            width="72"
            height="48"
            rx="3"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M24 38l36 26 36-26"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="30" stroke="currentColor" strokeWidth="2" />
          <path
            d="M60 40v20l14 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
