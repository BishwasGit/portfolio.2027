import type { IconType } from "react-icons";
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiVite,
  SiNodedotjs,
  SiPython,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiGit,
  SiDocker,
  SiLinux,
  SiPhp,
  SiLaravel,
  SiBootstrap,
  SiMysql,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { HiOutlineArrowsRightLeft } from "react-icons/hi2";
import { profile } from "@/content/profile";
import type { CSSProperties } from "react";

const badges: Record<(typeof profile.skills)[number], [IconType, string]> = {
  React: [SiReact, "#07afd9"],
  TypeScript: [SiTypescript, "#3178c6"],
  JavaScript: [SiJavascript, "#f7cf00"],
  "Next.js": [SiNextdotjs, "#343841"],
  Vite: [SiVite, "#9355f7"],
  "Node.js": [SiNodedotjs, "#52a142"],
  Python: [SiPython, "#3d80bb"],
  "Tailwind CSS": [SiTailwindcss, "#06b6d4"],
  PostgreSQL: [SiPostgresql, "#336791"],
  MongoDB: [SiMongodb, "#00a85a"],
  Git: [SiGit, "#f05032"],
  Docker: [SiDocker, "#1286ee"],
  "VS Code": [VscVscode, "#007acc"],
  Linux: [SiLinux, "#f4b300"],
  PHP: [SiPhp, "#777bb4"],
  Laravel: [SiLaravel, "#ff2d20"],
  AJAX: [HiOutlineArrowsRightLeft, "#008d88"],
  Bootstrap: [SiBootstrap, "#7952ed"],
  MySQL: [SiMysql, "#00758f"],
};
export default function Skills() {
  return (
    <ul className="skill-set">
      {profile.skills.map((skill) => {
        const [Icon, color] = badges[skill];
        return (
          <li key={skill} style={{ "--accent": color } as CSSProperties}>
            <Icon aria-hidden="true" />
            {skill}
          </li>
        );
      })}
    </ul>
  );
}
