"use client";

import { useLanguage } from "@/i18n/LanguageContext";

export function SecurityView() {
  const { t } = useLanguage();

  return (
    <div>
      <div className="gpt-hero" style={{ textAlign: "left", marginInline: 0 }}>
        <h1>{t.securityPage.title}</h1>
        <p>{t.securityPage.subtitle}</p>
      </div>

      <section aria-label={t.securityPage.secHeading} style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem", color: "var(--color-blue)" }}>
          {t.securityPage.secHeading}
        </h2>
        <div className="policy-list">
          {t.securityPage.secItems.map((item, idx) => (
            <div key={idx} className="policy-row-card">
              <strong style={{ fontSize: "1rem" }}>{item.title}</strong>
              <p className="policy-summary">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-label={t.securityPage.a11yHeading}>
        <h2 style={{ fontSize: "1.2rem", marginBottom: "0.85rem", color: "var(--color-blue)" }}>
          {t.securityPage.a11yHeading}
        </h2>
        <div className="policy-list">
          {t.securityPage.a11yItems.map((item, idx) => (
            <div key={idx} className="policy-row-card">
              <strong style={{ fontSize: "1rem" }}>{item.title}</strong>
              <p className="policy-summary">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
