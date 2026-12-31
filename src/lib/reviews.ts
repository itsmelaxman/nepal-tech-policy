import commitments from "@/data/commitments.json";
import agenda from "@/data/agenda.json";
import reviews from "@/data/reviews.json";
import type { Locale } from "@/i18n/types";

const plans = new Map(Object.entries(commitments));
const items = new Map(Object.entries(agenda.items));
const records = new Map(Object.entries(reviews));

interface Review {
  checked: string;
  page: number;
  overview: string;
  audience?: string;
  provisions?: string;
  history?: string;
}

export function reviewFor(slug: string, locale: Locale): Review | undefined {
  const plan = plans.get(slug);
  if (plan) return { page: plan.page, overview: plan[locale], checked: plan.checked };
  const record = records.get(slug);
  if (record) return { checked: record.checked, page: 1, ...record[locale] };
  const id = slug === "hundred-governance-reform-items" ? "0" : slug.match(/^item-(\d+)-/)?.[1];
  const item = id && items.get(id);
  if (!item) return;
  return {
    checked: agenda.checked,
    page: Number(item[0]),
    overview: String(item[locale === "ne" ? 2 : 1]),
    history: locale === "ne"
      ? "मन्त्रिपरिषद्बाट २०८२ चैत १३ मा स्वीकृत कार्यसूची। कार्यान्वयनको पुष्टि गरिएको छैन।"
      : "Cabinet agenda approved on 13 Chaitra 2082 BS. Implementation has not been verified.",
  };
}
