import { getSite } from "@/lib/site";
import { baseOpenGraph, defaultOgImage } from "@/lib/open-graph";
import "./globals.css";
import type { Metadata } from "next";
import { Body } from "@/components/body";

const site = getSite();

/* -- global <head> metadata --------------------------------------------- */
export const metadata: Metadata = {
  title: {
    default: site.name,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  authors: [{ name: "Simon Kågedal", url: "https://skagedal.tech" }],
  metadataBase: new URL(site.url),
  openGraph: {
    ...baseOpenGraph(),
    type: "website",
    title: site.name,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: [defaultOgImage()],
  },
  alternates: {
    types: {
      "application/rss+xml": [{ url: "/feed.xml", title: site.name }],
    },
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <Body>
        {children}
      </Body>
    </html>
  );
}
