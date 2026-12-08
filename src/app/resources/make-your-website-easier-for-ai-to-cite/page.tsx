import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { ArticlePage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Make your website easier for AI models to cite | Sentiera",
  description: "Put facts in visible text, one clear page per service, and keep schema faithful to the page. What helps AI models read and cite a site, and what doesn't.",
  alternates: { canonical: "/resources/make-your-website-easier-for-ai-to-cite" },
  openGraph: {
    title: "Make your website easier for AI models to cite | Sentiera",
    description: "Put facts in visible text, one clear page per service, and keep schema faithful to the page. What helps AI models read and cite a site, and what doesn't.",
    url: "https://www.sentieratech.com/resources/make-your-website-easier-for-ai-to-cite",
    type: "article",
    publishedTime: "2026-12-08",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "make-your-website-easier-for-ai-to-cite.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "make-your-website-easier-for-ai-to-cite.jsonld.json"), "utf8"));
  return <ArticlePage content={parseContent(source)} date="8 December 2026" readTime="7 min" jsonLd={jsonLd} />;
}
