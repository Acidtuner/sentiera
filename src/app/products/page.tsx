import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our products: Cortex and Sourza | Sentiera Technologies",
  description: "Cortex checks how clearly your website states what you do, free. Sourza, a B2B procurement marketplace for the GCC, is in development.",
  alternates: { canonical: "/products" },
  openGraph: {
    title: "Our products: Cortex and Sourza",
    description: "Cortex is free to use today. Sourza is in development.",
  },
};

export default function Products() {
  return (
    <div className="relative bg-white">
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Products</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950">
            Two products. Both built for B2B.
          </h1>
          <p className="mt-4 font-sans text-lg text-slate-700">Sentiera Technologies builds and deploys its own products. Use Cortex today. Follow Sourza as we build it.</p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/cortex" className="border border-hairline bg-white p-8 hover:border-tech-blue/40 transition-colors">
            <p className="font-mono text-[10px] uppercase tracking-wider text-tech-blue">Available now</p>
            <h2 className="mt-4 font-sans text-3xl font-bold text-slate-950">Cortex</h2>
            <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
              Enter your website and get a readiness summary of your public pages. Add a buyer topic and Cortex also records whether one live AI check mentioned you.
            </p>
            <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">Get your free Cortex Snapshot →</span>
          </Link>
          <Link href="/products/sourza" className="border border-hairline bg-white p-8 hover:border-accent/40 transition-colors">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent">In development</p>
            <h2 className="mt-4 font-sans text-3xl font-bold text-slate-950">Sourza</h2>
            <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
              A B2B procurement marketplace to connect industrial manufacturers with enterprise buyers in the GCC. Its AI engine is in development.
            </p>
            <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">About Sourza →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
