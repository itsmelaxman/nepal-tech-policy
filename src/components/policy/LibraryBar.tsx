import Link from "next/link";
import { Bookmark, History, CalendarDays, Share2, LayoutGrid } from "lucide-react";
import toast from "react-hot-toast";
import { safeCopyText } from "@/lib/security";
import { tools } from "@/i18n/tools";
import { useLanguage } from "@/i18n/LanguageContext";

export type View = "all" | "saved" | "recent" | "timeline";
interface Props {
  view: View;
  change: (view: View) => void;
  saved: number;
  recent: number;
  clear: () => void;
  filtered: boolean;
}
export function LibraryBar({ view, change, saved, recent, clear, filtered }: Props) {
  const { locale, t } = useLanguage();
  const text = tools[locale];
  async function share() {
    if (await safeCopyText(location.href)) toast.success(text.copied);
    else toast.error(t.toasts.copyFailed);
  }
  return (
    <div className="tools-row library-bar">
      {([["saved", Bookmark, saved], ["recent", History, recent], ["timeline", CalendarDays, null]] as const)
        .map(([key, Icon, count]) => (
          <button key={key} className="btn btn-soft" aria-pressed={view === key}
            onClick={() => change(view === key ? "all" : key)}>
            <Icon size={16} aria-hidden="true"/>{text[key]} {count}
          </button>
        ))}
      <Link className="btn btn-soft" href="/topics/"><LayoutGrid size={16}/>{text.topics}</Link>
      {view === "recent" && recent > 0 && <button className="btn btn-soft" onClick={clear}>{text.clear}</button>}
      {filtered && view === "all" && <button className="btn btn-soft" onClick={share}><Share2 size={16}/>{text.share}</button>}
    </div>
  );
}
