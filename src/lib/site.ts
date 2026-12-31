import type { Metadata } from "next";
import { headers } from "next/headers";

export async function siteRoot() {
  let origin = process.env.SITE_URL;
  if (!origin) {
    const request = await headers();
    const host = request.get("host") || "localhost:3000";
    const local = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
    origin = `${local ? "http" : "https"}://${host}`;
  }
  const base = process.env.NODE_ENV === "production" ? process.env.NEXT_PUBLIC_BASE_PATH ?? "" : "";
  return new URL(base + "/", origin).href;
}

export async function pageMetadata(path: string, title: string, description: string): Promise<Metadata> {
  const root = await siteRoot();
  const url = root + path;
  const defaultImage = root + "cards/default.png";
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Nepal Tech Policy Guide",
      title,
      description,
      url,
      images: [{ url: defaultImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [defaultImage],
    },
  };
}
