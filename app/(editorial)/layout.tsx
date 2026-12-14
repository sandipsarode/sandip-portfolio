import Footer from "@/components/Footer";
import StickyNav from "@/components/home/StickyNav";

// Editorial pages (work, case studies, about, contact): cream pages with the home page's
// glass menu and the footer.
export default function EditorialLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <StickyNav alwaysOn />
      <main id="main" className="flex-1 bg-fg text-ink">
        {children}
      </main>
      <div className="bg-fg">
        <Footer />
      </div>
    </>
  );
}
