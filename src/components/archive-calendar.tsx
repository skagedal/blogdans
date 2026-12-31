import { Anchor } from "@/components/ui/typography";
import type { ArchiveYear } from "@/lib/archive";

const MONTH_LABELS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * The archive overview: a grid of year blocks, newest at the top right, each a
 * three-by-four grid of months. A month with posts links into the paged
 * archive; a month without is shown faint and unlinked.
 *
 * The outer grid is laid out right-to-left (`dir="rtl"`) so the first, newest
 * year sits top-right and older years flow left and down; each block switches
 * back to `dir="ltr"` so its label and months read normally.
 */
export function ArchiveCalendar({ years }: { years: ArchiveYear[] }) {
  return (
    <div dir="rtl" className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {years.map((year) => (
        <section key={year.year} dir="ltr">
          <h2 className="text-xl font-bold mb-2">{year.year}</h2>
          <div className="grid grid-cols-3 gap-x-4 gap-y-1 text-sm">
            {year.months.map((month) =>
              month.from ? (
                <Anchor key={month.month} href={`/archive?from=${month.from}`}>
                  {MONTH_LABELS[month.month - 1]}
                </Anchor>
              ) : (
                <span key={month.month} className="text-muted-foreground/40">
                  {MONTH_LABELS[month.month - 1]}
                </span>
              )
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
