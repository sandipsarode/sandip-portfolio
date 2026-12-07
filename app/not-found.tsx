import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-32 text-center sm:px-8">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
      <Link href="/" className="mt-8 inline-block rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink">
        Back to home
      </Link>
    </section>
  );
}
