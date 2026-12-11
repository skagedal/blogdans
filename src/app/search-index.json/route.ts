import { getAllPosts, getPost } from "@/lib/posts";
import { markdownToHtml } from "@/lib/markdown-to-html";
import { htmlToText, type SearchDocument } from "@/lib/search";

/* Built once by `next build`, so the index always matches the deployed posts. */
export const dynamic = "force-static";

export async function GET() {
  const posts = (await getAllPosts()).filter((p) => !p.draft);
  const documents: SearchDocument[] = await Promise.all(
    posts.map(async (post) => {
      const { content, format } = await getPost(post.slug);
      return {
        slug: post.slug,
        title: post.title,
        date: post.date.toISOString().slice(0, 10),
        summary: post.summary,
        tags: (post.tags ?? []).join(" "),
        text: htmlToText(await markdownToHtml(content, format)),
      };
    })
  );
  return Response.json(documents);
}
