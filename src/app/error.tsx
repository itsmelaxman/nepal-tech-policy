"use client";

import { ErrorView } from "@/components/views/ErrorView";

export default function PageError({ reset }: { reset: () => void }) {
  return <ErrorView kind="failed" retry={reset} />;
}
