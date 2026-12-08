import type { Metadata } from "next";
import fs from "fs";
import path from "path";
import { MarketingPage, parseContent } from "@/components/ContentPage";

export const metadata: Metadata = {
  title: "AEO agency in Abu Dhabi and the UAE | Sentiera Technologies",
  description: "Sentiera is an AEO and AI-visibility firm in Masdar City, Abu Dhabi: project builds, an AI visibility retainer and a free Cortex snapshot. No guarantees.",
  alternates: { canonical: "/aeo-agency-abu-dhabi" },
  openGraph: {
    title: "AEO agency in Abu Dhabi and the UAE | Sentiera Technologies",
    description: "Sentiera is an AEO and AI-visibility firm in Masdar City, Abu Dhabi: project builds, an AI visibility retainer and a free Cortex snapshot. No guarantees.",
    url: "https://www.sentieratech.com/aeo-agency-abu-dhabi",
    type: "website",
  },
};

export default function Page() {
  const root = path.join(process.cwd(), "content");
  const source = fs.readFileSync(path.join(root, "aeo-agency-abu-dhabi.md"), "utf8");
  const jsonLd = JSON.parse(fs.readFileSync(path.join(root, "aeo-agency-abu-dhabi.jsonld.json"), "utf8"));
  return <MarketingPage content={parseContent(source)} jsonLd={jsonLd} />;
}
