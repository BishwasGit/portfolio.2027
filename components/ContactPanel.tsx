import { FaGithub, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa6";
import { Mail } from "lucide-react";
import { profile } from "@/content/profile";
import Form from "./Form";
import Link from "next/link";

const networks = {
  GitHub: FaGithub,
  LinkedIn: FaLinkedin,
  Instagram: FaInstagram,
  YouTube: FaYoutube,
};

export default function ContactPanel({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <div className="contact-grid">
      <div className="contact-copy">
        <small>{standalone ? "Contact" : "06 / Contact"}</small>
        <Heading>
          Let’s talk<span>.</span>
        </Heading>
        <p>{profile.availability}</p>
        <a className="mail-link" href={"mailto:" + profile.email}>
          <Mail />
          {profile.email}
        </a>
        <ul className="socials">
          {(Object.keys(networks) as (keyof typeof networks)[]).map((name) => {
            const Icon = networks[name];
            return (
              <li key={name}>
                <a
                  href={profile.socials[name]}
                  aria-label={name}
                  title={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
        <p className="clips">
          I also share basketball and gaming clips on{" "}
          <a className="underline" href={profile.socials.YouTube}>
            YouTube
          </a>
          .
        </p>
        {!standalone && (
          <div className="contact-links">
            <Link href="/contact">Contact page</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
        )}
      </div>
      <Form
        delivery={!!(process.env.RESEND_API_KEY && process.env.CONTACT_FROM)}
      />
    </div>
  );
}
