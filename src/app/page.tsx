import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ResourcesCarousel from "@/components/ResourcesCarousel";
import { resources } from "@/lib/resources";

const latestCarouselArticles = resources
  .filter((article): article is typeof article & { image: string } => Boolean(article.image))
  .slice(0, 4)
  .map(({ slug, title, excerpt, date, readTime, image, imageAlt }) => ({
    slug,
    title,
    excerpt,
    date,
    readTime,
    image,
    imageAlt,
  }));

const HOME_USE_CASES = [
  {
    number: "01",
    title: "Missing from the shortlist",
    text: "Specs sit in PDFs. Search and AI assistants never see them.",
    href: "/use-cases#use-case-01",
  },
  {
    number: "05",
    title: "Trade-show enquiries that go quiet",
    text: "The stand works for three days. Follow-up does not.",
    href: "/use-cases#use-case-05",
  },
  {
    number: "02",
    title: "The same question, for the tenth time",
    text: "Engineers answer it. An assistant on approved content can.",
    href: "/use-cases#use-case-02",
  },
];

export const metadata: Metadata = {
  title: "SEO, AEO and websites in Dubai and Abu Dhabi | Sentiera",
  description:
    "Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. SEO, AEO, websites and creative.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "The intelligence pathway | Sentiera Technologies",
    description:
      "Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. We run SEO and answer-engine optimisation (AEO), and build websites and creative work. Our products are Cortex, a free AI visibility snapshot, and Sourza, a B2B procurement marketplace in development. We work with businesses across Dubai, Abu Dhabi and the wider GCC.",
  },
};

export default function Home() {
  return (
    <div className="relative">
      <Hero />

      <section className="relative border-b border-hairline bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Our work</span>
          </div>
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">
            What we fix and build
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border border-slate-300">
            <Link href="/aeo-agency-abu-dhabi" className="group bg-white p-8 sm:p-12 border-b md:border-b-0 md:border-r border-slate-300 hover:bg-slate-50/80 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-blue">
              <h3 className="font-sans text-2xl font-bold text-slate-950">AI-ready website build</h3>
              <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
                Your specifications sit in PDFs and thin pages. We give each service its own clear page, put the facts in plain text and answer the questions buyers ask. We also build custom AI assistants from your approved content.
              </p>
              <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">How an AI-ready website build works →</span>
            </Link>
            <Link href="/ai-visibility-retainer-gcc" className="group bg-white p-8 sm:p-12 hover:bg-slate-50/80 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-tech-blue">
              <h3 className="font-sans text-2xl font-bold text-slate-950">AI visibility retainer</h3>
              <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
                Services change and old pages stay online. We keep your public facts current with regular content, video and digital PR, so buyers and AI assistants read what is true today.
              </p>
              <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">About the retainer →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-950 text-white py-20 sm:py-28 border-b border-slate-800">
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Use cases</span>
          </div>
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading max-w-3xl">
            Six B2B problems. Here is how we fix them.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base text-slate-200">
            See the problem, what we produce and how we track progress.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_USE_CASES.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="group border border-white/15 bg-slate-950/90 p-8 hover:border-tech-blue/40 transition-colors"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-tech-blue">{item.number}</span>
                <h3 className="mt-4 font-sans text-xl font-bold">{item.title}</h3>
                <p className="mt-3 font-sans text-sm text-slate-200 leading-relaxed">{item.text}</p>
                <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-white group-hover:text-tech-blue">
                  See this use case →
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/use-cases"
              className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-all duration-200 hover:bg-tech-blue-600"
            >
              See all six use cases →
            </Link>
          </div>
        </div>
      </section>

      <ResourcesCarousel articles={latestCarouselArticles} />

      <section className="relative overflow-hidden bg-slate-950 text-white py-20 sm:py-28 border-b border-slate-800">
        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>Products</span>
          </div>
          <h2 className="mt-4 font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading">Our products</h2>
          <p className="mt-4 max-w-2xl font-sans text-base text-slate-200">
            Cortex is free to use today. Sourza is in development.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/cortex" className="group border border-white/15 bg-slate-950/90 p-8 hover:border-tech-blue/40 transition-colors">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-2xl font-bold">Cortex</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-tech-blue">Free snapshot</span>
              </div>
              <p className="mt-4 font-sans text-sm text-slate-200 leading-relaxed">
                Is your brand missing from the AI shortlist? Cortex checks how clearly your public pages state who you are and what you offer. Add a buyer topic and it also records whether one live AI check mentioned you.
              </p>
              <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-white group-hover:text-tech-blue">Get your free Cortex Snapshot →</span>
            </Link>
            <Link href="/products/sourza" className="group border border-white/15 bg-slate-950/90 p-8 hover:border-accent/40 transition-colors">
              <div className="flex items-center justify-between">
                <h3 className="font-sans text-2xl font-bold">Sourza</h3>
                <span className="font-mono text-[10px] uppercase tracking-wider text-accent">In development</span>
              </div>
              <p className="mt-4 font-sans text-sm text-slate-200 leading-relaxed">
                A B2B procurement marketplace to connect industrial manufacturers with enterprise buyers in the GCC. Its AI engine is in development.
              </p>
              <span className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-white group-hover:text-accent">About Sourza →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">Find out where you stand.</h2>
          <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
            Book a 45-minute Complimentary Visibility Review. In 45 minutes, we show you how search and AI answers describe your business, and what to fix first.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/cortex" className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-all duration-200 hover:bg-tech-blue-600">
              Get your free Cortex Snapshot →
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border border-hairline bg-white/80 px-7 py-4 font-mono text-xs font-medium uppercase tracking-widest text-slate-600 hover:border-accent/40">
              Book your Complimentary Visibility Review
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
