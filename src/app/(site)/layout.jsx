import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";

export default function SiteLayout({ children }) {
  return (
    <>
      <a href="#main" className="skip-link">تخطّي إلى المحتوى</a>
      <SiteHeader />
      <main id="main" className="bg-white">{children}</main>
      <SiteFooter />
    </>
  );
}
