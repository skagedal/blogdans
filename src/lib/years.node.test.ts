import { expect, test } from "vitest";
import type { Post } from "@/lib/posts";
import { groupByYear } from "@/lib/years";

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

test("groups posts by year, newest first as given", () => {
  const groups = groupByYear([
    post("2026-05-01-a"),
    post("2026-01-02-b"),
    post("2025-12-31-c"),
    post("2023-06-01-d"),
  ]);
  expect(groups.map((g) => [g.year, g.posts.map((p) => p.slug)])).toEqual([
    [2026, ["2026-05-01-a", "2026-01-02-b"]],
    [2025, ["2025-12-31-c"]],
    [2023, ["2023-06-01-d"]],
  ]);
});

test("an empty list gives no groups", () => {
  expect(groupByYear([])).toEqual([]);
});
