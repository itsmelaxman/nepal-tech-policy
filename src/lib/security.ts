/**
 * Security utilities for static client-side processing.
 * All external URLs and user inputs must pass through these helpers.
 */

const ALLOWED_URL_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);
const MAX_SEARCH_LENGTH = 120;

/**
 * Validates and sanitizes an external URL.
 * Rejects dangerous protocols such as javascript:, data:, vbscript:, file:.
 * Returns null if invalid or unsafe.
 */
export function sanitizeUrl(rawUrl: string | null | undefined): string | null {
  if (!rawUrl || typeof rawUrl !== "string") {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 2048) {
    return null;
  }

  // Handle mailto: and tel: explicitly
  if (
    trimmed.toLowerCase().startsWith("mailto:") ||
    trimmed.toLowerCase().startsWith("tel:")
  ) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_URL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Sanitizes a user search query to prevent ReDoS, control-character injection,
 * or excessive memory usage.
 */
export function sanitizeSearchQuery(rawQuery: string): string {
  if (typeof rawQuery !== "string") {
    return "";
  }
  // Strip ASCII control characters and normalize whitespace
  return rawQuery
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .slice(0, MAX_SEARCH_LENGTH)
    .trim();
}

/**
 * Safely reads a JSON preference from localStorage without throwing
 * in restricted/private browsing contexts or on malformed values.
 */
export function safeGetStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * Safely writes a preference to localStorage.
 */
export function safeSetStorage(key: string, value: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota or privacy-mode errors cleanly
  }
}

/**
 * Copies plain text to clipboard safely without execCommand fallbacks.
 */
export async function safeCopyText(text: string): Promise<boolean> {
  if (typeof navigator === "undefined" || !navigator.clipboard) {
    return false;
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
