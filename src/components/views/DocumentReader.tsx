"use client";

import { isPdf } from "@/lib/documents";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { SafeExternalLink } from "../SafeExternalLink";

interface ReaderProps {
  en: string;
  ne: string;
  source: string;
  status: string;
  summaryEn: string;
  summaryNe: string;
}

export function DocumentReader({ en, ne, source, status, summaryEn, summaryNe }: ReaderProps) {
  const { locale, t } = useLanguage();
  const title = locale === "ne" && ne ? ne : en;
  const pdfUrl = process.env.NEXT_PUBLIC_PAGES === "true"
    ? source.replace(/^http:/, "https:")
    : "./file/";
  const summary = locale === "ne" ? summaryNe : summaryEn;
  return (
    <section className="document-reader">
      <div className="policy-actions-col">
        <Link href="/" className="btn"><ArrowLeft size={16} />{t.nav.allPolicies}</Link>
        <SafeExternalLink href={source} className="btn">
          <ExternalLink size={16} />{t.common.source}
        </SafeExternalLink>
      </div>
      <h1>{title}</h1>
      {ne && ne !== en && <p lang={locale === "ne" ? "en" : "ne"}>{locale === "ne" ? en : ne}</p>}
      <p className="tag-quiet tag-blue">{t.statuses[status] ?? status}</p>
      {summary && <p>{summary}</p>}
      {isPdf(source) && <iframe src={pdfUrl} title={title} referrerPolicy="no-referrer" />}
    </section>
  );
}
