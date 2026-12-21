import type { Metadata } from "next";
import { format } from "date-fns";
import { getAllPosts } from "@/lib/posts";
import { archivePage, parseFrom } from "@/lib/archive";
import { Footer } from "@/components/footer";
import { PostList } from "@/components/post-list";
import { Paragraph } from "@/components/ui/typography";

export const metadata: Metadata = {
  title: "Archive",
  description: "All posts on skagedal.tech, newest first.",
};

interface ArchiveProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Archive({ searchParams }: ArchiveProps) {
  const from = parseFrom((await searchParams).from);
  const page = archivePage(await getAllPosts(), from);

  return (
    <>
      <main className="mx-auto max-w-3xl flex-1 p-4">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Archive</h1>
          {from && (
            <p className="text-muted-foreground">
              Posts from {format(new Date(from), "MMMM d, yyyy")} and earlier
            </p>
          )}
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
