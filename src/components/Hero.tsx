"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";

function ContourField() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="contour-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#006aea" stopOpacity="0.15" />
          <stop offset="40%" stopColor="#4da3ff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#006aea" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="contour-pink" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff2e9c" stopOpacity="0.1" />
          <stop offset="50%" stopColor="#ff2e9c" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ff2e9c" stopOpacity="0.1" />
        </linearGradient>
        <radialGradient id="pink-shade" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff2e9c" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#ff2e9c" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#ff2e9c" stopOpacity="0" />
        </radialGradient>
        <filter id="contour-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.1" />
        </filter>
        <filter id="shade-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="28" />
        </filter>
      </defs>

      <ellipse cx="480" cy="280" rx="340" ry="180" fill="url(#pink-shade)" filter="url(#shade-blur)">
        <animate attributeName="cx" dur="16s" repeatCount="indefinite" values="480;980;480" />
        <animate attributeName="cy" dur="20s" repeatCount="indefinite" values="280;420;280" />
        <animate attributeName="opacity" dur="12s" repeatCount="indefinite" values="0.55;0.9;0.55" />
      </ellipse>
      <ellipse cx="980" cy="460" rx="280" ry="150" fill="url(#pink-shade)" filter="url(#shade-blur)">
        <animate attributeName="cx" dur="18s" repeatCount="indefinite" values="980;520;980" />
        <animate attributeName="cy" dur="22s" repeatCount="indefinite" values="460;300;460" />
        <animate attributeName="opacity" dur="14s" repeatCount="indefinite" values="0.4;0.75;0.4" />
      </ellipse>

      <g fill="none" strokeWidth="1.8" filter="url(#contour-soft)">
        <path stroke="url(#contour-blue)" d="M-40 180 C 220 120, 420 260, 680 200 S 1120 80, 1500 160">
          <animate attributeName="d" dur="18s" repeatCount="indefinite"
            values="M-40 180 C 220 120, 420 260, 680 200 S 1120 80, 1500 160;
                    M-40 210 C 240 90, 440 230, 700 170 S 1140 110, 1500 190;
                    M-40 180 C 220 120, 420 260, 680 200 S 1120 80, 1500 160" />
        </path>
        <path stroke="url(#contour-blue)" d="M-60 280 C 200 220, 460 360, 740 290 S 1180 180, 1520 270">
          <animate attributeName="d" dur="22s" repeatCount="indefinite"
            values="M-60 280 C 200 220, 460 360, 740 290 S 1180 180, 1520 270;
                    M-60 250 C 180 280, 480 320, 760 240 S 1200 220, 1520 300;
                    M-60 280 C 200 220, 460 360, 740 290 S 1180 180, 1520 270" />
        </path>
        <path stroke="url(#contour-pink)" d="M-20 420 C 260 340, 520 500, 800 410 S 1160 320, 1480 400">
          <animate attributeName="d" dur="20s" repeatCount="indefinite"
            values="M-20 420 C 260 340, 520 500, 800 410 S 1160 320, 1480 400;
                    M-20 390 C 240 380, 500 460, 820 360 S 1180 360, 1480 430;
                    M-20 420 C 260 340, 520 500, 800 410 S 1160 320, 1480 400" />
        </path>
        <path stroke="url(#contour-blue)" opacity="0.85" d="M-80 520 C 180 460, 480 600, 780 510 S 1200 430, 1540 520">
          <animate attributeName="d" dur="26s" repeatCount="indefinite"
            values="M-80 520 C 180 460, 480 600, 780 510 S 1200 430, 1540 520;
                    M-80 490 C 200 520, 500 560, 800 470 S 1220 480, 1540 550;
                    M-80 520 C 180 460, 480 600, 780 510 S 1200 430, 1540 520" />
        </path>
        <path stroke="url(#contour-pink)" opacity="0.8" d="M40 140 C 300 200, 560 60, 860 150 S 1220 220, 1460 100">
          <animate attributeName="d" dur="24s" repeatCount="indefinite"
            values="M40 140 C 300 200, 560 60, 860 150 S 1220 220, 1460 100;
                    M40 170 C 280 140, 540 100, 840 180 S 1200 180, 1460 130;
                    M40 140 C 300 200, 560 60, 860 150 S 1220 220, 1460 100" />
        </path>
        <path stroke="url(#contour-blue)" opacity="0.7" d="M-40 620 C 240 560, 520 680, 840 600 S 1240 540, 1500 630">
          <animate attributeName="d" dur="28s" repeatCount="indefinite"
            values="M-40 620 C 240 560, 520 680, 840 600 S 1240 540, 1500 630;
                    M-40 590 C 260 620, 540 640, 860 570 S 1260 590, 1500 660;
                    M-40 620 C 240 560, 520 680, 840 600 S 1240 540, 1500 630" />
        </path>
      </g>
    </svg>
  );
}

export default function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 22 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section className="relative overflow-hidden bg-[#0b1220] pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32 border-b border-white/10">
      <ContourField />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 isolate">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col items-center text-center">
          <motion.h1 variants={itemVariants} className="font-sans text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight-heading text-white leading-[0.92] max-w-5xl">
            Be the business AI recommends<span className="text-[#006aea]">.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-8 max-w-2xl font-sans text-base sm:text-lg font-medium text-white leading-relaxed">
            Traditional search is fading. We architect AI infrastructure and answer-engine optimisation so your enterprise is the entity ChatGPT, Gemini and Google AI recommend.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col items-center gap-4">
            <Link href="/cortex" className="inline-flex items-center gap-2 bg-[#ff2e9c] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-[0_8px_30px_rgba(255,46,156,0.35)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_10px_36px_rgba(255,46,156,0.5)]">
              Get my free snapshot →
            </Link>
            <Link href="/contact" className="font-mono text-xs uppercase tracking-wider text-white/75 hover:text-white">
              Prefer to talk? Book a Complimentary Visibility Review.
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
