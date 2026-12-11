import { getAllPosts, getPostYears } from "@/lib/posts";
import { Footer } from "@/components/footer";
import { PostsByYear, YearLinks } from "@/components/post-list";
import { H2, Paragraph } from "@/components/ui/typography";

const LATEST_POSTS = 5;

export default async function BlogIndex() {
  const [posts, years] = await Promise.all([getAllPosts(), getPostYears()]);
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
            <PostsByYear posts={posts.slice(0, LATEST_POSTS)} />
            <YearLinks years={years} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
