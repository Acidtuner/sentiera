import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { ArticlePage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Why doesn't ChatGPT mention my company? | Sentiera",
  description: "ChatGPT can only use what it can find, understand and trust. Why a company gets left out, how to check, and what a free diagnostic can and cannot show.",
  alternates: { canonical: "/resources/why-chatgpt-doesnt-mention-my-company" },
  openGraph: {
    title: "Why doesn't ChatGPT mention my company? | Sentiera",
    description: "ChatGPT can only use what it can find, understand and trust. Why a company gets left out, how to check, and what a free diagnostic can and cannot show.",
    url: "https://www.sentieratech.com/resources/why-chatgpt-doesnt-mention-my-company",
    type: "article",
    publishedTime: "2026-12-08",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "why-chatgpt-doesnt-mention-my-company.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "why-chatgpt-doesnt-mention-my-company.jsonld.json"), "utf8"));
  return <ArticlePage content={parseContent(source)} date="8 December 2026" readTime="7 min" jsonLd={jsonLd} />;
}
