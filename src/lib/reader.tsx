import { reviewFor } from "./reviews";
import { notFound } from "next/navigation";
import { bySlug, titleOf, documentPath, topicBySlug } from "./catalog";
import { siteRoot, pageMetadata } from "./site";
import { DocumentReader } from "@/components/views/DocumentReader";
import { en } from "@/i18n/en";
import { ne } from "@/i18n/ne";
import type { Locale } from "@/i18n/types";

export type Props = { params: Promise<{ slug: string }> };

export async function readerMetadata({ params }: Props, locale: Locale) {
  const p = bySlug.get((await params).slug) ?? notFound();
  const topic = topicBySlug.get(p.topic);
  const title = titleOf(p, locale);
  const root = await siteRoot();
  const languages = { en: root + "documents/" + p.slug + "/", ne: root + "ne/documents/" + p.slug + "/" };
  const status = (locale === "ne" ? ne : en).statuses[p.status];
  const meta = await pageMetadata(documentPath(p.slug,locale).slice(1), title,
    reviewFor(p.slug, locale)?.overview ?? [title, topic?.[locale], status, p.sourceLabel].join(" · "));
  const image = root + "cards/" + p.slug + ".png";
  return { ...meta, alternates: { canonical: languages[locale], languages },
    openGraph: { ...meta.openGraph, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { ...meta.twitter, card: "summary_large_image" as const, images: [image] } };
}

export async function reader({ params }: Props, locale: Locale) {
  const p = bySlug.get((await params).slug) ?? notFound();
  const url = (await siteRoot()) + documentPath(p.slug,locale).slice(1);
  const schema = {
    "@context": "https://schema.org", "@type": "Article", headline: titleOf(p,locale),
    url, inLanguage: locale, citation: p.officialUrl, about: topicBySlug.get(p.topic)?.[locale],
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}/>
    <DocumentReader slug={p.slug} />
  </>;
}
