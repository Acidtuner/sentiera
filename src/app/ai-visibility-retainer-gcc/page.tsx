import { MarketingPage, parseContent } from "@/components/ContentPage";
import { buildAeoMetadata, loadAeoPage } from "@/lib/aeoPages";

const SLUG = "ai-visibility-retainer-gcc";

export const metadata = buildAeoMetadata(loadAeoPage(SLUG).meta);

export default function Page() {
  const { source, jsonLd } = loadAeoPage(SLUG);
  return <MarketingPage content={parseContent(source)} jsonLd={jsonLd} />;
}
