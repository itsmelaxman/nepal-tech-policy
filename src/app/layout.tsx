import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mukta, Poppins } from "next/font/google";
import "./globals.css";
import { AccessibilityProvider } from "@/components/AccessibilityContext";
import { AppToaster } from "@/components/AppToaster";
import { FloatingAccessibilityModal } from "@/components/FloatingAccessibilityModal";
import { PolicyFilterProvider } from "@/components/PolicyFilterContext";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { AppShell } from "@/components/AppShell";
import { SkipLink } from "@/components/SkipLink";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const mukta = Mukta({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-mukta",
});

export const metadata: Metadata = {
  title: {
    default: "Nepal Tech Policy Guide | Acts, Policies & Laws",
    template: "%s | Nepal Tech Policy Guide",
  },
  description:
    "Independent, accessible, security-hardened guide to Nepal's 309 technology policies, cyber laws, digital payment rules, and governance frameworks.",
  referrer: "no-referrer",
};

const isDev = process.env.NODE_ENV !== "production";

const CSP_POLICY = [
  "default-src 'self'",
  isDev ? "script-src 'self' 'unsafe-inline' 'unsafe-eval'" : "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  isDev ? "connect-src 'self' ws: wss:" : "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${mukta.variable}`}
      data-text-size="normal"
      data-contrast="standard"
      data-spacing="normal"
      data-motion="normal"
    >
      <head>
        <meta httpEquiv="Content-Security-Policy" content={CSP_POLICY} />
        <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
        <meta name="referrer" content="no-referrer" />
      </head>
      <body>
        <LanguageProvider>
          <AccessibilityProvider>
            <PolicyFilterProvider>
              <SkipLink />
              <AppShell>{children}</AppShell>
              <FloatingAccessibilityModal />
              <AppToaster />
            </PolicyFilterProvider>
          </AccessibilityProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
