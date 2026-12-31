import { GuideSelect } from "../GuideSelect";
import { useState } from "react";
import { Columns2 } from "lucide-react";
import { bySlug, policies, titleOf, sourceName, type Policy } from "@/lib/catalog";
import { tools } from "@/i18n/tools";
import { useLanguage } from "@/i18n/LanguageContext";

export function Compare({ policy }: { policy: Policy }) {
  const { locale, t } = useLanguage();
  const text = tools[locale];
  const [selection, setSelection] = useState("");
  const other = bySlug.get(selection);
  return (
    <details className="policy-row-card">
      <summary><Columns2 size={16}/> {text.compare}</summary>
      <GuideSelect instanceId="policy-comparison" aria-label={text.choose} placeholder={text.choose}
        options={policies.filter(p => p.slug !== policy.slug).map(p => ({ value: p.slug, label: titleOf(p, locale) }))}
        value={other ? { value: other.slug, label: titleOf(other, locale) } : null}
        isClearable onChange={option => setSelection(option?.value ?? "")} />

      {other && <div className="comparison">{[policy, other].map(p =>
        <section key={p.slug}>
          <h3>{titleOf(p, locale)}</h3>
          <dl>
            <dt>{text.status}</dt><dd>{t.statuses[p.status]}</dd>
            <dt>{text.type}</dt><dd>{locale === "ne" ? p.kindNe : p.kindEn}</dd>
            <dt>{text.year}</dt><dd>{p.yearBS || "—"} BS</dd>
            <dt>{text.source}</dt><dd>{sourceName(p, locale)}</dd>
          </dl>
        </section>)}</div>}
    </details>
  );
}
