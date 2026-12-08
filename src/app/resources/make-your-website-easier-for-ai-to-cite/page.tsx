import { ArticlePage, parseContent } from "@/components/ContentPage";
import { buildAeoMetadata, formatLongDate, loadAeoPage } from "@/lib/aeoPages";

const SLUG = "make-your-website-easier-for-ai-to-cite";

export const metadata = buildAeoMetadata(loadAeoPage(SLUG).meta);

export default function Page() {
  const { source, meta, jsonLd } = loadAeoPage(SLUG);
  return (
    <ArticlePage
      content={parseContent(source)}
      date={formatLongDate(meta.article?.publishedTime ?? "2026-12-08")}
      readTime={`${meta.readMinutes} min`}
      jsonLd={jsonLd}
    />
  );
}
