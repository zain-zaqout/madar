const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://madar-express.vercel.app";
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/dashboard", "/add-shipment", "/offer", "/profile", "/support", "/api"] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
