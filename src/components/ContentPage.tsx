import React from "react";
import Link from "next/link";
import Image from "next/image";

/**
 * Renders the six AEO pages from the Markdown-plus-markers files in /content.
 * Markers ([[eyebrow|…]], [[button-primary|…]], [[cta-band]] and so on) are
 * translated into components and never reach the page.
 */

type ButtonItem = { kind: "primary" | "secondary" | "text"; label: string; href: string };

type Block =
  | { type: "p"; text: string }
  | { type: "lines"; lines: string[] }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "buttons"; items: ButtonItem[] }
  | { type: "image"; src: string; alt: string; label: string };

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
  heroButtons: ButtonItem[];
  sections: Section[];
  cta?: { heading: string; text: string; buttons: ButtonItem[] };
};

const FAQ_HEADING = "Frequently asked questions";
const BUTTON_RE = /^\[\[(button-primary|button-secondary|text-link)\|([^|]+)\|([^|]+)\]\]$/;
const IMAGE_RE = /^\[\[image\|([^|]+)\|([^|]+)\|([^|]+)\]\]$/;

function toButton(match: RegExpMatchArray): ButtonItem {
  return {
    kind: match[1] === "button-primary" ? "primary" : match[1] === "button-secondary" ? "secondary" : "text",
    label: match[2],
    href: match[3],
  };
}

export function parseContent(source: string): ParsedContent {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const result: ParsedContent = { h1: "", lead: [], heroButtons: [], sections: [] };

  // Hero: everything before the first "## " heading.
  let i = 0;
  while (i < lines.length && !lines[i].startsWith("## ") && !lines[i].startsWith("[[cta-band]]")) {
    const line = lines[i];
    const eyebrow = line.match(/^\[\[eyebrow\|(.+)\]\]$/);
    const subhead = line.match(/^\[\[subhead\|(.+)\]\]$/);
    const button = line.match(BUTTON_RE);
    if (eyebrow) result.eyebrow = eyebrow[1].trim();
    else if (subhead) result.subhead = subhead[1].trim();
    else if (button) result.heroButtons.push(toButton(button));
    else if (line.startsWith("# ")) result.h1 = line.slice(2).trim();
    else if (line.trim()) result.lead.push(line.trim());
    i += 1;
  }

  let current: Section | null = null;
  let ctaLines: string[] | null = null;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("[[cta-band]]")) {
      ctaLines = [];
      i += 1;
      continue;
    }
    if (line.startsWith("[[/cta-band]]")) {
      const body = ctaLines ?? [];
      result.cta = {
        heading: body.find((l) => l.startsWith("## "))?.slice(3).trim() ?? "",
        text: body.find((l) => l.trim() && !l.startsWith("## ") && !l.startsWith("[[")) ?? "",
        buttons: body.map((l) => l.match(BUTTON_RE)).filter((m): m is RegExpMatchArray => Boolean(m)).map(toButton),
      };
      ctaLines = null;
      i += 1;
      continue;
    }
    if (ctaLines) {
      ctaLines.push(line);
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      current = { heading: line.slice(3).trim(), blocks: [] };
      if (current.heading === FAQ_HEADING) current.faq = [];
      result.sections.push(current);
      i += 1;
      continue;
    }
    if (!current || !line.trim()) {
      i += 1;
      continue;
    }

    if (current.faq) {
      if (line.startsWith("### ")) {
        current.faq.push({ q: line.slice(4).trim(), a: [] });
      } else if (current.faq.length) {
        current.faq[current.faq.length - 1].a.push(line.trim());
      }
      i += 1;
      continue;
    }

    const image = line.match(IMAGE_RE);
    if (image) {
      current.blocks.push({ type: "image", src: image[1], alt: image[2], label: image[3] });
      i += 1;
      continue;
    }
    if (BUTTON_RE.test(line)) {
      const items: ButtonItem[] = [];
      while (i < lines.length) {
        const m = lines[i].match(BUTTON_RE);
        if (!m) break;
        items.push(toButton(m));
        i += 1;
      }
      current.blocks.push({ type: "buttons", items });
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
    // A line that ends in two spaces continues onto the next line with a hard break (address block).
    if (/ {2}$/.test(line)) {
      const group: string[] = [];
      while (i < lines.length && lines[i].trim()) {
        group.push(lines[i].trim());
        const hardBreak = / {2}$/.test(lines[i]);
        i += 1;
        if (!hardBreak) break;
      }
      current.blocks.push({ type: "lines", lines: group });
      continue;
    }
    current.blocks.push({ type: "p", text: line.trim() });
    i += 1;
  }
  return result;
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]*(?:\[[^\]]+\]\([^)]+\)[^*]*)*\*\*|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, index) => {
        if (!part) return null;
        const bold = part.match(/^\*\*(.+)\*\*$/);
        if (bold) {
          return (
            <strong key={index} className="font-semibold text-slate-950">
              <Rich text={bold[1]} />
            </strong>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const href = link[2];
          if (/^https?:\/\//.test(href)) {
            return (
              <a key={index} href={href} className="break-words text-tech-blue hover:underline" target="_blank" rel="noreferrer">
                {link[1]}
              </a>
            );
          }
          if (href.startsWith("mailto:") || href.startsWith("tel:")) {
            return (
              <a key={index} href={href} className="text-tech-blue hover:underline">
                {link[1]}
              </a>
            );
          }
          return (
            <Link key={index} href={href} className="text-tech-blue hover:underline">
              {link[1]}
            </Link>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
}

function Buttons({ items, align = "center" }: { items: ButtonItem[]; align?: "center" | "start" }) {
  return (
    <div className={`mt-8 flex flex-col sm:flex-row items-center ${align === "center" ? "justify-center" : "justify-start"} gap-4`}>
      {items.map((item) =>
        item.kind === "primary" ? (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-8 py-4 font-mono text-xs font-semibold uppercase tracking-wider text-white shadow-tech-button transition-all duration-200 hover:bg-tech-blue-600 hover:shadow-accent-glow"
          >
            {item.label} →
          </Link>
        ) : item.kind === "secondary" ? (
          <Link
            key={item.href + item.label}
            href={item.href}
            className="inline-flex items-center gap-2 border border-hairline bg-white/80 px-7 py-4 font-mono text-xs font-medium uppercase tracking-widest text-slate-600 hover:border-accent/40"
          >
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

function Faq({ items }: { items: NonNullable<Section["faq"]> }) {
  return (
    <dl className="mt-8 space-y-6">
      {items.map((item) => (
        <div key={item.q}>
          <dt className="font-sans text-lg font-semibold text-slate-950">{item.q}</dt>
          <dd className="mt-2 space-y-3 font-sans text-base text-slate-600 leading-relaxed">
            {item.a.map((paragraph, index) => (
              <p key={index}>
                <Rich text={paragraph} />
              </p>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Blocks({ blocks, steps }: { blocks: Block[]; steps: boolean }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index}>
                <Rich text={block.text} />
              </p>
            );
          case "lines":
            return (
              <p key={index}>
                {block.lines.map((line, n) => (
                  <React.Fragment key={n}>
                    {n > 0 && <br />}
                    <Rich text={line} />
                  </React.Fragment>
                ))}
              </p>
            );
          case "ul":
            return (
              <ul key={index} className="space-y-3">
                {block.items.map((item, n) => (
                  <li key={n} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-tech-blue" />
                    <span>
                      <Rich text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return steps ? (
              <ol key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {block.items.map((item, n) => (
                  <li key={n} className="relative bg-white border border-hairline p-6">
                    <div className="flex h-12 w-12 items-center justify-center border border-tech-blue bg-white font-mono text-sm font-semibold text-tech-blue">
                      {String(n + 1).padStart(2, "0")}
                    </div>
                    <p className="mt-4 font-sans text-base text-slate-600 leading-relaxed">
                      <Rich text={item} />
                    </p>
                  </li>
                ))}
              </ol>
            ) : (
              <ol key={index} className="list-decimal space-y-3 pl-6 marker:font-mono marker:text-tech-blue">
                {block.items.map((item, n) => (
                  <li key={n} className="pl-1">
                    <Rich text={item} />
                  </li>
                ))}
              </ol>
            );
          case "buttons":
            return <Buttons key={index} items={block.items} align="start" />;
          case "image":
            return (
              <div key={index}>
                <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-3">{block.label}</p>
                <div className="relative aspect-[3/2] max-w-3xl overflow-hidden border border-hairline bg-slate-50">
                  <Image src={block.src} alt={block.alt} fill className="object-cover" sizes="(min-width: 1024px) 768px, 100vw" />
                </div>
              </div>
            );
        }
      })}
    </>
  );
}

const NOT_MEASURED_HEADING = "What Cortex does not measure";

export function MarketingPage({ content, jsonLd }: { content: ParsedContent; jsonLd: unknown }) {
  const lastIndex = content.sections.length - 1;
  return (
    <div className="relative bg-white">
      <JsonLd data={jsonLd} />
      <section className="relative overflow-hidden border-b border-hairline pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-0 z-0"
          aria-hidden="true"
          style={{ backgroundImage: "radial-gradient(ellipse 55% 45% at 50% 35%, rgba(255,46,156,0.12), transparent 60%)" }}
        />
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
            {content.lead.map((paragraph, index) => (
              <p key={index}>
                <Rich text={paragraph} />
              </p>
            ))}
          </div>
          {content.heroButtons.length > 0 && <Buttons items={content.heroButtons} />}
        </div>
      </section>

      {content.sections.map((section, index) => {
        const isFaq = Boolean(section.faq);
        const hasButtons = section.blocks.some((b) => b.type === "buttons");
        // A closing section that carries buttons is the page's CTA band (centred, as on the homepage).
        const isClosingBand = !content.cta && index === lastIndex && hasButtons && !isFaq;
        if (isClosingBand) {
          return (
            <section key={section.heading} className="relative bg-white/70 py-20 sm:py-28">
              <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
                <h2 className="font-sans text-4xl sm:text-5xl font-bold tracking-tight-heading text-slate-950">{section.heading}</h2>
                <div className="mt-6 space-y-4 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
                  {section.blocks
                    .filter((b) => b.type !== "buttons")
                    .map((b, n) => (
                      <Blocks key={n} blocks={[b]} steps={false} />
                    ))}
                </div>
                {section.blocks.filter((b): b is Extract<Block, { type: "buttons" }> => b.type === "buttons").map((b, n) => (
                  <Buttons key={n} items={b.items} />
                ))}
              </div>
            </section>
          );
        }
        const body = (
          <>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight-heading text-slate-950">{section.heading}</h2>
            <div className="mt-6 space-y-4 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
              <Blocks blocks={section.blocks} steps />
              {section.faq && <Faq items={section.faq} />}
            </div>
          </>
        );
        const isNotMeasured = section.heading === NOT_MEASURED_HEADING;
        return (
          <section key={section.heading} className={`relative ${isFaq ? "bg-white py-16 sm:py-20" : "border-b border-hairline bg-white/70 py-16 sm:py-20"}`}>
            <div className="mx-auto max-w-3xl px-6 lg:px-8">
              {isNotMeasured ? <div className="border border-slate-300 bg-white p-8 sm:p-10">{body}</div> : body}
            </div>
          </section>
        );
      })}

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
  // The FAQ sits after the last content section and before "Sources".
  const faq = content.sections.filter((s) => s.faq);
  const rest = content.sections.filter((s) => !s.faq);
  const sourcesAt = rest.findIndex((s) => s.heading === "Sources");
  const ordered = sourcesAt === -1 ? [...rest, ...faq] : [...rest.slice(0, sourcesAt), ...faq, ...rest.slice(sourcesAt)];

  return (
    <article className="relative bg-white">
      <JsonLd data={jsonLd} />
      <header className="relative overflow-hidden border-b border-hairline pt-24 pb-12 sm:pt-32 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 z-0 opacity-40 [background-image:radial-gradient(#0066FF_0.75px,transparent_0.75px)] [background-size:32px_32px]" aria-hidden="true" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8">
          <Link href="/resources" className="font-mono text-[10px] uppercase tracking-wider text-tech-blue hover:underline">
            ← Resources
          </Link>
          <p className="mt-6 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            {date} · {readTime}
          </p>
          <h1 className="mt-4 font-sans text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight-heading text-slate-950 leading-[0.98]">{content.h1}</h1>
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-6 lg:px-8 py-12 pb-20">
        <div className="space-y-6 font-sans text-base sm:text-lg text-slate-700 leading-relaxed">
          {content.lead.map((paragraph, index) => (
            <p key={index}>
              <Rich text={paragraph} />
            </p>
          ))}
          {ordered.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight-heading text-slate-950">{section.heading}</h2>
              <Blocks blocks={section.blocks} steps={false} />
              {section.faq && <Faq items={section.faq} />}
            </section>
          ))}
        </div>
        <div className="mt-14 border-t border-hairline pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link href="/cortex" className="font-mono text-xs uppercase tracking-wider text-tech-blue hover:underline">
            Run a Cortex diagnostic →
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm bg-tech-blue px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-white hover:bg-tech-blue-600"
          >
            Book a review
          </Link>
        </div>
      </div>
    </article>
  );
}
