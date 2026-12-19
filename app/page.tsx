import { profile as p } from "@/content/profile";
import { posts } from "@/content/posts";
import { Schema, person, base } from "@/components/seo";
import { About, Timeline, Projects, Contact } from "@/components/Sections";
import { Cards } from "@/components/Listing";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  CodeXml,
  Layers3,
} from "lucide-react";
import Stage from "@/components/Stage";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <Schema data={person} />
      <Schema
        data={{
          "@type": "WebSite",
          name: p.name,
          url: base,
          potentialAction: {
            "@type": "SearchAction",
            target: base + "/blog?q={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        }}
      />
      <div className="track">
        <section id="home">
          <div className="copy">
            <div className="eyebrow">{p.role}</div>
            <h1>
              Bishwas
              <br />
              Shrestha<span>.</span>
            </h1>
            <p>
              Building thoughtful digital experiences across
              <br className="wide" /> the frontend and backend.
            </p>
            <div className="actions">
              <Link prefetch={false} className="pill primary" href="#projects">
                View projects <ArrowUpRight />
              </Link>
              <Link prefetch={false} className="pill" href="/contact">
                <Mail /> Get in touch
              </Link>
            </div>
          </div>
          <div className="art" aria-hidden="true">
            <div className="visual">
              <Image
                src="/knot-small.webp"
                width={840}
                height={840}
                fetchPriority="high"
                loading="eager"
                unoptimized
                alt=""
              />
              <div id="canvas" />
            </div>
            <div className="tile code">
              <CodeXml />
            </div>
            <div className="tile layers">
              <Layers3 />
            </div>
          </div>
        </section>
        <section id="about">
          <div>
            <small>01 / About</small>
            <h2>
              About me<span>.</span>
            </h2>
            <About />
            <p className="facts">
              <b data-count="3">3</b>+ years of experience ·{" "}
              <b data-count={p.projects.length}>{p.projects.length}</b> projects
            </p>
            <Link prefetch={false} className="more" href="/about">
              More about me <ArrowUpRight />
            </Link>
          </div>
        </section>
        <section id="experience">
          <div>
            <small>02 / Career</small>
            <h2>Experience</h2>
            <Timeline />
          </div>
        </section>
        <section id="skills">
          <div>
            <small>03 / Toolkit</small>
            <h2>Skills</h2>
            <div className="flex flex-wrap gap-3">
              {p.skills.map((s) => (
                <span className="pill" key={s}>
                  {s}
                </span>
              ))}
            </div>
            <div className="marquee">
              <div>{[...p.skills, ...p.skills].join("  /  ")}</div>
            </div>
          </div>
        </section>
        <section id="projects">
          <div>
            <small>04 / Portfolio</small>
            <h2>Selected projects</h2>
            <Projects limit={3} />
            <Link prefetch={false} className="more" href="/projects">
              All projects <ArrowRight />
            </Link>
          </div>
        </section>
        <section id="blog">
          <div>
            <small>05 / Blog</small>
            <h2>Latest writing</h2>
            <Cards list={posts.slice(0, 3)} />
            <Link prefetch={false} className="more" href="/blog">
              Visit blog <ArrowRight />
            </Link>
          </div>
        </section>
        <section id="contact">
          <div>
            <small>06 / Contact</small>
            <h2>
              Let’s talk<span>.</span>
            </h2>
            <Contact />
            <Link prefetch={false} className="more" href="/contact">
              Send a message <ArrowUpRight />
            </Link>
            <div className="mt-10 flex gap-5 flex-wrap text-sm">
              <Link prefetch={false} href="/privacy-policy">
                Privacy policy
              </Link>
              <Link prefetch={false} href="/terms">
                Terms
              </Link>
              <Link prefetch={false} href="/disclaimer">
                Disclaimer
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Stage
        location={
          <>
            <MapPin /> Kathmandu, Nepal
          </>
        }
      />
    </>
  );
}

import Link from "next/link";
