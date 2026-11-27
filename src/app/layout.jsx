import { cairo, geist } from "./fonts";
import { Toaster } from "sonner";
import "./globals.css";
import { AuthContext } from "@/contexts/AuthContext";
import { ChangeData } from "@/contexts/UserContext";
import { ShipmentsContext } from "@/contexts/ShipmentsContext";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://madar-express.vercel.app";
const DESC = "مدار منصة رقمية لإدارة الشحن الدولي والمحلي: احسب التكلفة فوراً، أنشئ شحنتك، وتابع حالتها من مكان واحد، مع خدمات الشحن الجوي والبحري والبري والتخليص الجمركي.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: "مدار | منصة الشحن والخدمات اللوجستية", template: "%s | مدار" },
  description: DESC,
  applicationName: "مدار",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "مدار",
    title: "مدار | منصة الشحن والخدمات اللوجستية",
    description: DESC,
    url: "/",
    images: [{ url: "/img/port.webp", width: 1800, height: 1200, alt: "ميناء حاويات" }],
  },
  twitter: { card: "summary_large_image", title: "مدار | منصة الشحن والخدمات اللوجستية", description: DESC, images: ["/img/port.webp"] },
};

export const viewport = { themeColor: "#0f1b33", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className="h-full" data-scroll-behavior="smooth">
      <body className={`${cairo.variable} ${geist.variable} min-h-full antialiased`}>
        <AuthContext>
          <ChangeData>
            <ShipmentsContext>{children}</ShipmentsContext>
          </ChangeData>
        </AuthContext>
        <Toaster richColors closeButton dir="rtl" position="top-center" duration={4500} toastOptions={{ style: { fontFamily: "var(--font-sans)" } }} />
      </body>
    </html>
  );
}
