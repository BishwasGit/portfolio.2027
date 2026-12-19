import { published } from "./posts";
import { base } from "@/components/seo";
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function feed(atom: boolean) {
  const title = "<title>Bishwas Shrestha</title>";
  const entries = published
    .map((p) => {
      const url = base + "/blog/" + p.slug;
      const text =
        "<title>" +
        escape(p.title) +
        "</title><link" +
        (atom ? ' href="' + url + '"/>' : ">" + url + "</link>");
      return atom
        ? "<entry>" +
            text +
            "<id>" +
            url +
            "</id><updated>" +
            new Date(p.updated).toISOString() +
            "</updated><summary>" +
            escape(p.description) +
            "</summary></entry>"
        : "<item>" +
            text +
            "<guid>" +
            url +
            "</guid><pubDate>" +
            new Date(p.date).toUTCString() +
            "</pubDate><description>" +
            escape(p.description) +
            "</description></item>";
    })
    .join("");
  return new Response(
    '<?xml version="1.0" encoding="utf-8"?>' +
      (atom
        ? '<feed xmlns="http://www.w3.org/2005/Atom">' +
          title +
          "<id>" +
          base +
          '/blog</id><link href="' +
          base +
          '/atom.xml" rel="self"/><updated>' +
          new Date(
            published
              .map((p) => p.updated)
              .sort()
              .at(-1) || 0,
          ).toISOString() +
          "</updated><author><name>Bishwas Shrestha</name></author>" +
          entries +
          "</feed>"
        : '<rss version="2.0"><channel>' +
          title +
          "<link>" +
          base +
          "/blog</link><description>Web development notes</description>" +
          entries +
          "</channel></rss>"),
    {
      headers: {
        "Content-Type": atom ? "application/atom+xml" : "application/rss+xml",
      },
    },
  );
}
