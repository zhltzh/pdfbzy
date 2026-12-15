import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "zh", "ko", "ja", "fr", "de"],
  defaultLocale: "en",
  // Always-prefixed routes ("/en/...", "/zh/...") — the only mode compatible
  // with `output: "export"` (as-needed needs request headers at build time).
  // The root "/" is a lightweight landing that redirects by browser language.
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
