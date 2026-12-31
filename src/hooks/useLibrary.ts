"use client";

import { useEffect, useState } from "react";
import { safeGetStorage, safeSetStorage } from "@/lib/security";
import { bySlug } from "@/lib/catalog";

type Collection = "saved" | "recent";
function read(key: Collection): string[] {
  try {
    const list = JSON.parse(safeGetStorage("ntp-" + key) ?? "[]");
    return Array.isArray(list) ? list.filter(id => bySlug.has(id)) : [];
  } catch { return []; }
}
function write(key: Collection, ids: string[]) {
  safeSetStorage("ntp-" + key, JSON.stringify(ids));
  window.dispatchEvent(new Event("library-change"));
}

export function useLibrary(slug?: string) {
  const [saved, setSaved] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    if (slug) write("recent", [slug, ...read("recent").filter(id => id !== slug)].slice(0, 20));
    const sync = () => { setSaved(read("saved")); setRecent(read("recent")); };
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("library-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("library-change", sync);
    };
  }, [slug]);
  function toggle(id: string) {
    const list = read("saved");
    const remove = list.includes(id);
    write("saved", remove ? list.filter(s => s !== id) : [id, ...list]);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      void navigator.serviceWorker.ready.then(reg => reg.active?.postMessage({ id, remove }));
    }
  }
  return { saved, recent, toggle, clear: () => write("recent", []) };
}
