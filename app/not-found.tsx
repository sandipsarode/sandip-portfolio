import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RollText from "@/components/ui/RollText";

// Sits outside the (site) group, so it brings its own menu and footer.
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <section className="mx-auto max-w-6xl px-5 py-32 text-center sm:px-8">
          <p className="font-mono text-sm text-accent">404</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">This page doesn&apos;t exist.</h1>
          <Link href="/" className="group/roll btn-glow mt-8 inline-flex rounded-full bg-fg px-5 py-3 text-sm font-medium text-ink">
            <RollText>Back to home</RollText>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
