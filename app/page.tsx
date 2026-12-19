import { profile as p } from "@/content/profile";
import { posts } from "@/content/posts";
import { Schema, person, base } from "@/components/seo";
import { About, Timeline, Projects } from "@/components/Sections";
import ContactPanel from "@/components/ContactPanel";
import Skills from "@/components/Skills";
import { SiReact } from "react-icons/si";
import { Cards } from "@/components/Listing";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  MapPin,
  CodeXml,
  Orbit,
} from "lucide-react";
import Stage from "@/components/Stage";
import Image from "next/image";
import "./landscape.css";
export default function Home() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/peaks-mobile.webp"
        media="(max-width: 720px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/peaks.webp"
        media="(width > 720px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/foothills-mobile.webp"
        media="(max-width: 720px)"
      />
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
      <div className="landscape" aria-hidden="true">
        <div className="sunrise" />
        <div className="peaks" />
        <div className="foothills" />
      </div>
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
                src="/workspace.webp"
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
              <SiReact />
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
            <Skills />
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
            <div className="project-actions">
              <Link
                prefetch={false}
                className="pill primary"
                href="/projects/explore"
              >
                <Orbit />
                Explore in 3D
              </Link>
              <Link prefetch={false} className="more" href="/projects">
                All projects <ArrowRight />
              </Link>
            </div>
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
          <ContactPanel />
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
