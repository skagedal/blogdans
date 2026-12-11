import Link from "next/link";
import { Search } from "lucide-react";
import { getNavPages } from "@/lib/pages";
import { MobileNav } from "./mobile-nav";

/* A plain GET form, so it works before any JavaScript has loaded. */
function SearchField() {
  return (
    <form action="/search" role="search" className="hidden sm:block">
      <input
        type="search"
        name="q"
        placeholder="Search"
        aria-label="Search posts"
        className="w-36 rounded-md border px-2 py-0.5 text-sm bg-background focus:w-48 transition-[width] focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </form>
  );
}

export async function Header() {
  const pages = await getNavPages();

  return (
    <header className="border-b backdrop-blur">
      <nav className="mx-auto flex max-w-3xl items-center justify-between p-4">
        <Link
          href="/"
          className="font-semibold tracking-tight hover:opacity-80"
        >
          skagedal.tech
        </Link>
        <div className="flex items-center gap-4">
          {pages.length > 0 && (
            <ul className="hidden sm:flex items-baseline gap-4">
              {pages.map((page) => (
                <li key={page.slug}>
                  <Link
                    href={`/${page.slug}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {page.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <SearchField />
          <Link
            href="/search"
            aria-label="Search"
            className="sm:hidden rounded-md p-1 text-muted-foreground hover:text-foreground"
          >
            <Search className="h-5 w-5" />
          </Link>
          {pages.length > 0 && (
            <MobileNav
              pages={pages.map(({ slug, navTitle }) => ({ slug, navTitle }))}
            />
          )}
        </div>
      </nav>
    </header>
  );
}
