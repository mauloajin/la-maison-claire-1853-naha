export const dynamic = "force-static";
const siteUrl = "https://la-maison-claire-1853-naha.vercel.app";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
