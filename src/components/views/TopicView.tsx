"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageContext";
import { tools } from "@/i18n/tools";
import { topics, topicBySlug, policies, titleOf, documentPath } from "@/lib/catalog";
import { TopicIcon } from "../TopicIcon";

export function TopicView({ slug }: { slug?: string }) {
  const { locale } = useLanguage();
  const label = tools[locale].topics;
  if (!slug) return <>
    <h1>{label}</h1>
    <div className="starter-grid">
      {topics.map((topic) => <Link className="starter-card" key={topic.slug} href={`/topics/${topic.slug}/`}>
        <TopicIcon topic={topic.slug}/>{topic[locale]} ({topic.count})
      </Link>)}
    </div>
  </>;
  return <div className="reading">
    <Link href="/topics/">{label}</Link>
    <h1>{topicBySlug.get(slug)?.[locale]}</h1>
    {policies.filter(p => p.topic === slug).map((p, index) =>
      <Link className="policy-row-card" prefetch={false} href={documentPath(p.slug, locale)} key={p.slug}>{(index + 1).toLocaleString(locale)}. {titleOf(p, locale)}</Link>)}
  </div>;
}
