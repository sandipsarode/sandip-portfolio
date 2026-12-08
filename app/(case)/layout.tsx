import Footer from "@/components/Footer";
import StickyNav from "@/components/home/StickyNav";

// Case studies: cream pages with the home page's glass menu and the footer.
export default function CaseLayout({ children }: LayoutProps<"/">) {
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
