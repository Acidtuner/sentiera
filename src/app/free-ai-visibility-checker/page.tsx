import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { MarketingPage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "Free AI visibility checker: what Cortex measures | Sentiera",
  description: "Cortex is a free snapshot of how clearly your website states who you are, plus a separate live-mention check on xAI's model only. Not a ChatGPT tracker.",
  alternates: { canonical: "/free-ai-visibility-checker" },
  openGraph: {
    title: "Free AI visibility checker: what Cortex measures | Sentiera",
    description: "Cortex is a free snapshot of how clearly your website states who you are, plus a separate live-mention check on xAI's model only. Not a ChatGPT tracker.",
    url: "https://www.sentieratech.com/free-ai-visibility-checker",
    type: "website",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "free-ai-visibility-checker.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "free-ai-visibility-checker.jsonld.json"), "utf8"));
  return <MarketingPage content={parseContent(source)} jsonLd={jsonLd} />;
}
