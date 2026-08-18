import { Mail } from "lucide-react";
import { InstagramIcon, LinkedinIcon, WhatsAppIcon } from "./BrandIcons";

const CONTACTS = [
  {
    icon: Mail,
    label: "lauramarcelino936@gmail.com",
    href: "mailto:lauramarcelino936@gmail.com",
  },
  {
    icon: WhatsAppIcon,
    label: "(47) 99292-4525",
    href: "https://wa.me/5547992924525",
  },
];

const SOCIALS = [
  { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/laura_marcelino_" },
  { icon: LinkedinIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/laura-marcelino-7b325231b/" },
];

export default function Contact() {
  return (
    <section id="contato" className="bg-mauve px-6 py-24 text-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/70">
            Contato
          </span>
          <h2 className="mt-3 font-display text-3xl italic sm:text-4xl">
            Disponível para trabalhos
          </h2>
          <p className="mt-4 max-w-md text-cream/85">
            Tem uma marca, um evento ou uma ideia que merece ser contada?
            Vamos conversar sobre como posso ajudar a transformar isso em
            conteúdo.
          </p>

          <div className="mt-8 space-y-4">
            {CONTACTS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-cream/90 transition hover:text-white"
              >
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-cream/15">
                  <Icon size={18} />
                </span>
                <span className="text-sm">{label}</span>
              </a>
            ))}
          </div>

          <div className="mt-8 flex justify-center gap-3 md:justify-start">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/15 transition hover:bg-cream/25"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[2rem] bg-blush-light" />
          <img
            src="/img/laura-contact.jpg"
            alt="Laura Marcelino, Social Media e Storymaker em Joinville/SC"
            className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-xl"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
