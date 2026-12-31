import { useLanguage } from "@/i18n/LanguageContext";
import { sourceName, type Policy } from "@/lib/catalog";
import { tools } from "@/i18n/tools";
import { reviewFor } from "@/lib/reviews";

export function PolicyFacts({ policy: p }: { policy: Policy }) {
  const { locale, t } = useLanguage();
  const text = tools[locale];
  const review = reviewFor(p.slug, locale);
  const note = locale === "ne" ? p.summaryNe : p.summaryEn;
  const [kind, issuer] = (locale === "ne" ? p.kindNe : p.kindEn).split(" · ");
  return (
    <section className="policy-row-card">
      <div className="policy-meta-line">
        <span className="tag-quiet tag-blue">{t.statuses[p.status]}</span>
        <span>{kind}</span>
        {p.yearBS && <span>{p.yearBS} BS {p.yearAD && `(${p.yearAD})`}</span>}
      </div>
      {issuer && <p>{issuer}</p>}
      <p><strong>{text.source}</strong> · {sourceName(p, locale)}</p>
      {review ? <>
        {(["overview","audience","provisions","history"] as const).map(key =>
          review[key] && <div key={key}><h2>{text[key]}</h2><p>{review[key]}</p></div>)}
        <small>{text.checked} · {review.checked} · {locale === "ne" ? "पृष्ठ" : "p."} {review.page}</small>
      </> : <>
        {p.dateText && <p>{t.common.date} · {p.dateText}</p>}
        {note && <p>{text.catalog} · {note}</p>}
        <p className="policy-alt">{text.review}. {text.noSummary}</p>
      </>}
    </section>
  );
}
