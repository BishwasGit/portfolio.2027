import Listing from "@/components/Listing";
import { meta } from "@/components/seo";
export const metadata = meta(
  "Blog",
  "/blog",
  "Notes on web engineering, Laravel and network security.",
);
export const revalidate = 3600;
export default function Blog() {
  return <Listing />;
}
