"use client";

import { useLanguage } from "@/i18n/LanguageContext";
import { tools } from "@/i18n/tools";
import authorities from "@/data/authorities.json";
import { SafeExternalLink } from "../SafeExternalLink";

export function AboutView() {
  const { locale, t } = useLanguage();
  return <article className="reading">
    <h1>{tools[locale].about}</h1>
    <p>{t.footer.lead}</p>
    {locale === "ne" ? <>
      <h2>स्रोत र समीक्षा</h2>
      <p>प्रत्येक प्रविष्टिमा मूल स्रोतको लिङ्क छ। सूचीमा रहेको अवस्थाले हालको कानुनी स्थितिको पुष्टि गर्दैन। समीक्षा मिति दिइएमा सो दिन लिङ्कमा उपलब्ध पाठसँग सारांश मिलाइएको हो। त्यसपछिका संशोधन छुट्न सक्छन्।</p>
      <p>त्रुटि भेटिएमा नीति पृष्ठमा रिपोर्ट तयार पारेर गाइड उपलब्ध गराउने व्यक्तिलाई पठाउन सक्नुहुन्छ।</p>
      <h2>सम्बन्धित निकायहरू</h2>
      <p>निकायका नाम र वेबसाइटहरू GovTech Nepal को स्थानीय सरकारी निर्देशिकाबाट लिइएका हुन्।</p>
    </> : <>
      <h2>Sources and review</h2>
      <p>Each entry links to a publisher. Status labels describe the catalog record. A review date means the summary was checked against the linked edition on that date. Later amendments may be missing.</p>
      <p>To flag an error, prepare a report on the policy page and share it with the person who provided this guide.</p>
      <h2>Public institutions</h2>
      <p>Institution names and websites come from a local snapshot of the GovTech Nepal government directory.</p>
    </>}
    {authorities.map(a => <SafeExternalLink key={a.id} href={a.website}>{a[locale]}</SafeExternalLink>)}
  </article>;
}
