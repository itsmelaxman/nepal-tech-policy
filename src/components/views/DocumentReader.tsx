"use client";

import { ReadingProgress } from "../ReadingProgress";
import { reviewFor } from "@/lib/reviews";
import Link from "next/link";
import { ExternalLink, Printer } from "lucide-react";
import { isPdf } from "@/lib/documents";
import { bySlug, documentPath, policies, titleOf, topicBySlug } from "@/lib/catalog";
import { useLanguage } from "@/i18n/LanguageContext";
import { tools } from "@/i18n/tools";
import { useLibrary } from "@/hooks/useLibrary";
import { SafeExternalLink } from "../SafeExternalLink";
import { SaveButton } from "../policy/SaveButton";
import { PolicyFacts } from "../policy/PolicyFacts";
import { Compare } from "../policy/Compare";
import { Report } from "../policy/Report";

export function DocumentReader({ slug }: { slug: string }) {
  const { locale, t } = useLanguage();
  const { saved, toggle } = useLibrary(slug);
  const text = tools[locale];
  const p = bySlug.get(slug)!;
  const title = titleOf(p, locale);
  const page = reviewFor(slug, locale)?.page;
  const pdf = isPdf(p.officialUrl);
  const pdfUrl = process.env.NEXT_PUBLIC_PAGES === "true"
    ? p.officialUrl.replace(/^http:/, "https:")
    : `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/documents/${slug}/file/`;
  const related = policies.filter(item => item.topic === p.topic && item.slug !== slug).slice(0, 4);
  return (
    <article className="document-reader reading">
      <ReadingProgress />
      <nav className="tools-row" aria-label={text.topics}>
        <Link href="/">{t.nav.home}</Link> / <Link href={`/topics/${p.topic}/`}>{topicBySlug.get(p.topic)?.[locale]}</Link>
      </nav>
      <h1>{title}</h1>
      <p className="policy-alt" lang={locale === "ne" ? "en" : "ne"}>{locale === "ne" ? p.titleEn : p.titleNe}</p>
      <div className="tools-row no-print">
        <SafeExternalLink href={p.officialUrl} className="btn btn-blue">
          <ExternalLink size={16}/>{t.common.source}
        </SafeExternalLink>
        <SaveButton title={title} active={saved.includes(slug)} toggle={() => toggle(slug)} />
        <button className="btn btn-soft" onClick={() => window.print()}><Printer size={16}/>{text.print}</button>
      </div>
      <PolicyFacts policy={p} />
      <Compare key={`compare-${slug}`} policy={p} />
      {pdf && <iframe src={page ? pdfUrl + "#page=" + page : pdfUrl} title={title} referrerPolicy="no-referrer" />}
      <section className="policy-list">
        <h2>{text.related}</h2>
        <ol className="related-list">{related.map(item => <li key={item.slug}><Link prefetch={false} href={documentPath(item.slug, locale)}>{titleOf(item, locale)}</Link></li>)}</ol>
      </section>
      <Report key={`report-${slug}`} source={p.officialUrl}/>
    </article>
  );
}
