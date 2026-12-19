import { feed } from "@/content/feed";
export function GET() {
  return feed(true);
}
