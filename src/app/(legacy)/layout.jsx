import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import FooterBottom from "@/components/FooterBottom";
import AuthWrapper from "@/components/AuthWrapper";
import { MenuContext } from "@/contexts/MenuContext";
import { CostCalculationContext } from "@/contexts/AddShipmentContext";
import { SupportChatContext } from "@/contexts/SupportChatContext";

// Keeps the current dashboard pages working with their original shell
// (navbar, footer and contexts) until the redesigned dashboard is released.
export default function LegacyLayout({ children }) {
  return (
    <AuthWrapper>
      <MenuContext>
        <CostCalculationContext>
          <SupportChatContext>
            <div className="flex min-h-screen flex-col font-sans selection:bg-orange-500/90 selection:text-white">
              <NavBar />
              <div className="flex flex-1">
                <main className="w-full flex-1">{children}</main>
              </div>
            </div>
            <Footer />
            <FooterBottom />
          </SupportChatContext>
        </CostCalculationContext>
      </MenuContext>
    </AuthWrapper>
  );
}
