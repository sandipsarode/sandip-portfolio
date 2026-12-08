import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Inner pages (work, case studies, about) keep the classic menu and footer.
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
    </>
  );
}
