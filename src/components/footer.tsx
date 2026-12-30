import { Next, Prev } from "./prev-next";
import { SiGithub, SiBluesky } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { RssIcon } from "lucide-react";

type FooterLink = { href: string; title: string };

export function Footer({ previous, next }: { previous?: FooterLink; next?: FooterLink }) {
  return (
    <footer className="mt-4 py-4 items-center flex flex-col gap-4 mb-6">
      {previous || next ? (
        <div className="flex justify-between border-t border-b gap-4 w-full">
          {previous ? (
            <Prev href={previous.href} title={previous.title} />
          ) : (
            <div className="w-1/2 max-w-xs" />
          )}
          {next ? (
            <Next href={next.href} title={next.title} />
          ) : (
            <div className="w-1/2 max-w-xs" />
          )}
        </div>
      ) : (
        <div className="w-full border-t" />
      )}
      <div className="text-muted-foreground">Simon Kågedal &lt;skagedal@gmail.com&gt;</div>
      <SocialLinks />
    </footer>
  );
}

export default function SocialLinks() {
  return (
    <nav className="flex gap-2 text-2xl text-muted-foreground">
      <a href="https://github.com/skagedal">
        <SiGithub />
      </a>
      <a href="https://bsky.app/profile/skagedal.tech">
        <SiBluesky />
      </a>
      <a href="https://www.linkedin.com/in/skagedal/" aria-label="LinkedIn" title="LinkedIn">
        <FaLinkedin />
      </a>
      <a href="/feed.xml" aria-label="RSS feed" title="RSS feed">
        <RssIcon />
      </a>
    </nav>
  );
}
