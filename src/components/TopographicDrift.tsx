import React from "react";

export default function TopographicDrift() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1440 680"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="1440" height="680" fill="#020617" />
      <g fill="none" stroke="#4da3ff" strokeWidth="1.4" opacity="0.35">
        <path d="M-80 120 C 180 40, 420 220, 720 140 S 1180 40, 1520 130" />
        <path d="M-80 200 C 200 120, 440 300, 760 210 S 1200 120, 1520 210" opacity="0.85" />
        <path d="M-80 290 C 220 210, 480 390, 800 300 S 1220 210, 1520 300" opacity="0.7" />
        <path d="M-80 390 C 240 310, 500 490, 820 400 S 1240 310, 1520 400" opacity="0.6" />
        <path d="M-80 490 C 220 420, 500 580, 840 500 S 1240 420, 1520 510" opacity="0.5" />
        <path d="M-80 590 C 240 520, 520 660, 860 590 S 1260 520, 1520 600" opacity="0.4" />
      </g>
      <g fill="none" stroke="#006aea" strokeWidth="1.8" opacity="0.45">
        <ellipse cx="1140" cy="190" rx="260" ry="110" />
        <ellipse cx="1140" cy="190" rx="180" ry="74" />
        <ellipse cx="1140" cy="190" rx="105" ry="42" />
        <ellipse cx="260" cy="520" rx="240" ry="96" />
        <ellipse cx="260" cy="520" rx="150" ry="60" />
      </g>
    </svg>
  );
}
