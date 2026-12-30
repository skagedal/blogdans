import { Suspense } from "react";
import type { Metadata } from "next";
import { Footer } from "@/components/footer";
import { SearchResults } from "@/components/search-results";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the posts on skagedal.tech.",
};

export default function SearchPage() {
  return (
    <>
      <main className="mx-auto max-w-3xl flex-1 p-4 w-full">
        <h1 className="text-3xl sm:text-4xl font-bold mb-6">Search</h1>
        <Suspense>
          <SearchResults />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
