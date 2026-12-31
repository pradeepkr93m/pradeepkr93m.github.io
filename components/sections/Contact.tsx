import { site } from "@/content/site";
import { ButtonLink } from "../ui/Button";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Motion";
import { Section } from "../ui/Section";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const { contact, links } = site;
  const rows = [
    { icon: "mail", label: links.email, href: `mailto:${links.email}` },
    { icon: "linkedin", label: links.linkedin.replace("https://www.", ""), href: links.linkedin },
    { icon: "github", label: links.github.replace("https://", ""), href: links.github },
  ] as const;
  return (
    <Section id="contact" title={contact.heading} intro={contact.text}>
      <Reveal className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {rows.map((r) => (
              <li key={r.icon}>
                <a href={r.href} rel="me noreferrer" className="flex min-h-16 items-center gap-4 text-lg font-medium break-all transition-[padding,color] duration-300 hover:pl-2 hover:text-mint">
                  <Icon name={r.icon} />
                  {r.label}
                </a>
              </li>
            ))}
          </ul>
          <ButtonLink href={links.resume} download icon="download" className="mt-8">Download resume</ButtonLink>
        </div>
        <ContactForm email={links.email} endpoint={contact.formEndpoint} />
      </Reveal>
    </Section>
  );
}
