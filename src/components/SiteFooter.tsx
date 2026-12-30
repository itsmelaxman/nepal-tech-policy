"use client";

import Link from "next/link";
import { SafeExternalLink } from "./SafeExternalLink";
import { useLanguage } from "@/i18n/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="gpt-footer" role="note" aria-label={t.footer.title}>
      <p style={{ margin: "0 0 0.35rem" }}>
        <span className="disclaimer-tag">{t.footer.title}.</span> {t.footer.lead}
      </p>
      <p style={{ margin: "0 0 0.5rem" }}>
        <strong>{t.footer.point1Title}</strong> {t.footer.point1Desc}{" "}
        <SafeExternalLink href="https://lawcommission.gov.np/">
          lawcommission.gov.np
        </SafeExternalLink>{" "}
        ·{" "}
        <SafeExternalLink href="https://nepal.gov.np/">
          nepal.gov.np
        </SafeExternalLink>
      </p>
      <p style={{ margin: "0 0 0.5rem" }}>
        <strong>{t.footer.point2Title}</strong> {t.footer.point2Desc}
      </p>
      <Link href="/security-accessibility/" className="link-action">
        {t.nav.securityA11y} →
      </Link>
    </footer>
  );
}
