"use client";

import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useAccessibility } from "./AccessibilityContext";
import { useLanguage } from "@/i18n/LanguageContext";

export function FloatingAccessibilityModal() {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const {
    textSize,
    highContrast,
    wideSpacing,
    reducedMotion,
    setTextSize,
    toggleHighContrast,
    toggleWideSpacing,
    toggleReducedMotion,
    resetAll,
  } = useAccessibility();

  const { t } = useLanguage();

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const hasCustomSettings =
    textSize !== "normal" || highContrast || wideSpacing || reducedMotion;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="a11y-fab"
        aria-label={t.a11y.floatingLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="4.5" r="1.8" />
          <path d="M5 8.5h14" />
          <path d="M12 8.5v5.5" />
          <path d="M9 20l3-6 3 6" />
        </svg>
      </button>

      {open && (
        <div
          className="a11y-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <div
            className="a11y-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-modal-title"
            aria-describedby="a11y-modal-desc"
          >
            <div className="a11y-modal-header">
              <div>
                <h2 id="a11y-modal-title" style={{ fontSize: "1.25rem", marginBottom: "0.35rem" }}>
                  {t.a11y.modalTitle}
                </h2>
                <p id="a11y-modal-desc" className="muted" style={{ margin: 0, fontSize: "0.88rem" }}>
                  {t.a11y.modalDescription}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="a11y-close-btn"
                aria-label={t.a11y.closeModal}
                onClick={handleClose}
              >
                ✕
              </button>
            </div>

            {/* Accessibility Controls positioned at the bottom of the modal */}
            <div className="a11y-controls-panel" aria-label={t.a11y.controlsHeading}>
              <div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#003893", marginBottom: "0.5rem" }}>
                  {t.a11y.textSizeLabel}
                </p>
                <div className="a11y-option-grid" role="group" aria-label={t.a11y.textSizeLabel}>
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={textSize === "normal"}
                    onClick={() => {
                      setTextSize("normal");
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.sizeNormal}
                  </button>
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={textSize === "large"}
                    onClick={() => {
                      setTextSize("large");
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.sizeLarge}
                  </button>
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={textSize === "xlarge"}
                    onClick={() => {
                      setTextSize("xlarge");
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.sizeXLarge}
                  </button>
                </div>
              </div>

              <div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "#003893", marginBottom: "0.5rem" }}>
                  {t.a11y.displayModesLabel}
                </p>
                <div className="a11y-toggle-grid">
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={highContrast}
                    onClick={() => {
                      toggleHighContrast();
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.highContrast}
                  </button>
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={wideSpacing}
                    onClick={() => {
                      toggleWideSpacing();
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.clearSpacing}
                  </button>
                  <button
                    type="button"
                    className="a11y-opt-btn"
                    aria-pressed={reducedMotion}
                    onClick={() => {
                      toggleReducedMotion();
                      toast.success(t.toasts.a11yUpdated);
                    }}
                  >
                    {t.a11y.reduceMotion}
                  </button>
                </div>
              </div>

              {hasCustomSettings && (
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: "100%" }}
                  onClick={() => {
                    resetAll();
                    toast.success(t.toasts.a11yReset);
                  }}
                >
                  {t.a11y.resetAll}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
