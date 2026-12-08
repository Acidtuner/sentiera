import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { ArticlePage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "How to get cited in Google AI Overviews | Sentiera",
  description: "Google says optimising for AI Overviews is still SEO: no special markup, no llms.txt benefit, no guarantees. What its guidance says and how to measure it.",
  alternates: { canonical: "/resources/get-cited-in-google-ai-overviews" },
  openGraph: {
    title: "How to get cited in Google AI Overviews | Sentiera",
    description: "Google says optimising for AI Overviews is still SEO: no special markup, no llms.txt benefit, no guarantees. What its guidance says and how to measure it.",
    url: "https://www.sentieratech.com/resources/get-cited-in-google-ai-overviews",
    type: "article",
    publishedTime: "2026-12-08",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "get-cited-in-google-ai-overviews.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "get-cited-in-google-ai-overviews.jsonld.json"), "utf8"));
  return <ArticlePage content={parseContent(source)} date="8 December 2026" readTime="8 min" jsonLd={jsonLd} />;
}
