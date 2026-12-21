import type { OriginallyPublished as Origin } from "@/lib/posts";
import { Anchor } from "./ui/typography";

export function OriginallyPublished({ origin }: { origin: NonNullable<Origin> }) {
  return (
    <p lang="en">
      Originally published on{" "}
      {origin.url ? <Anchor href={origin.url}>{origin.site}</Anchor> : origin.site}
    </p>
  );
}
