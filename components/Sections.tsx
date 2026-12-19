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
export function Projects({ limit = 8 }: { limit?: number }) {
  return (
    <div className="cards">
      {p.projects.slice(0, limit).map((x, i) => (
        <Link
          prefetch={false}
          key={x.slug}
          className="card project"
          data-name={x.name}
          href={"/projects/" + x.slug}
        >
          <small>
            0{i + 1} / {x.type}
          </small>
          <h3>
            {x.name}
            <ArrowUpRight className="float-right" />
          </h3>
          <p>{x.stack}</p>
        </Link>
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
