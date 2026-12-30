import { findDocument } from "@/lib/document-catalog";

const limit = 32 * 1024 * 1024;

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const policy = findDocument((await params).slug);
  if (!policy) return new Response(null, { status: 404 });

  // Only fetch catalog entries. Never follow a redirect to an unreviewed URL.
  const url = new URL(policy.officialUrl);
  url.protocol = "https:";
  const unavailable = () => new Response("PDF unavailable. Open the original source.", { status: 502 });
  try {
    const response = await fetch(url, {
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(20000)]),
    });
    if (!response.ok || !response.body || Number(response.headers.get("content-length")) > limit) {
      await response.body?.cancel();
      return unavailable();
    }
    const chunks: Uint8Array<ArrayBuffer>[] = [];
    let size = 0;
    const reader = response.body.getReader();
    while (true) {
      const { done, value: chunk } = await reader.read();
      if (done) break;
      size += chunk.length;
      if (size > limit) {
        await reader.cancel();
        return unavailable();
      }
      chunks.push(chunk);
    }
    const pdf = new Blob(chunks, { type: "application/pdf" });
    if (await pdf.slice(0, 5).text() !== "%PDF-") return unavailable();
    return new Response(pdf, {
      headers: {
        "Content-Disposition": `inline; filename="${policy.slug}.pdf"`,
        "X-Robots-Tag": "noindex",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return unavailable();
  }
}
