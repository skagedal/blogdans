import type { Post } from "@/lib/posts";

export type YearGroup = {
  year: number;
  posts: Post[];
};

export function yearOf(post: Post): number {
  return post.date.getUTCFullYear();
}

/**
 * Groups posts by year, keeping the order they come in.
 */
export function groupByYear(posts: Post[]): YearGroup[] {
  const groups: YearGroup[] = [];
  for (const post of posts) {
    const year = yearOf(post);
    const last = groups[groups.length - 1];
    if (last && last.year === year) {
      last.posts.push(post);
    } else {
      groups.push({ year, posts: [post] });
    }
  }
  return groups;
}
