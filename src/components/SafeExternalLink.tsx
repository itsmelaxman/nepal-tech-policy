"use client";

import type { ReactNode } from "react";
import { sanitizeUrl } from "@/lib/security";
import { useLanguage } from "@/i18n/LanguageContext";

interface SafeExternalLinkProps {
  href: string | null | undefined;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}

/**
 * Renders an external link only if its URL passes strict protocol validation.
 * Always enforces noopener, noreferrer, and no-referrer policy.
 */
export function SafeExternalLink({
  href,
  children,
  className,
  ariaLabel,
}: SafeExternalLinkProps) {
  const { t } = useLanguage();
  const safeHref = sanitizeUrl(href);
  if (!safeHref) {
    return null;
  }

  return (
    <a
      href={safeHref}
      target="_blank"
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
      <span className="sr-only"> ({t.common.opensNewTab})</span>
    </a>
  );
}
