export const dynamic = "force-static";
const siteUrl = "https://la-maison-claire-1853-naha.vercel.app";

export default function sitemap() {
  return [{ url: siteUrl, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
