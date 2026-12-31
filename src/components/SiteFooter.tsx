"use client";

import { ArrowRight } from "lucide-react";
import { tools } from "@/i18n/tools";
import Link from "next/link";
import { SafeExternalLink } from "./SafeExternalLink";
import { useLanguage } from "@/i18n/LanguageContext";

export function SiteFooter() {
  const { t, locale } = useLanguage();

  return (
    <footer className="gpt-footer" aria-labelledby="disclaimer-title">
      <section className="footer-disclaimer">
        <h2 id="disclaimer-title">{t.footer.title}</h2>
        <p>{t.footer.lead}</p>
        <p>{t.footer.verification}</p>
      </section>
      <div className="footer-links">
        <Link href="/about/">{tools[locale].about}</Link>
        <SafeExternalLink href="https://lawcommission.gov.np/">
          {t.footer.commission}
        </SafeExternalLink>
        <SafeExternalLink href="https://nepal.gov.np/">
          {t.footer.government}
        </SafeExternalLink>
        <Link href="/security-accessibility/">
          {t.nav.securityA11y} <ArrowRight size="1em" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
