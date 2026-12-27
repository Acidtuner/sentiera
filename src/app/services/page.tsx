import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SEO, AEO, branding and GTM services",
  description:
    "SEO, AEO, branding and go-to-market services that make your business clear to buyers and AI assistants. AEO retainers start at AED 4,500 per month.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services",
    description:
      "SEO, AEO, branding and go-to-market services that make your business clear to buyers and AI assistants.",
  },
};

export default function Services() {
  return (
    <div className="relative bg-white">
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-tech-blue" />
            <span>Services</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950">
            Services that make your business clear to buyers
          </h1>
          <p className="mt-4 font-sans text-lg text-slate-600">Search and AI visibility. Branding and go-to-market.</p>
          <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Buyers now ask AI assistants alongside search engines. Both read what you publish. If your pages are thin, or your message changes from one page to the next, neither has clear facts to work with.
          </p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Sentiera Technologies is an AI-native digital marketing services company that also builds and deploys technology products. Our services fall into two groups. One makes your facts clear in search and AI answers. The other settles what you say and takes it to market.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/cortex" className="inline-flex items-center gap-2 bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Get your free Cortex Snapshot →
            </Link>
            <Link href="/contact" className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-tech-blue">
              Book your Complimentary Visibility Review
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Which service do you need?</h2>
          <div className="mt-8 overflow-hidden border border-slate-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 bg-slate-50 font-mono text-xs uppercase tracking-wider text-slate-500">
              <div className="px-5 py-3">Your situation</div>
              <div className="px-5 py-3 border-t sm:border-t-0 sm:border-l border-slate-200">Start here</div>
            </div>
            {[
              ["Search engines and AI assistants miss what you do, or get it wrong.", "Search and AI visibility: AI-ready website build"],
              ["Your website was right last year. It is out of date now.", "Search and AI visibility: AI visibility retainer"],
              ["You are launching or repositioning, and the message is not settled.", "Branding and GTM"],
              ["Your website, sales deck and brochures each tell a different story.", "Branding and GTM"],
            ].map(([situation, start]) => (
              <div key={situation} className="grid grid-cols-1 sm:grid-cols-2 border-t border-slate-200">
                <div className="px-5 py-4 font-sans text-sm text-slate-800">{situation}</div>
                <div className="px-5 py-4 border-t sm:border-t-0 sm:border-l border-slate-200 font-sans text-sm text-slate-700">{start}</div>
              </div>
            ))}
          </div>
          <p className="mt-6 font-sans text-sm text-slate-600">
            Not sure which problem is yours? <Link href="/use-cases" className="text-tech-blue hover:underline">See B2B use cases →</Link>
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Search and AI visibility (SEO and AEO)</h2>
          <p className="mt-6 font-sans text-base text-slate-700 leading-relaxed">
            Your specifications sit in PDFs that search engines and AI tools miss. We put the facts in plain text, give each service one clear page and answer the questions buyers ask.
          </p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Answer-engine optimisation (AEO) is the work of making your facts easy for AI answer tools to read and use. It rests on the SEO basics, so we do both together. We do not sell guaranteed rankings or AI mentions.
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">AI-ready website build</h3>
              <p className="mt-3 font-sans text-base text-slate-700 leading-relaxed">
                We fix the site first. Each service gets one page that states who you are, where you operate and what you offer. We add semantic HTML and structured data that match the visible page.
              </p>
              <Link href="/aeo-agency-abu-dhabi" className="mt-3 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">How our AEO service works →</Link>
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">AI visibility retainer</h3>
              <p className="mt-3 font-sans text-base text-slate-700 leading-relaxed">
                Services change and old pages stay online. We keep your public facts current with regular content, video and digital PR. AEO retainers start at AED 4,500 per month. We confirm your fee in writing once the scope is agreed.
              </p>
              <Link href="/ai-visibility-retainer-gcc" className="mt-3 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">How the retainer works →</Link>
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">Free AI visibility check</h3>
              <p className="mt-3 font-sans text-base text-slate-700 leading-relaxed">
                Want to look on your own first? The Cortex Snapshot is free. It checks how clearly your public pages state who you are and what you offer.
              </p>
              <Link href="/free-ai-visibility-checker" className="mt-3 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">What the free check measures →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Branding and GTM strategy and execution</h2>
          <p className="mt-6 font-sans text-base text-slate-700 leading-relaxed">Your buyer has to explain you to colleagues who have never met you. We give them the words.</p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Go-to-market (GTM) is the plan for who you sell to, what you say and how you reach them. We set your positioning, write your messaging, design your identity, build your website and run your launch. Every piece is written for two readers: the buyer, and the AI search tool the buyer asks.
          </p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">We scope and price each engagement by proposal.</p>
          <Link href="/services/branding-gtm" className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">See branding and GTM →</Link>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-b border-hairline bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-xl font-semibold text-slate-950">Production that supports the launch</h2>
          <p className="mt-3 font-sans text-sm text-slate-600 leading-relaxed">A launch or trade show often needs more than a website. We produce these as part of a branding and GTM engagement.</p>
          <ul className="mt-4 space-y-2 font-sans text-sm text-slate-700">
            <li><strong>Brand videography and photography.</strong> Product, people and event footage, planned around your message.</li>
            <li><strong>Expo stall design and production.</strong> Design, graphics, social content and on-site production for the show.</li>
            <li><strong>Social media.</strong> Content for the launch and the show, written from the same message.</li>
          </ul>
          <Link href="/services/branding-gtm" className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">How production fits the launch →</Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">How we work</h2>
          <ol className="mt-8 space-y-4">
            {[
              ["Review", "We hold a 45-minute Complimentary Visibility Review. We show you how search and AI answers describe your business, and what to fix first."],
              ["Scope", "We agree what you will receive, and the fee, in writing."],
              ["Build", "We write, design and build the agreed work."],
              ["Check", "We check progress on set dates and show you what changed."],
            ].map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="font-mono text-sm text-tech-blue">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="font-sans font-semibold text-slate-950">{title}</p>
                  <p className="mt-1 font-sans text-sm text-slate-700 leading-relaxed">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 sm:py-16 border-b border-hairline bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-2xl font-bold text-slate-950">Looking for our products?</h2>
          <p className="mt-3 font-sans text-sm text-slate-600">Services are work we do for you. Products are technology we build and run.</p>
          <ul className="mt-4 space-y-2 font-sans text-sm text-slate-700">
            <li><strong>Cortex</strong> is a free AI visibility snapshot. You can use it today. <Link href="/cortex" className="text-tech-blue">Open Cortex →</Link></li>
            <li><strong>Sourza</strong> is a B2B procurement marketplace, in development. Its AI engine is in development too. <Link href="/products/sourza" className="text-tech-blue">About Sourza →</Link></li>
          </ul>
          <Link href="/products" className="mt-4 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">See all products →</Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Frequently asked questions</h2>
          <dl className="mt-8 space-y-6">
            {[
              ["What services does Sentiera Technologies offer?", "Two groups of services. Search and AI visibility covers SEO, AEO, AI-ready website builds and AI visibility retainers. Branding and GTM covers positioning, buyer messaging, visual identity, websites and launch campaigns."],
              ["How much do your services cost?", "AEO retainers start at AED 4,500 per month. We price AI-ready website builds and branding and GTM work by proposal, because the scope sets the fee. We confirm every fee in writing before work starts."],
              ["Which service should we start with?", "If your message is settled but search engines and AI assistants miss it, start with search and AI visibility. If your own team describes the business in different ways, start with branding and GTM. If you are not sure, book the 45-minute Complimentary Visibility Review and we will tell you."],
              ["What does the Complimentary Visibility Review cover?", "Your website, search and AI answers. In 45 minutes, we show you how search and AI answers describe your business, and what to fix first. Every Review includes an AI answer check. Social sentiment is not assessed."],
              ["Do you guarantee rankings or AI recommendations?", "No. No agency controls another company’s search engine or AI assistant. We make your facts clear, consistent and easy to read. Walk away from anyone who promises more."],
            ].map(([q, a]) => (
              <div key={q}>
                <dt className="font-sans font-semibold text-slate-950">{q}</dt>
                <dd className="mt-2 font-sans text-sm text-slate-700 leading-relaxed">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Find out where you stand.</h2>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Book a 45-minute Complimentary Visibility Review, in person or online. We show you how search and AI answers describe your business, and what to fix first.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/cortex" className="inline-flex items-center gap-2 bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Get your free Cortex Snapshot →
            </Link>
            <Link href="/contact" className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-tech-blue">
              Book your Complimentary Visibility Review
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
