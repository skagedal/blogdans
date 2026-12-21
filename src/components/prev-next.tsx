import { ChevronLeft, ChevronRight } from "lucide-react";
import { PropsWithChildren } from "react";

function PrevNextLink({
  href,
  style,
  children,
}: PropsWithChildren<{ href: string; style: React.CSSProperties }>) {
  return (
    <a
      href={href}
      className="flex items-center rounded-lg text-muted-foreground hover:bg-muted transition-colors px-4 py-3 w-1/2 max-w-xs mb-0 no-underline min-h-[56px]"
      style={style}
    >
      {children}
    </a>
  );
}

export function Prev({ href, title }: { href: string; title: string }) {
  return (
    <PrevNextLink href={href} style={{ justifyContent: "flex-start" }}>
      <ChevronLeft />
      <span className="break-words whitespace-normal">{title}</span>
    </PrevNextLink>
  );
}

export function Next({ href, title }: { href: string; title: string }) {
  return (
    <PrevNextLink href={href} style={{ justifyContent: "flex-end" }}>
      <span className="break-words whitespace-normal mr-2">{title}</span>
      <ChevronRight />
    </PrevNextLink>
  );
}
