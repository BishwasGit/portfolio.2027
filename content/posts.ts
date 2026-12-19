import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";
const schema = z.object({
  title: z.string(),
  description: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  date: z.iso.date(),
  updated: z.iso.date(),
  tags: z.array(z.string().regex(/^[a-z0-9-]+$/)),
  cover: z.string(),
  readingTime: z.number().positive(),
  draft: z.boolean(),
});
const folder = path.join(process.cwd(), "content/blog");
export const posts = fs
  .readdirSync(folder)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => {
    const { data, content } = matter(
      fs.readFileSync(path.join(folder, f), "utf8"),
    );
    return { ...schema.parse(data), content };
  })
  .filter(
    (p) =>
      !p.draft ||
      (process.env.VERCEL_ENV !== "production" &&
        process.env.SHOW_DRAFTS !== "false"),
  )
  .sort((a, b) => b.date.localeCompare(a.date));
export const published = posts.filter((p) => !p.draft);
export const tags = [...new Set(posts.flatMap((p) => p.tags))];
export const size = 6;
export const pages = Array.from(
  { length: Math.ceil(posts.length / size) },
  (_, i) => String(i + 1),
);
export const anchor = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
