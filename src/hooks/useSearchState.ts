import { useEffect, useRef, useState } from "react";
import { topicBySlug } from "@/lib/catalog";
import { usePolicyFilter } from "@/components/PolicyFilterContext";
import { sanitizeSearchQuery } from "@/lib/security";

export function useSearchState() {
  const { selectedTopic, setSelectedTopic } = usePolicyFilter();
  const [query, setQuery] = useState("");
  const [statusGroup, setStatusGroup] = useState("all");
  const [page, setPage] = useState(1);
  const previousTopic = useRef(selectedTopic);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const restore = () => {
      const params = new URLSearchParams(location.hash.startsWith("#filters?") ? location.hash.slice(9) : location.search);
      const topic = params.get("topic") ?? "";
      const status = params.get("status") ?? "";
      if (topicBySlug.has(topic)) {
        previousTopic.current = topic;
        setSelectedTopic(topic);
      }
      setQuery(sanitizeSearchQuery(params.get("q") ?? ""));
      setStatusGroup(["now","old","new"].includes(status) ? status : "all");
      setPage(Math.max(1, Math.min(100, parseInt(params.get("page") ?? "") || 1)));
      setReady(true);
    };
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [setSelectedTopic]);
  useEffect(() => {
    if (!ready) return;
    if (previousTopic.current !== selectedTopic) {
      previousTopic.current = selectedTopic;
      if (page !== 1) { setPage(1); return; }
    }
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (selectedTopic !== "all") params.set("topic", selectedTopic);
    if (statusGroup !== "all") params.set("status", statusGroup);
    if (page > 1) params.set("page", String(page));
    const hash = params.size ? "#filters?" + params : "";
    if (hash !== location.hash && (hash || location.hash.startsWith("#filters?"))) {
      history.replaceState(history.state, "", location.pathname + hash);
    }
  }, [ready, query, selectedTopic, statusGroup, page]);
  return { selectedTopic, setSelectedTopic, query, setQuery, statusGroup, setStatusGroup, page, setPage };
}
