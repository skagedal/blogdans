"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { format } from "date-fns";
import type MiniSearch from "minisearch";
import { createSearch, searchPosts, type SearchDocument } from "@/lib/search";
import { Anchor, Paragraph } from "@/components/ui/typography";

let indexPromise: Promise<MiniSearch<SearchDocument>> | undefined;

/* Fetched on first use and kept for the rest of the visit. */
function loadIndex(): Promise<MiniSearch<SearchDocument>> {
  indexPromise ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(`search index: ${response.status}`);
      return response.json() as Promise<SearchDocument[]>;
    })
    .then(createSearch)
    .catch((error) => {
      indexPromise = undefined;
      throw error;
    });
  return indexPromise;
}

export function SearchResults() {
  const router = useRouter();
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("q") ?? "");
  const [index, setIndex] = useState<MiniSearch<SearchDocument>>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    loadIndex().then(setIndex, () => setFailed(true));
  }, []);

  const hits = useMemo(() => (index ? searchPosts(index, query) : []), [index, query]);

  function onChange(value: string) {
    setQuery(value);
    const url = value.trim() ? `/search?q=${encodeURIComponent(value)}` : "/search";
    router.replace(url, { scroll: false });
  }

  return (
    <div>
      <input
        type="search"
        name="q"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search posts"
        aria-label="Search posts"
        autoFocus
        className="w-full rounded-md border px-3 py-2 text-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <div className="mt-6" aria-live="polite">
        {failed && <Paragraph>The search index could not be loaded.</Paragraph>}
        {!failed && query.trim() !== "" && index && hits.length === 0 && (
          <Paragraph>No posts match “{query}”.</Paragraph>
        )}
        <ol className="space-y-6">
          {hits.map((hit) => (
            <li key={hit.slug}>
              <Anchor href={`/posts/${hit.slug}`} className="text-xl font-semibold">
                {hit.title}
              </Anchor>
              <div className="text-sm text-gray-600">
                <time dateTime={hit.date}>{format(new Date(hit.date), "MMMM d, yyyy")}</time>
              </div>
              {hit.summary && <Paragraph className="mt-1">{hit.summary}</Paragraph>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
