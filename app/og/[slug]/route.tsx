import { ImageResponse } from "next/og";
import { posts } from "@/content/posts";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#224aff",
        color: "white",
        padding: 90,
        width: "100%",
        height: "100%",
        fontSize: 78,
        justifyContent: "space-between",
      }}
    >
      <div>BS.</div>
      {posts.find((p) => p.slug === slug)?.title || "Bishwas Shrestha"}
      <div style={{ fontSize: 32 }}>
        Bishwas Shrestha / Full-stack Web Developer
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
