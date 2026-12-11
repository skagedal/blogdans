import { format } from "date-fns";
import type { Post } from "@/lib/posts";
import { groupByYear } from "@/lib/years";
import { Anchor, Paragraph } from "@/components/ui/typography";

type HeadingTag = "h2" | "h3" | "h4";

function PostEntry({ post, heading: Heading }: { post: Post; heading: HeadingTag }) {
  return (
    <article>
      <Heading className="text-2xl font-semibold tracking-tight">
        <Anchor href={`/posts/${post.slug}`}>{post.title}</Anchor>
        {post.draft && (
          <span className="ml-2 text-sm font-normal text-gray-500 border border-gray-400 px-2 py-0.5 rounded">
            Draft
          </span>
        )}
      </Heading>
      <time
        className="text-sm text-gray-600 m-0"
        dateTime={post.date.toISOString()}
      >
        {format(new Date(post.date), "MMMM d, yyyy")}
      </time>
      {post.summary && <Paragraph className="mt-2">{post.summary}</Paragraph>}
    </article>
  );
}

export function PostList({
  posts,
  heading = "h2",
}: {
  posts: Post[];
  heading?: HeadingTag;
}) {
  return (
    <div className="space-y-8">
      {posts.map((post) => (
        <PostEntry key={post.slug} post={post} heading={heading} />
      ))}
    </div>
  );
}

/**
 * Posts under a heading per year, each linking to that year's page.
 */
export function PostsByYear({ posts }: { posts: Post[] }) {
  return (
    <div className="space-y-10">
      {groupByYear(posts).map(({ year, posts }) => (
        <section key={year} aria-labelledby={`year-${year}`}>
          <h3
            id={`year-${year}`}
            className="mb-4 text-lg font-semibold text-muted-foreground"
          >
            <a href={`/year/${year}`} className="hover:underline underline-offset-2">
              {year}
            </a>
          </h3>
          <PostList posts={posts} heading="h4" />
        </section>
      ))}
    </div>
  );
}

export function YearLinks({ years }: { years: number[] }) {
  return (
    <nav aria-label="Posts by year" className="mt-10">
      <span className="text-muted-foreground">All posts by year: </span>
      {years.map((year, i) => (
        <span key={year}>
          {i > 0 && <span className="text-muted-foreground"> · </span>}
          <Anchor href={`/year/${year}`}>{year}</Anchor>
        </span>
      ))}
    </nav>
  );
}
