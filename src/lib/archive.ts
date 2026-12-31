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

export type ArchiveMonth = {
  year: number;
  /** 1-12. */
  month: number;
  count: number;
  /** `?from=` value that lands the paged archive on this month, if it has posts. */
  from?: string;
};

export type ArchiveYear = {
  year: number;
  /** All twelve months in display order: the Oct–Dec row first, Jan–Mar last. */
  months: ArchiveMonth[];
  hasPosts: boolean;
};

/**
 * Month numbers in the order a year block shows them: the newest quarter on
 * top, the oldest at the bottom, each row running Jan→Dec left to right.
 *
 *     Oct Nov Dec
 *     Jul Aug Sep
 *     Apr May Jun
 *     Jan Feb Mar
 */
const MONTH_DISPLAY_ORDER = [10, 11, 12, 7, 8, 9, 4, 5, 6, 1, 2, 3];

/**
 * The archive as a calendar: one entry per year from the first post's year
 * through the current year, newest first, each with its twelve months in
 * display order. A month that has posts carries a `from` that jumps into the
 * paged archive at that month's newest post.
 *
 * @param posts All posts, newest first
 * @param now The date whose year is the latest shown (defaults to today)
 */
export function archiveCalendar(posts: Post[], now: Date = new Date()): ArchiveYear[] {
  const counts = new Map<string, number>();
  const newestDay = new Map<string, string>();
  let firstYear = now.getUTCFullYear();

  for (const p of posts) {
    const year = p.date.getUTCFullYear();
    const key = `${year}-${p.date.getUTCMonth() + 1}`;
    counts.set(key, (counts.get(key) ?? 0) + 1);
    // posts arrive newest first, so the first day seen for a month is its newest
    if (!newestDay.has(key)) newestDay.set(key, dayOf(p));
    if (year < firstYear) firstYear = year;
  }

  const years: ArchiveYear[] = [];
  for (let year = now.getUTCFullYear(); year >= firstYear; year--) {
    let hasPosts = false;
    const months = MONTH_DISPLAY_ORDER.map((month) => {
      const key = `${year}-${month}`;
      const count = counts.get(key) ?? 0;
      if (count > 0) hasPosts = true;
      return { year, month, count, from: count > 0 ? newestDay.get(key) : undefined };
    });
    years.push({ year, months, hasPosts });
  }
  return years;
}
