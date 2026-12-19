import { profile as p } from "@/content/profile";
export const base = process.env.SITE_URL || "http://localhost:3000";
export function meta(
  name: string,
  path: string,
  description: string,
  image = "/og/profile",
  draft = false,
) {
  const title = name + " | " + p.name;
  return {
    title,
    description,
    alternates: {
      canonical: path,
      types: {
        "application/rss+xml": "/rss.xml",
        "application/atom+xml": "/atom.xml",
      },
    },
    openGraph: { title, description, url: path, images: [image] },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
    robots: draft ? { index: false } : undefined,
  };
}
export const person = {
  "@type": "Person",
  name: p.name,
  url: base,
  jobTitle: p.role,
  sameAs: Object.values(p.socials),
};
export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Crumbs({ items }: { items: string[][] }) {
  const links = [["Home", "/"], ...items];
  return (
    <>
      <Schema
        data={{
          "@type": "BreadcrumbList",
          itemListElement: links.map(([name, url], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: base + url,
          })),
        }}
      />
      <div className="flex flex-wrap gap-3 text-sm">
        {links.map(([name, url], i) => (
          <Link prefetch={false} key={url} href={url}>
            {i ? " / " : ""}
            {name}
          </Link>
        ))}
      </div>
    </>
  );
}

import Link from "next/link";
