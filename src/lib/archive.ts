import type { Post } from "@/lib/posts";

export const ARCHIVE_PAGE_SIZE = 20;

export type ArchivePage = {
  posts: Post[];
  /** The `from` date of the page with older posts, if there are any. */
  older?: string;
  /** The `from` date of the page with newer posts, if there are any. */
  newer?: string;
};

/** A post's date as YYYY-MM-DD, the form used in `?from=`. */
export function dayOf(post: Post): string {
  return post.date.toISOString().slice(0, 10);
}

/**
 * One page of the archive: the posts published on or before `from`, newest
 * first. A page holds `size` posts, plus any more from the same day as its
 * last one, so a day is never split between two pages.
 *
 * @param posts All posts, newest first
 * @param from A YYYY-MM-DD date, or undefined for the newest posts
 */
export function archivePage(
  posts: Post[],
  from: string | undefined,
  size = ARCHIVE_PAGE_SIZE
): ArchivePage {
  const start = from === undefined ? 0 : posts.findIndex((p) => dayOf(p) <= from);
  if (start === -1) {
    return { posts: [], newer: posts.length > 0 ? dayOf(posts[posts.length - 1]) : undefined };
  }

  let end = Math.min(start + size, posts.length);
  while (end < posts.length && dayOf(posts[end]) === dayOf(posts[end - 1])) {
    end++;
  }

  return {
    posts: posts.slice(start, end),
    older: end < posts.length ? dayOf(posts[end]) : undefined,
    newer: start > 0 ? dayOf(posts[Math.max(0, start - size)]) : undefined,
  };
}

/** Parses `?from=`, accepting only a valid YYYY-MM-DD date. */
export function parseFrom(value: string | string[] | undefined): string | undefined {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return undefined;
  }
  return Number.isNaN(Date.parse(value)) ? undefined : value;
}
