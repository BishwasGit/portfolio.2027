import { profile } from "@/content/profile";
import { meta, Crumbs } from "@/components/seo";
import { notFound } from "next/navigation";
export function generateStaticParams() {
  return profile.projects.map(({ slug }) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function get({ params }: Props) {
  const { slug } = await params;
  return profile.projects.find((p) => p.slug === slug) || notFound();
}
export async function generateMetadata(props: Props) {
  const p = await get(props);
  return meta(
    p.name,
    "/projects/" + p.slug,
    p.type + " project built with " + p.stack,
  );
}
export default async function Project(props: Props) {
  const p = await get(props);
  return (
    <article>
      <Crumbs
        items={[
          ["Projects", "/projects"],
          [p.name, "/projects/" + p.slug],
        ]}
      />
      <h1>{p.name}</h1>
      <small>{p.type}</small>
      <h2 className="text-3xl">Technologies</h2>
      <p>{p.stack}</p>
      {p.description !== "TODO_REPLACE" && <p>{p.description}</p>}
      {p.url !== "TODO_REPLACE" && (
        <Link prefetch={false} href={p.url}>
          View project ↗
        </Link>
      )}
      <Link prefetch={false} className="underline block" href="/contact">
        Ask about {p.name} ↗
      </Link>
    </article>
  );
}

import Link from "next/link";
