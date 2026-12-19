import { Ad } from "@/components/Extras";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { posts, anchor } from "@/content/posts";
import { meta, Schema, person, Crumbs, base } from "@/components/seo";
import { Cards } from "@/components/Listing";
import { Reader } from "@/components/Reader";
export const revalidate = 3600;
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function get({ params }: Props) {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta(p.title, "/blog/" + p.slug, p.description, p.cover, p.draft);
}
export default async function Post(props: Props) {
  const p = await get(props);
  const headings = [...p.content.matchAll(/^## (.+)$/gm)].map((m) =>
    m[1].trim(),
  );
  return (
    <article className="post">
      <Schema
        data={{
          "@type": "BlogPosting",
          headline: p.title,
          datePublished: p.date,
          dateModified: p.updated,
          author: person,
          image: new URL(p.cover, base).href,
          description: p.description,
        }}
      />
      <Crumbs
        items={[
          ["Blog", "/blog"],
          [p.title, "/blog/" + p.slug],
        ]}
      />
      <h1>{p.title}</h1>
      <small>
        {p.draft ? "Draft · Sample for replacement · " : ""}
        {p.date} · {p.readingTime} min read
      </small>
      <Reader title={p.title} />
      <aside className="card contents-panel">
        Contents
        {headings.map((h) => (
          <Link
            prefetch={false}
            className="block underline"
            key={h}
            href={"#" + anchor(h)}
          >
            {h}
          </Link>
        ))}
        <Ad place="sidebar" />
      </aside>
      <MDXRemote
        source={p.content}
        components={{
          h2: ({ children }) => (
            <h2 id={anchor(String(children))}>{children}</h2>
          ),
        }}
      />
      <Ad place="article" />
      <Link prefetch={false} className="card" href="/about">
        Written by {person.name} · {person.jobTitle} ↗
      </Link>
      <h2>Read next</h2>
      <Cards
        list={posts
          .filter(
            (other) =>
              other.slug !== p.slug &&
              other.tags.some((t) => p.tags.includes(t)),
          )
          .concat(
            posts.filter(
              (other) =>
                other.slug !== p.slug &&
                !other.tags.some((t) => p.tags.includes(t)),
            ),
          )
          .slice(0, 2)}
      />
      <Ad place="footer" />
    </article>
  );
}

import Link from "next/link";
