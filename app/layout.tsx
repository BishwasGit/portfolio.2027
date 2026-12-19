import Extras from "@/components/Extras";
import { posts } from "@/content/posts";
import localFont from "next/font/local";
import Header from "@/components/Header";
import "./style.css";
const font = localFont({
  src: "../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
  display: "swap",
  weight: "200 800",
});
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={font.className}>
        <Link prefetch={false} href="#main" className="skip">
          Skip to content
        </Link>
        <noscript>
          <style>
            {
              'div[hidden][id^="S:"]{display:contents!important} [aria-busy="true"],.tools button,.gallery-fallback button,.rail button,#cursor{display:none!important} .track{scrollbar-width:auto}'
            }
          </style>
        </noscript>
        <Header />
        <main id="main">{children}</main>
        <Extras posts={posts.map((p) => [p.title, "/blog/" + p.slug])} />
      </body>
    </html>
  );
}
import { base, meta } from "@/components/seo";
import { profile } from "@/content/profile";
export const metadata = {
  metadataBase: new URL(base),
  ...meta(profile.role, "/", profile.intro),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

import Link from "next/link";
