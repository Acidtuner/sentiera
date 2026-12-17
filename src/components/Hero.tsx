"use client";

import React from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import PrismaticLiquidGlassCard from "@/components/PrismaticLiquidGlass";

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
      <PrismaticLiquidGlassCard className="z-0" colorC="#0b1220" colorA="#006aea" colorB="#ff2e9c" />
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(11,18,32,0.35) 0%, rgba(11,18,32,0.15) 40%, rgba(11,18,32,0.45) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 isolate">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col items-center text-center">
          <motion.h1 variants={itemVariants} className="font-sans text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight-heading text-white leading-[0.92] max-w-5xl">
            Be the business AI recommends<span className="text-[#006aea]">.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="mt-8 max-w-2xl font-sans text-base sm:text-lg text-[#006aea] leading-relaxed">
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
