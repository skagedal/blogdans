import { notFound } from "next/navigation";
import type { Metadata } from "next";
import z from "zod";
import { getPostsForYear, getPostYears } from "@/lib/posts";
import { Footer } from "@/components/footer";
import { PostList } from "@/components/post-list";

/* Only years that have posts get a page. */
export const dynamicParams = false;

const paramsSchema = z.object({
  year: z.coerce.number().int(),
});

interface YearPageProps {
  params: Promise<{ year: string }>;
}

export async function generateStaticParams() {
  const years = await getPostYears();
  return years.map((year) => ({ year: String(year) }));
}

export async function generateMetadata(props: YearPageProps): Promise<Metadata> {
  const { year } = paramsSchema.parse(await props.params);
  const title = `Posts from ${year}`;
  return {
    title,
    description: `Everything I posted on skagedal.tech in ${year}.`,
    openGraph: { type: "website", title, url: `/year/${year}` },
  };
}

export default async function YearPage({ params }: YearPageProps) {
  const { year } = paramsSchema.parse(await params);
  const [posts, years] = await Promise.all([getPostsForYear(year), getPostYears()]);
  if (posts.length === 0) {
    notFound();
  }

  /* years is newest first, so the older year comes after this one. */
  const index = years.indexOf(year);
  const older = years[index + 1];
  const newer = index > 0 ? years[index - 1] : undefined;

  return (
    <>
      <main className="mx-auto max-w-3xl flex-1 p-4">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Posts from {year}</h1>
        </header>
        <PostList posts={posts} heading="h2" />
      </main>
      <Footer
        previous={older ? { href: `/year/${older}`, title: String(older) } : undefined}
        next={newer ? { href: `/year/${newer}`, title: String(newer) } : undefined}
      />
    </>
  );
}
