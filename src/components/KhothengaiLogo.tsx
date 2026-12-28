interface KhothengaiMarkProps {
  className?: string;
}

/**
 * Minimal literary press emblem: a parchment folio outline with a crimson
 * bound spine and notched bookmark ribbon matching the Khothengai palette.
 */
export function KhothengaiMark({ className = "h-7 w-7" }: KhothengaiMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Bound book cover frame */}
      <rect
        x="6"
        y="4.5"
        width="24"
        height="27"
        rx="2.5"
        fill="#0b1620"
        stroke="#e3dac9"
        strokeWidth="1.6"
        strokeOpacity="0.9"
      />
      {/* Crimson spine binding */}
      <path
        d="M8.5 4.5H12.5V31.5H8.5C7.119 31.5 6 30.381 6 29V7C6 5.619 7.119 4.5 8.5 4.5Z"
        fill="#c93b30"
      />
      {/* Subtle bookmark ribbon */}
      <path
        d="M21.5 4.5V16.5L18.5 14L15.5 16.5V4.5H21.5Z"
        fill="#e3dac9"
        fillOpacity="0.92"
      />
      {/* Fine editorial page rule */}
      <path
        d="M16 22.5H25.5M16 26H22.5"
        stroke="#e3dac9"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}
