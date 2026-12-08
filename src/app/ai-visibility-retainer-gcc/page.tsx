import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { MarketingPage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "AI visibility retainer for B2B companies in the GCC",
  description: "Ongoing AI visibility for B2B brands in the UAE and wider GCC: structured content, video and digital PR after the first site build. No guaranteed mentions.",
  alternates: { canonical: "/ai-visibility-retainer-gcc" },
  openGraph: {
    title: "AI visibility retainer for B2B companies in the GCC",
    description: "Ongoing AI visibility for B2B brands in the UAE and wider GCC: structured content, video and digital PR after the first site build. No guaranteed mentions.",
    url: "https://www.sentieratech.com/ai-visibility-retainer-gcc",
    type: "website",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "ai-visibility-retainer-gcc.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "ai-visibility-retainer-gcc.jsonld.json"), "utf8"));
  return <MarketingPage content={parseContent(source)} jsonLd={jsonLd} />;
}
