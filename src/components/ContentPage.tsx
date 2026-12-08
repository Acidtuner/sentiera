import React from "react";
import Link from "next/link";
import Image from "next/image";

type Block =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "buttons"; items: { kind: "primary" | "secondary" | "text"; label: string; href: string }[] };

type Section = {
  heading: string;
  blocks: Block[];
  faq?: { q: string; a: string[] }[];
};

export type ParsedContent = {
  eyebrow?: string;
  h1: string;
  subhead?: string;
  lead: string[];
  buttons: { kind: "primary" | "secondary" | "text"; label: string; href: string }[];
  image?: { src: string; alt: string; label: string };
  sections: Section[];
  cta?: { heading: string; text: string; buttons: { kind: "primary" | "secondary"; label: string; href: string }[] };
};

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = link[2].startsWith("http");
          return (
            <Link key={index} href={link[2]} className="text-tech-blue hover:underline" {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
              {link[1]}
            </Link>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={index} className="font-semibold text-slate-950">{bold[1]}</strong>;
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

function Buttons({ items }: { items: ParsedContent["buttons"] }) {
  return (
    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
      {items.map((item) =>
        item.kind === "primary" ? (
          <Link key={item.href + item.label} href={item.href} className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-all duration-200 hover:bg-tech-blue-600 hover:shadow-accent-glow">
            {item.label} →
          </Link>
        ) : item.kind === "secondary" ? (
          <Link key={item.href + item.label} href={item.href} className="inline-flex items-center gap-2 border border-hairline bg-white/80 px-7 py-4 font-mono text-xs font-medium uppercase tracking-widest text-slate-600 hover:border-accent/40">
            {item.label}
          </Link>
        ) : (
          <Link key={item.href + item.label} href={item.href} className="font-mono text-xs uppercase tracking-wider text-slate-600 hover:text-tech-blue">
            {item.label}
          </Link>
        )
      )}
    </div>
  );
}

export function parseContent(source: string): ParsedContent {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const result: ParsedContent = { h1: "", lead: [], buttons: [], sections: [] };
  let i = 0;
  const takeButtons = () => {
    const found: ParsedContent["buttons"] = [];
    while (i < lines.length) {
      const m = lines[i].match(/^\[\[(button-primary|button-secondary|text-link)\|([^|]+)\|([^|]+)\]\]$/);
      if (!m) break;
      found.push({
        kind: m[1] === "button-primary" ? "primary" : m[1] === "button-secondary" ? "secondary" : "text",
        label: m[2],
        href: m[3],
      });
      i += 1;
    }
    return found;
  };

  while (i < lines.length && !lines[i].startsWith("# ")) {
    const eyebrow = lines[i].match(/^\[\[eyebrow\|(.+)\]\]$/);
    if (eyebrow) result.eyebrow = eyebrow[1];
    i += 1;
  }
  if (lines[i]?.startsWith("# ")) result.h1 = lines[i].slice(2).trim();
  i += 1;
  if (lines[i]?.startsWith("[[subhead|")) {
    result.subhead = lines[i].slice(10, -2);
    i += 1;
  }
  while (i < lines.length && lines[i].trim() === "") i += 1;
  while (i < lines.length && !lines[i].startsWith("## ") && !lines[i].startsWith("[[")) {
    if (lines[i].trim()) result.lead.push(lines[i].trim());
    i += 1;
  }
  result.buttons = takeButtons();
  const image = lines[i]?.match(/^\[\[image\|([^|]+)\|([^|]+)\|([^|]+)\]\]$/);
  if (image) {
    result.image = { src: image[1], alt: image[2], label: image[3] };
    i += 1;
  }

  let current: Section | null = null;
  let inFaq = false;
  let inCta = false;
  let ctaLines: string[] = [];
  const flushList = (kind: "ul" | "ol", items: string[]) => {
    if (items.length && current) current.blocks.push({ type: kind, items: [...items] });
    items.length = 0;
  };

  while (i < lines.length) {
    const line = lines[i];
    if (line.startsWith("[[cta-band]]")) {
      inCta = true;
      i += 1;
      continue;
    }
    if (line.startsWith("[[/cta-band]]")) {
      inCta = false;
      const heading = ctaLines.find((l) => l.startsWith("## "))?.slice(3).trim() || "";
      const text = ctaLines.find((l) => l.trim() && !l.startsWith("## ") && !l.startsWith("[[")) || "";
      const buttons = ctaLines
        .map((l) => l.match(/^\[\[(button-primary|button-secondary)\|([^|]+)\|([^|]+)\]\]$/))
        .filter(Boolean)
        .map((m) => ({ kind: m![1] === "button-primary" ? "primary" as const : "secondary" as const, label: m![2], href: m![3] }));
      result.cta = { heading, text, buttons };
      i += 1;
      continue;
    }
    if (inCta) {
      ctaLines.push(line);
      i += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      current = { heading: line.slice(3).trim(), blocks: [] };
      result.sections.push(current);
      inFaq = current.heading === "Frequently asked questions";
      if (inFaq) current.faq = [];
      i += 1;
      continue;
    }
    if (inFaq && line.startsWith("### ")) {
      current?.faq?.push({ q: line.slice(4).trim(), a: [] });
      i += 1;
      continue;
    }
    if (inFaq && line.trim() && current?.faq?.length) {
      current.faq[current.faq.length - 1].a.push(line.trim());
      i += 1;
      continue;
    }
    if (!current) {
      i += 1;
      continue;
    }
    if (line.trim() === "") {
      i += 1;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2).trim());
        i += 1;
      }
      current.blocks.push({ type: "ul", items });
      continue;
    }
    if (/^\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, "").trim());
        i += 1;
      }
      current.blocks.push({ type: "ol", items });
      continue;
    }
    current.blocks.push({ type: "p", text: line.trim() });
    i += 1;
  }
  return result;
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === "p") return <p key={index}><Rich text={block.text} /></p>;
        if (block.type === "ul") {
          return (
            <ul key={index} className="space-y-3">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-tech-blue" />
                  <span><Rich text={item} /></span>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <ol key={index} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {block.items.map((item, step) => (
              <li key={item} className="relative bg-white border border-hairline p-6">
                <div className="flex h-16 w-16 items-center justify-center border border-tech-blue bg-white font-mono text-sm font-semibold text-tech-blue">{String(step + 1).padStart(2, "0")}</div>
                <p className="mt-6 font-sans text-sm text-slate-600 leading-relaxed"><Rich text={item} /></p>
              </li>
            ))}
          </ol>
        );
      })}
    </>
  );
}

export function MarketingPage({ content, jsonLd }: { content: ParsedContent; jsonLd: unknown }) {
  return (
    <div className="relative bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true" style={{ backgroundImage: "radial-gradient(ellipse 55% 45% at 50% 35%, rgba(255,46,156,0.12), transparent 60%)" }} />
        <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-8 text-center">
          {content.eyebrow && (
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest-tag text-tech-blue font-semibold mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{content.eyebrow}</span>
            </div>
          )}
          <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950 leading-[0.95]">{content.h1}</h1>
          {content.subhead && <p className="mt-4 font-sans text-xl sm:text-2xl text-slate-700">{content.subhead}</p>}
          <div className="mt-6 space-y-4 font-sans text-lg text-slate-700 leading-relaxed max-w-3xl mx-auto text-left">
            {content.lead.map((p) => <p key={p}><Rich text={p} /></p>)}
          </div>
          {content.buttons.length > 0 && <Buttons items={content.buttons} />}
        </div>
      </section>

      {content.image && (
        <section className="border-b border-hairline py-12">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-3">{content.image.label}</p>
            <div className="relative aspect-[3/2] max-w-3xl overflow-hidden border border-hairline bg-slate-50">
              <Image src={content.image.src} alt={content.image.alt} fill className="object-cover" sizes="(min-width: 1024px) 768px, 100vw" />
            </div>
          </div>
        </section>
      )}

      {content.sections.map((section) => (
        <section key={section.heading} className="relative border-b border-hairline bg-white/70 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-6 lg:px-8">
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">{section.heading}</h2>
            <div className="mt-6 space-y-4 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
              <Blocks blocks={section.blocks} />
              {section.faq && (
                <dl className="mt-8 space-y-6">
                  {section.faq.map((item) => (
                    <div key={item.q}>
                      <dt className="font-sans text-lg font-semibold text-slate-950">{item.q}</dt>
                      <dd className="mt-2 space-y-3 font-sans text-base text-slate-600 leading-relaxed">
                        {item.a.map((a) => <p key={a}><Rich text={a} /></p>)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>
      ))}

      {content.cta && (
        <section className="relative bg-white/70 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
            <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">{content.cta.heading}</h2>
            <p className="mt-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">{content.cta.text}</p>
            <Buttons items={content.cta.buttons} />
          </div>
        </section>
      )}
    </div>
  );
}

export function ArticlePage({ content, date, readTime, jsonLd }: { content: ParsedContent; date: string; readTime: string; jsonLd: unknown }) {
  return (
    <article className="relative bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="relative overflow-hidden border-b border-hairline pt-24 pb-12 sm:pt-32 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8">
          <Link href="/resources" className="font-mono text-[10px] uppercase tracking-wider text-tech-blue hover:underline">← Resources</Link>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-slate-400">{date} · {readTime}</p>
          <h1 className="mt-4 font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950 leading-[0.98]">{content.h1}</h1>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-6 lg:px-8 py-12 pb-20">
        <div className="space-y-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
          {content.lead.map((p) => <p key={p}><Rich text={p} /></p>)}
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight-heading text-slate-950">{section.heading}</h2>
              <Blocks blocks={section.blocks} />
              {section.faq && (
                <dl className="mt-8 space-y-6">
                  {section.faq.map((item) => (
                    <div key={item.q}>
                      <dt className="font-sans text-lg font-semibold text-slate-950">{item.q}</dt>
                      <dd className="mt-2 space-y-3 font-sans text-base text-slate-600 leading-relaxed">
                        {item.a.map((a) => <p key={a}><Rich text={a} /></p>)}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
