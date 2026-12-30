"use client";

import Link from "next/link";
import { FileQuestion, House, RefreshCw, TriangleAlert } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import styles from "./ErrorView.module.css";

type ErrorViewProps = { kind: "missing" } | { kind: "failed"; retry: () => void };

export function ErrorView(props: ErrorViewProps) {
  const { t: { errors } } = useLanguage();
  const missing = props.kind === "missing";
  const Icon = missing ? FileQuestion : TriangleAlert;

  return (
    <section className={styles.container} aria-labelledby="error-title">
      <Icon size={44} aria-hidden="true" />
      <h1 id="error-title">
        {missing ? `404 · ${errors.missingTitle}` : errors.failedTitle}
      </h1>
      <p>{missing ? errors.missingDetail : errors.failedDetail}</p>
      <div className={styles.actions}>
        {props.kind === "failed" && (
          <button type="button" className="btn btn-blue" onClick={props.retry}>
            <RefreshCw size={18} aria-hidden="true" /> {errors.retry}
          </button>
        )}
        <Link href="/" className={`btn ${missing ? "btn-blue" : "btn-soft"}`}>
          <House size={18} aria-hidden="true" /> {errors.home}
        </Link>
      </div>
    </section>
  );
}
