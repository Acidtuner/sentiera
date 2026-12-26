import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Sentiera Technologies | AI-native digital marketing",
  description:
    "Who we are and how we work. We find what buyers, search engines and AI assistants get wrong about your business, then fix it. Led by Jayakumar Attoor.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Sentiera Technologies",
    description:
      "Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. We run SEO and answer-engine optimisation (AEO), and build websites and creative work. Our products are Cortex, a free AI visibility snapshot, and Sourza, a B2B procurement marketplace in development. We work with businesses across Dubai, Abu Dhabi and the wider GCC.",
  },
};

export default function About() {
  return (
    <div className="relative bg-white">
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>About Sentiera</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950 leading-[0.95]">
            We make complex businesses clear to buyers, wherever they search.
          </h1>
          <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. We run SEO and answer-engine optimisation (AEO), and build websites and creative work. Our products are Cortex, a free AI visibility snapshot, and Sourza, a B2B procurement marketplace in development.
          </p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
            We audit how search engines and AI assistants describe your business. Then we fix what is wrong, missing or out of date.
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-slate-800 bg-slate-950 text-white py-20 sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">What drives us</p>
          <h2 className="mt-4 font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight-heading max-w-3xl">
            Vision and mission
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border border-white/15">
            <div className="bg-white/5 p-8 sm:p-10 border-b md:border-b-0 md:border-r border-white/15">
              <span className="font-mono text-[10px] uppercase tracking-wider text-accent border border-accent/30 px-2 py-0.5">Vision</span>
              <h3 className="mt-6 font-sans text-2xl sm:text-3xl font-bold tracking-tight-heading">The right facts, wherever buyers look.</h3>
              <p className="mt-5 font-sans text-base sm:text-lg text-slate-300 leading-relaxed">
                Buyers now ask AI assistants alongside search engines. Your website has to answer both.
              </p>
            </div>
            <div className="bg-white/5 p-8 sm:p-10">
              <span className="font-mono text-[10px] uppercase tracking-wider text-tech-blue border border-tech-blue/30 px-2 py-0.5">Mission</span>
              <h3 className="mt-6 font-sans text-2xl sm:text-3xl font-bold tracking-tight-heading">Make complex businesses easy to understand.</h3>
              <p className="mt-5 font-sans text-base sm:text-lg text-slate-300 leading-relaxed">
                We put the facts about your business where buyers look, in words they understand. Then we keep them right.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-hairline bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>How we work</span>
          </div>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight-heading text-slate-950 max-w-3xl">
            We find the problem, then fix it.
          </h2>
          <p className="mt-5 max-w-2xl font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
            We start with your buyers and the questions they ask. We tell you what is broken, agree the scope in writing and get to work.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border border-slate-300">
            <div className="bg-white p-8 sm:p-10 border-b md:border-b-0 md:border-r border-slate-300">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 border border-slate-200 px-2 py-0.5">Before work starts</span>
              <h3 className="mt-6 font-sans text-2xl font-bold text-slate-950">A clear diagnosis</h3>
              <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
                We audit where you stand, set the priorities and agree what you will receive.
              </p>
            </div>
            <div className="bg-white p-8 sm:p-10">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400 border border-slate-200 px-2 py-0.5">Once work starts</span>
              <h3 className="mt-6 font-sans text-2xl font-bold text-slate-950">One accountable team</h3>
              <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
                We plan, write, design and build. We check progress on set dates and show you what changed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative border-b border-slate-800 bg-slate-950 text-white py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">Founder</p>
          <blockquote className="mt-6">
            <p className="font-sans text-xl sm:text-2xl leading-relaxed text-slate-100">
              “I have spent more than 20 years building companies and working on the web. I work with founders and leadership teams across the Gulf, and they all want the same two things: to be found online, and to be chosen. Both start with saying clearly what you do.”
            </p>
            <footer className="mt-6 font-mono text-xs uppercase tracking-wider text-slate-400">
              Jayakumar Attoor · Co-Founder & CEO
            </footer>
          </blockquote>
        </div>
      </section>

      <section className="relative bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">What we believe</h2>
          <ul className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <li className="border border-hairline bg-white p-6 font-sans text-base text-slate-700">Be clear. No jargon in reports or contracts.</li>
            <li className="border border-hairline bg-white p-6 font-sans text-base text-slate-700">Be honest. We say what we can and cannot do.</li>
            <li className="border border-hairline bg-white p-6 font-sans text-base text-slate-700">Be decisive. We tell you what to fix first, and why.</li>
          </ul>

          <h2 className="mt-16 font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">See what we do</h2>
          <ul className="mt-6 space-y-3 font-sans text-base text-slate-700">
            <li><Link href="/aeo-agency-abu-dhabi" className="text-tech-blue hover:underline">Fix how your site states the facts: AEO agency in Abu Dhabi and Dubai</Link></li>
            <li><Link href="/ai-visibility-retainer-gcc" className="text-tech-blue hover:underline">Keep those facts current: AI visibility retainer</Link></li>
            <li><Link href="/use-cases" className="text-tech-blue hover:underline">Find your problem: B2B use cases</Link></li>
          </ul>

          <h2 className="mt-16 font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Our products</h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/cortex" className="border border-hairline bg-white p-6 hover:border-tech-blue/40 transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Available now</p>
              <p className="mt-2 font-sans text-xl font-semibold text-slate-950">Cortex</p>
              <p className="mt-1 font-sans text-sm text-slate-600">A free snapshot of how clearly your website states who you are and what you offer.</p>
            </Link>
            <Link href="/products/sourza" className="border border-hairline bg-white p-6 hover:border-accent/40 transition-colors">
              <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">In development</p>
              <p className="mt-2 font-sans text-xl font-semibold text-slate-950">Sourza</p>
              <p className="mt-1 font-sans text-sm text-slate-600">A B2B procurement marketplace for GCC buyers, in development.</p>
            </Link>
          </div>

          <div className="mt-16 text-center">
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button hover:bg-tech-blue-600">
              Book your Complimentary Visibility Review →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
