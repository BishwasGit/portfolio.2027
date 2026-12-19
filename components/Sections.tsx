import { profile as p } from "@/content/profile";
import { ArrowUpRight } from "lucide-react";
export function About() {
  return (
    <>
      <p>{p.bio}</p>
      <p>{p.study}</p>
    </>
  );
}
export function Timeline() {
  return (
    <div className="timeline">
      {p.jobs.map(([date, company]) => (
        <div key={date}>
          <small>{date}</small>
          <h3>{company}</h3>
          <p>{p.role} · Kathmandu, Nepal</p>
        </div>
      ))}
      <div>
        <small>Currently studying</small>
        <h3>Unitec Institute of Technology</h3>
        <p>Master of Applied Technologies (Computing) · Auckland</p>
      </div>
    </div>
  );
}
export function Projects({ limit = p.projects.length }: { limit?: number }) {
  return (
    <div className="cards">
      {p.projects.slice(0, limit).map((x, i) => (
        <div key={x.slug} className="card project">
          <small>
            {String(i + 1).padStart(2, "0")} / {x.type}
          </small>
          <h3>
            <Link href={"/projects/" + x.slug} prefetch={false}>
              {x.name}
              <ArrowUpRight />
            </Link>
          </h3>
          {x.description && <p>{x.description}</p>}
          <div className="project-footer">
            <span>{x.stack}</span>
            {x.repositories && (
              <a
                href={p.socials.GitHub + "/" + x.repositories[0]}
                aria-label={x.name + " on GitHub"}
                title="View source on GitHub"
              >
                <FaGithub />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
export function Contact() {
  return (
    <>
      <p>{p.availability}</p>
      <Link prefetch={false} className="underline" href={"mailto:" + p.email}>
        {p.email}
      </Link>
    </>
  );
}

import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
