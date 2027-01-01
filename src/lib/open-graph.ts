import type { Metadata } from "next";
import { getSite } from "@/lib/site";

const locales: Record<string, string> = {
  en: "en_US",
  sv: "sv_SE",
};

/** Maps a BCP 47 tag to the language_TERRITORY form that Open Graph uses. */
export function ogLocale(lang: string = "en"): string | undefined {
  return locales[lang] ?? (/^[a-z]{2}-[A-Z]{2}$/.test(lang) ? lang.replace("-", "_") : undefined);
}

export const ogImageSize = { width: 1200, height: 630 };

export function defaultOgImage() {
  return { url: "/og", ...ogImageSize, alt: getSite().name };
}

/**
 * Next.js replaces a parent's `openGraph` rather than merging it,
 * so every page that sets its own needs to spread this.
 */
export function baseOpenGraph() {
  return {
    siteName: getSite().name,
    locale: ogLocale(),
    images: [defaultOgImage()],
  } satisfies Metadata["openGraph"];
}
