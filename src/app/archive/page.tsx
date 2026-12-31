import type { Metadata } from "next";
import { format } from "date-fns";
import { getAllPosts } from "@/lib/posts";
import { archiveCalendar, archivePage, dayOf, parseFrom } from "@/lib/archive";
import { ArchiveCalendar } from "@/components/archive-calendar";
import { Footer } from "@/components/footer";
import { PostList } from "@/components/post-list";
import { Anchor, Paragraph } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Archive",
  description: "All posts on skagedal.tech, newest first.",
};

interface ArchiveProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Archive({ searchParams }: ArchiveProps) {
  const from = parseFrom((await searchParams).from);
  const posts = await getAllPosts();

  // No `from`: the archive overview — a year/month calendar grid.
  if (!from) {
    const newest = posts[0];
    return (
      <>
        <main className="mx-auto max-w-3xl flex-1 p-4">
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Archive</h1>
            {newest && (
              <p className="text-muted-foreground">
                <Anchor href={`/archive?from=${dayOf(newest)}`}>
                  All posts, newest first →
                </Anchor>
              </p>
            )}
          </header>
          <ArchiveCalendar years={archiveCalendar(posts)} />
        </main>
        <Footer />
      </>
    );
  }

  // With `from`: the paged list, posts on or before that date, newest first.
  const page = archivePage(posts, from);
  return (
    <>
      <main className="mx-auto max-w-3xl flex-1 p-4">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Archive</h1>
          <p className="text-muted-foreground">
            Posts from {format(new Date(from), "MMMM d, yyyy")} and earlier
          </p>
        </header>
        {page.posts.length > 0 ? (
          <PostList posts={page.posts} />
        ) : (
          <Paragraph>No posts this far back.</Paragraph>
        )}
      </main>
      <Footer
        previous={page.older ? { href: `/archive?from=${page.older}`, title: "Older posts" } : undefined}
        next={page.newer ? { href: `/archive?from=${page.newer}`, title: "Newer posts" } : undefined}
      />
    </>
  );
}
