import { meta } from "@/components/seo";
import { profile } from "@/content/profile";
import Explore from "@/components/Explore";

export const metadata = meta(
  "Explore projects in 3D",
  "/projects/explore",
  "Move through an interactive gallery of Bishwas Shrestha’s web, mobile and automation projects.",
);
export default function Gallery() {
  return (
    <Explore
      projects={profile.projects.map(({ name, slug, type }) => ({
        name,
        slug,
        type,
      }))}
    />
  );
}
