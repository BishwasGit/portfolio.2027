import ContactPanel from "@/components/ContactPanel";
import Link from "next/link";
import { Orbit } from "lucide-react";
import { About, Projects, Timeline, Contact } from "@/components/Sections";
import { meta, Schema, person } from "@/components/seo";
import { notFound } from "next/navigation";
const pages: Record<string, [string, string, React.ReactNode]> = {
  about: [
    "About me",
    "My background in full-stack development in Kathmandu and computing studies in Auckland.",
    <>
      <Schema data={{ "@type": "ProfilePage", mainEntity: person }} />
      <About />
      <h2>Experience</h2>
      <Timeline />
    </>,
  ],
  projects: [
    "Projects",
    "Web, mobile, API and open-source work by Bishwas Shrestha.",
    <>
      <Link
        className="pill primary mb-6 w-fit"
        prefetch={false}
        href="/projects/explore"
      >
        <Orbit /> Explore in 3D
      </Link>
      <Projects />
    </>,
  ],
  contact: [
    "Contact",
    "Get in touch with Bishwas Shrestha about a project or collaboration.",
    <ContactPanel key="contact" standalone />,
  ],
  "privacy-policy": [
    "Privacy policy",
    "How this portfolio handles contact details, analytics and storage.",
    <>
      <p>
        This site stores your theme and optional tracking choice in your
        browser. The hosting provider may process request data including IP
        addresses for delivery and security.
      </p>
      <p>
        The contact form uses your name, address and message to reply by email
        through Resend. Please avoid sending sensitive information. Contact me
        to request access or deletion.
      </p>
      <p>
        If enabled and accepted, Google Analytics and AdSense can use cookies
        and collect device and browsing information for measurement and
        advertising. Change your choice using Cookie settings. You can clear
        existing cookies in your browser.
      </p>
      <Contact />
    </>,
  ],
  terms: [
    "Terms of use",
    "Conditions for reading, sharing and using this portfolio.",
    <>
      <p>
        You may link to the public pages. Please ask before republishing
        articles or artwork. Third-party names, marks and linked projects belong
        to their respective owners and may have separate licences.
      </p>
      <p>
        Use the contact form for genuine enquiries. Sending an enquiry does not
        create a service agreement.
      </p>
      <Contact />
    </>,
  ],
  disclaimer: [
    "Disclaimer",
    "Limits of the technical notes and external links shared here.",
    <>
      <p>
        These articles describe personal experience. Software and configurations
        change. Test examples in a safe environment before using them in your
        own projects.
      </p>
      <p>
        Opinions are my own. Links to other sites do not imply endorsement by my
        employer or university. Advertising, when enabled, is provided by third
        parties.
      </p>
    </>,
  ],
};
export function generateStaticParams() {
  return Object.keys(pages).map((page) => ({ page }));
}
type Props = { params: Promise<{ page: string }> };
async function get({ params }: Props) {
  const { page } = await params;
  if (!Object.hasOwn(pages, page)) notFound();
  return { page, data: pages[page] };
}
export async function generateMetadata(props: Props) {
  const { page, data } = await get(props);
  return meta(data[0], "/" + page, data[1]);
}
export default async function Page(props: Props) {
  const { page, data } = await get(props);
  if (page === "contact")
    return <article className="contact-page">{data[2]}</article>;
  return (
    <article>
      <h1>{data[0]}</h1>
      {data[2]}
    </article>
  );
}
