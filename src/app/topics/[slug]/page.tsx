import { notFound } from "next/navigation";
import { TopicView } from "@/components/views/TopicView";
import { topicBySlug } from "@/lib/catalog";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({params}: Props) {
  const topic = topicBySlug.get((await params).slug) ?? notFound();
  return pageMetadata(`topics/${topic.slug}/`, topic.en, `Browse ${topic.count} policies in Nepal on ${topic.en}. ${topic.ne}`);
}
export default async function Topic({params}: Props) {
  const { slug } = await params;
  if (!topicBySlug.has(slug)) notFound();
  return <TopicView slug={slug} />;
}
