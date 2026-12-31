import { useState } from "react";
import { Flag } from "lucide-react";
import toast from "react-hot-toast";
import { safeCopyText } from "@/lib/security";
import { tools } from "@/i18n/tools";
import { useLanguage } from "@/i18n/LanguageContext";

export function Report({ source }: { source: string }) {
  const { locale, t } = useLanguage();
  const text = tools[locale];
  const [note, setNote] = useState("");
  async function copy() {
    if (await safeCopyText([location.href, source, note].join("\n"))) toast.success(text.reportCopied);
    else toast.error(t.toasts.copyFailed);
  }
  return (
    <details className="policy-row-card no-print">
      <summary><Flag size={16}/> {text.report}</summary>
      <label>{text.note}
        <textarea rows={3} maxLength={1500} value={note} onChange={event => setNote(event.target.value)} />
      </label>
      <p>{text.send}</p>
      <button className="btn btn-blue" disabled={!note.trim()} onClick={copy}>{text.draft}</button>
    </details>
  );
}
