import { tags as ids } from "@/content/posts";
import { notFound } from "next/navigation";
import Listing from "@/components/Listing";
import { meta } from "@/components/seo";
export const revalidate = 3600;
export function generateStaticParams() {
  return ids.map((id) => ({ id }));
}
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return meta(
    "Blog tag " + id,
    "/blog/tag/" + id,
    "Browse developer notes · tag " + id,
  );
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!ids.includes(id)) notFound();
  return <Listing tag={id} />;
}
