const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://madar-express.vercel.app";
export default function sitemap() {
  return [
    { url: `${SITE}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/login`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
