import { expect, test } from "vitest";
import { createSearch, htmlToText, searchPosts, type SearchDocument } from "@/lib/search";

const documents: SearchDocument[] = [
  {
    slug: "2025-11-29-npm-built-dependencies",
    title: "Lifecycle script permissions in pnpm",
    date: "2025-12-06",
    summary: "Ignored build scripts warnings",
    tags: "",
    text: "pnpm asks before running postinstall scripts.",
  },
  {
    slug: "2006-08-14-man-kan-fraga-sig-varfor",
    title: "Man kan fråga sig varför.",
    date: "2006-08-14",
    summary: "",
    tags: "",
    text: "Här är min nya blogg om allt möjligt.",
  },
];

const search = createSearch(documents);
const slugs = (q: string) => searchPosts(search, q).map((h) => h.slug);

test("finds a post by a word in its text", () => {
  expect(slugs("postinstall")).toEqual(["2025-11-29-npm-built-dependencies"]);
});

test("matches prefixes, so results come while typing", () => {
  expect(slugs("lifecyc")).toEqual(["2025-11-29-npm-built-dependencies"]);
});

test("handles Swedish letters", () => {
  expect(slugs("möjligt")).toEqual(["2006-08-14-man-kan-fraga-sig-varfor"]);
});

test("all words must match", () => {
  expect(slugs("pnpm blogg")).toEqual([]);
});

test("an empty query finds nothing", () => {
  expect(slugs("  ")).toEqual([]);
});

test("htmlToText strips tags and decodes entities", () => {
  expect(htmlToText("<p>A &amp; B</p>\n<pre><code>x &lt; y</code></pre>")).toBe("A & B x < y");
});
