import { posts, tags, size, pages } from "@/content/posts";
import { Search } from "./Reader";
export function Cards({ list }: { list: typeof posts }) {
  return (
    <div className="cards">
      {list.map((p) => (
        <Link
          prefetch={false}
          className="card"
          key={p.slug}
          href={"/blog/" + p.slug}
        >
          <small>
            {p.draft ? "Draft · " : ""}
            {p.tags.join(" / ")} · {p.readingTime} min
          </small>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
        </Link>
      ))}
    </div>
  );
}
export default function Listing({ tag, n = 1 }: { tag?: string; n?: number }) {
  const list = posts.filter((p) => !tag || p.tags.includes(tag));
  return (
    <article>
      <h1>
        {tag ? "#" + tag : "Blog"}
        {n > 1 ? " / " + n : ""}
      </h1>
      <Search
        entries={list.map((p) => ({
          label: p.title + " · " + p.tags.join(", "),
          url: "/blog/" + p.slug,
        }))}
      />
      <div className="my-6 flex gap-4 flex-wrap">
        <Link prefetch={false} href="/blog">
          All
        </Link>
        {tags.map((t) => (
          <Link prefetch={false} key={t} href={"/blog/tag/" + t}>
            #{t}
          </Link>
        ))}
      </div>
      {list.length ? (
        <Cards list={tag ? list : list.slice((n - 1) * size, n * size)} />
      ) : (
        <p>No published posts yet.</p>
      )}
      {!tag &&
        pages.length > 1 &&
        pages.map((i) => (
          <Link
            prefetch={false}
            key={i}
            className="p-3"
            href={i === "1" ? "/blog" : "/blog/page/" + i}
          >
            {i}
          </Link>
        ))}
    </article>
  );
}

import Link from "next/link";
