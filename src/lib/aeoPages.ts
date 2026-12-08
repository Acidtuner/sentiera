import fs from "fs";
import path from "path";
import type { Metadata } from "next";

type MetaImage = { url: string; width?: number | null; height?: number | null; alt: string };

type MetaFile = {
  route: string;
  canonical: string;
  robots: { index: boolean; follow: boolean };
  title: string;
  description: string;
  openGraph: {
    title: string;
    description: string;
    url: string;
    siteName: string;
    type: "website" | "article";
    locale: string;
    images: MetaImage[];
  };
  twitter: { card: "summary_large_image"; title: string; description: string; images: string[] };
  readMinutes: number;
  article?: { publishedTime: string; modifiedTime: string; authors: string[]; section: string };
};

const CONTENT_DIR = path.join(process.cwd(), "content");

export function loadAeoPage(slug: string) {
  const read = (suffix: string) => fs.readFileSync(path.join(CONTENT_DIR, `${slug}${suffix}`), "utf8");
  return {
    source: read(".md"),
    meta: JSON.parse(read(".meta.json")) as MetaFile,
    jsonLd: JSON.parse(read(".jsonld.json")) as unknown,
  };
}

/**
 * Builds a complete Metadata object from content/<slug>.meta.json.
 * Every field is set explicitly because a page-level openGraph/twitter export
 * replaces the root layout's defaults rather than merging with them.
 * `title.absolute` stops the root title template adding a second suffix.
 */
export function buildAeoMetadata(meta: MetaFile): Metadata {
  const images = meta.openGraph.images.map((image) => ({
    url: image.url,
    alt: image.alt,
    ...(image.width ? { width: image.width } : {}),
    ...(image.height ? { height: image.height } : {}),
  }));
  const isArticle = meta.openGraph.type === "article" && meta.article;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: meta.canonical },
    robots: { index: meta.robots.index, follow: meta.robots.follow },
    openGraph: isArticle
      ? {
          type: "article",
          title: meta.openGraph.title,
          description: meta.openGraph.description,
          url: meta.openGraph.url,
          siteName: meta.openGraph.siteName,
          locale: meta.openGraph.locale,
          images,
          publishedTime: meta.article!.publishedTime,
          modifiedTime: meta.article!.modifiedTime,
          authors: meta.article!.authors,
          section: meta.article!.section,
        }
      : {
          type: "website",
          title: meta.openGraph.title,
          description: meta.openGraph.description,
          url: meta.openGraph.url,
          siteName: meta.openGraph.siteName,
          locale: meta.openGraph.locale,
          images,
        },
    twitter: {
      card: meta.twitter.card,
      title: meta.twitter.title,
      description: meta.twitter.description,
      images: meta.twitter.images,
    },
  };
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-12-08" -> "8 December 2026" (no leading zero, full month name). */
export function formatLongDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
