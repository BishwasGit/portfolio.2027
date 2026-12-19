import { base } from "@/components/seo";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: base + "/sitemap.xml",
  };
}
