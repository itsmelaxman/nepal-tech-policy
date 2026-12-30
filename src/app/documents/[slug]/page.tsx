import { connection } from "next/server";
import { notFound } from "next/navigation";
import catalog from "@/data/govtech-policies.json";
import { pageMetadata } from "@/lib/site";
import { DocumentReader } from "@/components/views/DocumentReader";
import { en } from "@/i18n/en";

export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_PAGES === "true"
    ? catalog.policies.map(({ slug }) => ({ slug }))
    : [];
}

type Props = { params: Promise<{ slug: string }> };

async function getPolicy({ params }: Props) {
  if (process.env.NEXT_PUBLIC_PAGES !== "true") await connection();
  const { slug } = await params;
  return catalog.policies.find(p => p.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const p = await getPolicy(props);
  const topic = catalog.topics.find(t => t.slug === p.topic);
  return pageMetadata(`documents/${p.slug}/`, p.titleEn,
    `${p.titleEn} — ${topic?.en ?? p.topic}. ${en.statuses[p.status] ?? p.status}. View the source and policy details for Nepal.`);
}

export default async function DocumentPage(props: Props) {
  const p = await getPolicy(props);
  return <DocumentReader en={p.titleEn} ne={p.titleNe} source={p.officialUrl}
    status={p.status} summaryEn={p.summaryEn} summaryNe={p.summaryNe} />;
}
