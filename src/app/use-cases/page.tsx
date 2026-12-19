import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

const SITE = "https://www.sentieratech.com";
const PAGE_URL = `${SITE}/use-cases`;

export const metadata: Metadata = {
  title: "B2B Use Cases — AEO, AI Agents & Digital Marketing",
  description:
    "Six B2B use cases for companies in Abu Dhabi and Dubai: AI visibility and SEO, custom AI agents, market entry websites, paid acquisition, exhibition campaigns, and technical content.",
  alternates: { canonical: "/use-cases" },
  openGraph: {
    title: "B2B Use Cases | Sentiera Technologies Limited",
    description:
      "Six B2B situations, one repeatable method: AEO and AI visibility, custom AI agents, and digital marketing for companies in Dubai and Abu Dhabi.",
    url: PAGE_URL,
    siteName: "Sentiera Technologies",
    type: "website",
  },
};

interface UseCase {
  number: string;
  id: string;
  title: string;
  matrixSituation: string;
  services: string;
  firstPhase: string;
  measured: string;
  situation: string;
  deliverables: string;
  relatedHref?: string;
  relatedLabel?: string;
}

const USE_CASES: UseCase[] = [
  {
    number: "01",
    id: "use-case-01",
    title: "Industrial & B2B suppliers missing from search and AI shortlists",
    matrixSituation:
      "Technical specs and capabilities sit in PDFs or thin pages that search and AI assistants miss",
    services: "AEO & AI Visibility, SEO, Web structure",
    firstPhase: "6–12 weeks",
    measured: "Crawlability, structured page coverage, dated AI answer checks",
    situation:
      "Buyers search Google and AI assistants for regional suppliers, distributors, or engineering partners, while your actual capabilities are buried in PDFs or unstructured pages.",
    deliverables:
      "Machine-readable product and service pages, semantic schema, buyer-question content, and dated AI answer checks.",
    relatedHref: "/aeo-agency-abu-dhabi",
    relatedLabel: "How AEO project builds work →",
  },
  {
    number: "02",
    id: "use-case-02",
    title: "Website and internal AI assistants built on approved content",
    matrixSituation:
      "Sales and support teams answer the same technical or commercial questions manually",
    services: "Custom AI Agents",
    firstPhase: "4–8 weeks",
    measured: "Approved-source accuracy, response coverage, qualified handoffs",
    situation:
      "Prospects leave your site when they cannot find a technical or commercial answer quickly, or internal teams spend hours searching through static documents for standard specs and policies.",
    deliverables:
      "Custom AI assistants grounded strictly in your approved documentation, deployed on your website or internal workspace and connected to the tools you already use.",
  },
  {
    number: "03",
    id: "use-case-03",
    title: "New UAE market entry and corporate website rebuilds",
    matrixSituation:
      "Established business entering Abu Dhabi or Dubai with an outdated or generic website",
    services: "Websites, SEO & AEO, Brand",
    firstPhase: "8–12 weeks",
    measured: "Regional search coverage, decision-maker page engagement, enquiries",
    situation:
      "An established business expanding into Abu Dhabi or Dubai has a strong offline reputation, but its website does not reflect its regional presence or technical depth.",
    deliverables:
      "UAE-angled site architecture, clear decision-maker and service pages, technical SEO and AEO foundations, and cohesive brand presentation.",
  },
  {
    number: "04",
    id: "use-case-04",
    title: "B2B pipeline beyond referrals and word of mouth",
    matrixSituation:
      "Paid search and LinkedIn ads bring clicks without qualified B2B enquiries",
    services: "Performance Marketing, Landing Pages",
    firstPhase: "8–12 weeks",
    measured: "Qualified RFQs, cost per qualified enquiry, landing-page conversion",
    situation:
      "Referrals built the business, but paid search and LinkedIn campaigns have delivered low-intent clicks because ad messaging and landing pages are disconnected.",
    deliverables:
      "Targeted search and LinkedIn campaigns paired with dedicated conversion pages, clean tracking, and reporting anchored to qualified enquiries rather than vanity impressions.",
    relatedHref: "/ai-visibility-retainer-gcc",
    relatedLabel: "About ongoing retainers →",
  },
  {
    number: "05",
    id: "use-case-05",
    title: "Major Dubai and Abu Dhabi trade-show campaigns",
    matrixSituation:
      "Exhibiting at a major UAE trade show and needing pipeline beyond the three show days",
    services: "Exhibition Campaigns, Creative, Photo & Video",
    firstPhase: "6–10 weeks",
    measured: "Pre-booked stand meetings, on-site asset output, post-show enquiries",
    situation:
      "A company invests heavily in an exhibition stand, yet traffic depends on walk-bys and momentum disappears once the hall closes.",
    deliverables:
      "Pre-show paid and organic reach to book meetings, booth and print graphics, on-site photography and video production, and post-show follow-up assets that keep working after the event.",
  },
  {
    number: "06",
    id: "use-case-06",
    title: "Complex technical products made clear for procurement teams",
    matrixSituation:
      "Complex engineering products that procurement teams struggle to evaluate online",
    services: "Brand Video, Brochures, Web Content",
    firstPhase: "6–8 weeks",
    measured: "Asset usage by sales, time on spec pages, enquiry quality",
    situation:
      "Engineers understand the product, but commercial buyers and procurement heads need concise proof of specifications, compliance, and application before requesting a quote.",
    deliverables:
      "Structured specification pages, executive brochures, and short B2B brand or product videos designed for sales teams and technical buyers alike.",
  },
];

const PHASES = [
  {
    window: "Weeks 1–2",
    title: "Baseline & scope",
    body: "We start with the 45-minute Complimentary Visibility Review, map current technical and content gaps, and agree on written priorities and deliverables before work begins.",
  },
  {
    window: "Weeks 3–6",
    title: "Infrastructure & core assets",
    body: "Strategic leadership runs from Masdar City, Abu Dhabi, while our engineering, design, and production team builds the structured pages, AI workflows, landing pages, creative assets, or campaign architecture.",
  },
  {
    window: "Weeks 7–12",
    title: "Publishing, iteration & dated checks",
    body: "Assets go live, campaigns and assistants are refined against real buyer behaviour, and we run dated re-checks on search coverage, enquiries, and AI answers.",
  },
];

const FAQS = [
  {
    q: "Why does Sentiera publish use cases instead of named client case studies?",
    a: "Many B2B and industrial clients in the UAE keep agency and digital-infrastructure work under NDA. Use cases let you see the exact buyer situations we handle, the deliverables we ship, and how we measure progress without cherry-picked numbers or claims you cannot verify.",
  },
  {
    q: "Can you guarantee that ChatGPT, Gemini, or Google will recommend our business?",
    a: "No. Neither Sentiera nor any credible agency controls third-party search or AI ranking systems. What we build is the machine-readable site structure, entity clarity, and evidence-backed content those systems need to extract and cite your business accurately.",
  },
  {
    q: "Which engagement model fits these use cases?",
    a: "We work through three models: ongoing partnership retainers (Visibility, Growth, or Build), focused AI Integration programmes, and fixed-scope project campaigns or events. Scope is agreed upfront with no lock-in.",
  },
  {
    q: "How quickly can we start?",
    a: "Every engagement starts with a 45-minute Complimentary Visibility Review. Once scope is agreed, initial technical, content, or campaign work typically begins within one to two weeks.",
  },
  {
    q: "Can we combine multiple use cases into one programme?",
    a: "Yes. Most B2B clients combine two or more areas — for example, pairing a website and AEO rebuild with paid acquisition, or combining a trade-show campaign with on-site photography, video, and structured post-event follow-up.",
  },
];

function HeroContours() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-80"
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="uc-contour-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#006aea" stopOpacity="0.12" />
          <stop offset="45%" stopColor="#4da3ff" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#006aea" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#uc-contour-blue)" strokeWidth="1.5">
        <path d="M-40 160 C 240 100, 480 240, 760 180 S 1180 80, 1500 150" />
        <path d="M-60 290 C 220 220, 480 360, 780 280 S 1200 190, 1520 270" opacity="0.8" />
        <path d="M-40 440 C 260 360, 540 500, 840 420 S 1220 350, 1500 430" opacity="0.6" />
        <path d="M-80 560 C 220 500, 520 620, 840 540 S 1240 490, 1540 560" opacity="0.45" />
      </g>
    </svg>
  );
}

export default function UseCasesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: "B2B Use Cases — AEO, AI Agents & Digital Marketing | Sentiera Technologies",
        description:
          "Six B2B use cases for companies in Abu Dhabi and Dubai across AEO and AI visibility, custom AI agents, websites, performance marketing, trade-show campaigns, and technical content.",
        isPartOf: { "@id": `${SITE}/#website` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: USE_CASES.map((uc, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: uc.title,
            url: `${PAGE_URL}#${uc.id}`,
            description: uc.situation,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          { "@type": "ListItem", position: 2, name: "Use Cases", item: PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };

  return (
    <div className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Section 1: Hero + Diagnostic Snapshot */}
      <section className="relative overflow-hidden bg-[#0b1220] pt-20 pb-20 sm:pt-28 sm:pb-24 border-b border-white/10">
        <HeroContours />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight-heading text-white leading-[0.98]">
                Six B2B situations. One repeatable method<span className="text-[#006aea]">.</span>
              </h1>
              <p className="mt-7 max-w-2xl font-sans text-base sm:text-lg font-medium text-white leading-relaxed">
                Buyers in Dubai and Abu Dhabi increasingly shortlist suppliers through Google, ChatGPT, and Gemini before they ever fill out a contact form. Instead of cherry-picked before-and-after numbers, these use cases show the exact buyer situations we work on, what our team builds, and how progress is tracked.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-colors hover:bg-[#0052cc]"
                >
                  Book Visibility Review →
                </Link>
                <a
                  href="#scenario-matrix"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 bg-slate-950/50 px-7 py-4 font-mono text-xs font-medium uppercase tracking-wider text-white/85 transition-colors hover:border-[#006aea] hover:text-white"
                >
                  Browse the scenarios
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-white/15 bg-slate-950/70 p-8 backdrop-blur-sm">
                <h2 className="font-sans text-2xl font-bold text-white">
                  Where every engagement starts
                </h2>
                <p className="mt-3 font-sans text-sm text-slate-300 leading-relaxed">
                  Before proposing a retainer, we run a dated 45-minute Complimentary Visibility Review on your current digital footprint.
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 font-sans text-sm text-slate-200 leading-relaxed">
                  <li className="flex gap-3">
                    <span className="font-mono text-[#006aea] font-semibold">01</span>
                    <span>
                      <strong className="text-white font-semibold">Search &amp; crawl readiness:</strong> Whether search engines and AI crawlers can read your core service, product, and specification pages.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[#006aea] font-semibold">02</span>
                    <span>
                      <strong className="text-white font-semibold">Focused AI answer checks:</strong> How leading AI assistants currently describe your brand against a small, sector-specific set of buyer questions.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-[#006aea] font-semibold">03</span>
                    <span>
                      <strong className="text-white font-semibold">Written priorities:</strong> Clear first steps with scope agreed before any work starts and no lock-in.
                    </span>
                  </li>
                </ul>
                <p className="mt-5 border-t border-white/10 pt-4 font-mono text-[11px] text-slate-400">
                  Scope boundary: website, search, and AI answer readiness only. Social sentiment is not assessed.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-block font-mono text-xs uppercase tracking-wider text-[#4da3ff] hover:text-white transition-colors"
                >
                  Book your 45-minute review →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Scenario Matrix */}
      <section
        id="scenario-matrix"
        className="relative border-b border-hairline bg-white/80 py-20 sm:py-24 scroll-mt-16"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">
            Find your situation in ten seconds.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base text-slate-700 leading-relaxed">
            Each row maps a common UAE B2B gap to the services combined, typical first phase, and observable indicators we track.
          </p>

          <div className="mt-10 overflow-x-auto border border-slate-300 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-300 bg-slate-50">
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    Buyer situation
                  </th>
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    Services combined
                  </th>
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    First phase
                  </th>
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    What we measure
                  </th>
                  <th className="px-5 py-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    Scenario
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-sans text-sm text-slate-700">
                {USE_CASES.map((uc) => (
                  <tr key={uc.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-5 py-4 font-medium text-slate-950 leading-snug max-w-xs">
                      {uc.matrixSituation}
                    </td>
                    <td className="px-5 py-4 leading-snug">{uc.services}</td>
                    <td className="px-5 py-4 font-mono text-xs text-slate-700 whitespace-nowrap">
                      {uc.firstPhase}
                    </td>
                    <td className="px-5 py-4 leading-snug max-w-xs">{uc.measured}</td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <a
                        href={`#${uc.id}`}
                        className="font-mono text-xs font-semibold uppercase tracking-wider text-tech-blue hover:text-tech-blue-700"
                      >
                        Use case {uc.number} →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 3: Six Numbered Use-Case Cards */}
      <section className="relative border-b border-hairline bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">
            Use cases across our three pillars.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base text-slate-700 leading-relaxed">
            AEO and AI visibility, custom AI agents, and digital marketing &amp; brand — structured around real buyer scenarios in Abu Dhabi and Dubai.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 border-t border-l border-slate-300 bg-white">
            {USE_CASES.map((uc) => (
              <article
                key={uc.id}
                id={uc.id}
                className="flex flex-col justify-between border-r border-b border-slate-300 p-8 sm:p-10 scroll-mt-24 hover:bg-slate-50/60 transition-colors"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-sm font-semibold text-[#006aea]">
                      {uc.number}
                    </span>
                    <span className="font-mono text-xs text-slate-600">{uc.firstPhase}</span>
                  </div>
                  <h3 className="mt-4 font-sans text-2xl font-bold tracking-tight-heading text-slate-950 leading-snug">
                    {uc.title}
                  </h3>

                  <div className="mt-6 space-y-4 font-sans text-base text-slate-700 leading-relaxed">
                    <p>
                      <strong className="font-semibold text-slate-950">Situation: </strong>
                      {uc.situation}
                    </p>
                    <p>
                      <strong className="font-semibold text-slate-950">What we ship: </strong>
                      {uc.deliverables}
                    </p>
                    <p className="text-sm text-slate-600">
                      <strong className="font-semibold text-slate-900">How progress is tracked: </strong>
                      {uc.measured}.
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-5">
                  <Link
                    href="/contact"
                    className="font-mono text-xs font-semibold uppercase tracking-wider text-tech-blue hover:text-tech-blue-700"
                  >
                    Discuss this scenario →
                  </Link>
                  {uc.relatedHref && uc.relatedLabel && (
                    <Link
                      href={uc.relatedHref}
                      className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-slate-950"
                    >
                      {uc.relatedLabel}
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: How the First 90 Days Work */}
      <section className="relative overflow-hidden bg-slate-950 text-white py-20 sm:py-28 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight-heading text-white">
            How the first 90 days work.
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-base text-slate-300 leading-relaxed">
            Every engagement follows the same disciplined sequence, whether it is an AEO rebuild, an AI assistant deployment, or an exhibition campaign.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PHASES.map((phase) => (
              <div
                key={phase.window}
                className="border border-white/15 bg-slate-950/60 p-8"
              >
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#4da3ff]">
                  {phase.window}
                </p>
                <h3 className="mt-3 font-sans text-2xl font-bold text-white">
                  {phase.title}
                </h3>
                <p className="mt-4 font-sans text-sm text-slate-300 leading-relaxed">
                  {phase.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Frequently Asked Questions */}
      <section className="relative border-b border-hairline bg-white/80 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">
            Common questions.
          </h2>
          <dl className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQS.map((item) => (
              <div key={item.q} className="py-7">
                <dt className="font-sans text-lg sm:text-xl font-bold text-slate-950">
                  {item.q}
                </dt>
                <dd className="mt-3 font-sans text-base text-slate-700 leading-relaxed">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Section 6: Final CTA */}
      <section className="relative bg-white/70 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
          <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">
            Start with a dated baseline, not a retainer.
          </h2>
          <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
            Book a 45-minute Complimentary Visibility Review. We map how search engines and AI assistants currently represent your brand and set out written priorities you can act on.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-colors hover:bg-[#0052cc]"
            >
              Book Visibility Review →
            </Link>
            <Link
              href="/cortex"
              className="inline-flex items-center gap-2 border border-hairline bg-white/80 px-7 py-4 font-mono text-xs font-medium uppercase tracking-widest text-slate-700 hover:border-[#006aea]"
            >
              Run Cortex first
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
