import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {site.fullName}. Designed and built with Next.js and Tailwind CSS.
        </p>
        <ul className="flex flex-wrap gap-5">
          <li><Link href="/work" className="hover:text-fg">Work</Link></li>
          <li><Link href="/about" className="hover:text-fg">About</Link></li>
          <li><a href={site.linkedin} className="hover:text-fg" target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><a href={site.github} className="hover:text-fg" target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={`mailto:${site.email}`} className="hover:text-fg">Email</a></li>
        </ul>
      </div>
    </footer>
  );
}
