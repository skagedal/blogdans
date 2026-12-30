import MiniSearch, { type Options } from "minisearch";

/** One post in the search index, as served by /search-index.json. */
export type SearchDocument = {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  tags: string;
  text: string;
};

export type SearchHit = Pick<SearchDocument, "slug" | "title" | "date" | "summary">;

const options: Options<SearchDocument> = {
  idField: "slug",
  fields: ["title", "summary", "tags", "text"],
  storeFields: ["slug", "title", "date", "summary"],
  searchOptions: {
    boost: { title: 3, summary: 2, tags: 2 },
    prefix: true,
    /* Typos only in longer words; on short ones they match too much. */
    fuzzy: (term) => (term.length > 5 ? 0.2 : false),
    combineWith: "AND",
  },
};

export function createSearch(documents: SearchDocument[]): MiniSearch<SearchDocument> {
  const search = new MiniSearch<SearchDocument>(options);
  search.addAll(documents);
  return search;
}

export function searchPosts(search: MiniSearch<SearchDocument>, query: string): SearchHit[] {
  if (query.trim() === "") return [];
  return search.search(query).map((result) => ({
    slug: result.slug,
    title: result.title,
    date: result.date,
    summary: result.summary,
  }));
}

/** Plain text from rendered HTML, for indexing. */
export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}
