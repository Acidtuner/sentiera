import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Branding and GTM strategy and execution | Sentiera",
  description:
    "Positioning, buyer messaging, visual identity, website and launch, built as one job. Clear to buyers and to AI search. Scoped and priced by proposal.",
  alternates: { canonical: "/services/branding-gtm" },
  openGraph: {
    title: "Branding and GTM strategy and execution",
    description:
      "Positioning, messaging, identity, website and launch, built as one job. Clear to buyers and to AI search.",
  },
};

export default function BrandingGtm() {
  return (
    <div className="relative bg-white">
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-tech-blue" />
            <span>Services / Branding and GTM</span>
          </div>
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950">
            Branding and GTM strategy and execution
          </h1>
          <p className="mt-4 font-sans text-lg text-slate-600">Settle what you say. Say it the same way everywhere. Then launch it.</p>
          <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Your website says one thing. Your sales deck says another. Your brochure says a third. Buyers have to guess which one is true, and so does the AI assistant they ask.
          </p>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed max-w-2xl mx-auto">
            Sentiera Technologies fixes that at the source. We set your positioning, write your messaging, design your identity, build your website and run your launch. From day one, every piece is built to be clear to both human buyers and AI search.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Book your Complimentary Visibility Review →
            </Link>
            <Link href="/contact" className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-tech-blue">
              Ask for a scoping call
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Who it is for</h2>
          <p className="mt-6 font-sans text-base text-slate-700 leading-relaxed">
            Marketing, brand and commercial leaders at B2B companies with a complex offer. You are launching a product, entering a new market or repositioning the business. You need the message settled before you spend on the launch.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">What we do</h2>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Five pieces of work, in this order. Go-to-market (GTM) is the plan for who you sell to, what you say and how you reach them. It fails when the first two pieces are skipped.
          </p>
          <ol className="mt-10 space-y-8">
            {[
              ["Brand positioning", "We decide who you are for, what you do better and what buyers compare you with. If a claim has no proof, it does not go in.", "A positioning statement, a definition of your target buyers and the proof behind each claim."],
              ["Buyer messaging", "Engineers, procurement teams and finance directors ask different questions. We write an answer for each, in the words they use.", "A message guide with one company description, a description of each service and answers to your buyers’ common questions."],
              ["Visual identity", "We design an identity that makes a complex offer easy to recognise and easy to follow.", "A logo, colours, typefaces, layout rules and templates for sales and marketing material."],
              ["Web presence", "We give each service one clear page. The facts sit in plain text, with structured data that matches what the visitor reads.", "A website, or a set of launch pages, built on the approved messaging."],
              ["Launch and demand", "We plan the launch, then run it. That covers search and LinkedIn campaigns, landing pages, outreach and follow-up content. We judge campaigns on qualified enquiries, not impressions.", "A dated launch plan, the campaign assets and reports on qualified enquiries."],
            ].map(([title, body, receive], i) => (
              <li key={title}>
                <h3 className="font-sans text-xl font-bold text-slate-950">{i + 1}. {title}</h3>
                <p className="mt-3 font-sans text-base text-slate-700 leading-relaxed">{body}</p>
                <p className="mt-2 font-sans text-sm text-slate-600"><strong>You receive:</strong> {receive}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Built for buyers and for AI search</h2>
          <p className="mt-6 font-sans text-base text-slate-700 leading-relaxed">
            A brand guide in a shared folder does nothing for a buyer who asks an AI assistant about you. The positioning has to reach the pages that buyers and AI tools read. We build that in from the start.
          </p>
          <ul className="mt-6 space-y-3 font-sans text-base text-slate-700">
            <li><strong>One description.</strong> Your website, company profiles and sales material describe the business in the same words.</li>
            <li><strong>Plain service names.</strong> We name each service the way a buyer asks for it.</li>
            <li><strong>Facts in text.</strong> Specifications and claims are never locked inside an image, a video or a PDF.</li>
            <li><strong>Proof beside the claim.</strong> Each claim sits next to the evidence for it.</li>
          </ul>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Nobody controls what an AI assistant says. We control how clearly your business is stated. Once you launch, an <Link href="/ai-visibility-retainer-gcc" className="text-tech-blue">AI visibility retainer</Link> keeps those facts current.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline bg-slate-50">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">From strategy to show floor</h2>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            Your message has to survive a crowded hall as well as a search result. We carry it into film, photography, social media and the expo stall, inside the same engagement.
          </p>
          <div className="mt-8 space-y-6">
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">Brand videography and photography</h3>
              <p className="mt-2 font-sans text-base text-slate-700 leading-relaxed">We plan each shoot from the message guide. Every shot has a job: the product page, the sales deck, the campaign or the follow-up. We publish the key points of each video as text too, so buyers and AI tools can read them.</p>
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">Expo stall design and production</h3>
              <p className="mt-2 font-sans text-base text-slate-700 leading-relaxed">We design the stall around one message that a visitor can read from the aisle. Then we produce it: structure, graphics, demonstration and enquiry form, all using the words on your website.</p>
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">Social media</h3>
              <p className="mt-2 font-sans text-base text-slate-700 leading-relaxed">Launch and show content written from the same message, so the post, the page and the stall say the same thing.</p>
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-slate-950">Before, during and after the show</h3>
              <p className="mt-2 font-sans text-base text-slate-700 leading-relaxed">We run outreach to book meetings before the doors open. We film and photograph while the hall is busy. We prepare the follow-up before you travel home, so enquiries do not go cold.</p>
            </div>
          </div>
          <Link href="/use-cases" className="mt-6 inline-block font-mono text-xs uppercase tracking-wider text-tech-blue">See the trade-show use case →</Link>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">How it works</h2>
          <ol className="mt-8 space-y-4">
            {[
              ["Start with a conversation", "Book a scoping call if you know what you need. Book the 45-minute Complimentary Visibility Review if you want to see where you stand first."],
              ["Get a written proposal", "It states the scope, what you receive, the dates and the fee."],
              ["Settle the strategy", "You approve the positioning and messaging before we design anything."],
              ["Build", "We produce the identity, website, campaign and any film or stall work in the scope."],
              ["Launch and check", "We go live, track qualified enquiries and fix what is not working."],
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
          <h2 className="font-sans text-2xl font-bold text-slate-950">What it costs</h2>
          <p className="mt-4 font-sans text-base text-slate-700 leading-relaxed">
            We scope and price every engagement by proposal. Four things set the fee: how many audiences you sell to, the size of the website, the launch channels and any production work. We confirm the fee in writing before work starts.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20 border-b border-hairline">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">Frequently asked questions</h2>
          <dl className="mt-8 space-y-6">
            {[
              ["What does a branding and GTM engagement include?", "Brand positioning, buyer messaging, visual identity, web presence, and launch and demand work. Videography, photography, social media and expo stall production join the scope when the launch needs them. Your proposal lists exactly what you receive."],
              ["What is the difference between branding and go-to-market?", "Branding settles who you are, what you say and how you look. Go-to-market puts that in front of the right buyers through your website, campaigns, sales material and events. We do them together so the launch says what the strategy says."],
              ["How much does branding and GTM work cost?", "We price it by proposal, because the scope sets the fee. Start with a scoping call or a 45-minute Complimentary Visibility Review. You get the fee in writing before work starts."],
              ["Can you work with our existing brand?", "Yes. We keep what works and fix what does not. If your identity is sound and your message is not, we start with the message."],
              ["Can we book only video, photography or an expo stall?", "No. We produce them as part of a branding and GTM engagement, so they carry the same message as your website and campaign."],
              ["Why does branding matter for AI search?", "AI assistants read what is published about you. If your pages, profiles and brochures disagree, there is no single version of the facts to use. Clear positioning gives every page the same facts."],
              ["Do you guarantee leads or AI mentions?", "No. We commit to the scope, the dates and the quality of the work. We report qualified enquiries as they are, and we do not promise that an AI assistant will name you."],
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
            Book a 45-minute Complimentary Visibility Review, or ask for a scoping call if you already know the scope.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-2 bg-[#006aea] px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Book your Complimentary Visibility Review →
            </Link>
            <Link href="/services" className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-tech-blue">
              Back to services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
