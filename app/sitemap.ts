import { published, size } from "@/content/posts";
import { profile } from "@/content/profile";
import { base } from "@/components/seo";
export default function sitemap() {
  return [
    "",
    "about",
    "contact",
    "privacy-policy",
    "terms",
    "disclaimer",
    "projects",
    "projects/explore",
    "blog",
    ...profile.projects.map((p) => "projects/" + p.slug),
    ...published.map((p) => "blog/" + p.slug),
    ...[...new Set(published.flatMap((p) => p.tags))].map(
      (t) => "blog/tag/" + t,
    ),
    ...Array.from(
      { length: Math.max(0, Math.ceil(published.length / size) - 1) },
      (_, i) => "blog/page/" + (i + 2),
    ),
  ].map((path) => ({ url: base + "/" + path }));
}
