import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sourza: B2B procurement, in development | Sentiera",
  description: "Sourza is a B2B procurement marketplace, in development, to connect industrial manufacturers with enterprise buyers in the GCC.",
  alternates: { canonical: "/products/sourza" },
  openGraph: {
    title: "Sourza: B2B procurement, in development",
    description: "A marketplace for industrial manufacturers and GCC enterprise buyers.",
  },
};

export default function Sourza() {
  return (
    <div className="relative bg-white">
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-20 bg-slate-950 text-white">
        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-accent font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Status: in development</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading">Sourza</h1>
          <p className="mt-4 font-sans text-lg text-slate-300">B2B procurement for GCC industry</p>
        </div>
      </section>

      <section className="py-16 sm:py-24 border-b border-hairline">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 space-y-5 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
          <p>Sourza will connect industrial manufacturers with enterprise buyers in the GCC. It is in development.</p>
          <p>Its AI engine is in development too. We publish what Sourza does here as each part is ready to use.</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="border border-dashed border-hairline bg-slate-50 p-8">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">What comes next</p>
            <h2 className="mt-3 font-sans text-2xl font-bold text-slate-950">How it works, once we can show it</h2>
            <p className="mt-3 font-sans text-base text-slate-600">
              We will set out the marketplace here, for buyers and for suppliers, when there is a working product to show.
            </p>
          </div>
          <div className="mt-10">
            <Link href="/contact" className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-tech-blue hover:text-tech-blue-600">
              Talk to us about Sourza →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
