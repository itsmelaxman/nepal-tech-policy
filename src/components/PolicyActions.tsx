"use client";

import { documentPath } from "@/lib/catalog";
import Link from "next/link";
import { isPdf } from "@/lib/documents";
import { FileText, Copy, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import { useLanguage } from "@/i18n/LanguageContext";
import { safeCopyText, sanitizeUrl } from "@/lib/security";
import { SafeExternalLink } from "./SafeExternalLink";

export function PolicyActions({ url, title, slug }: { slug: string; url: string; title: string }) {
  const { t, locale } = useLanguage();
  const href = sanitizeUrl(url);
  if (!href) return null;

  async function copyLink() {
    if (await safeCopyText(url)) toast.success(t.toasts.linkCopied);
    else toast.error(t.toasts.copyFailed);
  }

  return (
    <div className="policy-actions-col">
      {isPdf(href) ? (
        <Link className="btn" href={documentPath(slug, locale)} prefetch={false}>
          <FileText size={16} aria-hidden="true" /> {t.common.readSource} (PDF)
          <span className="sr-only"> {title}</span>
        </Link>
      ) : (
        <SafeExternalLink href={href} className="btn">
          <ExternalLink size={16} aria-hidden="true" />
          {t.common.readSource}
          <span className="sr-only"> {title}</span>
        </SafeExternalLink>
      )}
      <button type="button" className="btn" onClick={copyLink}>
        <Copy size={16} aria-hidden="true" />
        {t.common.copyLink}
        <span className="sr-only"> {title}</span>
      </button>
    </div>
  );
}
