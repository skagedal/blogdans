import { expect, test } from "vitest";
import type { Post } from "@/lib/posts";
import { archiveCalendar, archivePage, parseFrom } from "@/lib/archive";

function post(slug: string): Post {
  return {
    slug,
    title: slug,
    date: new Date(slug.slice(0, 10)),
    draft: false,
    summary: "",
    format: "md",
  };
}

/* Newest first, as getAllPosts returns them. Two posts share 2024-03-01. */
const posts = [
  post("2026-05-01-a"),
  post("2025-12-31-b"),
  post("2024-03-01-c"),
  post("2024-03-01-d"),
  post("2023-06-01-e"),
  post("2020-01-01-f"),
];

const slugs = (p: { posts: Post[] }) => p.posts.map((x) => x.slug);

test("the first page starts with the newest post", () => {
  const page = archivePage(posts, undefined, 2);
  expect(slugs(page)).toEqual(["2026-05-01-a", "2025-12-31-b"]);
  expect(page.older).toBe("2024-03-01");
  expect(page.newer).toBeUndefined();
});

test("a page starts at the newest post on or before from", () => {
  const page = archivePage(posts, "2025-01-01", 2);
  expect(slugs(page)[0]).toBe("2024-03-01-c");
  expect(page.newer).toBe("2026-05-01");
});

test("a page does not split a day, so it may hold more than size posts", () => {
  const page = archivePage(posts, "2025-12-31", 2);
  expect(slugs(page)).toEqual(["2025-12-31-b", "2024-03-01-c", "2024-03-01-d"]);
  expect(page.older).toBe("2023-06-01");
});

test("the last page has no older link", () => {
  const page = archivePage(posts, "2023-06-01", 2);
  expect(slugs(page)).toEqual(["2023-06-01-e", "2020-01-01-f"]);
  expect(page.older).toBeUndefined();
  expect(page.newer).toBe("2024-03-01");
});

test("a date before every post gives an empty page that links back", () => {
  const page = archivePage(posts, "2019-01-01", 2);
  expect(page.posts).toEqual([]);
  expect(page.newer).toBe("2020-01-01");
});

test("parseFrom accepts only YYYY-MM-DD", () => {
  expect(parseFrom("2025-06-22")).toBe("2025-06-22");
  expect(parseFrom("2025-6-22")).toBeUndefined();
  expect(parseFrom("yesterday")).toBeUndefined();
  expect(parseFrom(["2025-06-22"])).toBeUndefined();
  expect(parseFrom(undefined)).toBeUndefined();
});

const cal = archiveCalendar(posts, new Date("2026-06-15"));

test("the calendar runs from the first post's year through now, newest first", () => {
  expect(cal.map((y) => y.year)).toEqual([2026, 2025, 2024, 2023, 2022, 2021, 2020]);
});

test("each year shows twelve months, newest quarter on top", () => {
  const y = cal[0];
  expect(y.months.map((m) => m.month)).toEqual([10, 11, 12, 7, 8, 9, 4, 5, 6, 1, 2, 3]);
});

test("a month with posts links to that month's newest post; others are empty", () => {
  const march2024 = cal.find((y) => y.year === 2024)!.months.find((m) => m.month === 3)!;
  expect(march2024.count).toBe(2);
  expect(march2024.from).toBe("2024-03-01");

  const april2024 = cal.find((y) => y.year === 2024)!.months.find((m) => m.month === 4)!;
  expect(april2024.count).toBe(0);
  expect(april2024.from).toBeUndefined();
});

test("years with no posts still appear, marked empty", () => {
  const y2022 = cal.find((y) => y.year === 2022)!;
  expect(y2022.hasPosts).toBe(false);
  expect(y2022.months.every((m) => m.count === 0)).toBe(true);
  expect(cal.find((y) => y.year === 2024)!.hasPosts).toBe(true);
});
