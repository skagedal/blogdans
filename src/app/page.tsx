import { getAllPosts } from "@/lib/posts";
import { dayOf } from "@/lib/archive";
import { Footer } from "@/components/footer";
import { PostList } from "@/components/post-list";
import { Anchor, H2, Paragraph } from "@/components/ui/typography";

const LATEST_POSTS = 5;

export default async function BlogIndex() {
  const posts = await getAllPosts();
  const more = posts[LATEST_POSTS];
  return (
    <>
      <main className="mx-auto max-w-3xl flex-1 p-4">
        <div>
          <div className="max-w-none mb-8">
            <Paragraph>
              My name is Simon Kågedal. I am a software engineer
              based in Uppsala, Sweden. This is my personal blog where I share
              my thoughts on software development, technology, and other topics
              that interest me.
            </Paragraph>
          </div>
          <section>
            <H2>Posts</H2>
            <PostList posts={posts.slice(0, LATEST_POSTS)} heading="h3" />
            {more && (
              <Paragraph className="mt-10">
                <Anchor href={`/archive?from=${dayOf(more)}`}>More posts →</Anchor>
              </Paragraph>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
