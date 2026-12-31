import { Bookmark, BookmarkCheck } from "lucide-react";
import { tools } from "@/i18n/tools";
import { useLanguage } from "@/i18n/LanguageContext";

export function SaveButton({ active, toggle, title }: { active: boolean; toggle: () => void; title: string }) {
  const { locale } = useLanguage();
  const Icon = active ? BookmarkCheck : Bookmark;
  return (
    <button className="btn policy-action" aria-pressed={active} onClick={toggle}>
      <Icon size={16} aria-hidden="true" />
      {active ? tools[locale].saved : tools[locale].save}
      <span className="sr-only"> {title}</span>
    </button>
  );
}
