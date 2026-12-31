"use client";

import { Accessibility, X } from "lucide-react";
import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { useAccessibility } from "./AccessibilityContext";
import { useLanguage } from "@/i18n/LanguageContext";

export function FloatingAccessibilityModal({ open, setOpen }: {
  open: boolean;
  setOpen: (open: boolean) => void;
}) {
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
    const trigger = document.activeElement;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [open, setOpen]);

  const handleClose = () => {
    setOpen(false);
  };

  const hasCustomSettings =
    textSize !== "normal" || highContrast || wideSpacing || reducedMotion;

  return (
    <>
      <button
        type="button"
        className="a11y-fab"
        aria-label={t.a11y.floatingLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Accessibility size={26} aria-hidden="true" />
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
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Accessibility Controls positioned at the bottom of the modal */}
            <div className="a11y-controls-panel" aria-label={t.a11y.controlsHeading}>
              <div>
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-blue)", marginBottom: "0.5rem" }}>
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
                <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--color-blue)", marginBottom: "0.5rem" }}>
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
